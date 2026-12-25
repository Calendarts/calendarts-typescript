import { ENDPOINTS } from './endpoints.js';

export class CalendartsError extends Error {
  constructor(status, code, message, requestId = null, retryAfter = null) {
    super(message);
    this.name = 'CalendartsError';
    Object.assign(this, { status, code, requestId, retryAfter });
  }
}

const wait = (seconds) => new Promise((done) => { setTimeout(done, seconds * 1000); });
/** Longer than this nobody waits inside one call: the error says how long it would be. */
const PATIENCE = 65;

export class Calendarts {
  #key; #base; #fetch; #retries;
  left = null;

  constructor(key, { baseUrl = 'https://api.calendarts.com', fetch: own, retries = 2 } = {}) {
    if (!key) throw new TypeError('A key is needed. They are free: https://calendarts.com/account/api');
    this.#key = key;
    this.#base = baseUrl.replace(/\/$/, '');
    this.#fetch = own ?? ((...given) => globalThis.fetch(...given));
    this.#retries = retries;
  }

  async #ask(method, path, given) {
    const query = method === 'GET' ? new URLSearchParams(Object.entries(given).filter(([, v]) => v != null).map(([k, v]) => [k, String(v)])).toString() : '';
    const request = {
      method, headers: { authorization: `Bearer ${this.#key}`, ...(method === 'POST' && { 'content-type': 'application/json' }) },
      ...(method === 'POST' && { body: JSON.stringify(given) }),
    };
    for (let tries = 0; ; tries++) {
      let answer;
      try {
        answer = await this.#fetch(`${this.#base}/v1${path}${query && `?${query}`}`, request);
      } catch (cause) {
        // What changes something is not sent a second time: it may have arrived.
        if (method !== 'GET' || tries >= this.#retries) throw Object.assign(new CalendartsError(0, 'no_answer', 'The API could not be reached'), { cause });
        await wait(2 ** tries);
        continue;
      }
      const left = answer.headers.get('x-ratelimit-remaining');
      if (left != null) this.left = Number(left);
      const body = await answer.json().catch(() => null);
      if (answer.ok && body) return body;
      const after = Number(answer.headers.get('retry-after')) || null;
      const again = answer.status === 429 || answer.status === 503;
      if (again && tries < this.#retries && (after ?? 1) <= PATIENCE) { await wait(after ?? 2 ** tries); continue; }
      const { code = 'our_fault', message = `The API answered ${answer.status}`, request_id: id = null } = body?.error ?? {};
      throw new CalendartsError(answer.status, code, message, id, after);
    }
  }

  /** @internal */
  async _call(name, given) {
    const [method, path, inPath] = ENDPOINTS[name];
    const options = { ...(given[inPath.length] ?? {}) };
    const address = path.replace(/\{(\w+)\}/g, (_, part) => {
      const value = given[inPath.indexOf(part)];
      if (value == null || value === '') throw new TypeError(`${name}: ${part} is missing`);
      return encodeURIComponent(String(value));
    });
    return this.#ask(method, address, options);
  }

  async* pages(name, ...given) {
    const at = ENDPOINTS[name][2].length;
    let cursor = given[at]?.cursor;
    while (true) {
      const answer = await this._call(name, [...given.slice(0, at), { ...given[at], cursor }]);
      const next = answer.page?.next ?? null;
      // The list of changes never ends: an empty page means that there is nothing new.
      if (name === 'listChanges' && !answer.data.length) return;
      yield answer;
      if (!next || next === cursor) return;
      cursor = next;
    }
  }
}
for (const name of Object.keys(ENDPOINTS)) Object.defineProperty(Calendarts.prototype, name, { value(...given) { return this._call(name, given); }, configurable: true, writable: true });

const headerOf = (headers, name) => { const v = typeof headers.get === 'function' ? headers.get(name) : headers[name] ?? headers[Object.keys(headers).find((k) => k.toLowerCase() === name)]; return Array.isArray(v) ? v[0] : v; };
const bytes = (base64) => Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));

export async function verifyWebhook(secret, headers, body) {
  const [id, at, signatures] = ['webhook-id', 'webhook-timestamp', 'webhook-signature'].map((n) => headerOf(headers, n));
  if (!id || !at || !signatures || !(Math.abs(Date.now() / 1000 - Number(at)) <= 300)) return false;
  const key = await crypto.subtle.importKey('raw', bytes(secret.replace(/^whsec_/, '')), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']);
  const signed = new TextEncoder().encode(`${id}.${at}.${body}`);
  for (const one of signatures.split(' ')) {
    if (!one.startsWith('v1,')) continue;
    try { if (await crypto.subtle.verify('HMAC', key, bytes(one.slice(3)), signed)) return true; } catch { /* not base64 */ }
  }
  return false;
}
export default Calendarts;

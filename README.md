# Calendarts for JavaScript and TypeScript

The [Calendarts darts API](https://calendarts.com/darts-api) as one small library: results since 1992, every visit and dart where a source has them, player statistics, checkouts, rankings, TV channels and forecasts. With types, without dependencies. Runs in Node 18 and newer, Deno, Bun and browsers.

```bash
npm install @calendarts/sdk
```

Begin with a free key, no card: <https://calendarts.com/account/api>

```js
import { Calendarts } from '@calendarts/sdk';

const darts = new Calendarts(process.env.CALENDARTS_API_KEY);

// Who is on now, and who is next?
const { data: live } = await darts.getLive();
for (const m of live.next) console.log(m.starts_at, m.sides.map((s) => s.player?.name).join(' v '));

// Which legs turned the final of the World Matchplay 2026?
const { data: line } = await darts.getMatchChances(856);
console.log(`Before the first dart: ${Math.round(line.before * 100)}%`);
for (const t of line.turning_points) console.log(`Leg ${t.leg}: +${Math.round(t.swing * 100)} points for side ${t.for_side}`);

// Two players and a format
const { data } = await darts.predict({ player: 'luke-littler', opponent: 'gian-van-veen', best_of: 13, unit: 'sets' });
console.log(data.forecast?.chance, data.forecast?.likely_scores);
```

## Good to know

- **One method for each endpoint**, named as in the [reference](https://api.calendarts.com/docs). What stands in the address comes first, everything else as an object: `getPlayerForm('luke-humphries', { last: 5 })`.
- **Names work.** `luke-littler`, `world-matchplay-2026`, or `world-championship` for the edition that is running, next or last.
- **Answers** are `{ data, page, meta }`. For all pages of a list:

  ```js
  for await (const { data } of darts.pages('listEvents', { series: 'european-tour' })) console.log(data.length);
  ```
- **Errors** are a `CalendartsError` with `status`, `code`, a message that says what to do, and `requestId`. When you are too fast or the API is busy, the library waits and tries again by itself, twice.
- **Every dart live.** At the television events of the PDC a WebSocket sends each dart as it is thrown, in the plans Pro and Business: [how it works](https://calendarts.com/darts-api/live), [an example](https://github.com/Calendarts/darts-api/blob/main/node/live.mjs).
- **`darts.left`** is what is left of the month.

## Webhooks

```js
import { verifyWebhook } from '@calendarts/sdk';

export async function POST(request) {
  const body = await request.text();
  if (!(await verifyWebhook(process.env.CALENDARTS_WEBHOOK_SECRET, request.headers, body))) return new Response('No', { status: 401 });
  const { kind, data } = JSON.parse(body);
  if (kind === 'match.finished') console.log(data.sides.map((s) => `${s.player?.name} ${s.score}`).join(' - '));
  return new Response(null, { status: 204 });
}
```

Python: [calendarts-python](https://github.com/Calendarts/calendarts-python). Examples: [darts-api](https://github.com/Calendarts/darts-api). For AI programs: [calendarts-mcp](https://github.com/Calendarts/calendarts-mcp).

Calendarts is independent and does not belong to the PDC, the WDF or any other tour. Say where the data is from with a link to [calendarts.com](https://calendarts.com). Forecasts and odds are for information, not advice to bet. The code is under the MIT licence.

This repository is a mirror and is made from the API itself. Tell us in the [issues](https://github.com/Calendarts/calendarts-typescript/issues) what is wrong or missing.

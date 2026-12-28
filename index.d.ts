// Made by apps/api/scripts/sdk.ts from the API itself.
export interface Answer<T> {
  data: T;
  /** Of lists: send `next` as `cursor` for the next page. null: this was the last one. */
  page?: { limit: number; next: string | null };
  /** What stands behind the numbers. */
  meta?: Record<string, unknown>;
}
export declare class CalendartsError extends Error {
  /** The HTTP status. 0: no answer at all. */
  status: number;
  /** `not_found`, `bad_request`, `no_key`, `unknown_key`, `too_fast`, `month_used_up`, `busy`, … */
  code: string;
  /** Tell us this number when you ask about it. */
  requestId: string | null;
  /** Seconds to wait, when the API says so. */
  retryAfter: number | null;
}
export interface Options {
  /** Another address, for tests. */
  baseUrl?: string;
  /** Your own fetch. */
  fetch?: typeof fetch;
  /** How often a request is tried again when the API is busy or you were too fast. Usually 2. */
  retries?: number;
}
/** Is this call from Calendarts, and not older than five minutes? `body` is the raw text. */
export declare function verifyWebhook(secret: string, headers: Headers | Record<string, string | string[] | undefined>, body: string): Promise<boolean>;

export interface Change {
  id: number;
  kind: "match.scheduled" | "match.moved" | "match.started" | "match.finished" | "match.corrected" | "match.cancelled" | "match.nine_darter" | "event.finished" | "ranking.updated";
  /** When we noticed it */
  at: string;
  match_id: number | null;
  event_id: number | null;
  /** For matches the match as in /matches/{match}, short form. For `match.moved` and `match.corrected` also `before` */
  data: Record<string, unknown>;
}
export interface Channel {
  country: string;
  country_name: string;
  channel: string;
  /** null: we do not know whether it costs anything */
  free: unknown;
  /** false: one source only, or true for last season without a word about this one */
  sure: boolean;
  note: unknown;
  url: unknown;
  /** Where we read it */
  source: string;
}
export interface Checkout {
  left: number;
  /** With three darts */
  can_finish: boolean;
  /** The usual way, as on the charts beside the boards */
  route: string[] | null;
  professionals: {
    visits: number;
    finished: number;
    /** Finished at this visit, from 0 to 1 */
    rate: number | null;
  } | null;
  amateurs: {
    visits: number;
    finished: number;
    /** Finished at this visit, from 0 to 1 */
    rate: number | null;
  } | null;
  /** Where the first dart of professionals lands most often. A plain 20 is nearly always a treble 20 that was missed */
  first_dart: {
    dart: string;
    /** Of all their first darts here, from 0 to 1 */
    share: number | null;
  } | null;
}
export interface CountedSide {
  average: unknown;
  /** The first three visits of each leg from 501 */
  first_nine_average: unknown;
  darts: number;
  points: number;
  legs_won: number;
  legs_throwing_first: number;
  /** Legs won throwing first */
  held: number;
  /** Legs won throwing second */
  broke: number;
  fewest_darts: number | null;
  /** How many visits scored how much, in bands from `180` to `0-19` */
  visits: Record<string, number>;
  busts: number;
  /** Visits that began on a number three darts can finish */
  chances_to_finish: number;
  finished: number;
  /** null: single darts are not known */
  darts_at_doubles: number | null;
  doubles_hit: number | null;
  /** Share of darts at a double that won the leg, from 0 to 1 */
  double_rate: number | null;
  doubles: {
    /** `D16`, or `Bull` */
    double: string;
    thrown: number;
    hit: number;
  }[] | null;
  /** Share of all darts that hit treble 20, from 0 to 1 */
  treble_20_rate: number | null;
}
export interface Event {
  id: number;
  /** Without sponsor, with the year: "World Championship 2026/27" */
  name: string;
  /** What it is every year, for /series/{series} */
  series: unknown;
  kind: "major" | "premier" | "world" | "euro" | "floor" | "women" | "youth" | "second" | "qualifier" | "modus" | "seniors" | "other";
  /** Professional or amateur event. null: nobody can say yet */
  level: "pro" | "amateur" | null;
  starts_on: unknown;
  /** null: an event without a page on the website */
  url: unknown;
  /** Without sponsor and year */
  short_name: string;
  /** Who organises it */
  tour: unknown;
  status: "upcoming" | "running" | "over" | "cancelled";
  ends_on: unknown;
  venue: unknown;
  city: unknown;
  /** Where it is played, when we know */
  country: unknown;
  /** Counts for the world ranking of the PDC */
  ranked: unknown;
  televised: unknown;
  /** Pounds */
  prize_fund: number | null;
  /** null: not known yet, or a private person */
  winner: Player | null;
}
export interface EventBrief {
  id: number;
  /** Without sponsor, with the year: "World Championship 2026/27" */
  name: string;
  /** What it is every year, for /series/{series} */
  series: unknown;
  kind: "major" | "premier" | "world" | "euro" | "floor" | "women" | "youth" | "second" | "qualifier" | "modus" | "seniors" | "other";
  /** Professional or amateur event. null: nobody can say yet */
  level: "pro" | "amateur" | null;
  starts_on: unknown;
  /** null: an event without a page on the website */
  url: unknown;
}
export interface Figures {
  matches: number;
  wins: number;
  losses: number;
  /** Wins of all decided matches, from 0 to 1 */
  win_rate: number | null;
  /** Everything below covers only these matches, and is null when there are none */
  matches_with_throws: number;
  average: unknown;
  first_nine_average: unknown;
  legs: number | null;
  /** Legs won, from 0 to 1 */
  leg_win_rate: number | null;
  /** Legs won when throwing first, from 0 to 1 */
  hold_rate: number | null;
  /** Legs won when throwing second, from 0 to 1 */
  break_rate: number | null;
  darts: number | null;
  maximums: number | null;
  maximums_per_leg: unknown;
  /** 140 to 179 */
  visits_140: number | null;
  /** 100 to 139 */
  visits_100: number | null;
  checkouts: number | null;
  highest_checkout: number | null;
  /** In a leg won from 501 */
  fewest_darts: number | null;
}
export interface Forecast {
  /** To win, for both sides. Together 1 */
  chance: [number, number];
  /** The same as decimal odds without a margin */
  fair_odds: [unknown, unknown];
  /** The final scores that are most likely */
  likely_scores: {
    score: string;
    chance: number;
  }[];
  /** Legs or sets on average */
  expected_length: number;
}
export interface Format {
  best_of: number | null;
  unit: "legs" | "sets";
}
export interface FormLine {
  player: Player;
  /** Newest first: `WWLWW` */
  last_ten: string;
  rank: number | null;
  /** Pounds in the world ranking */
  prize_money: number | null;
  /** Our form rating, see /rankings/form */
  rating: unknown;
  season_average: unknown;
  career_average: unknown;
  /** Events of the PDC won, on every tour and every night of the Premier League */
  titles: number;
  season: number;
}
export interface Leg {
  set: number;
  leg: number;
  winner: 1 | 2 | null;
  /** The side that began. null: the throws are not known */
  threw_first: 1 | 2 | null;
  /** Darts the winner needed */
  darts: number | null;
  /** The points of the last visit of the winner */
  checkout: number | null;
  /** That visit, dart by dart */
  checkout_darts: string[] | null;
  /** Won by the side that did not begin */
  broke_throw: unknown;
  /** Of both sides in this leg */
  averages: [unknown, unknown];
  maximums: [number, number];
  /** Darts at a double the loser missed before the leg was gone. null: single darts are not known */
  missed_doubles: number | null;
}
export interface ListedPlayer {
  id: number;
  name: string;
  /** ISO 3166, with GB-ENG, GB-SCT, GB-WLS and GB-NIR, because they play for themselves */
  country: unknown;
  /** The page on calendarts.com */
  url: string;
  nickname: unknown;
  country_name: unknown;
  tour_card: unknown;
  /** In the official list */
  world_ranking: number | null;
  /** Pounds */
  career_prize_money: number | null;
}
export interface LiveLeg {
  /** null where no sets are played */
  set: number | null;
  leg: number;
  /** Whose turn it is. null: the leg is over, or nobody has thrown in it yet */
  to_throw: 1 | 2 | null;
  visits: {
    side: 1 | 2;
    /** `T20`, `D16`, `5`, `25`, `Bull`, `Miss` */
    darts: string[];
    score: number;
    left: number;
    bust: boolean;
    /** false: this visit goes on, more darts follow */
    done: boolean;
  }[];
}
export interface LiveScore {
  id: number;
  /** `over`: the last dart is thrown, and the result follows */
  status: "live" | "over";
  starts_at: unknown;
  event: {
    id: number;
    name: string;
  };
  round: unknown;
  format: {
    best_of: number | null;
    unit: "sets" | "legs";
  };
  sides: [{
    player: {
      id: number;
      name: string;
      country: unknown;
    };
    /** Sets, or legs where no sets are played */
    score: number;
    /** Points left in the leg on the board, from 501. null, like the three below: only sets and legs are known of this match */
    left: number | null;
    /** Three darts, over the match so far */
    average: unknown;
    /** 180s */
    maximums: number | null;
    /** null as well while no leg is won */
    highest_checkout: number | null;
  }, {
    player: {
      id: number;
      name: string;
      country: unknown;
    };
    /** Sets, or legs where no sets are played */
    score: number;
    /** Points left in the leg on the board, from 501. null, like the three below: only sets and legs are known of this match */
    left: number | null;
    /** Three darts, over the match so far */
    average: unknown;
    /** 180s */
    maximums: number | null;
    /** null as well while no leg is won */
    highest_checkout: number | null;
  }];
  /** Legs of every set, the running one last. Empty where no sets are played */
  sets: {
    legs: [number, number];
    /** When we saw the set end. null: it goes on, or nobody saw it */
    ended_at: unknown;
  }[];
  /** The leg on the board, dart by dart. After its last dart it stays until the first of the next. From Hobby on; null on Free, and where only sets and legs are known */
  leg: LiveLeg | null;
  winner: 1 | 2 | null;
  changed_at: string;
}
export interface Match {
  id: number;
  /** `live`: being played, by the schedule or because a source says so */
  status: "scheduled" | "live" | "result" | "cancelled" | "postponed" | "walkover";
  /** ISO 8601 in UTC. For events before about 2018 often only the day is right */
  starts_at: unknown;
  event: EventBrief;
  round: unknown;
  board: unknown;
  format: Format;
  /** Always two, always in the same order as in every other answer about this match */
  sides: [Side, Side];
  /** The side that won: 1 or 2 */
  winner: 1 | 2 | null;
  /** What we have of the throws. Look here before you ask for them */
  has: {
    /** Whether /legs and /visits have something */
    legs: boolean;
    /** Whether the single darts are in it */
    darts: boolean;
  };
  url: unknown;
}
export interface MatchStats {
  /** The official figures of both sides */
  published: [{
    average: unknown;
    first_nine_average: unknown;
    maximums: number | null;
    /** 140 to 179 */
    visits_140: number | null;
    /** 100 to 139 */
    visits_100: number | null;
    highest_checkout: number | null;
    checkouts: number | null;
    checkout_attempts: number | null;
    /** Checkouts by attempts, from 0 to 1 */
    checkout_rate: number | null;
  }, {
    average: unknown;
    first_nine_average: unknown;
    maximums: number | null;
    /** 140 to 179 */
    visits_140: number | null;
    /** 100 to 139 */
    visits_100: number | null;
    highest_checkout: number | null;
    checkouts: number | null;
    checkout_attempts: number | null;
    /** Checkouts by attempts, from 0 to 1 */
    checkout_rate: number | null;
  }] | null;
  /** Our own figures from every throw. null: the throws are not known */
  counted: [CountedSide | null, CountedSide | null] | null;
  legs_counted: number;
}
export interface Meetings {
  played: number;
  won: [number, number];
  last: Match | null;
}
export interface Player {
  id: number;
  name: string;
  /** ISO 3166, with GB-ENG, GB-SCT, GB-WLS and GB-NIR, because they play for themselves */
  country: unknown;
  /** The page on calendarts.com */
  url: string;
}
export interface Price {
  at: string;
  /** Of both sides, the margin taken out */
  chance: [number, number];
  decimal: [number, number];
  /** How many prices are in it */
  sources: number;
}
export interface Round {
  name: string;
  format: {
    best_of: number | null;
    unit: "legs" | "sets";
    legs_per_set: number | null;
    two_clear_legs: boolean;
  };
  /** Pounds for whoever loses in this round */
  prize_for_losing: number | null;
  matches: number;
  played: number;
}
export interface Series {
  series: string;
  name: string;
  about: string;
  format: unknown;
  ranked: boolean;
  /** Many events a year, as on the European Tour */
  many: boolean;
  url: string;
}
export interface Side {
  /** null: not known yet, or a private person */
  player: Player | null;
  /** Sets or legs, see `format.unit`. null: not played, or won without a score that anybody published */
  score: number | null;
  /** null: not over */
  won: unknown;
  /** Points per three darts, as published */
  average: unknown;
}
export interface Webhook {
  id: number;
  url: string;
  kinds: ("match.scheduled" | "match.moved" | "match.started" | "match.finished" | "match.corrected" | "match.cancelled" | "match.nine_darter" | "event.finished" | "ranking.updated")[];
  /** After three days without a single good answer we stop calling. Delete it and make it again to go on */
  paused: boolean;
  /** What your server answered last. 0: it did not */
  last_status: number | null;
  last_called_at: unknown;
  /** Failed calls in a row */
  failures: number;
  created_at: string;
}

export declare class Calendarts {
  /** A key is free: https://calendarts.com/account/api */
  constructor(key: string, options?: Options);
  /** What is left of this month, from the last answer. */
  readonly left: number | null;
  /** All pages of a list, one after the other: `for await (const page of darts.pages('listEvents', { series: 'european-tour' }))` */
  pages<K extends Listed>(name: K, ...given: Parameters<Calendarts[K]>): AsyncGenerator<Awaited<ReturnType<Calendarts[K]>>>;
  /**
   * List events. Every tournament since 1992: majors, Premier League nights, European Tour, floor events, women, MODUS, seniors and the federations. Without days it begins today and goes forward; with `when=over` it goes back from today.
   *
   * GET /v1/events
   */
  listEvents(options?: {
    /** `ahead` has the running ones too */
    when?: "ahead" | "running" | "over" | "any";
    /** First day, for example 2026-01-01 */
    from?: string;
    /** Last day */
    to?: string;
    /** What it is every year: `world-championship`, `premier-league`, `european-tour`. /v1/series lists them */
    series?: "world-championship" | "premier-league" | "world-matchplay" | "world-grand-prix" | "uk-open" | "grand-slam" | "european-championship" | "players-championship-finals" | "world-masters" | "european-open" | "world-cup" | "world-series" | "european-tour" | "players-championship" | "womens-series" | "womens-world-matchplay" | "world-youth-championship" | "challenge-tour" | "development-tour" | "q-school" | "modus" | "north-american-championship" | "champions-league";
    kind?: "major" | "premier" | "world" | "euro" | "floor" | "women" | "youth" | "second" | "qualifier" | "modus" | "seniors" | "other";
    level?: "pro" | "amateur";
    televised?: "true" | "false" | boolean;
    ranked?: "true" | "false" | boolean;
    /** Where it is played: `DE`, `GB-ENG`; `GB` is all of the United Kingdom */
    country?: string;
    /** Words of the name, venue or city, also with a year: `german darts championship 2026` */
    q?: string;
    /** How many to a page, 100 at most */
    limit?: number;
    /** `page.next` of the page before */
    cursor?: string;
  }): Promise<Answer<Event[]>>;
  /**
   * One event. Everything around one tournament: place, prize fund, the format and the prize money of each round, how far it is, and the next match.
   *
   * GET /v1/events/{event}
   */
  getEvent(event: string | number): Promise<Answer<{
    id: number;
    /** Without sponsor, with the year: "World Championship 2026/27" */
    name: string;
    /** What it is every year, for /series/{series} */
    series: unknown;
    kind: "major" | "premier" | "world" | "euro" | "floor" | "women" | "youth" | "second" | "qualifier" | "modus" | "seniors" | "other";
    /** Professional or amateur event. null: nobody can say yet */
    level: "pro" | "amateur" | null;
    starts_on: unknown;
    /** null: an event without a page on the website */
    url: unknown;
    /** Without sponsor and year */
    short_name: string;
    /** Who organises it */
    tour: unknown;
    status: "upcoming" | "running" | "over" | "cancelled";
    ends_on: unknown;
    venue: unknown;
    city: unknown;
    /** Where it is played, when we know */
    country: unknown;
    /** Counts for the world ranking of the PDC */
    ranked: unknown;
    televised: unknown;
    /** Pounds */
    prize_fund: number | null;
    /** null: not known yet, or a private person */
    winner: Player | null;
    season: number | null;
    rounds: Round[];
    matches: number;
    played: number;
    next_match: Match | null;
    /** With its score, once it is played */
    final: Match | null;
    /** null: not known yet, or a private person */
    runner_up: Player | null;
    /** Pounds */
    champion_prize: number | null;
    tickets_url: unknown;
    info_url: unknown;
    /** An address for Google, Apple or Outlook that keeps itself up to date */
    calendar_url: unknown;
  }>>;
  /**
   * Matches of an event. In the order of play.
   *
   * GET /v1/events/{event}/matches
   */
  listEventMatches(event: string | number, options?: {
    /** As in `rounds`: `Final`, `Last 32` */
    round?: string;
    /** true: only matches whose throws are known, so that /legs and /visits have something. false: only the others */
    throws?: "true" | "false" | boolean;
    /** How many to a page, 100 at most */
    limit?: number;
    /** `page.next` of the page before */
    cursor?: string;
  }): Promise<Answer<Match[]>>;
  /**
   * The draw. The knockout as a tree and the tables of the groups. In `knockout`, matches 2k and 2k+1 of one round lead to match k of the next, so a bracket can be painted without any further thought. It is `null` where nothing can be drawn: at the UK Open there is a new draw after every round.
   *
   * GET /v1/events/{event}/draw
   */
  getEventDraw(event: string | number): Promise<Answer<{
    event: EventBrief;
    /** null: not known yet, or a private person */
    champion: Player | null;
    knockout: {
      round: string;
      matches: Match[];
    }[] | null;
    groups: {
      name: string;
      table: {
        place: number;
        player: Player;
        played: number;
        won: number;
        legs_won: number;
        legs_lost: number;
      }[];
    }[];
  }>>;
  /**
   * Figures of an event. Who scored best at one tournament: match averages, 180s, checkouts, and the totals of all. From the published figures of each match.
   *
   * GET /v1/events/{event}/stats
   */
  getEventStats(event: string | number): Promise<Answer<{
    event: EventBrief;
    matches_with_figures: number;
    /** 180s of all players */
    maximums: number;
    /** Best checkouts of 100 or more, one per player and match */
    checkouts_of_100: number;
    /** Mean of all match averages */
    average: unknown;
    best_averages: {
      player: Player;
      average: number;
      match: number;
      won: unknown;
    }[];
    highest_checkouts: {
      player: Player;
      checkout: number;
      match: number;
    }[];
    most_maximums: {
      player: Player;
      maximums: number;
      matches: number;
    }[];
    players: {
      player: Player;
      matches: number;
      won: number;
      average: unknown;
      maximums: number | null;
      highest_checkout: number | null;
    }[];
  }>>;
  /**
   * Title chances. The chance of every player left to win each round and the title, worked out exactly from the draw and our form rating, new after every match. For ranking events also the chance to end in the top 16, 32 and 64 of the world. `null` when the draw is not made or the event is over.
   *
   * GET /v1/events/{event}/forecast
   */
  getEventForecast(event: string | number): Promise<Answer<{
    event: EventBrief;
    /** The rounds still to be won, the final last */
    rounds: string[];
    players: {
      player: Player;
      /** Chance to win the event, from 0 to 1 */
      title: number | null;
      /** Chance to win the match in each of `rounds` */
      wins_round: number[];
      /** Chance to be in the top 16 of the world after it, from 0 to 1 */
      top_16: number | null;
      /** The same for 32, from 0 to 1 */
      top_32: number | null;
      /** The same for 64, from 0 to 1 */
      top_64: number | null;
    }[];
  } | null>>;
  /**
   * Prize money. What each round pays and what every player has for certain. While an event runs, whoever is still in has the money of the round they have reached.
   *
   * GET /v1/events/{event}/prize-money
   */
  getEventPrizeMoney(event: string | number): Promise<Answer<{
    event: EventBrief;
    /** Pounds */
    fund: number | null;
    /** Pounds for the winner */
    champion: number | null;
    rounds: {
      round: string;
      /** Pounds */
      loser_gets: number | null;
      players: number;
    }[];
    players: {
      player: Player;
      /** Pounds. null: what the round, or the title, paid is not known */
      money: number | null;
      reached: string;
      still_in: boolean;
      champion: boolean;
    }[];
  }>>;
  /**
   * TV and streams by country. Who shows an event where, for 80 countries. Kept by hand, every entry with its source; last checked on 2026-12-25. An empty list means that we do not know of a broadcaster, not that there is none.
   *
   * GET /v1/events/{event}/channels
   */
  getEventChannels(event: string | number, options?: {
    /** Only this country, for example `GB`, `NL` or `DE` */
    country?: string;
  }): Promise<Answer<{
    event: EventBrief;
    checked_on: string;
    worldwide: {
      channel: string;
      url: unknown;
      not_in: string[];
      note: unknown;
    } | null;
    channels: Channel[];
  }>>;
  /**
   * The events that come every year. What each one is, how it is played, and whether it counts for the world ranking.
   *
   * GET /v1/series
   */
  listSeries(): Promise<Answer<Series[]>>;
  /**
   * Every winner of an event. The editions of one event with winner, runner-up and the score of the final, the newest first, and who won it most often. `most_titles` counts all years, also when `editions` is cut. A title of the Premier League is its finals night; the nights before it are editions too.
   *
   * GET /v1/series/{series}
   */
  getSeries(series: "world-championship" | "premier-league" | "world-matchplay" | "world-grand-prix" | "uk-open" | "grand-slam" | "european-championship" | "players-championship-finals" | "world-masters" | "european-open" | "world-cup" | "world-series" | "european-tour" | "players-championship" | "womens-series" | "womens-world-matchplay" | "world-youth-championship" | "challenge-tour" | "development-tour" | "q-school" | "modus" | "north-american-championship" | "champions-league", options?: {
    /** Only the editions of this year. The World Championship has the year of its final */
    year?: number;
    /** How many of those that are over, the newest first. Those ahead stand before them */
    limit?: number;
  }): Promise<Answer<{
    series: string;
    name: string;
    about: string;
    format: unknown;
    ranked: boolean;
    /** Many events a year, as on the European Tour */
    many: boolean;
    url: string;
    most_titles: {
      player: Player;
      titles: number;
      /** The World Championship has the year of its final */
      years: number[];
    }[];
    editions_in_all: number;
    editions: {
      event: EventBrief;
      ends_on: string;
      venue: unknown;
      city: unknown;
      /** null: not known yet, or a private person */
      winner: Player | null;
      /** null: not known yet, or a private person */
      runner_up: Player | null;
      final_score: unknown;
      /** The number of the match */
      final: number | null;
    }[];
  }>>;
  /**
   * Venues. Halls where the PDC has played at least twice or will play, the busiest first.
   *
   * GET /v1/venues
   */
  listVenues(options?: {
    /** Part of the name or the city */
    q?: string;
    /** How many to a page, 100 at most */
    limit?: number;
    /** `page.next` of the page before */
    cursor?: string;
  }): Promise<Answer<{
    venue: string;
    city: unknown;
    country: unknown;
    events: number;
    first: string;
    last: unknown;
    next: unknown;
  }[]>>;
  /**
   * Who plays today, when and where to watch. One day of darts in order of play, on your clock: every professional event with its sessions, the starting times on your clock, results as they come, and with `country` who shows it there. `next_day` says when darts goes on, so an empty day has an answer too. A session belongs to the day it begins, also when it goes on after midnight where you are. Matches after the first of a session start when the one before is over, so their times are an estimate.
   *
   * GET /v1/schedule
   */
  getSchedule(options?: {
    /** Without it today, in `timezone` */
    date?: string;
    /** Decides where the day begins and ends, and gives `local_time`: `Europe/Berlin`, `America/New_York` */
    timezone?: string;
    /** Adds TV and streams of this country: `GB`, `DE`, `NL` */
    country?: string;
  }): Promise<Answer<{
    date: string;
    timezone: string;
    matches: number;
    /** The biggest first */
    events: {
      event: EventBrief;
      sessions: {
        starts_at: string;
        /** `19:30`, in `timezone` */
        local_time: string;
        matches: {
          id: number;
          /** `live`: being played, by the schedule or because a source says so */
          status: "scheduled" | "live" | "result" | "cancelled" | "postponed" | "walkover";
          /** ISO 8601 in UTC. For events before about 2018 often only the day is right */
          starts_at: unknown;
          event: EventBrief;
          round: unknown;
          board: unknown;
          format: Format;
          /** Always two, always in the same order as in every other answer about this match */
          sides: [Side, Side];
          /** The side that won: 1 or 2 */
          winner: 1 | 2 | null;
          /** What we have of the throws. Look here before you ask for them */
          has: {
            /** Whether /legs and /visits have something */
            legs: boolean;
            /** Whether the single darts are in it */
            darts: boolean;
          };
          url: unknown;
          local_time: string;
          /** The day after `date` for what starts past midnight */
          local_date: string;
        }[];
      }[];
      /** A stream for nearly everywhere */
      worldwide: {
        channel: string;
        url: unknown;
        not_in: string[];
        note: unknown;
      } | null;
      /** Empty without `country`, or when we do not know of any */
      channels: Channel[];
    }[];
    /** The next day with darts after this one. null: none is known yet */
    next_day: unknown;
    tv_checked_on: string;
  }>>;
  /**
   * Who is in it. The field of an event: every player with the place in the world ranking and in our form rating, how far they came, and who is still in. Those who came furthest stand first, then by world ranking. Empty until the draw or the first matches are known.
   *
   * GET /v1/events/{event}/players
   */
  listEventPlayers(event: string | number, options?: {
    /** `true`: only those who can still win it */
    still_in?: "true" | "false" | boolean;
    /** Only players of this country */
    country?: string;
  }): Promise<Answer<{
    event: EventBrief;
    players_in_all: number;
    still_in: number;
    players: {
      player: Player;
      world_ranking: number | null;
      /** In our form rating */
      rating_place: number | null;
      won: number;
      lost: number;
      /** The last round they have a match in */
      reached: string;
      /** null: the groups are not decided yet */
      still_in: unknown;
      champion: boolean;
      next_match: {
        id: number;
        starts_at: unknown;
        against: Player | null;
      } | null;
    }[];
  }>>;
  /**
   * The road to the title. Whom a player would meet on the way to the final: for every round still to be won the possible opponents, how likely each of them is, and the chance to beat them. Worked out from the draw and our form rating, new after every match. `null` when the draw is not made, when there is a new draw after every round, or when the event is over.
   *
   * GET /v1/events/{event}/path/{player}
   */
  getEventPath(event: string | number, player: string | number): Promise<Answer<{
    event: EventBrief;
    player: Player;
    still_in: boolean;
    /** Chance to win the event, from 0 to 1 */
    title: number | null;
    rounds: {
      round: string;
      format: {
        best_of: number | null;
        unit: "legs" | "sets";
      };
      /** Chance to play in this round, from 0 to 1 */
      gets_there: number | null;
      /** Chance to win the match in this round, from 0 to 1 */
      wins_it: number | null;
      possible_opponents: number;
      /** The eight most likely */
      opponents: {
        player: Player;
        /** Chance that it is this one, from 0 to 1 */
        chance: number | null;
        /** Chance to beat them, from 0 to 1 */
        beats: number | null;
      }[];
    }[];
  } | null>>;
  /**
   * List matches. Results and fixtures by day, event, player or pair. Without any of these it answers with the matches of yesterday, today and tomorrow. A span of days can be 92 days long, unless there is a player or an event as well.
   *
   * GET /v1/matches
   */
  listMatches(options?: {
    /** First day (UTC) */
    from?: string;
    /** Last day, counted in full */
    to?: string;
    /** An event: number, address, or series with year */
    event?: string | number;
    /** Only with a player */
    series?: "world-championship" | "premier-league" | "world-matchplay" | "world-grand-prix" | "uk-open" | "grand-slam" | "european-championship" | "players-championship-finals" | "world-masters" | "european-open" | "world-cup" | "world-series" | "european-tour" | "players-championship" | "womens-series" | "womens-world-matchplay" | "world-youth-championship" | "challenge-tour" | "development-tour" | "q-school" | "modus" | "north-american-championship" | "champions-league";
    /** A player: the number, the address on calendarts.com, or the name: `1`, `luke-littler` */
    player?: string | number;
    /** Together with `player`: only their meetings */
    opponent?: string | number;
    /** `Final`, `Semi-Final`, `Quarter-Final`, `Last 16`; together with a player or an event. With a player it gives all their finals, won and lost */
    round?: string;
    /** Only with a player: `major` for the big events, `euro`, `premier`, `floor` */
    kind?: "major" | "premier" | "world" | "euro" | "floor" | "women" | "youth" | "second" | "qualifier" | "modus" | "seniors" | "other";
    status?: "scheduled" | "live" | "result" | "cancelled" | "postponed" | "walkover";
    level?: "pro" | "amateur";
    /** true: only matches whose throws are known, so that /legs and /visits have something. false: only the others */
    throws?: "true" | "false" | boolean;
    /** Newest first, unless days ahead are asked for */
    order?: "newest" | "oldest";
    /** How many to a page, 100 at most */
    limit?: number;
    /** `page.next` of the page before */
    cursor?: string;
  }): Promise<Answer<Match[]>>;
  /**
   * What is on now. Matches being played, what comes next, and what ended in the last six hours. `scores` has the match on stage at the television events of the PDC: sets, legs, points left, averages and 180s, and from Hobby on the leg on the board with every dart (`leg`). Other events have results only. The result itself is in `just_finished` a minute or some after the last dart. While somebody plays, ask every ten seconds at most. Pro and Business have every dart without asking, over `wss://live.calendarts.com`; a webhook for `match.finished` tells you of results.
   *
   * GET /v1/live
   */
  getLive(): Promise<Answer<{
    scores: LiveScore[];
    on: Match[];
    next: Match[];
    just_finished: Match[];
    checked_at: string;
  }>>;
  /**
   * One match. The result with both averages, the score of each set, what was at stake, and how many independent sources agree on it.
   *
   * GET /v1/matches/{match}
   */
  getMatch(match: string | number): Promise<Answer<{
    id: number;
    /** `live`: being played, by the schedule or because a source says so */
    status: "scheduled" | "live" | "result" | "cancelled" | "postponed" | "walkover";
    /** ISO 8601 in UTC. For events before about 2018 often only the day is right */
    starts_at: unknown;
    event: EventBrief;
    round: unknown;
    board: unknown;
    format: Format;
    /** Always two, always in the same order as in every other answer about this match */
    sides: [Side, Side];
    /** The side that won: 1 or 2 */
    winner: 1 | 2 | null;
    /** What we have of the throws. Look here before you ask for them */
    has: {
      /** Whether /legs and /visits have something */
      legs: boolean;
      /** Whether the single darts are in it */
      darts: boolean;
    };
    url: unknown;
    venue: unknown;
    city: unknown;
    /** Legs of each set, side 1 first */
    sets: [number, number][] | null;
    stats: MatchStats | null;
    /** Pounds */
    loser_gets: number | null;
    /** Independent sources that have this result, and that have another one */
    sources: {
      agree: number;
      differ: number;
    };
  }>>;
  /**
   * Leg by leg. Who began and who won each leg, in how many darts, with which checkout, and what the loser missed.
   *
   * GET /v1/matches/{match}/legs
   */
  getMatchLegs(match: string | number): Promise<Answer<Leg[]>>;
  /**
   * Every visit, every dart. The whole match as it was thrown. `darts` are the single darts where a source has them: `T20`, `D16`, `5`, `25`, `Bull`, `Miss`, `Bounce-out`. After a bust they are often not recorded. Not every match has throws: `has` says so in every list, and `throws=true` leaves the others out.
   *
   * GET /v1/matches/{match}/visits
   */
  getMatchVisits(match: string | number, options?: {
    /** Only this set */
    set?: number;
  }): Promise<Answer<{
    set: number;
    leg: number;
    /** Nearly always 501 */
    start: number;
    winner: 1 | 2 | null;
    visits: {
      side: 1 | 2;
      before: number;
      score: number;
      left: number;
      darts_used: number;
      bust: boolean;
      darts: string[] | null;
      /** Darts thrown at a double in this visit */
      at_double: number | null;
    }[];
  }[]>>;
  /**
   * Win chance through the match. The chance of side 1 before the first dart and after every leg, and the legs that turned the match. Worked out from the format, who throws first, and how strong both are. `basis=rating` takes our form rating of today, so for an old match it knows more than anybody did then; `basis=even` treats both as equal and shows only what the score meant.
   *
   * GET /v1/matches/{match}/win-chance
   */
  getMatchChances(match: string | number, options?: {
    basis?: "rating" | "even";
  }): Promise<Answer<{
    match: Match;
    /** `even` also when a player has too few matches for a rating */
    basis: "rating" | "even";
    before: unknown;
    legs: {
      set: number;
      leg: number;
      winner: 1 | 2;
      /** Of side 1 after this leg */
      chance: number;
      /** What the leg changed */
      swing: number;
    }[];
    turning_points: {
      set: number;
      leg: number;
      swing: number;
      for_side: 1 | 2;
    }[];
  }>>;
  /**
   * Before the match. All one needs for a preview in one answer: who is favourite and by how much, the likely scores, form, earlier meetings, averages, and what a win would do to the world ranking. For a match that is over it shows form and meetings as they were then.
   *
   * GET /v1/matches/{match}/preview
   */
  getMatchPreview(match: string | number): Promise<Answer<{
    match: Match;
    /** null when one of them has too few matches */
    forecast: Forecast | null;
    form: [FormLine, FormLine];
    meetings: Meetings;
    /** While a ranking event runs */
    at_stake: [{
      rank_now: number;
      rank_official: number;
      rank_after_win: number | null;
      won_so_far: number;
    } | null, {
      rank_now: number;
      rank_official: number;
      rank_after_win: number | null;
      won_so_far: number;
    } | null];
  }>>;
  /**
   * Odds. One consensus of the prices we have seen, the margin taken out: at first sight, latest before the start, and how it moved. Also over and under for 180s, sets and the highest checkout. We do not say whose prices they are. Kept since 24 December 2026. For information, not advice.
   *
   * GET /v1/matches/{match}/odds
   */
  getMatchOdds(match: string | number): Promise<Answer<{
    match: Match;
    first_seen: Price | null;
    latest: Price | null;
    moves: {
      at: string;
      /** Of side 1 */
      chance: number;
    }[];
    /** Decimal odds */
    totals: {
      what: "maximums" | "sets" | "legs" | "highest_checkout";
      line: number;
      over: number;
      under: number;
      at: string;
    }[];
  }>>;
  /**
   * List and search players. About twenty thousand professionals, past and present, the best earners first. Players who are known only from leagues are private people and not in it.
   *
   * GET /v1/players
   */
  listPlayers(options?: {
    /** Part of the name or nickname */
    q?: string;
    /** `NL`, `GB-ENG` */
    country?: string;
    /** Only those with a Tour Card of the PDC, or only those without */
    tour_card?: "true" | "false" | boolean;
    left_handed?: "true" | "false" | boolean;
    /** With `q` the closest name comes first */
    sort?: "prize_money" | "name";
    /** How many to a page, 100 at most */
    limit?: number;
    /** `page.next` of the page before */
    cursor?: string;
  }): Promise<Answer<ListedPlayer[]>>;
  /**
   * One player. Who it is and where they stand: next match, nickname, walk-on song, darts, Tour Card years, places in all rankings, titles, nine-darters, form. The birthday of anybody under 18 is left out.
   *
   * GET /v1/players/{player}
   */
  getPlayer(player: string | number): Promise<Answer<{
    id: number;
    name: string;
    /** ISO 3166, with GB-ENG, GB-SCT, GB-WLS and GB-NIR, because they play for themselves */
    country: unknown;
    /** The page on calendarts.com */
    url: string;
    /** The one being played, or the next one. null: none is known yet */
    next_match: Match | null;
    nickname: unknown;
    country_name: unknown;
    born_on: unknown;
    born_in: unknown;
    lives_in: unknown;
    walk_on_song: unknown;
    darts: {
      make: unknown;
      grams: number | null;
    };
    left_handed: unknown;
    playing_since: number | null;
    tour_card: {
      holds: unknown;
      /** Known from 2019 on */
      years: number[];
    };
    /** Pounds */
    career_prize_money: number | null;
    titles: {
      /** Counted by the PDC, senior tour */
      all: number | null;
      majors: number | null;
    };
    /** Counted by the PDC, all categories */
    nine_darters: number | null;
    rankings: {
      ranking: string;
      name: string;
      place: number;
      of: number;
      /** Pounds or points, see `unit` */
      value: number | null;
      unit: "pounds" | "points";
    }[];
    /** While a ranking event runs */
    live_world_ranking: number | null;
    form_rating: {
      rating: number;
      change_in_a_year: number;
      matches: number;
    } | null;
    /** All professional events */
    career: Figures | null;
    season: {
      matches: number;
      wins: number;
      losses: number;
      /** Wins of all decided matches, from 0 to 1 */
      win_rate: number | null;
      /** Everything below covers only these matches, and is null when there are none */
      matches_with_throws: number;
      average: unknown;
      first_nine_average: unknown;
      legs: number | null;
      /** Legs won, from 0 to 1 */
      leg_win_rate: number | null;
      /** Legs won when throwing first, from 0 to 1 */
      hold_rate: number | null;
      /** Legs won when throwing second, from 0 to 1 */
      break_rate: number | null;
      darts: number | null;
      maximums: number | null;
      maximums_per_leg: unknown;
      /** 140 to 179 */
      visits_140: number | null;
      /** 100 to 139 */
      visits_100: number | null;
      checkouts: number | null;
      highest_checkout: number | null;
      /** In a leg won from 501 */
      fewest_darts: number | null;
      year: number;
    } | null;
    /** Numbers of others, to join data */
    ids: {
      pdc: number | null;
      wikidata: unknown;
    };
    links: string[];
  }>>;
  /**
   * Figures by year. Results, averages, first nine, holds and breaks, 180s and checkouts for every calendar year, and all years together. Professional and amateur events are never added up.
   *
   * GET /v1/players/{player}/stats
   */
  getPlayerStats(player: string | number, options?: {
    /** Only this year */
    year?: number;
  }): Promise<Answer<{
    player: Player;
    years: {
      matches: number;
      wins: number;
      losses: number;
      /** Wins of all decided matches, from 0 to 1 */
      win_rate: number | null;
      /** Everything below covers only these matches, and is null when there are none */
      matches_with_throws: number;
      average: unknown;
      first_nine_average: unknown;
      legs: number | null;
      /** Legs won, from 0 to 1 */
      leg_win_rate: number | null;
      /** Legs won when throwing first, from 0 to 1 */
      hold_rate: number | null;
      /** Legs won when throwing second, from 0 to 1 */
      break_rate: number | null;
      darts: number | null;
      maximums: number | null;
      maximums_per_leg: unknown;
      /** 140 to 179 */
      visits_140: number | null;
      /** 100 to 139 */
      visits_100: number | null;
      checkouts: number | null;
      highest_checkout: number | null;
      /** In a leg won from 501 */
      fewest_darts: number | null;
      year: number;
      /** `pdc`: events of the PDC. `other`: all other professional events. `league`: amateur events. `unknown`: nobody can place the event */
      group: "pdc" | "other" | "league" | "unknown";
      /** Professional or amateur event. null: nobody can say yet */
      level: "pro" | "amateur" | null;
    }[];
    /** All professional years together */
    professional: Figures | null;
    amateur: Figures | null;
  }>>;
  /**
   * Form. The last professional matches, the run a player is on, how the average moves, and where our form rating has them. The rating comes from results alone and checks its own forecasts, see /rankings/form.
   *
   * GET /v1/players/{player}/form
   */
  getPlayerForm(player: string | number, options?: {
    /** How many matches */
    last?: number;
  }): Promise<Answer<{
    player: Player;
    matches: Match[];
    won: number;
    lost: number;
    run: {
      of: "wins" | "losses";
      /** Not more than `last` */
      length: number;
    } | null;
    /** Mean of the match averages */
    average: unknown;
    /** The same for as many matches before these */
    average_before: unknown;
    rating: unknown;
    rating_place: number | null;
    rating_change_in_a_year: unknown;
  }>>;
  /**
   * Doubles. How often each double is tried and hit, beside all professionals together. A dart counts as thrown at a double when the player could have won the leg with it there, wherever it landed. Only from matches with single darts.
   *
   * GET /v1/players/{player}/doubles
   */
  getPlayerDoubles(player: string | number): Promise<Answer<{
    player: Player;
    thrown: number;
    hit: number;
    /** Hit, from 0 to 1 */
    rate: number | null;
    /** Hit by all professionals, from 0 to 1 */
    tour_rate: number | null;
    /** Best rate among doubles tried at least 30 times */
    best: unknown;
    doubles: {
      double: string;
      thrown: number;
      hit: number;
      /** Hit, from 0 to 1 */
      rate: number | null;
      /** Hit by all professionals, from 0 to 1 */
      tour_rate: number | null;
      /** Of all darts at doubles, from 0 to 1 */
      chosen: number | null;
    }[];
  }>>;
  /**
   * Checkouts by score. What happens when this player stands on 2 to 170: how many visits began there and how many ended the leg. In ranges, and score by score.
   *
   * GET /v1/players/{player}/checkouts
   */
  getPlayerCheckouts(player: string | number, options?: {
    /** How many matches back, 300 at most */
    last?: number;
  }): Promise<Answer<{
    player: Player;
    /** The matches it is counted from: the last professional ones whose throws are known */
    counted: {
      matches: number;
      legs: number;
      from: unknown;
      to: unknown;
    };
    ranges: {
      from: number;
      to: number;
      visits: number;
      finished: number;
      /** Finished, from 0 to 1 */
      rate: number | null;
    }[];
    scores: {
      left: number;
      visits: number;
      finished: number;
      /** Finished, from 0 to 1 */
      rate: number | null;
    }[];
  }>>;
  /**
   * Where the darts land. Every bed of the board with how many darts of the last matches hit it, ready for a heat map, and how the visits score. Beds: `T20`, `D16`, `5`, `25`, `Bull`, `Miss`.
   *
   * GET /v1/players/{player}/board
   */
  getPlayerBoard(player: string | number, options?: {
    /** How many matches back, 300 at most */
    last?: number;
  }): Promise<Answer<{
    player: Player;
    /** The matches it is counted from: the last professional ones whose throws are known */
    counted: {
      matches: number;
      legs: number;
      from: unknown;
      to: unknown;
    };
    average: unknown;
    first_nine_average: unknown;
    visits: {
      score: string;
      visits: number;
      /** Of all visits, from 0 to 1 */
      share: number | null;
    }[];
    busts: number;
    /** Single darts we have */
    darts: number;
    /** Darts in any treble, from 0 to 1 */
    treble_rate: number | null;
    /** Darts in treble 20, from 0 to 1 */
    treble_20_rate: number | null;
    beds: {
      bed: string;
      darts: number;
      /** Of all single darts, from 0 to 1 */
      share: number | null;
    }[];
  }>>;
  /**
   * Titles. Every event of the PDC this player won, newest first, and the PDC's own count by category, nine-darters among them. Its category "Senior PDC Titles" is the sum of Premier, World Series and ProTour.
   *
   * GET /v1/players/{player}/titles
   */
  getPlayerTitles(player: string | number): Promise<Answer<{
    player: Player;
    titles: EventBrief[];
    by_category: {
      category: string;
      titles: number;
      nine_darters: number;
    }[];
  }>>;
  /**
   * Ranking history. The place in each official list on every day we have it. We keep them since 24 December 2026, older ones are not published anywhere.
   *
   * GET /v1/players/{player}/rankings
   */
  getPlayerRankings(player: string | number, options?: {
    ranking?: "world" | "pro-tour" | "players-championship" | "european-tour" | "world-series" | "premier-league" | "womens-series" | "challenge-tour" | "development-tour";
  }): Promise<Answer<{
    player: Player;
    ranking: string;
    unit: "pounds" | "points";
    history: {
      day: string;
      place: number;
      value: number | null;
    }[];
  }>>;
  /**
   * Most frequent opponents. Whom this player met most often in events of the PDC, and how it went.
   *
   * GET /v1/players/{player}/rivals
   */
  getPlayerRivals(player: string | number): Promise<Answer<{
    player: Player;
    rivals: {
      player: Player;
      played: number;
      won: number;
      lost: number;
      /** In the league of the Premier League and in groups */
      drawn: number;
      last_met: unknown;
    }[];
  }>>;
  /**
   * Free photos. Freely licensed photos from Wikimedia Commons with author and licence. You may use them when you name both. Official photos belong to the PDC and are not part of the API.
   *
   * GET /v1/players/{player}/media
   */
  getPlayerMedia(player: string | number): Promise<Answer<{
    file: unknown;
    /** The page of the file on Wikimedia Commons, where it can be downloaded */
    page: unknown;
    width: number | null;
    height: number | null;
    author: unknown;
    license: unknown;
    license_url: unknown;
    credit_needed: boolean;
  }[]>>;
  /**
   * Head-to-head. Two players side by side: every professional match they played against each other, form, ranking, averages, and who would win today over eleven legs.
   *
   * GET /v1/head-to-head/{player}/{opponent}
   */
  getHeadToHead(player: string | number, opponent: string | number): Promise<Answer<{
    sides: [FormLine, FormLine];
    meetings: Meetings;
    /** All scores of these matches added up */
    legs_or_sets: [number, number];
    /** Mean of their averages against each other */
    averages: [unknown, unknown];
    /** Best of 11 legs */
    today: Forecast | null;
    matches: Match[];
  }>>;
  /**
   * Predict any match. Two players and a format: the chance of each, the likely final scores and the expected length. Works for pairings that were never played. Both need 30 professional matches in our ratings and one in the last two years.
   *
   * GET /v1/predict
   */
  predict(options: {
    /** A player: the number, the address on calendarts.com, or the name: `1`, `luke-littler` */
    player: string | number;
    /** A player: the number, the address on calendarts.com, or the name: `1`, `luke-littler` */
    opponent: string | number;
    /** An odd number of legs or sets */
    best_of?: number;
    /** Sets are best of five legs */
    unit?: "legs" | "sets";
  }): Promise<Answer<{
    sides: [Player, Player];
    best_of: number;
    unit: "legs" | "sets";
    /** null: not enough matches to say */
    forecast: Forecast | null;
  }>>;
  /**
   * The rankings. What each official list counts, and what it decides.
   *
   * GET /v1/rankings
   */
  listRankings(): Promise<Answer<{
    ranking: string;
    name: string;
    unit: "pounds" | "points";
    about: string;
    /** What the list is for */
    decides: string;
  }[]>>;
  /**
   * Live world ranking. The world ranking as it would be if the running big event ended now: its prize money counted in, that of two years ago taken out. New after every match. Between ranking events it is the official list, and `event` is null.
   *
   * GET /v1/rankings/live
   */
  getLiveRanking(options?: {
    /** How many to a page, 100 at most */
    limit?: number;
    /** `page.next` of the page before */
    cursor?: string;
  }): Promise<Answer<{
    event: EventBrief | null;
    /** The edition whose money drops out */
    replaces: EventBrief | null;
    official_from: unknown;
    places: {
      place: number;
      player: Player;
      /** Pounds or points, see `unit` */
      value: number;
      official_place: number;
      /** Pounds */
      official_value: number;
      /** Pounds at the running event, for certain */
      won: number;
      /** Pounds of two years ago */
      drops: number;
      still_in: boolean;
    }[];
  }>>;
  /**
   * Form rating. Who is best right now, whatever they earned. One number per player from every professional result since 1992, moved after each match by how many legs more or less than expected were won. `beats_top_32` is the chance to beat an average player of the top 32 over eleven legs. In `meta` stands how often its forecasts were right.
   *
   * GET /v1/rankings/form
   */
  getFormRanking(options?: {
    /** How many to a page, 100 at most */
    limit?: number;
    /** `page.next` of the page before */
    cursor?: string;
  }): Promise<Answer<{
    place: number;
    player: Player;
    rating: number;
    change_in_a_year: number;
    /** Chance to beat a top 32 player, from 0 to 1 */
    beats_top_32: number | null;
    matches: number;
    world_ranking: number | null;
  }[]>>;
  /**
   * Tour Card race. Who keeps the licence to play on the tour if the season ended now. The first 64 of the world ranking are safe; a card in its first year stays anyway; the others have to go to Q-School. Live while a ranking event runs.
   *
   * GET /v1/rankings/tour-cards
   */
  getTourCardRace(): Promise<Answer<{
    cut: {
      place: 64;
      /** Pounds */
      money: number | null;
      /** Pounds */
      first_out: number | null;
    };
    players: {
      place: number;
      player: Player;
      /** Pounds */
      money: number;
      /** `second-year`: below the cut, but the card is valid for another year */
      state: "safe" | "second-year" | "out";
      /** Pounds above the first who is out, or below the last who is safe */
      to_the_cut: number;
    }[];
  }>>;
  /**
   * Who would qualify. The field of a big event if the rankings decided it today, and the next six who miss out.
   *
   * GET /v1/rankings/qualification/{event}
   */
  getQualification(event: "world-matchplay" | "world-grand-prix" | "world-championship" | "european-championship"): Promise<Answer<{
    event: string;
    name: string;
    rule: string;
    inside: {
      player: Player;
      /** By the world ranking, or by the ranking of the tour */
      by: "world" | "tour";
    }[];
    next: {
      player: Player;
    }[];
  }>>;
  /**
   * One ranking. The newest official list of the PDC, or the one of an earlier day. We keep every list since 24 December 2026.
   *
   * GET /v1/rankings/{ranking}
   */
  getRanking(ranking: "world" | "pro-tour" | "players-championship" | "european-tour" | "world-series" | "premier-league" | "womens-series" | "challenge-tour" | "development-tour", options?: {
    /** As it was on this day */
    date?: string;
    /** How many to a page, 100 at most */
    limit?: number;
    /** `page.next` of the page before */
    cursor?: string;
  }): Promise<Answer<{
    ranking: string;
    name: string;
    unit: "pounds" | "points";
    about: string;
    /** What the list is for */
    decides: string;
    day: string;
    places: {
      place: number;
      player: Player;
      /** Pounds or points, see `unit` */
      value: number;
    }[];
  }>>;
  /**
   * Leaderboards. The best of a year, or of all years, by one of eleven measures. Events of the PDC. Measures from throws count only matches whose throws we have; `matches` says how many that are.
   *
   * GET /v1/leaderboards/{measure}
   */
  getLeaderboard(measure: "average" | "first-nine" | "maximums-per-leg" | "maximums" | "hold-rate" | "break-rate" | "highest-checkout" | "fewest-darts" | "win-rate" | "wins" | "matches", options?: {
    /** All years without it */
    year?: number;
    /** Leaves out whoever played less */
    min_matches?: number;
    /** `true`: only holders of a Tour Card of today. Without it players of the women's, youth and second tours stand in the list too */
    tour_card?: "true" | "false" | boolean;
    /** `NL`, `GB-ENG` */
    country?: string;
    /** How many to a page, 100 at most */
    limit?: number;
    /** `page.next` of the page before */
    cursor?: string;
  }): Promise<Answer<{
    measure: string;
    name: string;
    unit: "points" | "share" | "count" | "per leg" | "darts";
    year: number | null;
    places: {
      place: number;
      player: Player;
      value: number;
      matches: number;
    }[];
  }>>;
  /**
   * Best on a double. Who hits this double most often, of all professionals who tried it at least 40 times. All years together.
   *
   * GET /v1/leaderboards/doubles/{double}
   */
  getDoublesLeaderboard(double: "bull" | number, options?: {
    min_thrown?: number;
    /** How many to a page, 100 at most */
    limit?: number;
    /** `page.next` of the page before */
    cursor?: string;
  }): Promise<Answer<{
    place: number;
    player: Player;
    thrown: number;
    hit: number;
    /** Hit, from 0 to 1 */
    rate: number | null;
  }[]>>;
  /**
   * Records. `nine-darters`: Every perfect leg whose throws we have, newest first. `checkouts-of-170`: Every time the highest finish was hit, as far as we have the throws, newest first. `averages`: The sixty best, in matches of six won legs or three won sets at least. `most-maximums`: The forty best of one player in one match.
   *
   * GET /v1/records/{record}
   */
  getRecords(record: "nine-darters" | "checkouts-of-170" | "averages" | "most-maximums", options?: {
    /** Only those of this player: number, address or name */
    player?: string | number;
    /** Only those of this year */
    year?: number;
    /** How many to a page, 100 at most */
    limit?: number;
    /** `page.next` of the page before */
    cursor?: string;
  }): Promise<Answer<{
    player: Player;
    /** null: not known yet, or a private person */
    against: Player | null;
    event: EventBrief;
    round: unknown;
    at: unknown;
    match: number;
    value: number;
    won: unknown;
  }[]>>;
  /**
   * Careers. The forty players with the most titles and the forty with the most nine-darters, as the PDC counts them.
   *
   * GET /v1/records/careers
   */
  getCareerRecords(options?: {
    by?: "titles" | "nine-darters";
  }): Promise<Answer<{
    place: number;
    player: Player;
    titles: number;
    majors: number;
    tour_titles: number;
    world_series_titles: number;
    nine_darters: number | null;
    nine_darters_on_tv: number | null;
  }[]>>;
  /**
   * The checkout table. Every score from 2 to 170: the usual way to finish it, and how often professionals and amateurs really do, counted from all throws we have.
   *
   * GET /v1/checkouts
   */
  listCheckouts(): Promise<Answer<Checkout[]>>;
  /**
   * One checkout. How to finish a score, how often it works, and where the first dart of professionals lands.
   *
   * GET /v1/checkouts/{left}
   */
  getCheckout(left: number): Promise<Answer<Checkout>>;
  /**
   * How good is an average?. Where a three-dart average stands among professionals and among league players, for "you throw better than 62% of league players". Every player with at least 600 darts counts once.
   *
   * GET /v1/averages/{average}
   */
  compareAverage(average: number): Promise<Answer<{
    average: number;
    /** Professionals below it, from 0 to 1 */
    better_than_professionals: number | null;
    /** League players below it, from 0 to 1 */
    better_than_league_players: number | null;
    professionals: number;
    league_players: number;
    /** How many players have which average, in steps of one */
    spread: {
      professionals: {
        from: number;
        players: number;
      }[];
      league_players: {
        from: number;
        players: number;
      }[];
    };
  }>>;
  /**
   * Countries. Every nation with professionals: how many, how many hold a Tour Card or stand in the top 64, and the best one. Codes are ISO 3166; England, Scotland, Wales and Northern Ireland play for themselves.
   *
   * GET /v1/countries
   */
  listCountries(): Promise<Answer<{
    country: string;
    name: unknown;
    /** With a Tour Card or £20,000 of prize money */
    players: number;
    tour_cards: number;
    in_top_64: number;
    /** Highest in the world ranking, or with the most prize money */
    best: Player | null;
  }[]>>;
  /**
   * Under pressure. How a player does when it is close: matches that went to the last leg or set, comebacks from three or more legs behind and leads of three lost, wins without losing a leg or set, and the same against them. All professional matches with a score; comebacks only from matches in legs whose legs we know one by one.
   *
   * GET /v1/players/{player}/clutch
   */
  getPlayerClutch(player: string | number, options?: {
    /** Only this year */
    year?: number;
  }): Promise<Answer<{
    player: Player;
    matches: number;
    wins: number;
    /** Matches won, from 0 to 1 */
    win_rate: number | null;
    /** The last leg or set decided */
    deciders: {
      played: number;
      won: number;
      /** Deciders won, from 0 to 1 */
      rate: number | null;
      in_sets: {
        played: number;
        won: number;
      };
    };
    /** Won to nothing, in matches of three or more to win */
    without_loss: number;
    /** Lost to nothing */
    without_win: number;
    comebacks: {
      /** Matches in legs that are known leg by leg */
      matches: number;
      from_three_behind: number;
      lost_from_three_ahead: number;
      biggest: {
        match: Match;
        behind_by: number;
      } | null;
    };
    last_deciders: Match[];
  }>>;
  /**
   * Compare players. Two to six players side by side in one answer: ranking, prize money, form, titles, nine-darters, and the figures of this season and of the whole career. For two of them and their meetings see /head-to-head.
   *
   * GET /v1/compare
   */
  comparePlayers(options: {
    /** Names, numbers or addresses, with commas between them: `luke-littler,luke-humphries,gerwyn-price` */
    players: string | string[];
  }): Promise<Answer<{
    player: Player;
    /** Newest first: `WWLWW` */
    last_ten: string;
    rank: number | null;
    /** Pounds in the world ranking */
    prize_money: number | null;
    /** Our form rating, see /rankings/form */
    rating: unknown;
    season_average: unknown;
    career_average: unknown;
    /** Events of the PDC won, on every tour and every night of the Premier League */
    titles: number;
    season: number;
    born_on: unknown;
    tour_card: unknown;
    /** Pounds */
    career_prize_money: number | null;
    /** Senior tour */
    titles_counted_by_pdc: number | null;
    nine_darters: number | null;
    this_season: Figures | null;
    career: Figures | null;
  }[]>>;
  /**
   * Walk-on songs. What is played when a player walks on, for everybody of the tour whose song we know, the best earners first.
   *
   * GET /v1/walk-on-songs
   */
  listWalkOnSongs(options?: {
    /** Part of the song, the artist or the name of the player */
    q?: string;
    country?: string;
    /** How many to a page, 100 at most */
    limit?: number;
    /** `page.next` of the page before */
    cursor?: string;
  }): Promise<Answer<{
    player: Player;
    nickname: unknown;
    song: string;
  }[]>>;
  /**
   * On this day. What happened on a day of the year: big finals of the PDC, nine-darters whose throws we have, and birthdays of players. Something to post every morning. Birthdays of anybody under 18 are left out.
   *
   * GET /v1/on-this-day
   */
  getOnThisDay(options?: {
    /** Month and day: `01-03`. Without it today in London */
    day?: string;
  }): Promise<Answer<{
    day: string;
    /** Newest first */
    finals: Match[];
    nine_darters: {
      player: Player;
      /** null: not known yet, or a private person */
      against: Player | null;
      event: EventBrief;
      round: unknown;
      at: unknown;
      match: number;
      value: number;
      won: unknown;
    }[];
    /** The best earners first */
    birthdays: {
      player: Player;
      born_on: string;
      /** This year */
      turns: number;
    }[];
  }>>;
  /**
   * A year in numbers. One year of the PDC on one page: who won the big events, who won most, the best averages, most 180s and wins, and every nine-darter whose throws we have.
   *
   * GET /v1/seasons/{year}
   */
  getSeason(year: number): Promise<Answer<{
    year: number;
    /** The year is not over */
    so_far: boolean;
    matches: number;
    events: number;
    /** Of senior events */
    different_winners: number;
    /** Majors and World Series, in the order of the year */
    big_events: {
      event: EventBrief;
      /** null: not known yet, or a private person */
      winner: Player | null;
    }[];
    /** Senior events: majors, Premier League nights, World Series, European Tour, Players Championship */
    most_titles: {
      place: number;
      player: Player;
      value: number;
    }[];
    /** Over the year, from the throws, with 150 legs at least */
    best_averages: {
      place: number;
      player: Player;
      value: number;
    }[];
    /** 180s in matches whose throws we have */
    most_maximums: {
      place: number;
      player: Player;
      value: number;
    }[];
    most_wins: {
      place: number;
      player: Player;
      value: number;
    }[];
    nine_darters: {
      player: Player;
      /** null: not known yet, or a private person */
      against: Player | null;
      event: EventBrief;
      round: unknown;
      at: unknown;
      match: number;
      value: number;
      won: unknown;
    }[];
  }>>;
  /**
   * The words of darts. What checkout, bogey number, Tour Card or madhouse mean, in plain English. For tooltips, for newcomers, and for programs that have to explain darts.
   *
   * GET /v1/glossary
   */
  getGlossary(options?: {
    /** Part of a word or its meaning */
    q?: string;
  }): Promise<Answer<{
    term: string;
    also: unknown;
    means: string;
    topic: string;
    url: string;
  }[]>>;
  /**
   * Search. Players, events and series by words of their name, events also by year, venue and city: `littler`, `uk open 2025`, `alexandra palace`. The quickest way from a name to a number.
   *
   * GET /v1/search
   */
  search(options: {
    /** Part of a name */
    q: string;
    /** How many of each */
    limit?: number;
  }): Promise<Answer<{
    players: Player[];
    events: EventBrief[];
    series: {
      series: string;
      name: string;
    }[];
  }>>;
  /**
   * What changed. Everything that happened, in the order we noticed it, for thirty days. Remember `page.next` and ask with it again: you get only what is new, and nothing twice. The same comes by webhook. Kinds: `match.scheduled` (Both players of a match ahead are known, or one of them changed), `match.moved` (A match ahead has another starting time), `match.started` (A match has begun, by the schedule or because the source says so), `match.finished` (A match has its result), `match.corrected` (The result of a finished match changed), `match.cancelled` (A match will not be played), `match.nine_darter` (Somebody won a leg with nine darts. Comes with the throws, some time after the result), `event.finished` (An event has a winner), `ranking.updated` (The PDC published a new list).
   *
   * GET /v1/changes
   */
  listChanges(options?: {
    /** Only this kind */
    kind?: "match.scheduled" | "match.moved" | "match.started" | "match.finished" | "match.corrected" | "match.cancelled" | "match.nine_darter" | "event.finished" | "ranking.updated";
    /** A moment, for the first call: 2026-12-27T18:00:00Z. Without it the last 24 hours */
    since?: string;
    /** `page.next` of the last answer. It is always there */
    cursor?: string;
    limit?: number;
  }): Promise<Answer<Change[]>>;
  /**
   * What we have. Year by year how many events and matches there are, and for how many of them averages, visits and single darts are known. The archive is still being filled, so these numbers grow; each year is counted once a week. Leagues and clubs are not in it.
   *
   * GET /v1/coverage
   */
  getCoverage(): Promise<Answer<{
    matches: number;
    matches_with_throws: number;
    /** When we last asked for new results */
    results_checked_at: unknown;
    years: {
      year: number;
      level: "pro" | "amateur" | null;
      events: number;
      matches: number;
      with_averages: number;
      with_throws: number;
      with_single_darts: number;
    }[];
  }>>;
  /**
   * Your use. Your plan, and how much of this month is used. Asking counts as a request too.
   *
   * GET /v1/usage
   */
  getUsage(): Promise<Answer<{
    plan: string;
    /** True: all endpoints are open to every plan for now */
    everything_free: boolean;
    month: {
      used: number;
      limit: number;
      left: number;
      resets_at: string;
    };
    per_minute: number;
    /** The last 14 days */
    days: {
      day: string;
      requests: number;
    }[];
  }>>;
  /**
   * Plans. What the plans cost and allow. Prices are in US dollars, without the tax of your country. All plans reach back to 1992. Needs no key.
   *
   * GET /v1/plans
   */
  listPlans(): Promise<Answer<{
    plan: string;
    title: string;
    requests_per_minute: number;
    requests_per_month: number;
    keys: number;
    webhooks: number;
    /** How many of the endpoints it opens */
    endpoints: number;
    usd_per_month: number;
    usd_per_year: number;
    can_be_bought: boolean;
  }[]>>;
  /**
   * Your webhooks. All addresses we call for you, and how it goes.
   *
   * GET /v1/webhooks
   */
  listWebhooks(): Promise<Answer<Webhook[]>>;
  /**
   * Add a webhook. An address of yours that we call within about a minute after something changed. The answer has the secret, and it is shown only this once. We send a POST with JSON: `{"id": 812, "kind": "match.finished", "at": "…", "match_id": 856, "event_id": 229, "data": {…}}`. Answer with any 2xx within five seconds. Otherwise we try again, more and more seldom, for three days. Every call is signed as standardwebhooks.com says, so a library of your language can check it: the header `webhook-signature` is `v1,` and the base64 HMAC-SHA256 of `webhook-id`, `webhook-timestamp` and the raw body, joined by dots, with your secret (the part after `whsec_`, base64) as the key. A call that comes twice has the same `webhook-id`.
   *
   * POST /v1/webhooks
   */
  createWebhook(options: {
    /** An https address on the public internet */
    url: string;
    /** What you want to hear about */
    kinds?: ("match.scheduled" | "match.moved" | "match.started" | "match.finished" | "match.corrected" | "match.cancelled" | "match.nine_darter" | "event.finished" | "ranking.updated")[];
  }): Promise<Answer<{
    id: number;
    url: string;
    kinds: ("match.scheduled" | "match.moved" | "match.started" | "match.finished" | "match.corrected" | "match.cancelled" | "match.nine_darter" | "event.finished" | "ranking.updated")[];
    /** After three days without a single good answer we stop calling. Delete it and make it again to go on */
    paused: boolean;
    /** What your server answered last. 0: it did not */
    last_status: number | null;
    last_called_at: unknown;
    /** Failed calls in a row */
    failures: number;
    created_at: string;
    secret: string;
  }>>;
  /**
   * Delete a webhook. We stop calling at once.
   *
   * DELETE /v1/webhooks/{id}
   */
  deleteWebhook(id: number): Promise<Answer<{
    deleted: number;
  }>>;
  /**
   * Try a webhook. We call it now, with a made-up message of the kind `test`, and tell you what your server answered.
   *
   * POST /v1/webhooks/{id}/test
   */
  testWebhook(id: number): Promise<Answer<{
    /** 0: no answer */
    status: number;
    problem: unknown;
  }>>;
}
export type Listed = 'listEvents' | 'listEventMatches' | 'listVenues' | 'listMatches' | 'listPlayers' | 'getLiveRanking' | 'getFormRanking' | 'getRanking' | 'getLeaderboard' | 'getDoublesLeaderboard' | 'getRecords' | 'listWalkOnSongs' | 'listChanges';
export default Calendarts;

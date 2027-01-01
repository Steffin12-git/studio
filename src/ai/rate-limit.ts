import { MAX_PER_DAY, MAX_PER_MINUTE, MAX_TOTAL_PER_DAY } from './chat-limits';

const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;

// Kept in memory, so each server instance counts separately and a restart
// clears the counts. This stops casual abuse; a hard limit needs a shared store
// or a Vercel Firewall rule. Never grows past MAX_TOTAL_PER_DAY entries.
let accepted: { visitor: string; time: number }[] = [];

/** Counts the request and returns true, or returns false if over a limit. */
export function allowRequest(visitor: string, now = Date.now()): boolean {
  accepted = accepted.filter((request) => now - request.time < DAY);
  const own = accepted.filter((request) => request.visitor === visitor);
  const lastMinute = own.filter((request) => now - request.time < MINUTE);

  if (
    accepted.length >= MAX_TOTAL_PER_DAY ||
    own.length >= MAX_PER_DAY ||
    lastMinute.length >= MAX_PER_MINUTE
  ) {
    return false;
  }

  accepted.push({ visitor, time: now });
  return true;
}

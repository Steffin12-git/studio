// Limits for the portfolio chatbot, shared by the chat window and the server.

/** Longest question a visitor can send, in characters. */
export const MAX_QUERY_LENGTH = 500;
/** How many earlier messages are sent to the model. */
export const MAX_HISTORY_MESSAGES = 10;
/** Longer history messages are cut to this many characters. */
export const MAX_HISTORY_MESSAGE_LENGTH = 2000;

export const MAX_PER_MINUTE = 5;
export const MAX_PER_DAY = 30;
/** Daily limit for all visitors together. */
export const MAX_TOTAL_PER_DAY = 200;

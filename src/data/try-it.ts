export const tryItSection = {
  label: "Try it",
  heading: "Don't just read about it.",
};

/**
 * Text for the IdempotencyDemo island. The demo is illustrative. Its "On" mode follows LedgerLine's behavior:
 * 409 while the first request is processing, and the original response after it has finished.
 */
export const demoText = {
  title: "The duplicate payment problem",
  subtitle: "Illustrative simulation. Not connected to LedgerLine.",
  hint: "Try sending 10 without idempotency, then switch it on.",
  empty: "Empty. Press Send requests.",
  rejected: "✕ 409 · key in use",
  summary: (n: number) =>
    `1 payment · ${n} ${n === 1 ? "duplicate" : "duplicates"} rejected (409 key in use) · no double charge`,
  retry: "Retry after completion",
  replayed: "↺ original response replayed",
  explanation: {
    without: "Nothing links the requests, so every one creates its own payment and its own charge.",
    with: "In-flight duplicates are rejected with 409; retries after completion get the original response.",
  },
};

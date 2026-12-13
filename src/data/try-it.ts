export const tryItSection = {
  label: "Try it",
  heading: "Don't just read about it.",
};

/** Text for the IdempotencyDemo island. The demo is illustrative and makes no claims about LedgerLine. */
export const demoText = {
  title: "The duplicate payment problem",
  subtitle: "Illustrative simulation. Not connected to LedgerLine.",
  cached: "↺ same key, cached response",
  explanation: {
    without: "Nothing links the requests, so every one creates its own payment and its own charge.",
    with: "All the requests share one key, so only the first creates a payment. Any others get its cached response.",
  },
};

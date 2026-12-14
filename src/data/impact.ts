import { combine, pick, projectMetrics } from "./metrics";
import type { Metric } from "./types";

export interface ImpactItem {
  metric: Metric;
  sourceName: string;
}

/** Verified metrics only. */
export const impact: ImpactItem[] = [
  {
    metric: combine(
      pick("LedgerLine", projectMetrics("ledgerline"), ["600 payments and 0 duplicates"]),
      "duplicate payments · 600 keys × 10 concurrent requests each",
      "0",
    ),
    sourceName: "LedgerLine",
  },
  {
    metric: combine(
      pick("Ops Copilot", projectMetrics("ops-copilot"), ["0.791"]),
      "nDCG@10 · hybrid BM25 + ELSER on 147 synthetic alert–runbook pairs",
    ),
    sourceName: "Ops Copilot",
  },
  {
    metric: combine(
      pick("TravelObligator", projectMetrics("travelobligator"), ["0"]),
      "fabricated places in the factual-safety benchmark",
    ),
    sourceName: "TravelObligator",
  },
];

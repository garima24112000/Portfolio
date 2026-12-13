import { experience } from "./experience";
import { projects } from "./projects";
import type { Metric } from "./types";

export interface ImpactItem {
  metric: Metric;
  sourceName: string;
}

/** Finds existing metrics by value. Fails the build if one is changed or removed, so the strip cannot drift. */
function pick(owner: string, metrics: Metric[] | undefined, values: string[]): Metric[] {
  return values.map((value) => {
    const match = metrics?.find((metric) => metric.value === value);
    if (!match) throw new Error(`impact.ts: "${value}" not found in ${owner}`);
    return match;
  });
}

/** The value comes from the first metric unless given. Value and label may only state facts from the metrics listed. */
function combine(metrics: Metric[], label: string, value = metrics[0].value): Metric {
  return {
    value,
    label,
    source: metrics[0].source,
    verified: metrics.every((metric) => metric.verified),
  };
}

const project = (id: string) => projects.find((item) => item.id === id)?.metrics;
const company = (name: string) => experience.find((item) => item.company === name)?.metrics;

export const impact: ImpactItem[] = [
  {
    metric: combine(
      pick("LedgerLine", project("ledgerline"), ["600 payments and 0 duplicates"]),
      "duplicate payments · 600 keys × 10 concurrent requests each",
      "0",
    ),
    sourceName: "LedgerLine",
  },
  {
    metric: combine(
      pick("ASA", company("Auxiliary Services Association (ASA)"), ["95%", "2,000+"]),
      "less manual reporting effort across 2,000+ SKUs",
    ),
    sourceName: "Stony Brook ASA",
  },
  {
    metric: combine(
      pick("Ops Copilot", project("ops-copilot"), ["0.791", "19.7 ms"]),
      "nDCG@10 hybrid retrieval at 19.7\u00a0ms\u00a0p95",
    ),
    sourceName: "Ops Copilot",
  },
  {
    metric: combine(
      pick("TravelObligator", project("travelobligator"), ["0"]),
      "fabricated places in the factual-safety benchmark",
    ),
    sourceName: "TravelObligator",
  },
];

import { experience } from "./experience";
import { projects } from "./projects";
import type { Metric } from "./types";

/** Finds existing metrics by value. Fails the build if one is changed or removed, so copies cannot drift. */
export function pick(owner: string, metrics: Metric[] | undefined, values: string[]): Metric[] {
  return values.map((value) => {
    const match = metrics?.find((metric) => metric.value === value);
    if (!match) throw new Error(`metrics.ts: "${value}" not found in ${owner}`);
    return match;
  });
}

/** The value comes from the first metric unless given. Value and label may only state facts from the metrics listed. */
export function combine(metrics: Metric[], label: string, value = metrics[0].value): Metric {
  return {
    value,
    label,
    source: metrics[0].source,
    verified: metrics.every((metric) => metric.verified),
  };
}

export const projectMetrics = (id: string) => projects.find((item) => item.id === id)?.metrics;
export const companyMetrics = (name: string) => experience.find((item) => item.company === name)?.metrics;

import { combine, pick, projectMetrics } from "./metrics";
import { projects, type Project } from "./projects";
import type { Metric } from "./types";

export interface DiagramNode {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  note?: string;
  /** Smaller boxes inside this one. */
  parts?: { x: number; y: number; w: number; h: number; title: string }[];
  /** The end of the flow, in mint. */
  result?: boolean;
}

export interface DiagramLayout {
  width: number;
  height: number;
  nodes: DiagramNode[];
  /** Straight arrows: x1, y1, x2, y2. */
  arrows: [number, number, number, number][];
}

export interface CaseStudy {
  /** The hook as a question. Wording supplied by Garima. */
  question: string;
  /** ISO date the case study first went live. */
  published: string;
  results: Metric[];
  resultsNote: string;
  /** Labels may only state facts from the project's `architecture`. */
  diagram: { wide: DiagramLayout; narrow: DiagramLayout };
}

const ledgerline = projectMetrics("ledgerline");
const text = {
  client: { title: "Merchant backend", note: "sends Idempotency-Key" },
  gateway: { title: "gateway-api", note: "payments API" },
  redis: { title: "Redis", note: "rate limits" },
  bank: { title: "mock-bank", note: "fake card processor" },
  kafka: { title: "Kafka", note: "payment events" },
  dispatcher: { title: "webhook-dispatcher", note: "HMAC-signed" },
  merchant: { title: "demo-merchant", note: "verifies signature", result: true },
  retry: { title: "Retry topics" },
  deadLetter: { title: "Dead-letter topic", note: "can be replayed" },
};

/** Keyed by project id. */
export const caseStudies: Record<string, CaseStudy> = {
  ledgerline: {
    question: "What happens when the same payment request arrives ten times at once?",
    published: "2026-12-14",
    results: [
      combine(
        pick("LedgerLine", ledgerline, ["600 payments and 0 duplicates"]),
        "600 keys × 10 concurrent requests each",
        "0 duplicates",
      ),
      combine(pick("LedgerLine", ledgerline, ["231 requests/second"]), "single local run", "231 req/s"),
      combine(
        pick("LedgerLine", ledgerline, ["176 ms", "231 requests/second"]),
        "p99 latency at 231 req/s, single local run",
      ),
      combine(pick("LedgerLine", ledgerline, ["231 requests/second"]), "error rate at 231 req/s, single local run", "0%"),
    ],
    resultsNote:
      "Throughput, latency, and error rate come from a single local run, not from the AWS deployment.",
    diagram: {
      wide: {
        width: 840,
        height: 412,
        nodes: [
          { x: 12, y: 128, w: 168, h: 52, ...text.client },
          { x: 228, y: 24, w: 168, h: 52, ...text.redis },
          { x: 228, y: 128, w: 168, h: 52, ...text.gateway },
          { x: 228, y: 232, w: 168, h: 52, ...text.bank },
          {
            x: 444,
            y: 100,
            w: 168,
            h: 108,
            title: "PostgreSQL",
            parts: [
              { x: 452, y: 132, w: 152, h: 30, title: "Double-entry ledger" },
              { x: 452, y: 170, w: 152, h: 30, title: "Transactional outbox" },
            ],
          },
          { x: 660, y: 128, w: 168, h: 52, ...text.kafka },
          { x: 660, y: 232, w: 168, h: 52, ...text.dispatcher },
          { x: 444, y: 232, w: 168, h: 52, ...text.merchant },
          { x: 660, y: 336, w: 168, h: 52, ...text.retry },
          { x: 444, y: 336, w: 168, h: 52, ...text.deadLetter },
        ],
        arrows: [
          [180, 154, 228, 154],
          [312, 128, 312, 76],
          [312, 180, 312, 232],
          [396, 154, 444, 154],
          [612, 154, 660, 154],
          [744, 180, 744, 232],
          [660, 258, 612, 258],
          [728, 284, 728, 336],
          [760, 336, 760, 284],
          [660, 362, 612, 362],
        ],
      },
      narrow: {
        width: 320,
        height: 568,
        nodes: [
          { x: 6, y: 12, w: 142, h: 48, ...text.client },
          { x: 6, y: 92, w: 142, h: 116, ...text.gateway },
          { x: 172, y: 92, w: 142, h: 48, ...text.redis },
          { x: 172, y: 160, w: 142, h: 48, ...text.bank },
          {
            x: 6,
            y: 240,
            w: 308,
            h: 76,
            title: "PostgreSQL",
            parts: [
              { x: 12, y: 272, w: 144, h: 36, title: "Double-entry ledger" },
              { x: 164, y: 272, w: 144, h: 36, title: "Transactional outbox" },
            ],
          },
          { x: 6, y: 348, w: 142, h: 48, ...text.kafka },
          { x: 6, y: 428, w: 142, h: 48, ...text.dispatcher },
          { x: 172, y: 428, w: 142, h: 48, ...text.retry },
          { x: 6, y: 508, w: 142, h: 48, ...text.merchant },
          { x: 172, y: 508, w: 142, h: 48, ...text.deadLetter },
        ],
        arrows: [
          [77, 60, 77, 92],
          [148, 116, 172, 116],
          [148, 184, 172, 184],
          [77, 208, 77, 240],
          [77, 316, 77, 348],
          [77, 396, 77, 428],
          [77, 476, 77, 508],
          [148, 444, 172, 444],
          [172, 460, 148, 460],
          [243, 476, 243, 508],
        ],
      },
    },
  },
};

/** Projects with a case study, in order. Their position gives the number in the page label. */
export const caseStudyProjects = projects.filter((project) => project.caseStudy);

/** Such as "01". */
export const caseStudyNumber = (project: Project) =>
  String(caseStudyProjects.indexOf(project) + 1).padStart(2, "0");

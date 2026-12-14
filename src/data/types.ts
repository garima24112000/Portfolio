import type { ImageMetadata } from "astro";

/** A number or result shown on the site. `source` says where the claim comes from. */
export interface Metric {
  value: string;
  label: string;
  source: string;
  /** Set to true only after Garima has checked the number against its source. */
  verified: boolean;
  /** A second, smaller line under the label. */
  note?: string;
  /** The one metric to feature when there is only room for one. */
  highlight?: boolean;
}

export interface Picture {
  src: ImageMetadata;
  alt: string;
}

/** A statement that did not come from notes/content-inventory.md. `source` says where it came from. */
export interface SourcedFact {
  text: string;
  source: string;
}

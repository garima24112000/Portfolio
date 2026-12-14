/** Button styles shared by Button.astro and React islands. */
export const buttonBase =
  "inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-pill border text-base leading-6 font-medium cursor-pointer motion-safe:transition-colors motion-safe:duration-200 motion-safe:ease-standard";

export const buttonVariants = {
  primary: "border-transparent bg-lavender text-midnight hover:bg-lavender/90",
  ghost: "border-ivory/30 text-ivory hover:border-lavender hover:text-lavender",
};

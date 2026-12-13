import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { demoText } from "../data/try-it";
import { buttonBase, buttonVariants } from "../lib/button";

type Mode = "without" | "with";

const PRICE = "$25.00";
const STAGGER_MS = 60;
const TRAVEL_MS = 480;
const modes: { value: Mode; label: string }[] = [
  { value: "without", label: "Without idempotency" },
  { value: "with", label: "With idempotency" },
];

/** What has happened once `arrived` identical requests have reached the service. */
function outcome(mode: Mode, arrived: number) {
  const payments = mode === "with" ? Math.min(arrived, 1) : arrived;
  return { payments, duplicates: Math.max(payments - 1, 0) };
}

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

export default function IdempotencyDemo() {
  const id = useId();
  const [count, setCount] = useState(10);
  const [mode, setMode] = useState<Mode>("without");
  const [arrived, setArrived] = useState(0);
  /** Changes on every animated run, so the dots start again. 0 means no dots. */
  const [run, setRun] = useState(0);
  const [announcement, setAnnouncement] = useState("");
  const timers = useRef<number[]>([]);
  const runs = useRef(0);

  const stop = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => stop, []);

  function reset() {
    stop();
    setArrived(0);
    setRun(0);
    setAnnouncement("");
  }

  function finish() {
    const { payments, duplicates } = outcome(mode, count);
    setArrived(count);
    setRun(0);
    setAnnouncement(
      `${plural(count, "request")} sent. ${plural(payments, "payment")} created. ` +
        `${plural(duplicates, "duplicate")}. Customer charged ${PRICE}, ${plural(payments, "time")}.`,
    );
  }

  function send() {
    reset();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // Wait a moment, so a repeated result is announced again.
      timers.current.push(window.setTimeout(finish, 50));
      return;
    }
    runs.current += 1;
    setRun(runs.current);
    for (let i = 0; i < count; i++) {
      const arrive = i === count - 1 ? finish : () => setArrived(i + 1);
      timers.current.push(window.setTimeout(arrive, i * STAGGER_MS + TRAVEL_MS));
    }
  }

  const { payments, duplicates } = outcome(mode, arrived);
  const requests = Array.from({ length: count }, (_, i) => i);
  const rows = mode === "with" ? requests.slice(0, 1) : requests;
  const replays = mode === "with" ? requests.slice(1) : [];

  return (
    <div className="@container rounded-card border border-line bg-surface p-4 sm:p-6 md:p-8">
      <h3 className="text-card">{demoText.title}</h3>
      <p className="mt-2 font-mono text-label text-muted">{demoText.subtitle}</p>

      <div className="mt-8 grid items-end gap-6 @2xl:grid-cols-[auto_1fr] @5xl:grid-cols-[minmax(0,1fr)_auto_auto]">
        <div className="@2xl:col-span-2 @5xl:col-span-1">
          <label htmlFor={`${id}-count`} className="flex justify-between gap-4 text-base">
            <span>Identical requests</span>
            <output htmlFor={`${id}-count`} className="font-mono text-ivory">
              {count}
            </output>
          </label>
          <input
            id={`${id}-count`}
            type="range"
            min={1}
            max={20}
            value={count}
            onChange={(event) => {
              reset();
              setCount(Number(event.target.value));
            }}
            className="block h-13.5 w-full cursor-pointer accent-lavender"
          />
        </div>

        <fieldset className="min-w-0">
          <legend className="sr-only">Mode</legend>
          <div className="grid rounded-[1.75rem] border border-line bg-midnight p-1 @md:grid-cols-2">
            {modes.map(({ value, label }) => (
              <label
                key={value}
                className="flex min-h-11 cursor-pointer items-center justify-center rounded-pill px-4 text-center text-base leading-6 text-muted outline-offset-3 outline-lavender hover:text-ivory has-checked:bg-lavender has-checked:font-medium has-checked:text-midnight has-focus-visible:outline-2"
              >
                <input
                  type="radio"
                  name={`${id}-mode`}
                  value={value}
                  checked={mode === value}
                  onChange={() => {
                    reset();
                    setMode(value);
                  }}
                  className="sr-only"
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="flex min-h-13.5 flex-wrap items-center gap-2">
          <button type="button" onClick={send} className={`${buttonBase} ${buttonVariants.primary} px-5 py-2`}>
            Send requests
          </button>
          <button type="button" onClick={reset} className={`${buttonBase} ${buttonVariants.ghost} px-5 py-2`}>
            Reset
          </button>
        </div>
      </div>

      <div className="mt-8 grid gap-4 @3xl:grid-cols-2 @3xl:gap-8">
        <div className="flex flex-col @md:flex-row @md:items-center">
          <Box title="Client" note={plural(count, "request")} />
          <div className="relative h-16 @md:h-px @md:flex-1" aria-hidden="true">
            <div className="absolute inset-y-0 left-1/2 w-px bg-lavender/40 @md:inset-x-0 @md:top-0 @md:h-px @md:w-full" />
            {run > 0 &&
              requests.map((i) => (
                <span
                  key={`${run}-${i}`}
                  className="demo-dot absolute size-2 rounded-pill bg-lavender"
                  style={{ animationDuration: `${TRAVEL_MS}ms`, animationDelay: `${i * STAGGER_MS}ms` }}
                />
              ))}
          </div>
          <Box title="Payment service" note={`${arrived} received`} />
        </div>

        {/* Every row keeps its space from the start, so the page does not move while requests arrive. */}
        <div className="rounded-lg border border-line bg-midnight p-4">
          <h4 className="font-mono text-label font-medium tracking-normal">Ledger</h4>
          <ul className="mt-2 grid grid-cols-[repeat(auto-fill,minmax(7.5rem,1fr))] gap-1">
            {rows.map((i) => (
              <li
                key={i}
                className={`flex items-center justify-center gap-1.5 rounded-sm border px-1.5 py-1 font-mono text-label-sm whitespace-nowrap ${
                  i === 0 ? "border-line text-ivory" : "border-coral/40 text-coral"
                } ${i < arrived ? "" : "invisible"}`}
              >
                <span>
                  <span className="sr-only">Payment </span>#{i + 1} · {PRICE}
                </span>
                {i > 0 && (
                  <>
                    <DuplicateIcon />
                    <span className="sr-only">duplicate</span>
                  </>
                )}
              </li>
            ))}
          </ul>
          {replays.length > 0 && (
            <>
              <h4 className="mt-4 font-mono text-label font-medium tracking-normal">Nothing created</h4>
              <ul className="mt-2 grid grid-cols-[repeat(auto-fill,minmax(14.5rem,1fr))] gap-x-2">
                {replays.map((i) => (
                  <li
                    key={i}
                    className={`py-1 font-mono text-label-sm text-muted ${i < arrived ? "" : "invisible"}`}
                  >
                    <span className="sr-only">Request {i + 1}: </span>
                    {demoText.cached}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>

      <dl className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 @3xl:grid-cols-4">
        <Counter label="Requests sent">{arrived}</Counter>
        <Counter label="Payments created">{payments}</Counter>
        <Counter label="Duplicates" icon={duplicates > 0 && <DuplicateIcon />} tone={duplicates > 0 ? "text-coral" : "text-mint"}>
          {duplicates}
        </Counter>
        <Counter label="Customer charged">
          <span className="block @min-[17rem]:inline">{PRICE}&nbsp;</span>
          <span className="block @min-[17rem]:inline">× {payments}</span>
        </Counter>
      </dl>

      <p className="mt-6 border-t border-line pt-6 text-base text-muted">{demoText.explanation[mode]}</p>
      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>
    </div>
  );
}

function Box({ title, note }: { title: string; note: string }) {
  return (
    <div className="rounded-lg border border-line bg-midnight px-4 py-4 text-center font-mono @md:w-40 @md:shrink-0 @md:px-2">
      <p className="text-label">{title}</p>
      <p className="mt-1 text-label-sm text-muted">{note}</p>
    </div>
  );
}

/** Two overlapping sheets, so duplicates do not depend on color alone. From Lucide. */
function DuplicateIcon() {
  return (
    <svg
      className="shrink-0 text-coral"
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  );
}

interface CounterProps {
  label: string;
  icon?: ReactNode;
  tone?: string;
  children: ReactNode;
}

function Counter({ label, icon, tone = "text-ivory", children }: CounterProps) {
  return (
    <div className="flex flex-col-reverse justify-end">
      <dt className="mt-2 flex items-center gap-1.5 font-mono text-label text-muted">
        {label}
        {icon}
      </dt>
      <dd className={`font-heading text-card font-semibold tracking-[-0.02em] tabular-nums @5xl:text-metric ${tone}`}>
        {children}
      </dd>
    </div>
  );
}

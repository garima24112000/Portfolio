import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { demoText } from "../data/try-it";
import { buttonBase, buttonVariants } from "../lib/button";

type Mode = "without" | "with";

const PRICE = "$25.00";
const STAGGER_MS = 60;
const TRAVEL_MS = 480;
/** How many rejected requests the narrow layout lists before "…and N more". */
const SHORT_LIST = 4;
const modes: { value: Mode; label: string }[] = [
  { value: "without", label: "Off" },
  { value: "with", label: "On" },
];

/**
 * What has happened once `arrived` of `count` identical requests have reached the service.
 * With idempotency, the first one is still processing until all the others have arrived.
 */
function outcome(mode: Mode, arrived: number, count: number) {
  const payments = mode === "with" ? Number(arrived === count) : arrived;
  return { payments, duplicates: Math.max(payments - 1, 0) };
}

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

export default function IdempotencyDemo() {
  const id = useId();
  const [count, setCount] = useState(10);
  const [mode, setMode] = useState<Mode>("without");
  /** False until "Send requests" is pressed, and again after a reset. */
  const [sent, setSent] = useState(false);
  const [arrived, setArrived] = useState(0);
  /** Requests sent again after the first one finished, and how many of them have arrived. */
  const [retries, setRetries] = useState(0);
  const [replayed, setReplayed] = useState(0);
  /** The modes that have been run. The hint goes away after both. */
  const [tried, setTried] = useState<Mode[]>([]);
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
    setSent(false);
    setArrived(0);
    setRetries(0);
    setReplayed(0);
    setRun(0);
    setAnnouncement("");
  }

  function finish() {
    const { payments, duplicates } = outcome(mode, count, count);
    setArrived(count);
    setRun(0);
    setAnnouncement(
      `${plural(count, "request")} sent. ${plural(payments, "payment")} created. ` +
        (mode === "with" ? `${plural(count - 1, "duplicate")} rejected with 409, key in use. ` : "") +
        `${plural(duplicates, "duplicate payment")}. Customer charged ${PRICE}, ${plural(payments, "time")}.`,
    );
  }

  function send() {
    reset();
    setSent(true);
    if (!tried.includes(mode)) setTried([...tried, mode]);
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

  /** Sends the same key once more, after the first request has finished. */
  function retry() {
    if (retries > replayed) return;
    const next = retries + 1;
    const arrive = () => {
      setReplayed(next);
      setRun(0);
      setAnnouncement(`Retry ${next} sent after completion. Original response replayed. No new payment.`);
    };
    setRetries(next);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timers.current.push(window.setTimeout(arrive, 50));
      return;
    }
    runs.current += 1;
    setRun(runs.current);
    timers.current.push(window.setTimeout(arrive, TRAVEL_MS));
  }

  const { payments, duplicates } = outcome(mode, arrived, count);
  const done = sent && arrived === count;
  const requests = Array.from({ length: count }, (_, i) => i);
  const rows = mode === "with" ? requests.slice(0, 1) : requests;
  const rejected = mode === "with" ? requests.slice(1) : [];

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

        <div
          role="radiogroup"
          aria-labelledby={`${id}-mode`}
          className="flex min-h-13.5 items-center justify-between gap-3 @md:justify-start @md:gap-4"
        >
          <span id={`${id}-mode`} className="text-base">
            Idempotency
          </span>
          <div className="grid shrink-0 grid-cols-2 rounded-pill border border-line bg-midnight p-1">
            {modes.map(({ value, label }) => (
              <label
                key={value}
                className="flex min-h-11 min-w-12 cursor-pointer items-center justify-center rounded-pill px-2 text-base leading-6 text-muted outline-offset-3 outline-lavender hover:text-ivory has-checked:bg-lavender has-checked:font-medium has-checked:text-midnight has-focus-visible:outline-2 @xs:min-w-16"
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
        </div>

        <div className="flex min-h-13.5 flex-wrap items-center gap-2">
          <button type="button" onClick={send} className={`${buttonBase} ${buttonVariants.primary} px-5 py-2`}>
            Send requests
          </button>
          <button type="button" onClick={reset} className={`${buttonBase} ${buttonVariants.ghost} px-5 py-2`}>
            Reset
          </button>
        </div>
      </div>

      {tried.length < modes.length && <p className="mt-4 text-base text-muted">{demoText.hint}</p>}

      <div className="mt-8 grid gap-4 @3xl:grid-cols-2 @3xl:gap-8">
        <div className="flex flex-col @md:flex-row @md:items-center">
          <Box title="Client" note={plural(count + retries, "request")} />
          <div className="relative h-16 @md:h-px @md:flex-1" aria-hidden="true">
            <div className="absolute inset-y-0 left-1/2 w-px bg-lavender/40 @md:inset-x-0 @md:top-0 @md:h-px @md:w-full" />
            {run > 0 &&
              (retries > 0 ? [0] : requests).map((i) => (
                <span
                  key={`${run}-${i}`}
                  className="demo-dot absolute size-2 rounded-pill bg-lavender"
                  style={{ animationDuration: `${TRAVEL_MS}ms`, animationDelay: `${i * STAGGER_MS}ms` }}
                />
              ))}
          </div>
          <Box title="Payment service" note={`${arrived + replayed} received`} />
        </div>

        {/* Every row keeps its space from the start, so the page does not move while requests arrive. */}
        <div className="rounded-lg border border-line bg-midnight p-4">
          <h4 className="font-mono text-label font-medium tracking-normal">Ledger</h4>
          <div className="relative mt-2">
            {!sent && (
              <p className="absolute inset-0 flex items-center justify-center text-center font-mono text-label-sm text-muted">
                {demoText.empty}
              </p>
            )}
            <ul className="grid grid-cols-[repeat(auto-fill,minmax(7.5rem,1fr))] gap-1">
              {rows.map((i) => (
                <li
                  key={i}
                  className={`flex items-center justify-center gap-1.5 rounded-sm border px-1.5 py-1 font-mono text-label-sm whitespace-nowrap ${
                    i === 0 ? "border-line text-ivory" : "border-coral/40 text-coral"
                  } ${i < arrived ? "" : "invisible"}`}
                >
                  <span>
                    <span className="sr-only">Payment </span>#{i + 1} · {mode === "with" && !done ? "pending" : PRICE}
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
            {mode === "with" && (
              <p className={`mt-4 font-mono text-label-sm text-ivory ${done ? "" : "invisible"}`}>
                {demoText.summary(rejected.length)}
              </p>
            )}
            {rejected.length > 0 && (
              <ul className="mt-2 grid grid-cols-[repeat(auto-fill,minmax(9rem,1fr))] gap-x-2">
                {rejected.map((i) => (
                  <li
                    key={i}
                    className={`py-1 font-mono text-label-sm text-muted ${i < arrived ? "" : "invisible"} ${
                      i > SHORT_LIST ? "hidden @md:block" : ""
                    }`}
                  >
                    <span className="sr-only">Request {i + 1}: </span>
                    {demoText.rejected}
                  </li>
                ))}
                {rejected.length > SHORT_LIST && (
                  <li
                    className={`py-1 font-mono text-label-sm text-muted @md:hidden ${
                      arrived - 1 > SHORT_LIST ? "" : "invisible"
                    }`}
                  >
                    …and {arrived - 1 - SHORT_LIST} more
                  </li>
                )}
              </ul>
            )}
          </div>
          {mode === "with" && (
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-4">
              <button
                type="button"
                onClick={retry}
                disabled={!done}
                className={`${buttonBase} ${buttonVariants.ghost} px-4 py-2 disabled:pointer-events-none disabled:opacity-50`}
              >
                {demoText.retry}
              </button>
              <p className={`font-mono text-label-sm text-muted ${replayed > 0 ? "" : "invisible"}`}>
                {demoText.replayed}
                {/* Keeps its space, so a second retry does not move the page. */}
                <span className={replayed > 1 ? "" : "invisible"}> × {Math.max(replayed, 2)}</span>
              </p>
            </div>
          )}
        </div>
      </div>

      <dl className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 @3xl:grid-cols-4">
        <Counter label="Requests sent">{sent ? arrived + replayed : <NotYet />}</Counter>
        <Counter label="Payments created">{sent ? payments : <NotYet />}</Counter>
        <Counter label="Duplicate payments" duplicated={duplicates > 0} tone={sent ? "text-mint" : undefined}>
          {sent ? duplicates : <NotYet />}
        </Counter>
        <Counter label="Customer charged" duplicated={payments > 1} reserveLine={!sent}>
          {sent ? (
            <>
              <span className="block @min-[17rem]:inline">{PRICE}&nbsp;</span>
              <span className="block @min-[17rem]:inline">× {payments}</span>
            </>
          ) : (
            <NotYet />
          )}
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
function DuplicateIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`shrink-0 text-coral ${className}`}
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

/** Shown in place of a value before the first request is sent. */
function NotYet() {
  return (
    <>
      <span aria-hidden="true" className="text-muted">
        –
      </span>
      <span className="sr-only">none yet</span>
    </>
  );
}

interface CounterProps {
  label: string;
  /** Shows the value in coral, with the duplicate icon. */
  duplicated?: boolean;
  /** Keeps space for a second line of the value in the narrowest layout, so the height stays the same after a run. */
  reserveLine?: boolean;
  tone?: string;
  children: ReactNode;
}

function Counter({ label, duplicated, reserveLine, tone = "text-ivory", children }: CounterProps) {
  const words = label.split(" ");
  const lastWord = words.pop();
  return (
    <div className="flex flex-col-reverse justify-end">
      <dt className="mt-2 font-mono text-label text-muted">
        {words.join(" ")}{" "}
        {/* The icon stays next to the last word, and always takes up space so the label wraps the same way. */}
        <span className="whitespace-nowrap">
          {lastWord}
          {duplicated !== undefined && (
            <DuplicateIcon className={`ml-1.5 inline-block align-[-1px] ${duplicated ? "" : "invisible"}`} />
          )}
        </span>
        {reserveLine && (
          <span aria-hidden="true" className="block font-heading text-card font-semibold @min-[17rem]:hidden">
            &nbsp;
          </span>
        )}
      </dt>
      <dd className={`font-heading text-card font-semibold tracking-[-0.02em] tabular-nums @5xl:text-metric ${
          duplicated ? "text-coral" : tone
        }`}>
        {children}
      </dd>
    </div>
  );
}

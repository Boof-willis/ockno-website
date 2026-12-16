"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";
import {
  APPS,
  CANNOT,
  CATEGORIES,
  CONTROL,
  FEATURED,
  MCP_URL,
  PERMISSIONS,
  PROMPT_LEAD,
  PROMPTS,
  sayPrompt,
  type AiApp,
  type AppKey,
  type Category,
} from "@/lib/mcp";

/* The /mcp page: pick an AI app, follow its three steps, then try a prompt. The words are in
   lib/mcp.ts; this file is only how the page is laid out. */

const FOCUS = "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring";
/* A row that scrolls sideways on a narrow screen, with no scrollbar drawn under it. */
const ROW = "flex gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden";

/** Copying, with what the last copy did: the id that was copied, or the id that could not be. */
function useCopy() {
  const [state, setState] = useState<{ id: string; ok: boolean } | null>(null);
  const copy = (id: string, text: string) => {
    const done = (ok: boolean) => {
      setState({ id, ok });
      window.setTimeout(() => setState((s) => (s && s.id === id ? null : s)), 1800);
    };
    if (!navigator.clipboard) return done(false);
    navigator.clipboard.writeText(text).then(
      () => done(true),
      () => done(false),
    );
  };
  const label = (id: string, idle: string) =>
    state?.id === id ? (state.ok ? "Copied" : "Copy didn't work") : idle;
  return { copy, label };
}

type Copy = ReturnType<typeof useCopy>;

function CopyLine({ id, text, copy, multiline }: { id: string; text: string; copy: Copy; multiline?: boolean }) {
  return (
    <div className="mt-3 flex items-start gap-2 rounded-lg border border-border bg-foreground/[0.04] py-2 pl-3 pr-2">
      <code
        className={`min-w-0 flex-1 self-center font-mono text-[13px] text-foreground ${
          multiline ? "whitespace-pre overflow-x-auto" : "break-all"
        }`}
      >
        {text}
      </code>
      <button
        type="button"
        onClick={() => copy.copy(id, text)}
        className={`shrink-0 rounded-md px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-foreground/10 hover:text-foreground ${FOCUS}`}
      >
        {copy.label(id, "Copy")}
      </button>
    </div>
  );
}

function PromptButtons({ id, prompt, app, copy }: { id: string; prompt: string; app: AiApp; copy: Copy }) {
  const text = sayPrompt(prompt);
  return (
    <div className="flex flex-wrap gap-2">
      {app.tryUrl && (
        <a
          href={app.tryUrl(text)}
          target="_blank"
          rel="noopener noreferrer"
          className={`btn-lift btn-pill btn-pill-sm btn-pill-primary ${FOCUS}`}
        >
          Try in {app.label}
        </a>
      )}
      <button
        type="button"
        onClick={() => copy.copy(id, text)}
        className={`btn-lift btn-pill btn-pill-sm ${app.tryUrl ? "btn-pill-ghost" : "btn-pill-primary"} ${FOCUS}`}
      >
        {copy.label(id, "Copy prompt")}
      </button>
    </div>
  );
}

function Prompt({ children, className = "" }: { children: string; className?: string }) {
  return (
    <p className={className}>
      <span className="text-foreground">{PROMPT_LEAD}</span> {children}
    </p>
  );
}

/** The recording of an app's connect steps: silent, looping, playing while the card is on screen.
 *  A person who asked their device for less motion, or whose browser refuses to start the video,
 *  gets the first frame with the browser's own play button. */
function ConnectVideo({ video }: { video: NonNullable<AiApp["video"]> }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [controls, setControls] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setControls(true);
      return;
    }
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return el.pause();
        // Scrolling away mid-start aborts the start; that is not a refusal.
        el.play().catch((e: unknown) => {
          if (!(e instanceof DOMException && e.name === "AbortError")) setControls(true);
        });
      },
      { threshold: 0.35 },
    );
    seen.observe(el);
    return () => seen.disconnect();
  }, [video.src]);

  return (
    <video
      ref={ref}
      key={video.src}
      src={video.src}
      poster={video.poster}
      aria-label={video.label}
      muted
      loop
      playsInline
      preload="none"
      controls={controls}
      disablePictureInPicture
      className="block aspect-[16/10] w-full border-b border-border bg-nested object-cover"
    />
  );
}

const PERMISSION_NOTE =
  "To change your choices, connect the app again. To end a connection, open Settings, then Account, then Connected Apps in Ockno.";

function PermissionIntro({ app }: { app: AiApp }) {
  return (
    <>
      <div className="eyebrow mb-5">When you connect</div>
      <h2 className="text-2xl font-semibold tracking-tight text-foreground">You pick what {app.label} may do</h2>
      <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">
        Connecting signs you in to Ockno and shows each permission before you allow anything.
      </p>
    </>
  );
}

function PermissionLine({ name, what }: { name: string; what: string }) {
  return (
    <>
      <Icon icon="solar:check-circle-linear" width={18} className="mt-0.5 shrink-0 text-primary" />
      <p className="text-sm leading-relaxed text-muted-foreground">
        <span className="font-medium text-foreground">{name}</span> {what}
      </p>
    </>
  );
}

export default function McpPage() {
  const [appKey, setAppKey] = useState<AppKey>("claude");
  const [featured, setFeatured] = useState(0);
  const [category, setCategory] = useState<Category | "All">("All");
  const [query, setQuery] = useState("");
  const copy = useCopy();

  const app = APPS.find((a) => a.key === appKey) ?? APPS[0];
  const shown = FEATURED[featured];

  const prompts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROMPTS.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        (!q || `${p.title} ${p.prompt} ${p.category}`.toLowerCase().includes(q)),
    );
  }, [category, query]);

  const chip = (active: boolean) =>
    `inline-flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm transition-colors ${FOCUS} ${
      active
        ? "bg-foreground/10 text-foreground"
        : "text-muted-foreground hover:bg-foreground/[0.06] hover:text-foreground"
    }`;

  return (
    <>
      {/* Which AI app. Everything below follows the choice. */}
      <section className="pt-28 md:pt-32">
        <div className="max-w-[1440px] mx-auto px-6">
          <div role="tablist" aria-label="AI app" className={`${ROW} overflow-y-hidden border-b border-border`}>
            {APPS.map((a) => {
              const active = a.key === app.key;
              return (
                <button
                  key={a.key}
                  type="button"
                  role="tab"
                  id={`mcp-tab-${a.key}`}
                  aria-selected={active}
                  aria-controls="mcp-connect"
                  onClick={() => setAppKey(a.key)}
                  className={`relative whitespace-nowrap px-4 py-3.5 text-sm font-medium transition-colors ${FOCUS} rounded-t-md ${
                    active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {a.label}
                  {active && <span aria-hidden className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-primary" />}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Connect: the steps on the left; on the right the recording, or what you get to choose. */}
      <section id="mcp-connect" role="tabpanel" aria-labelledby={`mcp-tab-${app.key}`} className="pt-8 md:pt-10">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="card-elevated p-7 md:p-10">
              <h1 className="text-[clamp(28px,3.6vw,44px)] font-semibold leading-[1.08] tracking-tight text-balance text-foreground">
                Your leads, ads and video ads
                <span className="block text-muted-foreground">inside {app.label}</span>
              </h1>

              <ol className="mt-9">
                {app.steps.map((step, i) => (
                  <li key={step.title} className="relative flex gap-4 pb-7 last:pb-0">
                    {i < app.steps.length - 1 && (
                      <span aria-hidden className="absolute left-4 top-10 bottom-1 w-px bg-border" />
                    )}
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-nested text-sm font-medium text-foreground">
                      {i + 1}
                    </span>
                    <div className="min-w-0 flex-1 pt-1">
                      <p className="font-medium text-foreground">{step.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.detail}</p>
                      {step.address && <CopyLine id={`address-${app.key}-${i}`} text={MCP_URL} copy={copy} />}
                      {step.code && <CopyLine id={`code-${app.key}-${i}`} text={step.code} copy={copy} multiline />}
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-9">
                {app.add ? (
                  <a
                    href={app.add.href}
                    target={app.add.href.startsWith("https:") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className={`btn-lift btn-pill btn-pill-primary w-full sm:w-auto ${FOCUS}`}
                  >
                    {app.add.label}
                    <Icon icon="solar:arrow-right-linear" width={16} />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => copy.copy(`cta-${app.key}`, MCP_URL)}
                    className={`btn-lift btn-pill btn-pill-primary w-full sm:w-auto ${FOCUS}`}
                  >
                    {copy.label(`cta-${app.key}`, "Copy Ockno's address")}
                  </button>
                )}
              </div>
            </div>

            {app.video ? (
              <div className="card-elevated flex flex-col overflow-hidden">
                <ConnectVideo video={app.video} />
                <div className="p-7 md:px-10 md:py-8">
                  <PermissionIntro app={app} />
                </div>
              </div>
            ) : (
              <div className="card-elevated flex flex-col p-7 md:p-10">
                <PermissionIntro app={app} />
                <ul className="mt-7 divide-y divide-border border-y border-border">
                  {PERMISSIONS.map((p) => (
                    <li key={p.name} className="flex items-start gap-3 py-3.5">
                      <PermissionLine {...p} />
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm leading-relaxed text-muted-foreground">{PERMISSION_NOTE}</p>
              </div>
            )}
          </div>

          {/* With the recording in the card above, the permissions get a band of their own. */}
          {app.video && (
            <div className="card-elevated mt-4 p-7 md:p-10">
              <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2 xl:grid-cols-4">
                {PERMISSIONS.map((p) => (
                  <li key={p.name} className="flex items-start gap-3">
                    <PermissionLine {...p} />
                  </li>
                ))}
                <li className="text-sm leading-relaxed text-muted-foreground">{PERMISSION_NOTE}</li>
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* One large example per part of Ockno. */}
      <section aria-labelledby="mcp-ask" className="pt-24 md:pt-32">
        <div className="max-w-[1440px] mx-auto px-6">
          <h2 id="mcp-ask" className="text-center text-[clamp(26px,4vw,40px)] font-semibold tracking-tight text-foreground">
            Ask in your own words
          </h2>

          <div role="tablist" aria-label="Examples" className={`${ROW} mt-8 md:justify-center`}>
            {FEATURED.map((f, i) => (
              <button
                key={f.tab}
                type="button"
                role="tab"
                aria-selected={i === featured}
                onClick={() => setFeatured(i)}
                className={chip(i === featured)}
              >
                {f.tab}
              </button>
            ))}
          </div>

          <div className="relative mx-auto mt-8 max-w-5xl overflow-hidden rounded-card border border-border bg-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={shown.image}
              src={shown.image}
              alt={shown.alt}
              width={1920}
              height={1080}
              className="aspect-video w-full object-cover object-top"
            />
            <div className="p-6 md:absolute md:inset-x-0 md:bottom-0 md:bg-[linear-gradient(to_top,hsl(var(--background-page))_34%,hsl(var(--background-page)/0.86)_66%,transparent)] md:p-8 md:pt-28">
              <p className="text-xl font-medium text-foreground">{shown.title}</p>
              <div className="mt-2 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                <Prompt className="max-w-2xl text-sm leading-relaxed text-muted-foreground">{shown.prompt}</Prompt>
                <div className="shrink-0">
                  <PromptButtons id={`featured-${featured}`} prompt={shown.prompt} app={app} copy={copy} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Every example, by what it is about. */}
      <section aria-labelledby="mcp-prompts" className="pt-24 md:pt-32">
        <div className="max-w-[1440px] mx-auto px-6">
          <h2 id="mcp-prompts" className="text-[clamp(24px,3.4vw,34px)] font-semibold tracking-tight text-foreground">
            Things to ask
          </h2>

          <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center">
            <label className="relative block lg:w-72">
              <span className="sr-only">Search prompts</span>
              <Icon
                icon="solar:magnifer-linear"
                width={16}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search prompts"
                className={`h-10 w-full rounded-full border border-border bg-foreground/[0.04] pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground ${FOCUS}`}
              />
            </label>
            <div className={ROW}>
              <button type="button" aria-pressed={category === "All"} onClick={() => setCategory("All")} className={chip(category === "All")}>
                All
              </button>
              {CATEGORIES.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  aria-pressed={category === c.name}
                  onClick={() => setCategory(c.name)}
                  className={chip(category === c.name)}
                >
                  <Icon icon={c.icon} width={16} />
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          {prompts.length === 0 ? (
            <p className="mt-10 text-sm text-muted-foreground">No prompt matches that search.</p>
          ) : (
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {prompts.map((p) => {
                const icon = CATEGORIES.find((c) => c.name === p.category)?.icon ?? "solar:chat-square-linear";
                return (
                  <li key={p.title} className="card-elevated flex flex-col p-6">
                    <div className="flex items-center gap-3">
                      <span className="icon-tile h-9 w-9">
                        <Icon icon={icon} width={18} />
                      </span>
                      <div>
                        <p className="font-medium text-foreground">{p.title}</p>
                        <p className="text-xs text-muted-foreground">{p.category}</p>
                      </div>
                    </div>
                    <Prompt className="mt-4 flex-1 font-mono text-[13px] leading-relaxed text-muted-foreground">
                      {p.prompt}
                    </Prompt>
                    <div className="mt-5">
                      <PromptButtons id={`prompt-${p.title}`} prompt={p.prompt} app={app} copy={copy} />
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>

      {/* The limits, and where the whole write-up is. */}
      <section aria-labelledby="mcp-limits" className="pt-24 pb-24 md:pt-32 md:pb-32">
        <div className="max-w-[1440px] mx-auto px-6">
          <h2 id="mcp-limits" className="text-[clamp(24px,3.4vw,34px)] font-semibold tracking-tight text-foreground">
            What stays with you
          </h2>
          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            <div className="card-elevated p-7 md:p-9">
              <p className="font-medium text-foreground">An AI app can&apos;t</p>
              <ul className="mt-5 space-y-3">
                {CANNOT.map((line) => (
                  <li key={line} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
                    <Icon icon="solar:close-circle-linear" width={18} className="mt-0.5 shrink-0 text-muted-foreground" />
                    {line}
                  </li>
                ))}
              </ul>
            </div>
            <div className="card-elevated p-7 md:p-9">
              <p className="font-medium text-foreground">You stay in charge</p>
              <ul className="mt-5 space-y-3">
                {CONTROL.map((line) => (
                  <li key={line} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
                    <Icon icon="solar:check-circle-linear" width={18} className="mt-0.5 shrink-0 text-primary" />
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-8 text-sm text-muted-foreground">
            <a
              href="/ai-apps"
              className={`inline-flex items-center gap-1.5 text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground ${FOCUS} rounded-sm`}
            >
              Read everything an AI app can and can&apos;t do
              <Icon icon="solar:arrow-right-linear" width={14} />
            </a>
          </p>
        </div>
      </section>
    </>
  );
}

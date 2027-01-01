import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Icon from "@/components/ui/Icon";
import { SIGNUPS_OPEN, signupUrl } from "@/lib/links";
import MaxTierCard from "@/components/pricing/MaxTierCard";
import { credits, dollars, fetchCatalog, plansForTier, rate, type Catalog, type CatalogFee, type CatalogPlan } from "@/lib/pricing";

/** The words about transcribing minutes are said only once the price list has them. */
const hasMinutes = (c: Catalog) => !!plansForTier(c, "base")[0]?.included_transcribing_minutes;
const differ = (c: Catalog) => `Plans differ only in how many AI credits ${hasMinutes(c) ? "and transcribing minutes " : ""}they include.`;

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Pricing | Ockno",
    description: `Every Ockno plan includes every feature. ${differ(await fetchCatalog())} With phone numbers, texting and calls, you only pay for what you use.`,
    alternates: { canonical: "/pricing" },
  };
}

/* Usage prices, grouped the way someone thinks about them. Labels come from the catalog;
   the groups and their order are this page's. A rate the catalog adds later still shows, under
   "Other". */
const FEE_GROUPS: { title: string; keys: string[] }[] = [
  { title: "Phone numbers", keys: ["number_month", "tollfree_number_month"] },
  { title: "Texting", keys: ["sms_segment", "sms_inbound_segment", "mms", "mms_inbound"] },
  { title: "Calls", keys: ["voice_minute", "tracked_call_minute"] },
  { title: "Transcribing", keys: ["transcribing_minute", "call_transcript_minute", "merged_call_minute", "meeting_minute"] },
  { title: "Email and domains", keys: ["email_send", "custom_domain_month"] },
  { title: "Texting registration (carrier fees)", keys: ["a2p_brand", "a2p_campaign", "a2p_campaign_month"] },
];

const UNIT: Record<string, string> = {
  mo: "a month",
  segment: "per segment",
  message: "per message",
  email: "per email",
  minute: "per minute",
  "one-time": "one time",
};

/* Plainer names than the catalog's for a few rows; the catalog label is used for everything else. */
const FEE_LABEL: Record<string, string> = {
  a2p_brand: "Business registration",
  a2p_campaign: "Campaign review",
  a2p_campaign_month: "Campaign upkeep",
  voice_minute: "Calls in the app",
  tracked_call_minute: "Tracked calls",
  transcribing_minute: "Minutes past your plan's",
  call_transcript_minute: "Calls in the app, on top of the call",
  merged_call_minute: "Calls with the note taker",
  meeting_minute: "Online meetings",
  email_send: "Email sent",
};

function feeUnit(f: CatalogFee) {
  return UNIT[f.unit] ?? `per ${f.unit}`;
}

function groupFees(fees: CatalogFee[]) {
  const used = new Set<string>();
  const groups = FEE_GROUPS.map((g) => {
    const rows = g.keys.map((k) => fees.find((f) => f.key === k)).filter(Boolean) as CatalogFee[];
    rows.forEach((r) => used.add(r.key));
    return { title: g.title, rows };
  }).filter((g) => g.rows.length > 0);
  const other = fees.filter((f) => !used.has(f.key));
  if (other.length) groups.push({ title: "Other", rows: other });
  return groups;
}

function faqs(c: Catalog) {
  const trial = c.plans.find((p) => p.tier === "trial");
  const extra = c.fees.find((f) => f.key === "transcribing_minute");
  const minutes = hasMinutes(c);
  return [
    {
      q: "What is an AI credit?",
      a: "Credits are how Ockno measures AI work. Every message to your AI team, every image and every second of video spends some. Heavier models and longer tasks spend more. Your plan includes a set number each month.",
    },
    {
      q: "What happens when I run out of credits?",
      a: "AI pauses until your next billing date. Everything else keeps running: your numbers, texts, pages and automations. Moving up a plan adds credits straight away. There are no overage charges on credits.",
    },
    {
      q: minutes ? "Do unused credits and minutes roll over?" : "Do unused credits roll over?",
      a: `No. Credits ${minutes ? "and transcribing minutes " : ""}reset at the start of each billing cycle.`,
    },
    ...(minutes && extra ? [{
      q: "What are transcribing minutes?",
      a: `They cover phone calls, calls with the Ockno Note Taker and online meetings. AI notes and tasks are included and use no credits. Your plan includes a set number of minutes each month, shared by everyone in your organization. After that, each extra minute costs ${rate(extra.price)}. The free trial doesn't include transcribing.`,
    }] : []),
    {
      q: "Do I need a card to try it?",
      a: `No. The free trial runs for ${c.trial_days} days with ${credits(trial?.included_credits)} credits and needs no card. Phone numbers, texting and transcribing start when you choose a plan.`,
    },
    {
      q: "How are phone numbers and texts billed?",
      a: "At the rates on this page, on the same bill as your plan. Each number is billed monthly until you release it. Texts, calls and emails are added up over the month and billed with your plan.",
    },
    {
      q: "I installed Ockno from the Shopify App Store. How am I billed?",
      a: "Your plan and your usage appear on your Shopify bill, at the same prices as on this page, and no card is needed. You choose Base, Pro or Max and approve the plan in Shopify, along with a limit for texts, numbers, email and calls. You only pay for what you use. The Custom plan is not available on a Shopify bill.",
    },
    {
      q: "Can I change plans?",
      a: "Anytime. Moving up starts a new cycle right away, and you pay the new price less the unused days of your current plan. Moving down keeps your current credits until your plan renews.",
    },
    {
      q: "What if a payment fails?",
      a: "Nothing switches off right away. We retry your card automatically and let you know, so you have time to update it.",
    },
  ];
}

/** `minutes`: the price list has transcribing minutes, so every card says how many, the trial's too. */
function TierCard({ plan, cta, minutes, highlight = false }: { plan: CatalogPlan; cta: React.ReactNode; minutes: boolean; highlight?: boolean }) {
  const isTrial = plan.tier === "trial";
  return (
    <div className={`card-elevated relative flex flex-col p-7 md:p-8 ${highlight ? "ring-1 ring-primary/30" : ""}`}>
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-lg font-semibold text-foreground">{plan.label}</h3>
        {plan.savings_pct_vs_base ? (
          <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-medium text-primary">
            Save {plan.savings_pct_vs_base}% per credit
          </span>
        ) : null}
      </div>
      <p className="mt-2 text-sm text-muted-foreground min-h-[2.5rem]">{plan.tagline}</p>
      <div className="mt-6 flex items-baseline gap-1.5">
        <span className="text-4xl font-semibold tracking-tight text-foreground tabular-nums">
          {isTrial ? "$0" : dollars(plan.monthly_price_usd)}
        </span>
        <span className="text-sm text-muted-foreground">{isTrial ? "to start" : "a month"}</span>
      </div>
      <p className="mt-1 text-sm text-foreground tabular-nums">
        {credits(plan.included_credits)} AI credits {isTrial ? "to explore" : "a month"}
      </p>
      {minutes && (
        <p className={`mt-1 text-sm tabular-nums ${isTrial ? "text-muted-foreground" : "text-foreground"}`}>
          {plan.included_transcribing_minutes ? `${credits(plan.included_transcribing_minutes)} transcribing minutes a month` : "Transcribing not included"}
        </p>
      )}
      <div className="mt-auto pt-8">{cta}</div>
    </div>
  );
}

export default async function PricingPage() {
  const catalog = await fetchCatalog();
  const trial = plansForTier(catalog, "trial")[0];
  const base = plansForTier(catalog, "base")[0];
  const pro = plansForTier(catalog, "pro")[0];
  const max = plansForTier(catalog, "max");
  const custom = plansForTier(catalog, "custom")[0];
  const groups = groupFees(catalog.fees);
  const qa = faqs(catalog);
  const maxTop = max[max.length - 1];
  const minutes = hasMinutes(catalog);
  const extra = catalog.fees.find((f) => f.key === "transcribing_minute");

  /* Each plan card signs up with that plan picked, by its catalog key. */
  const planCta = (plan: CatalogPlan, label: string, variant: "primary" | "ghost") => !SIGNUPS_OPEN ? null : (
    <a
      href={signupUrl(plan.key)}
      className={`btn-lift btn-pill btn-pill-${variant} w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-ring`}
    >
      {label}
    </a>
  );

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: qa.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  };

  return (
    <>
      <Nav />
      <main className="relative z-10 bg-page">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

        {/* Hero */}
        <section className="pt-36 md:pt-44 pb-14">
          <div className="max-w-[1440px] mx-auto px-6 text-center">
            <div className="eyebrow justify-center mb-6">Pricing</div>
            <h1 className="text-[clamp(32px,6vw,60px)] font-semibold tracking-tight text-balance text-foreground">
              Every feature on every plan.
            </h1>
            <p className="mt-5 text-lg text-muted-foreground max-w-xl mx-auto text-balance">
              {differ(catalog)} The bigger the plan, the less each credit costs.
            </p>
            {SIGNUPS_OPEN && (
              <div className="mt-9 flex justify-center">
                <a href={signupUrl()} className="btn-lift btn-pill btn-pill-primary w-full sm:w-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  Start free
                </a>
              </div>
            )}
          </div>
        </section>

        {/* Plans */}
        <section aria-label="Plans" className="pb-10">
          <div className="max-w-[1440px] mx-auto px-6">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {trial && <TierCard plan={trial} minutes={minutes} cta={planCta(trial, "Start free trial", "ghost")} />}
              {base && <TierCard plan={base} minutes={minutes} cta={planCta(base, `Choose ${base.label}`, "ghost")} />}
              {pro && <TierCard plan={pro} minutes={minutes} cta={planCta(pro, `Choose ${pro.label}`, "primary")} />}
              {max.length > 0 && <MaxTierCard steps={max} tagline={max[0].tagline} />}
            </div>
            {custom && maxTop && (
              <div className="card-elevated mt-4 flex flex-col md:flex-row md:items-center justify-between gap-4 p-7 md:p-8">
                <div>
                  <p className="font-medium text-foreground">{custom.label}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {`Need more than ${credits(maxTop.included_credits)} credits a month? We'll put a plan together for you.`}
                  </p>
                </div>
                <a
                  href={`mailto:hello@ockno.com?subject=${encodeURIComponent(`${custom.label} plan`)}`}
                  className="btn-lift btn-pill btn-pill-ghost btn-pill-sm shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Talk to us
                </a>
              </div>
            )}
            <p className="mt-8 text-sm text-muted-foreground text-center text-balance max-w-xl mx-auto">
              Credits reset every billing cycle. When they run out, AI pauses until the cycle renews or
              you move up a plan. There are no overage charges on credits.
              {minutes && extra && ` Transcribing minutes reset too, and each minute past your plan's costs ${rate(extra.price)}.`}
            </p>
          </div>
        </section>

        {/* Usage prices */}
        <section className="py-20 md:py-24 border-t border-border">
          <div className="max-w-[1440px] mx-auto px-6 grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            <div>
              <div className="eyebrow mb-5">Pay as you go</div>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground text-balance">
                Numbers, texts and calls.
              </h2>
              <p className="mt-5 text-muted-foreground">
                These charges are billed with your plan. You only pay for what you use.
              </p>
            </div>
            <div>
              <div className="card-elevated overflow-hidden py-2">
                <table className="w-full text-left text-sm">
                  <caption className="sr-only">Phone number, texting, call, transcribing and email rates</caption>
                  <thead className="sr-only">
                    <tr>
                      <th scope="col">Group</th>
                      <th scope="col">Item</th>
                      <th scope="col">Price</th>
                    </tr>
                  </thead>
                  {groups.map((g) => (
                    <tbody key={g.title} className="border-t border-border first-of-type:border-t-0">
                      {g.rows.map((f, i) => (
                        <tr key={f.key} className={i > 0 ? "border-t border-border/60" : undefined}>
                          {i === 0 && (
                            <th
                              scope="rowgroup"
                              rowSpan={g.rows.length}
                              className="hidden md:table-cell lg:hidden xl:table-cell align-top w-[34%] px-4 py-2 font-medium text-muted-foreground whitespace-nowrap"
                            >
                              {g.title}
                            </th>
                          )}
                          <td className="pl-4 pr-2 py-2 text-foreground">
                            {i === 0 && <span className="block md:hidden lg:block xl:hidden mb-0.5 text-xs text-muted-foreground">{g.title}</span>}
                            {FEE_LABEL[f.key] ?? f.label}
                          </td>
                          <td className="pl-2 pr-4 py-2 text-right tabular-nums text-foreground whitespace-nowrap">
                            {rate(f.price)} <span className="text-muted-foreground">{feeUnit(f)}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  ))}
                </table>
              </div>
              <p className="mt-4 text-xs text-muted-foreground">
                A text longer than 160 characters is sent as more than one segment. Prices in US dollars.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 md:py-24 border-t border-border">
          <div className="max-w-[1440px] mx-auto px-6 grid lg:grid-cols-[1fr_1.5fr] gap-10 lg:gap-24 items-start">
            <div className="lg:sticky lg:top-28">
              <div className="eyebrow mb-5">FAQ</div>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground text-balance">
                Questions about billing.
              </h2>
            </div>
            <div className="divide-y divide-border border-t border-border">
              {qa.map((item) => (
                <details key={item.q} className="group">
                  <summary className="flex items-center justify-between gap-6 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden select-none">
                    <span className="text-foreground font-medium text-[15px]">{item.q}</span>
                    <Icon
                      icon="solar:add-circle-linear"
                      width={20}
                      className="text-muted-foreground shrink-0 transition-transform duration-300 group-open:rotate-45"
                    />
                  </summary>
                  <p className="pb-6 text-muted-foreground text-sm leading-relaxed max-w-[62ch]">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Close */}
        {SIGNUPS_OPEN && <section className="py-24 md:py-28 border-t border-border">
          <div className="max-w-[1440px] mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-foreground text-balance">
              Start with the free trial.
            </h2>
            <p className="mt-5 text-lg text-muted-foreground">
              {catalog.trial_days} days and {credits(trial?.included_credits)} AI credits. No card needed.
            </p>
            <div className="mt-9 flex justify-center">
              <a href={signupUrl()} className="btn-lift btn-pill btn-pill-primary w-full sm:w-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                Start free
              </a>
            </div>
          </div>
        </section>}
      </main>
      <Footer />
    </>
  );
}

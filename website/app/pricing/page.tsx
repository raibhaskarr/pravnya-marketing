import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { CtaBanner } from "@/components/ui/cta-banner";
import { JsonLd } from "@/components/seo/json-ld";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import Link from "next/link";
import { faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("pricing");

const tiers = [
  ["Free", "For every family", "Manual logging, the AAC talking board, visual schedules and inviting therapists are all unlimited. AI features and total media storage have generous free-tier caps."],
  ["Premium", "Coming later", "For families who hit the free-tier caps — same app, higher monthly limits on AI features and more account storage. Nothing on the free tier gets taken away when Premium launches."],
  ["For centres", "Coming later", "For therapy centres and special-education schools managing many children and families. Pricing per seat; parents in your centre's circle stay on their own free tier."],
];

const pricingFaq = [
  { question: "Is Pravnya really free?", answer: "Yes. The whole app is free today, with no credit card needed. When we launch Premium, AI features (note matching, Ask Pravnya, Call Pravnya voice sessions) will have monthly limits on the free tier — set generously so most families never hit them. Everything else — manual logging, AAC, visual schedules, inviting therapists — stays free, with no limits." },
  { question: "What will Premium include?", answer: "Premium is not available yet. It is planned for families who hit the free-tier limits on AI features — higher caps on note matching, Ask Pravnya questions and Call Pravnya minutes, and a few extras like cross-goal pattern suggestions. Nothing available on the free tier today will be taken away when Premium launches." },
  { question: "Why are there limits at all?", answer: "Two kinds of things cost us money as a family uses them: AI features (every call to the model costs us per request), and media storage (every photo or voice recording keeps costing us month after month). Free-tier caps on those two things let us keep Pravnya open to every family without the bill growing faster than the company can cover. Everything that doesn't cost per use — manual logging, the AAC talking board, visual schedules, viewing goals, inviting your care team — has no limit." },
  { question: "Is it free in the UAE and outside India?", answer: "Yes. Pravnya launched in India and works the same way for families in the UAE and elsewhere." },
  { question: "Do I pay to invite my child's therapist?", answer: "No. Inviting a therapist to your child's care team is free, for you and for them. Always." },
];

export default function PricingPage() {
  return (
    <>
      <Hero centered eyebrow="Pricing" title="Free to start. Premium for the families who need more." body="Families should not face a financial barrier to starting their child's developmental record." />
      <section className="pb-20">
        <div className="container-standard grid gap-6 md:grid-cols-3">
          {tiers.map(([name, label, body]) => (
            <article key={name} className="rounded-xl border border-border bg-surface p-8 shadow-s">
              <p className="text-sm font-semibold uppercase tracking-[0.08em] text-forest">{label}</p>
              <h2 className="mt-4 font-display text-3xl text-ink">{name}</h2>
              <p className="mt-5 text-base leading-7 text-ink-secondary">{body}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-surface py-16 md:py-20">
        <div className="container-standard max-w-3xl">
          <h2 className="font-display text-3xl text-ink md:text-4xl">Everything in Pravnya today is free.</h2>
          <p className="mt-4 text-lg leading-8 text-ink-secondary">There is no paid plan yet. Families in India, the UAE and everywhere else get the full app. The split below is what we&apos;ll keep when Premium launches, so you know exactly what you&apos;re getting into.</p>

          <p className="mt-10 font-display text-xl text-ink">What stays free, with no limits, forever</p>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-lg leading-8 text-ink-secondary">
            <li>Manual logging — write what happened, or type a quick note</li>
            <li>The AAC talking board — tap, speak, build sentences with every built-in template, in English or Hindi</li>
            <li>Visual schedules — every built-in routine, in English or Hindi</li>
            <li>Viewing goals, growth and your child&apos;s journey</li>
            <li>Inviting therapists, special educators and family to your care team</li>
            <li>The web app and the Android app</li>
            <li>Export and delete your data any time</li>
          </ul>

          <p className="mt-10 font-display text-xl text-ink">What will have monthly limits on free (Premium raises them)</p>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-lg leading-8 text-ink-secondary">
            <li>AI matching notes, photos and voice notes to your child&apos;s goals</li>
            <li>Ask Pravnya questions</li>
            <li>Call Pravnya voice sessions (real-time voice AI is the costliest thing we run)</li>
            <li>IEP or therapy-plan extraction from a PDF</li>
            <li>AI drafting of a new AAC board from your notes</li>
          </ul>

          <p className="mt-10 font-display text-xl text-ink">What will have an account-level cap on free (Premium raises it)</p>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-lg leading-8 text-ink-secondary">
            <li>Total photos, videos and your own voice recordings stored in your account</li>
            <li>Number of children on a single family account</li>
          </ul>

          <p className="mt-8 text-ink-secondary">The split follows the bill. Features that cost us money per use get caps; features that don&apos;t, stay unlimited forever. Caps will be set so most families never hit them. See everything in detail on <Link href="/features" className="font-semibold text-forest underline underline-offset-4">What you can do</Link>.</p>
        </div>
      </section>
      <section className="py-16 md:py-20">
        <JsonLd data={faqJsonLd(pricingFaq)} />
        <div className="container-standard">
          <h2 className="text-center font-display text-3xl text-ink md:text-4xl">Pricing questions</h2>
          <div className="mt-10"><FaqAccordion items={pricingFaq} /></div>
        </div>
      </section>
      <CtaBanner title="Start with the record." body="No countdown timers. No urgency pressure. Just a useful place to begin." />
    </>
  );
}


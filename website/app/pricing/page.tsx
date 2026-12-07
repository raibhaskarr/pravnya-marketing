import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { CtaBanner } from "@/components/ui/cta-banner";
import { JsonLd } from "@/components/seo/json-ld";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import Link from "next/link";
import { faqJsonLd, pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";

export const metadata: Metadata = pageMetadata("pricing");

const plans = [
  {
    name: "Free Foundation",
    label: "For every family",
    body: "A useful starting point for one child, with the basics you can keep using without a payment barrier.",
    items: ["1 child", "Basic AAC board", "3 active visual schedules", "Manual text logging", "1 IEP or therapy-plan upload", "Basic Growth view", "1 AI-assisted log per day", "1 guided home session and 1 Call Pravnya session per month", "Text logs stored permanently"],
  },
  {
    name: "Pravnya Core",
    label: "Planned family plan",
    body: "For families who want more room for logging, goals, AI and growth without needing every advanced communication feature.",
    items: ["Everything in Free Foundation", "More children and goal-plan uploads", "Higher AI allowance", "Photo and voice-note storage", "Full Growth experience", "More guided home and Call Pravnya sessions", "Expanded care-team features"],
  },
  {
    name: "Complete Family",
    label: "Planned bundle",
    body: "Pravnya Core plus the two optional feature packs for families using the whole product.",
    items: ["Everything in Pravnya Core", "AAC Plus", "Visual Schedules Plus", "Custom boards, routines and reminders", "The best-value family option"],
  },
];

const paths = [
  { title: "I am getting started", body: "Choose Free Foundation for one child and the essentials.", plan: "Free Foundation" },
  { title: "I need more room", body: "Choose Core for more children, storage, AI and sessions.", plan: "Pravnya Core" },
  { title: "Communication is my priority", body: "Choose Core and add AAC Plus. You do not need Visual Schedules Plus.", plan: "Core + AAC Plus" },
  { title: "Routines are my priority", body: "Choose Core and add Visual Schedules Plus. You do not need AAC Plus.", plan: "Core + Visual Schedules Plus" },
];

const pricingFaq = [
  { question: "What do beta families get?", answer: "All parent features are free for six months during the beta, including AAC Plus, Visual Schedules Plus, AI, storage and advanced sessions. No credit card is required. We will explain any paid plan before charges begin." },
  { question: "What stays in the Free Foundation?", answer: "The Free Foundation includes one child, a basic AAC board, three active visual schedules, manual text logging, one IEP or therapy-plan upload, a basic Growth view, one AI-assisted log per day, and one guided home session and Call Pravnya session each month. Text logs remain stored; media storage is not included in the free plan." },
  { question: "Can I choose only AAC Plus or Visual Schedules Plus?", answer: "Yes. The plan is for families to use Pravnya Core and add only the feature pack they need. AAC Plus and Visual Schedules Plus are separate optional extras, while Complete Family includes both at a bundle price. You should not need to pay for the pack you do not use." },
  { question: "Why are there limits at all?", answer: "AI requests and media storage create ongoing costs for every family. Limits on those two areas let us keep the Free Foundation genuinely useful while making the paid plans sustainable." },
  { question: "What happens after the beta?", answer: "Beta families will receive a fixed free period and early access to new features. We will share the final offer before any charges begin, and we will use beta feedback to set prices responsibly." },
  { question: "Is it free in the UAE and outside India?", answer: "Yes. Pravnya launched in India and works the same way for families in the UAE and elsewhere." },
  { question: "Do I pay to invite my child's therapist?", answer: "No. Inviting a therapist to your child's care team is free, for you and for them. Always." },
];

export default function PricingPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Pricing", path: "/pricing" }]} />
      <Hero centered eyebrow="Pricing and beta access" title="Start with the basics. Add what your family needs." body="The Free Foundation keeps the first step open to every family. Core gives you more room, while AAC Plus and Visual Schedules Plus let you add only the capabilities your family uses." />
      <section className="pb-16 md:pb-20">
        <div className="container-standard">
          <div className="rounded-2xl border border-forest/20 bg-forest-subtle p-6 text-center md:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.08em] text-forest">Beta offer</p>
            <h2 className="mt-3 font-display text-3xl text-forest-dark md:text-4xl">All parent features free for six months.</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-ink-secondary">No credit card required. Beta families get early access to new features and a preferential offer before any paid plan begins.</p>
          </div>
        </div>
      </section>
      <section className="pb-16 md:pb-20">
        <div className="container-standard">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-forest">Choose your path</p>
            <h2 className="mt-3 font-display text-3xl text-ink md:text-4xl">You do not have to pay for features you do not need.</h2>
            <p className="mt-4 text-lg leading-8 text-ink-secondary">During beta, every parent feature is available. After beta, the plan is to keep the foundation free and make the advanced feature packs optional.</p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {paths.map((path) => (
              <div key={path.title} className="rounded-xl border border-border bg-background p-5">
                <h3 className="font-display text-xl text-ink">{path.title}</h3>
                <p className="mt-3 text-[15px] leading-6 text-ink-secondary">{path.body}</p>
                <p className="mt-5 text-sm font-semibold text-forest">{path.plan}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="pb-20">
        <div className="container-standard grid gap-6 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <article key={plan.name} className={index === 0 ? "rounded-xl border border-forest bg-surface p-8 shadow-s" : "rounded-xl border border-border bg-surface p-8 shadow-s"}>
              <p className="text-sm font-semibold uppercase tracking-[0.08em] text-forest">{plan.label}</p>
              <h2 className="mt-4 font-display text-3xl text-ink">{plan.name}</h2>
              <p className="mt-5 text-base leading-7 text-ink-secondary">{plan.body}</p>
              <ul className="mt-6 space-y-3 text-sm leading-6 text-ink-secondary">
                {plan.items.map((item) => <li key={item} className="flex gap-2"><span className="text-forest">✓</span><span>{item}</span></li>)}
              </ul>
              <p className="mt-8 border-t border-border pt-5 text-sm font-semibold text-forest">Final pricing will be set with beta feedback.</p>
            </article>
          ))}
        </div>
        <div className="container-standard mt-6 grid gap-6 md:grid-cols-2">
          <article className="rounded-xl border border-border bg-background p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.08em] text-forest">Optional add-on</p>
            <h2 className="mt-3 font-display text-2xl text-ink">AAC Plus</h2>
            <p className="mt-3 leading-7 text-ink-secondary">Custom boards, symbols, recorded voices, sentence-building and richer communication layouts for families who need more than the basic board.</p>
          </article>
          <article className="rounded-xl border border-border bg-background p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.08em] text-forest">Optional add-on</p>
            <h2 className="mt-3 font-display text-2xl text-ink">Visual Schedules Plus</h2>
            <p className="mt-3 leading-7 text-ink-secondary">Unlimited routines, custom images and steps, reusable templates, reminders and richer completion tracking.</p>
          </article>
        </div>
      </section>
      <section className="bg-surface py-16 md:py-20">
        <div className="container-standard max-w-3xl">
          <h2 className="font-display text-3xl text-ink md:text-4xl">How the model works</h2>
          <p className="mt-4 text-lg leading-8 text-ink-secondary">We are using the beta to test the limits and prices with families. The principle is simple: keep a genuinely useful foundation free, and let families add only the capabilities they need.</p>

          <p className="mt-10 font-display text-xl text-ink">Free Foundation</p>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-lg leading-8 text-ink-secondary">
            <li>One child, manual text logging and one IEP or therapy-plan upload</li>
            <li>Basic AAC and three active visual schedules</li>
            <li>Basic Growth view and one AI-assisted log per day</li>
            <li>One guided home session and one Call Pravnya session per month</li>
            <li>Text logs, data export and account deletion</li>
          </ul>

          <p className="mt-10 font-display text-xl text-ink">What Core and the add-ons unlock</p>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-lg leading-8 text-ink-secondary">
            <li>Higher AI limits, including note, photo and voice matching</li>
            <li>Photo and voice-note storage</li>
            <li>More children, goal plans and guided sessions</li>
            <li>Full Growth experience and expanded care-team features</li>
            <li>AAC Plus and Visual Schedules Plus as optional extras</li>
          </ul>

          <p className="mt-8 text-ink-secondary">The split follows the cost of running the product. AI requests and media storage need sustainable limits; the beta will help us set those limits fairly. See the product capabilities on <Link href="/features" className="font-semibold text-forest underline underline-offset-4">What you can do</Link>.</p>
        </div>
      </section>
      <section className="py-16 md:py-20">
        <JsonLd data={faqJsonLd(pricingFaq)} />
        <div className="container-standard">
          <h2 className="text-center font-display text-3xl text-ink md:text-4xl">Pricing questions</h2>
          <div className="mt-10"><FaqAccordion items={pricingFaq} /></div>
        </div>
      </section>
      <CtaBanner title="Join the beta while we are learning." body="All parent features are free for six months. No credit card required." cta="Join the beta" />
    </>
  );
}

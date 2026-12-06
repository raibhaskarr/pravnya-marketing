import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Buildings, CheckCircle, ChartLineUp, ChatCircleText, Compass, DeviceMobileCamera, House, Lock, Notebook, ShieldCheck, SquaresFour, UsersThree } from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/button";
import { FeatureCard } from "@/components/ui/feature-card";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { CtaBanner } from "@/components/ui/cta-banner";
import { SectionHeading } from "@/components/ui/section-heading";
import { PhoneMockup } from "@/components/ui/screenshot-presentations";
import { Timeline } from "@/components/sections/timeline";
import { InteractiveDemo } from "@/components/sections/interactive-demo";
import { FounderTeaser } from "@/components/sections/founder-story";
import { JsonLd } from "@/components/seo/json-ld";
import { commitments, workflowSteps } from "@/content/pages/shared";
import { siteConfig } from "@/content/site";
import { pageMetadata, faqJsonLd, organizationJsonLd, softwareApplicationJsonLd, websiteJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("home");

const homeFaq = [
  {
    question: "Who is Pravnya for?",
    answer: "Pravnya is for parents of children with developmental needs — autism, ADHD, speech or language delays, developmental delays, learning differences and more. A diagnosis is not required to begin.",
  },
  {
    question: "Is Pravnya free?",
    answer: "All parent features are free for six months during the beta, with no credit card required. After beta, Pravnya will keep a useful Free Foundation and offer a Core plan plus optional AAC Plus and Visual Schedules Plus features. We will explain the final offer before any charges begin.",
  },
  {
    question: "Does my child need a diagnosis to use Pravnya?",
    answer: "No. Pravnya is useful from the first developmental concern. Many parents start before a formal diagnosis is made, and others use it to keep track of a child whose needs don't fit neatly into one label.",
  },
  {
    question: "Can my child's therapist use Pravnya too?",
    answer: "Yes. Invite your child's speech therapist, OT, special educator or shadow teacher to the care team. They use a therapist panel that sees the same record you do, so you both work from the same goals and entries. You can remove anyone at any time.",
  },
  {
    question: "Can I upload an IEP or therapy plan?",
    answer: "Yes. Upload a PDF or a photo of the plan. Pravnya reads it and proposes the goals and skill items for you to review. You approve what's right, and those goals become the structure the rest of the app works against.",
  },
  {
    question: "How does Pravnya use AI?",
    answer: "Pravnya's AI reads your notes, photos of notes, voice notes and your child's IEP, and proposes goal entries for you to review. Each suggestion shows what it is based on and how confident the AI is, and nothing is saved until you approve it. Ask Pravnya answers questions using your child's own goals, and says so when it can't help.",
  },
  {
    question: "Does Pravnya replace a therapist or doctor?",
    answer: "No. Pravnya organises what you and your care team record and helps you work with your professionals — it does not diagnose, assess or replace professional care. If you're worried about something your child is doing or not doing, speak to a developmental paediatrician or qualified therapist.",
  },
  {
    question: "Who can see my child's information?",
    answer: "You decide who joins your child's care team, and you can remove anyone at any time. Pravnya does not sell your record or use it to train AI models. You can delete your account.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <JsonLd data={websiteJsonLd()} />
      <JsonLd data={softwareApplicationJsonLd()} />
      <JsonLd data={faqJsonLd(homeFaq)} />

      <section className="w-full max-w-full overflow-hidden py-14 md:py-24">
        <div className="container-standard grid min-w-0 items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="min-w-0">
            <p className="mb-5 inline-flex border-b border-forest pb-2 text-[13px] font-semibold uppercase tracking-[0.08em] text-forest">
              A calmer way to support your child
            </p>
            <h1 className="max-w-full break-words font-display text-[36px] font-semibold leading-[1.08] text-ink sm:text-[44px] md:text-[58px] lg:text-[64px]">
              Keep the moments that help your child grow.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-ink-secondary">
              Pravnya brings together the notes, goals, therapy moments and everyday wins that are easy to lose — so families can see what is changing and speak with confidence.
            </p>
            <div className="mt-8 flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
              <Button href={siteConfig.betaUrl} className="w-full sm:w-auto" eventName="hero_cta_click">Join the beta</Button>
              <Button href="#how-it-works" variant="ghost" className="w-full sm:w-auto">See how it works</Button>
            </div>
            <p className="mt-5 text-sm text-ink-tertiary">Six months free in beta · No credit card · No diagnosis required</p>
          </div>
          <PhoneMockup
            src="/assets/screenshots/screenshot-home.webp"
            label="Pravnya Home screen"
            alt="Pravnya Home screen showing a growth highlight, milestone, picture schedule and talking board"
            caption="Growth highlights, milestones and your child’s tools, on one Home screen."
            className="max-w-[330px]"
          />
        </div>
      </section>

      <section className="border-y border-border bg-surface py-5">
        <div className="container-standard flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-ink-secondary">
          <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-forest" /> Your record stays yours</span>
          <span className="inline-flex items-center gap-2"><Lock className="h-4 w-4 text-forest" /> No data sold or used to train AI</span>
          <span className="inline-flex items-center gap-2"><CheckCircle className="h-4 w-4 text-forest" /> Built for real family life</span>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-standard">
          <SectionHeading
            title="Every day brings new questions."
            body="When you're supporting a child's development, even small moments carry weight. You don't have to figure it all out alone."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: ChartLineUp, title: "Is my child making progress?", body: "Small improvements can be hard to see week by week — and easy to miss in a busy family week." },
              { icon: Notebook, title: "How do I remember everything?", body: "Therapy notes, school updates, a worksheet that came home, that one thing the occupational therapist (OT) said last month." },
              { icon: House, title: "What should we try at home?", body: "Turning what the therapist does once a week into something you can practise at home without it feeling like homework." },
              { icon: UsersThree, title: "How do we stay on the same page?", body: "The parent, the therapist, the school — each one holds a different piece of the same child's story." },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-border bg-surface p-6 shadow-s">
                <item.icon className="h-7 w-7 text-forest" aria-hidden />
                <h3 className="mt-4 font-display text-lg text-ink">{item.title}</h3>
                <p className="mt-2 text-[15px] leading-6 text-ink-secondary">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 md:py-20">
        <div className="container-standard">
          <SectionHeading
            eyebrow="Pravnya brings it together"
            title="One quiet place for your child's story."
            body="A voice note after therapy. A worksheet sent home. A goal from the Individualised Education Plan (IEP) you want to keep an eye on. Keep it in one useful place instead of rebuilding the story from memory."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {commitments.map((item) => <FeatureCard key={item.title} {...item} />)}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-standard">
          <SectionHeading
            eyebrow="Start where you are"
            title="You do not have to use everything at once."
            body="Some families begin with a talking board. Others need a visual routine, a place to keep therapy goals, or a clearer way to notice progress. Pravnya lets you start with the support that matters today and add more when you are ready."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-background p-6 shadow-s md:p-8">
              <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-forest">For families</p>
              <h3 className="mt-3 font-display text-2xl text-ink">Make everyday support easier to carry.</h3>
              <p className="mt-3 leading-7 text-ink-secondary">Use AAC, visual schedules, logging and goals in the combination that fits your child and your family right now.</p>
              <Link href={siteConfig.betaUrl} className="mt-5 inline-flex items-center gap-2 font-semibold text-forest hover:gap-3 transition">
                Join the family beta <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
            <div className="rounded-2xl border border-border bg-surface p-6 shadow-s md:p-8">
              <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-forest">For therapists & centres</p>
              <h3 className="mt-3 font-display text-2xl text-ink">Keep home and therapy connected.</h3>
              <p className="mt-3 leading-7 text-ink-secondary">Give families and care teams a shared view of goals, sessions and the small things worth noticing between appointments.</p>
              <Link href="/partners" className="mt-5 inline-flex items-center gap-2 font-semibold text-forest hover:gap-3 transition">
                Explore centre partnerships <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-24 bg-sage-subtle py-16 md:py-20">
        <div className="container-standard">
          <SectionHeading eyebrow="How it works" title="Log. Review. Grow." body="Start with one note. Pravnya makes it useful over time." />
          <div className="mt-12"><Timeline steps={workflowSteps} /></div>
          <div className="mt-10 text-center">
            <Link href="/how-it-works" className="inline-flex items-center gap-2 font-semibold text-forest hover:text-forest-dark">
              See the full walkthrough <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-standard max-w-5xl">
          <SectionHeading
            eyebrow="See it in a moment"
            title="A note becomes something you can act on."
            body="Pick one — a voice note after therapy, a line typed at home, a photo of a worksheet — and see how Pravnya turns it into goal entries you'd approve and a small thing to try."
          />
          <div className="mt-10"><InteractiveDemo /></div>
        </div>
      </section>

      <section className="bg-sage-subtle py-16 md:py-20">
        <div className="container-standard">
          <SectionHeading
            eyebrow="More than a progress tracker"
            title="One companion. Many ways to support your child."
            body="From communication and daily routines to developmental progress, Pravnya is there for the moments that make up your child's day."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: ChatCircleText,
                title: "Talking board",
                body: "Big-button picture AAC in English or Hindi, offline on the phone you already own. For when words are hard.",
                href: "/aac",
                cta: "Explore talking board",
              },
              {
                icon: SquaresFour,
                title: "Visual schedules",
                body: "Picture routines the child follows one step at a time — bath, bedtime, therapy — with gentle reminders.",
                href: "/schedules",
                cta: "Explore visual schedules",
              },
              {
                icon: ChartLineUp,
                title: "Growth & goals",
                body: "Milestones, IEP goals and therapy progress against your child's own history — never ranked against others.",
                href: "/growth",
                cta: "See growth",
              },
              {
                icon: Compass,
                title: "Ask Pravnya",
                body: "Ask a question using your child's own goals and entries, or tell it what happened and it drafts the log for you.",
                href: "/ask-pravnya-ai",
                cta: "Meet Ask Pravnya",
              },
            ].map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group flex flex-col rounded-2xl border border-border bg-background p-6 shadow-s transition hover:border-forest hover:shadow-l"
              >
                <item.icon className="h-7 w-7 text-forest" aria-hidden />
                <h3 className="mt-4 font-display text-lg text-ink">{item.title}</h3>
                <p className="mt-2 text-[15px] leading-6 text-ink-secondary">{item.body}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-forest transition group-hover:gap-2">
                  {item.cta} <ArrowRight className="h-4 w-4" aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface py-14">
        <div className="container-standard">
          <SectionHeading
            title="Different journeys. One shared purpose."
            body="A diagnosis isn't required to begin. Pravnya is used by families for a range of developmental journeys."
          />
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {[
              { label: "Autism", href: "/autism-parent-app" },
              { label: "ADHD", href: "/adhd-parent-app" },
              { label: "Speech & language delays", href: "/speech-therapy-progress-tracker" },
              { label: "Developmental delays" },
              { label: "Hearing loss & communication needs" },
              { label: "Learning differences" },
              { label: "Other developmental needs" },
            ].map((item) =>
              item.href ? (
                <Link
                  key={item.label}
                  href={item.href}
                  className="rounded-full border border-forest/30 bg-forest-subtle px-4 py-2 text-sm font-semibold text-forest transition hover:border-forest hover:bg-forest hover:text-background"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  key={item.label}
                  className="rounded-full border border-border bg-background px-4 py-2 text-sm font-semibold text-ink-secondary"
                >
                  {item.label}
                </span>
              ),
            )}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-standard grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-forest">Meet Pravnya, your AI companion</p>
            <h2 className="mt-4 font-display text-4xl leading-tight text-ink">Ask a question, or tell it what happened.</h2>
            <p className="mt-5 text-lg leading-8 text-ink-secondary">
              Pravnya answers using your child's own goals. If you're describing something that happened, it takes you to logging with your words already filled in — and nothing is saved until you approve it. When it can't help, it says so.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-surface p-6 shadow-l md:p-8">
            <p className="text-sm font-semibold text-forest">After a therapy session, on Home</p>
            <p className="mt-3 text-xl font-semibold leading-8 text-ink">Looks like Aarav had Speech therapy today — want to jot down how it went?</p>
            <p className="mt-3 leading-7 text-ink-secondary">Write it, photograph a note or record a voice note. Pravnya matches it to Aarav's goals, and you approve what's saved.</p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm font-semibold text-forest">
              <span className="rounded-full bg-forest-subtle px-4 py-2">Log it</span>
            </div>
          </div>
        </div>
      </section>

      <FounderTeaser />

      <section className="bg-dark-surface py-16 text-background md:py-20">
        <div className="container-standard grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#9FC5AC]">Our privacy promise</p>
            <h2 className="mt-4 font-display text-4xl leading-tight">Your child's information stays under your control.</h2>
          </div>
          <div className="grid gap-4 text-[#DCE8E0]">
            <p>We do not sell your data.</p>
            <p>We do not use your record to train AI models.</p>
            <p>You decide who joins your child's care team.</p>
            <p>You can delete your account.</p>
            <Link href="/privacy" className="mt-2 font-semibold text-white underline underline-offset-4">Read our privacy promise</Link>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-standard grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-forest">For therapists & centres</p>
            <h2 className="mt-4 font-display text-4xl leading-tight text-ink">Better connected care. Less scattered paper.</h2>
            <p className="mt-5 text-lg leading-8 text-ink-secondary">
              Give your team one workspace for therapy documentation, goal progress and home practice — and share the same record with the parents you support.
            </p>
            <Link
              href="/partners"
              className="mt-6 inline-flex items-center gap-2 font-semibold text-forest hover:gap-3 transition"
            >
              Explore Pravnya for centres <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              "Therapy documentation",
              "Goal and IEP management",
              "Parent collaboration",
              "Home practice sessions",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 rounded-xl border border-border bg-surface p-4">
                <Buildings className="mt-0.5 h-5 w-5 shrink-0 text-forest" aria-hidden />
                <p className="text-[15px] font-semibold text-ink">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface py-14">
        <div className="container-standard grid items-center gap-8 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="flex items-center gap-3 text-forest">
              <DeviceMobileCamera className="h-7 w-7" aria-hidden />
              <p className="text-[13px] font-semibold uppercase tracking-[0.08em]">Wherever your family goes</p>
            </div>
            <h2 className="mt-4 font-display text-3xl leading-tight text-ink md:text-4xl">Pravnya travels with you.</h2>
            <p className="mt-4 text-lg leading-8 text-ink-secondary">
              Log a milestone at home, after therapy or while travelling. Install the Android app, or open Pravnya in any browser — Safari on iPhone and iPad, Chrome on your laptop, Firefox on a desktop. Same account everywhere.
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 md:items-end">
            <Link
              href={siteConfig.googlePlayUrl}
              className="inline-flex rounded-md focus:outline-none focus:ring-2 focus:ring-forest focus:ring-offset-2"
              aria-label="Get Pravnya on Google Play"
              data-analytics-event="download_app"
            >
              <img src="/assets/badges/badge-google-play.png" alt="Get it on Google Play" className="h-14 w-auto" />
            </Link>
            <p className="text-sm text-ink-tertiary">Android · iPhone & iPad (Safari) · Desktop browser</p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-standard">
          <SectionHeading eyebrow="Common questions" title="What parents usually ask." />
          <div className="mt-10"><FaqAccordion items={homeFaq} /></div>
        </div>
      </section>

      <CtaBanner title="Join the beta while we are learning." body="All parent features are free for six months. No credit card required." cta="Join the beta" />
    </>
  );
}

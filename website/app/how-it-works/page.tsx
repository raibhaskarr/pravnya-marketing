import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { Timeline } from "@/components/sections/timeline";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { CtaBanner } from "@/components/ui/cta-banner";
import { SectionHeading } from "@/components/ui/section-heading";
import { PhoneMockup } from "@/components/ui/screenshot-presentations";
import { workflowSteps } from "@/content/pages/shared";
import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";

export const metadata: Metadata = pageMetadata("howItWorks");

const howFaq = [
  { question: "Do I need to use it every day?", answer: "No. Log something when it feels useful to remember. Some families log after every therapy session; others add a note or two each week." },
  { question: "When does Growth become useful?", answer: "Your first approved entry shows up on its goal straight away. Trends become more meaningful as entries build up across days and settings, like home and the centre." },
  { question: "Can I add my child's IEP?", answer: "Yes. Upload a PDF or photo of your child's IEP or therapy plan during setup or later from Goals. Pravnya finds the goals and progress updates in it, and you choose what to add." },
];

export default function HowItWorksPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "How it works", path: "/how-it-works" }]} />
      <Hero centered eyebrow="How it works" title="Start with one note. Build a useful picture over time." body="Add your child, optionally upload their IEP, and log what happened. No filing system to learn." />
      <section className="pb-16 md:pb-20">
        <div className="container-standard">
          <SectionHeading eyebrow="See Pravnya in action" title="A few minutes is enough to see the shape of it." body="Watch how families capture a moment, practise at home and keep useful questions close to the child's goals." />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <article className="overflow-hidden rounded-3xl border border-ink/10 bg-surface shadow-sm">
              <video className="aspect-video w-full bg-forest-dark object-cover" controls playsInline preload="metadata" poster="/assets/screenshots/screenshot-call-explain.webp" aria-label="Pravnya parent walkthrough showing home practice and the parent view">
                <source src="/assets/videos/pravnya-parent-walkthrough.mp4" type="video/mp4" />
              </video>
              <div className="p-6">
                <h2 className="font-display text-xl text-ink">From a goal to a home try</h2>
                <p className="mt-2 text-sm leading-6 text-ink-secondary">See the parent-facing flow: choose a next step, try it at home and keep the result with the rest of the story.</p>
              </div>
            </article>
            <article className="overflow-hidden rounded-3xl border border-ink/10 bg-surface shadow-sm">
              <video className="aspect-video w-full bg-forest-dark object-cover" controls playsInline preload="metadata" poster="/assets/screenshots/screenshot-capture.webp" aria-label="Pravnya quick capture video showing how to log a moment">
                <source src="/assets/videos/pravnya-quick-capture.mp4" type="video/mp4" />
              </video>
              <div className="p-6">
                <h2 className="font-display text-xl text-ink">Log it while it is fresh</h2>
                <p className="mt-2 text-sm leading-6 text-ink-secondary">A short note, a photo or a voice note can become a useful record without turning the moment into paperwork.</p>
              </div>
            </article>
            <article className="overflow-hidden rounded-3xl border border-ink/10 bg-surface shadow-sm">
              <video className="aspect-video w-full bg-forest-dark object-cover" controls playsInline preload="metadata" poster="/assets/screenshots/screenshot-ask-pravnya.webp" aria-label="Ask Pravnya video showing how families can ask questions about their child's record">
                <source src="/assets/videos/pravnya-ask-pravnya.mp4" type="video/mp4" />
              </video>
              <div className="p-6">
                <h2 className="font-display text-xl text-ink">Ask with context</h2>
                <p className="mt-2 text-sm leading-6 text-ink-secondary">Ask Pravnya uses the goals and updates you choose to keep in the record, and says when it cannot help.</p>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className="pb-16 md:pb-20">
        <div className="container-standard">
          <Timeline steps={workflowSteps} />
        </div>
      </section>
      <section className="bg-surface py-16 md:py-20">
        <div className="container-standard grid items-center gap-10 lg:grid-cols-[1fr_0.72fr]">
          <div>
            <SectionHeading align="left" eyebrow="A simple example" title="A therapy session becomes progress you can see." />
            <ol className="mt-8 grid gap-4 text-lg leading-8 text-ink-secondary">
              <li><strong className="text-ink">1.</strong> After Aarav&apos;s speech therapy, write, photograph or record what happened.</li>
              <li><strong className="text-ink">2.</strong> Pravnya&apos;s AI matches it to Aarav&apos;s goals and proposes entries, showing what each is based on.</li>
              <li><strong className="text-ink">3.</strong> You uncheck anything that isn&apos;t right and add the rest.</li>
              <li><strong className="text-ink">4.</strong> The entries show up on Growth, and Activities suggests what to try at home.</li>
            </ol>
          </div>
          <PhoneMockup src="/assets/screenshots/screenshot-ai-review.webp" label="Pravnya AI review" alt="Pravnya AI review screen showing Found 2 pieces of evidence, with two proposed goal entries and an Add 2 approved button" caption="Nothing is saved until you approve it." className="max-w-[280px]" />
        </div>
      </section>
      <section className="bg-forest-subtle py-16 md:py-20">
        <div className="container-standard grid items-center gap-10 lg:grid-cols-[0.72fr_1fr]">
          <PhoneMockup src="/assets/screenshots/screenshot-call-explain.webp" label="Home session runner" alt="Pravnya home session explainer screen: an animated Pravnya guide introduces the practice, with 'We're ready' and 'Do it as a call with Pravnya (hands-free)' buttons." caption="A structured session, run together." className="max-w-[280px]" />
          <div>
            <SectionHeading align="left" eyebrow="Going a step further" title="When the therapist wants you to practise, Pravnya runs it with you." />
            <p className="mt-4 text-lg leading-8 text-ink-secondary">
              The therapist publishes a session — say five tries of &ldquo;name the fruit&rdquo; — and the parent app walks you through it one step at a time. An animated Pravnya guide explains, you put the phone down, you do the activity, then you report how it went. Every try is logged automatically; the therapist sees the summary.
            </p>
            <p className="mt-4 text-lg leading-8 text-ink-secondary">
              The parent can also start a short practice session without a therapist — &ldquo;Practise with Pravnya&rdquo; from Activities picks goals from your child&apos;s own history and keeps it to ten or fifteen minutes.
            </p>
          </div>
        </div>
      </section>
      <section className="py-16 md:py-20">
        <div className="container-standard">
          <SectionHeading eyebrow="Common questions" title="Starting is straightforward." />
          <div className="mt-10"><FaqAccordion items={howFaq} /></div>
        </div>
      </section>
      <CtaBanner title="Ready to join the beta?" body="All parent features are free for six months. No credit card required." cta="Join the beta" />
    </>
  );
}

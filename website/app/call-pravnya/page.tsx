import type { Metadata } from "next";
import { PhoneCall, Lock, Ear, Hand, Stethoscope, HandTap, WaveTriangle } from "@phosphor-icons/react/dist/ssr";
import { Hero } from "@/components/sections/hero";
import { FeatureCard } from "@/components/ui/feature-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { PhoneMockup } from "@/components/ui/screenshot-presentations";
import { CtaBanner } from "@/components/ui/cta-banner";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("callPravnya");

const cards = [
  {
    icon: Hand,
    title: "Prop the phone up, use both hands with your child.",
    body: "The whole point: you shouldn't be looking at a screen when you're meant to be with your child. Call Pravnya, lean the phone against a book, do the activity. Pravnya does the thinking about where you are in the session.",
  },
  {
    icon: Ear,
    title: "Pravnya listens; nothing is recorded.",
    body: "Your voice goes straight to the model and back as speech. We don't save the audio, we don't save what was said. Only the structured tally — Ball, 2 of 3 — lands as entries in your child's record.",
  },
  {
    icon: PhoneCall,
    title: "One session, up to eight short calls.",
    body: "You don't need to finish in one call. Step out, come back in ten minutes, tap Call Pravnya again — the session resumes where you left it. Up to eight calls per session, enough for a messy real-life evening.",
  },
  {
    icon: Lock,
    title: "Each call is locked to your child's session.",
    body: "The call token is minted by Pravnya when you tap, and it can only move the session you're in. It can't answer unrelated questions, it can't look at another child's goals, it can't make new entries by itself. The parent's app is still the one in charge.",
  },
];

export default function CallPravnyaPage() {
  return (
    <>
      <Hero
        centered
        eyebrow="Call Pravnya"
        title="Your therapist builds the session. You run it hands-free."
        body="A speech therapist or special educator publishes a short practice session for your child. You tap Call Pravnya, prop the phone up, and do it by voice — Pravnya reads each activity aloud, listens as your child tries, and tallies the result."
      />

      <section className="pb-20">
        <div className="container-standard">
          <SectionHeading
            align="center"
            title="Three people, one clear job each."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Stethoscope,
                step: "Step 1 — Therapist",
                title: "Publishes a home session.",
                body: "Your child's therapist picks the activities to practise this week — Ball hand-to-hand, Naming colours, Yes/no questions — with a target like three of three, from inside Pravnya.",
              },
              {
                icon: HandTap,
                step: "Step 2 — Parent",
                title: "Taps Call Pravnya when you're free.",
                body: "On the child's Activities tab, open the session the therapist shared and tap Call Pravnya. Prop the phone against a cushion. Keep both hands free.",
              },
              {
                icon: WaveTriangle,
                step: "Step 3 — Pravnya",
                title: "Reads, listens, counts.",
                body: "Pravnya reads the first activity out loud, listens while you do it, and asks what to tally. You say &ldquo;ball two of three with a little help&rdquo; — Pravnya reads it back, you say yes, and it moves to the next activity.",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-border bg-surface p-6 shadow-s">
                <item.icon className="h-7 w-7 text-forest" aria-hidden />
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.08em] text-forest">{item.step}</p>
                <h3 className="mt-2 font-display text-xl text-ink">{item.title}</h3>
                <p className="mt-3 leading-7 text-ink-secondary">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-standard">
          <SectionHeading
            title="What you see on the phone."
            body="Three screens, one short practice. Prop the phone up, tap Start call, and Pravnya takes it from there."
          />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <PhoneMockup
              src="/assets/screenshots/screenshot-call-start.webp"
              label="Start call screen"
              alt="Call Pravnya prep screen: 'Talk it through with Pravnya, hands-free' with a few setup tips and a Start call button."
              caption="Before — set up in 10 seconds."
            />
            <PhoneMockup
              src="/assets/screenshots/screenshot-call-explain.webp"
              label="Pravnya explains the session"
              alt="Session explain screen: Pravnya introduces the practice, with a 'We're ready' button and the option to do it as a hands-free call."
              caption="Pravnya explains what to do."
            />
            <PhoneMockup
              src="/assets/screenshots/screenshot-call-live.webp"
              label="Call in progress"
              alt="Call Pravnya live screen: Listening indicator, Activity 1 of 4, and the current activity instructions on a dark green background."
              caption="During — Pravnya listens; you focus on your child."
            />
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-standard max-w-3xl">
          <SectionHeading
            align="left"
            title="What a call sounds like."
            body="Pravnya: &ldquo;Ball hand-to-hand, three tries. Ready?&rdquo; You and your child do it. Pravnya: &ldquo;How did that go?&rdquo; You: &ldquo;Two of three, with a little help.&rdquo; Pravnya reads it back, you say yes, and it moves to the next activity. The therapist sees the tally after the call ends."
          />
        </div>
      </section>

      <section className="bg-forest-subtle py-20">
        <div className="container-standard">
          <SectionHeading title="A few things we decided deliberately." />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {cards.map((card) => <FeatureCard key={card.title} {...card} />)}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-standard max-w-3xl">
          <SectionHeading
            title="Early access."
            body="Call Pravnya runs on real-time voice AI, which is new and expensive. We've turned it on for families on the free plan too, at limits we can sustain. If the limit matters to your family, write to us."
          />
        </div>
      </section>

      <CtaBanner
        title="Try Call Pravnya tonight."
        body="Open your child's home session from the Activities tab, tap Call Pravnya, and do the first activity by voice."
      />
    </>
  );
}

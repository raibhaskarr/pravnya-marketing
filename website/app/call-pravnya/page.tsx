import type { Metadata } from "next";
import { PhoneCall, Lock, Ear, Hand } from "@phosphor-icons/react/dist/ssr";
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
        title="A voice call for when your hands are full."
        body="The therapist published a home session. Your child is right there. You don't want to be reading from a screen. Tap Call Pravnya and do it by voice."
      />

      <section className="pb-20">
        <div className="container-standard grid items-center gap-10 lg:grid-cols-2">
          <SectionHeading
            align="left"
            title="How it goes."
            body="You tap Call Pravnya from inside the session. Pravnya reads the first activity, listens as you and your child do it, counts the tries, and asks what to record. You say &ldquo;ball two of three with a little help&rdquo; — Pravnya reads it back, you say yes. On to the next activity."
          />
          <PhoneMockup label="Pravnya screenshot"
            src="/assets/screenshots/screenshot-call-pravnya.webp"
            alt="Call Pravnya screen with a listening indicator and the current activity step shown"
            caption="A voice call, not a video call."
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

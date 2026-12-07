import type { Metadata } from "next";
import { CalendarCheck, Clock, Image as ImageIcon, Lock } from "@phosphor-icons/react/dist/ssr";
import { Hero } from "@/components/sections/hero";
import { FeatureCard } from "@/components/ui/feature-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { IpadMockup, PhoneMockup, TwoPhoneComparison } from "@/components/ui/screenshot-presentations";
import { CtaBanner } from "@/components/ui/cta-banner";
import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";

export const metadata: Metadata = pageMetadata("schedules");

const cards = [
  {
    icon: CalendarCheck,
    title: "Three kinds, one for every moment.",
    body: "First / Then for a short deal (dentist first, then ice cream). Routine for the usual sequence (brush teeth, wash face, change clothes). Day plan for the whole day (Mon: therapy, park, lunch). Mix of therapist-set and parent-set; both edit from the same screen.",
  },
  {
    icon: ImageIcon,
    title: "15 built-in routines to start from.",
    body: "Bath, Haircut, Doctor, Market, Calming down, Washing hands, Waiting turn, Therapy session for home, Bedtime, School morning — all in English and Hindi. Centres can save their own templates for every child they see.",
  },
  {
    icon: Clock,
    title: "Learns the usual time.",
    body: "If you open the Bath schedule around 7pm most nights, Pravnya starts nudging you at 6:50. No alarms to set by hand, no fixed times to argue with on a messy evening. The learned time is a suggestion; the parent can set an exact time instead.",
  },
  {
    icon: Lock,
    title: "Your photos belong to your family.",
    body: "Upload a photo of the real brush, the real park, the real bowl your child uses. We strip location and camera metadata on upload, serve the image through short-lived links tied to one viewer, and never share it beyond the kid's care team. A link that leaks goes stale in under an hour.",
  },
];

export default function SchedulesPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Visual schedules", path: "/schedules" }]} />
      <Hero
        centered
        eyebrow="Visual schedules"
        title="Show what's coming next with a picture, not a sentence."
        body="Set up by the therapist for home practice, or by you for your family's own routines. The child follows one step at a time — big on the screen, tap to hear it, tick it off when done. Reminders arrive before the usual time."
      />

      <section className="pb-20">
        <div className="container-standard grid items-center gap-10 lg:grid-cols-2">
          <SectionHeading
            align="left"
            title="One step, big on the screen."
            body="Hand the phone to the child, or hold it up where they can see. The current step is big and clear; tap it to hear the word out loud. When they're done, tap Done — the next step takes over. No scrolling, no small text, nothing else to look at."
          />
          <IpadMockup label="Pravnya screenshot"
            src="/assets/screenshots/screenshot-schedule-step-ipad.webp"
            alt="Visual schedule mid-routine on an iPad: one large picture fills the screen with a Done button at the bottom"
            caption="One step at a time, child's-eye view on an iPad."
          />
        </div>
      </section>

      <section className="bg-forest-subtle py-20">
        <div className="container-standard">
          <SectionHeading title="Built with real days in mind." />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {cards.map((card) => <FeatureCard key={card.title} {...card} />)}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-standard grid items-center gap-10 lg:grid-cols-2">
          <SectionHeading
            align="left"
            title="English or हिन्दी."
            body="Every built-in routine comes in both. A child whose parent speaks Hindi gets Hindi labels; the therapist can open the same routine in English to show it to a colleague. Photos you add work in both."
          />
          <TwoPhoneComparison
            left={{
              src: "/assets/screenshots/screenshot-schedule-english.webp",
              label: "App screenshot: Bath time schedule in English",
              alt: "English bath time routine showing the first of seven steps, Undress",
            }}
            right={{
              src: "/assets/screenshots/screenshot-schedule-hindi.webp",
              label: "App screenshot: Bedtime schedule in Hindi",
              alt: "Hindi bedtime routine labelled सोने का समय",
            }}
          />
        </div>
      </section>

      <section className="bg-forest-subtle py-20">
        <div className="container-standard grid items-center gap-10 lg:grid-cols-2">
          <PhoneMockup
            src="/assets/screenshots/screenshot-schedule-reminder.webp"
            label="Schedule reminder notification"
            alt="Phone lock screen showing a Pravnya notification: 'Bath time in 10 minutes. Maya's bath schedule — tap to open.'"
            caption="A reminder lands ten minutes before the usual time."
          />
          <SectionHeading
            align="left"
            title="A gentle nudge before it's time."
            body="The reminder goes to the parent's phone, not the child's. It's short, and it says which schedule. Tap to open. The parent decides whether they want reminders for a particular schedule at all; each one can be turned off from Profile → Notifications."
          />
        </div>
      </section>

      <CtaBanner
        title="Try a picture schedule tonight."
        body="Pick a built-in routine — Bath, Bedtime, Washing hands — and try it with your child this evening. Swap the pictures for your own photos later."
      />
    </>
  );
}

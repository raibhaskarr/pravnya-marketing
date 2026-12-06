import type { Metadata } from "next";
import Link from "next/link";
import { Heart, Lock, UsersThree } from "@phosphor-icons/react/dist/ssr";
import { Hero } from "@/components/sections/hero";
import { CtaBanner } from "@/components/ui/cta-banner";
import { FeatureCard } from "@/components/ui/feature-card";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { SectionHeading } from "@/components/ui/section-heading";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("parents");

const reasons = [
  { icon: Heart, title: "Less to remember alone", body: "Save the detail while it is fresh instead of reconstructing it before an appointment." },
  { icon: UsersThree, title: "Home and therapy, side by side", body: "See how your child's goals are going at home and at the centre, in one place." },
  { icon: Lock, title: "Control stays with you", body: "Approve every AI suggestion before it is saved. Decide who joins your child's care team, and delete your account when you want." },
];

const faq = [
  { question: "Does my child need a diagnosis?", answer: "No. Pravnya is useful for any family keeping track of development, support, school or therapy information." },
  { question: "Will Pravnya compare my child with others?", answer: "No. Pravnya focuses on your child's own information over time and does not diagnose or rank children." },
  { question: "Can my child's therapist be part of it?", answer: "Yes. From Profile, invite your child's therapist by email to join their care team. You can resend or cancel an invite, and remove anyone from the care team at any time." },
];

export default function ParentsPage() {
  return (
    <>
      <Hero centered eyebrow="For parents" title="A calmer way to hold what matters." body="Keep the moments, questions and professional updates you may need later—without carrying all of it in your head." />
      <section className="pb-16 md:pb-20">
        <div className="container-standard grid gap-6 md:grid-cols-3">
          {reasons.map((reason) => <FeatureCard key={reason.title} {...reason} />)}
        </div>
      </section>
      <section className="bg-sage-subtle py-16 md:py-20">
        <div className="container-standard">
          <SectionHeading
            eyebrow="Choose your first step"
            title="Start with the support your family needs today."
            body="You do not need to set up the whole app at once. Begin with communication, routines or a clearer view of progress, then add more when it becomes useful."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              { title: "Help my child communicate", body: "Try a picture-based talking board in English or Hindi.", href: "/aac", link: "Explore the talking board" },
              { title: "Make routines easier", body: "Show one step at a time with a visual schedule.", href: "/schedules", link: "Explore visual schedules" },
              { title: "Understand progress", body: "Keep goals and everyday observations together over time.", href: "/growth", link: "Explore Growth" },
            ].map((item) => (
              <Link key={item.title} href={item.href} className="group rounded-2xl border border-border bg-background p-6 shadow-s transition hover:border-forest hover:shadow-l">
                <h3 className="font-display text-xl text-ink">{item.title}</h3>
                <p className="mt-3 leading-7 text-ink-secondary">{item.body}</p>
                <span className="mt-5 inline-flex font-semibold text-forest transition group-hover:translate-x-0.5">{item.link} →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-surface py-16 md:py-20">
        <div className="container-standard grid gap-10 lg:grid-cols-2">
          <SectionHeading align="left" eyebrow="What Pravnya is" title="A private child development companion." body="It helps you log what happened, keep your child's goals in one place and see how they are growing." />
          <SectionHeading align="left" eyebrow="What Pravnya is not" title="Not a doctor, diagnosis or score." body="Pravnya supports your record of your child's goals. Professionals remain essential for medical, clinical and educational decisions." />
        </div>
      </section>
      <section className="py-16 md:py-20">
        <div className="container-standard">
          <SectionHeading eyebrow="Questions parents ask" title="Clear answers before you start." />
          <div className="mt-10"><FaqAccordion items={faq} /></div>
        </div>
      </section>
      <CtaBanner title="Join the beta with your family." body="All parent features are free for six months. No credit card required." cta="Join the beta" />
    </>
  );
}

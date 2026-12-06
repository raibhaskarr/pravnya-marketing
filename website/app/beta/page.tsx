import type { Metadata } from "next";
import { CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { Hero } from "@/components/sections/hero";
import { BetaInterestForm } from "@/components/forms/beta-interest-form";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("beta");

const benefits = [
  "All parent features free for six months",
  "Early access to new features as we learn",
  "A direct conversation with the Pravnya team",
  "No credit card and no commitment",
];

export default function BetaPage() {
  return (
    <>
      <Hero
        centered
        eyebrow="Pravnya beta"
        title="Help us build what families and care teams need."
        body="All parent features are free for six months. No credit card required. Tell us a little about yourself and we’ll follow up personally."
        primaryCta="Complete the interest form"
        primaryHref="#beta-interest-form"
      />
      <section id="beta-interest-form" className="bg-surface py-16 md:py-20">
        <div className="container-standard grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div className="lg:sticky lg:top-8">
            <p className="text-sm font-semibold uppercase tracking-[0.08em] text-forest">What beta means</p>
            <h2 className="mt-4 font-display text-3xl leading-tight text-ink md:text-4xl">A useful first version, shaped with real families.</h2>
            <ul className="mt-8 grid gap-5">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex gap-3 text-lg leading-7 text-ink-secondary">
                  <CheckCircle className="mt-1 h-5 w-5 shrink-0 text-forest" weight="fill" aria-hidden />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 leading-7 text-ink-secondary">We’re also speaking with therapists and centres about small pilot groups. If that’s you, tell us what your current workflow looks like.</p>
          </div>
          <BetaInterestForm />
        </div>
      </section>
    </>
  );
}

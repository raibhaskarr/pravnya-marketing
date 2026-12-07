import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ChartLineUp,
  ChatCircleText,
  CheckCircle,
  FileArrowUp,
  HouseLine,
  NotePencil,
  Target,
  UsersThree,
  SpeakerHigh,
  CalendarCheck,
  PhoneCall,
  BookOpenText,
  Translate,
  PencilSimple,
  User,
  Users,
} from "@phosphor-icons/react/dist/ssr";
import { CtaBanner } from "@/components/ui/cta-banner";
import { Hero } from "@/components/sections/hero";
import { PhoneMockup } from "@/components/ui/screenshot-presentations";
import { FeatureCard } from "@/components/ui/feature-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";

export const metadata: Metadata = pageMetadata("features");

const features = [
  {
    icon: NotePencil,
    title: "Log a session your way",
    body: "Tap the camera button on Home and choose how to tell Pravnya what happened: write a note, take a photo of a handwritten or printed note or worksheet, or record a voice note.",
    src: "/assets/screenshots/screenshot-capture.webp",
    alt: "Pravnya Log screen on the Write tab with a parent's note about breakfast and a morning routine typed in",
    caption: "Write it, photograph it or say it.",
  },
  {
    icon: CheckCircle,
    title: "Review with AI, then approve",
    body: "Pravnya's AI matches what happened to your child's existing goals and proposes entries — the goal, how it went, how much help was needed and how your child responded. Each suggestion shows what it is based on and how confident the AI is. Uncheck anything that isn't right, then add the rest. Nothing is saved until you approve it.",
    src: "/assets/screenshots/screenshot-ai-review.webp",
    alt: "Pravnya AI review screen showing Found 2 pieces of evidence, with two proposed goal entries and an Add 2 approved button",
    caption: "You approve every entry before it is saved.",
  },
  {
    icon: Target,
    title: "Your child's goals, in one place",
    body: "See every goal with its developmental area and skill, how many entries it has and where it came from — your IEP upload or your care team. Open a goal to see recent entries, or log something for it by hand.",
    src: "/assets/screenshots/screenshot-goals.webp",
    alt: "Pravnya Goals list showing a child's goals with their developmental area, skill and number of entries",
    caption: "Every goal, with the entries behind it.",
  },
  {
    icon: FileArrowUp,
    title: "Upload an IEP or therapy plan",
    body: "Upload a PDF or photo of your child's IEP or therapy plan, during setup or later from Goals. Pravnya finds new goals and progress updates on goals your child already has. You review them and add only what's right.",
    src: "/assets/screenshots/screenshot-iep-upload.webp",
    alt: "Pravnya IEP upload review showing new goals found and updates to existing goals, ready for the parent to approve",
    caption: "New goals and updates, ready for your review.",
  },
  {
    icon: ChartLineUp,
    title: "See growth in your child's own story",
    body: "Growth shows how each goal is going against your child's own history — never compared with other children. Simple wording like \"Getting stronger\" or \"Still building\", a coloured bar for the last five tries, and milestones like a first success or a skill showing up at home.",
    src: "/assets/screenshots/screenshot-growth.webp",
    alt: "Pravnya Growth screen showing a growth highlight, summary tiles and goals with trend wording and coloured bars",
    caption: "Progress measured against your own child, over time.",
  },
  {
    icon: HouseLine,
    title: "Try this at home",
    body: "Activities shows the goals your child has done at the centre but hasn't tried much at home — and walks you through how to try one. Each activity carries its own step list (your therapist's notes if they wrote them; otherwise general steps for that skill), with example prompts and what counts as success. Tap Done to log how the try went.",
    src: "/assets/screenshots/screenshot-activities.webp",
    alt: "Activities screen showing goals and suggestions to try at home",
    caption: "Ideas to try at home, connected to your child’s goals.",
  },
  {
    icon: ChatCircleText,
    title: "Ask Pravnya",
    body: "Ask a question, or tell Pravnya what happened, from the chat box on Home. It answers using your child's own goals — in English or Hindi, whichever you set. If you're describing something that happened, it takes you to logging with your words already filled in. If it's a clinical judgement call, it says to ask your therapist — and offers to save the question for them.",
    src: "/assets/screenshots/screenshot-ask-pravnya.webp",
    alt: "Pravnya Home chat showing a parent's question and Pravnya's answer, with a Save for my therapist button",
    caption: "Answers grounded in your child's goals.",
    href: "/ask-pravnya-ai",
  },
  {
    icon: SpeakerHigh,
    title: "A talking board for your child",
    body: "Give a child who doesn't speak with words a way to be heard. Big picture buttons that say the word out loud when tapped, arranged on the board the therapist sets up — put together into a sentence your child can show you or speak. 21 built-in templates, in English and Hindi. Works offline.",
    src: "/assets/screenshots/screenshot-aac-board.webp",
    alt: "Pravnya mealtime AAC board with hungry, water and more in the sentence bar",
    caption: "Tap pictures to build sentences — in English or Hindi.",
    href: "/aac",
  },
  {
    icon: CalendarCheck,
    title: "Picture schedules the child can follow",
    body: "First / Then, Routine, or a full day plan. One picture at a time, big on the screen, tap to hear it, tick it off when done. The therapist builds it; the parent can add photos from home. Reminders arrive before the usual time, learned from when you actually open the schedule.",
    src: "/assets/screenshots/screenshot-schedule-step.webp",
    alt: "Bath time visual schedule showing the Undress step with a Done button",
    caption: "Show what's coming next with a picture.",
    href: "/schedules",
  },
  {
    icon: BookOpenText,
    title: "Home practice sessions, guided by Pravnya",
    body: "The therapist publishes a session — say five tries of \"name the fruit\" — and the parent app walks you through it one step at a time. An animated Pravnya guide explains, you put the phone down, you do the activity, then you report how each try went. Every try is logged automatically; the therapist sees the summary.",
    src: "/assets/screenshots/screenshot-call-explain.webp",
    alt: "Home session runner screen: an animated Pravnya guide introduces the practice, with 'We're ready' and 'Do it as a call with Pravnya (hands-free)' buttons.",
    caption: "A structured session, run together.",
    href: "/how-it-works#home-sessions",
  },
  {
    icon: PhoneCall,
    title: "Call Pravnya when your hands are full",
    body: "Hands-free. Prop the phone up, tap Call Pravnya, and Pravnya walks you through the session by voice. You do the activity with your child; Pravnya listens, counts the tries, and reads the tally back. Nothing is recorded or saved; only the structured tally lands as entries.",
    src: "/assets/screenshots/screenshot-call-live.webp",
    alt: "Call Pravnya live screen: Listening indicator, Activity 1 of 4, and the current activity instructions on a dark green background.",
    caption: "A voice call, not a video call.",
    href: "/call-pravnya",
  },
  {
    icon: UsersThree,
    title: "Care team and schedule",
    body: "Invite your child's therapist by email. Once they join, they can write progress updates, build the home practice sessions, set up the picture schedules and the talking board, and share the IEP they wrote — all of which the parent app surfaces. The parent adds the weekly therapy slots so Pravnya can nudge you to log after each one.",
    src: "/assets/screenshots/screenshot-care-team.webp",
    alt: "Pravnya Profile showing the child's care team with a therapist and a pending invite, and a weekly therapy schedule",
    caption: "You decide who joins. They can do their work in here.",
  },
];

const smallCards = [
  {
    icon: Translate,
    title: "English or हिन्दी",
    body: "The whole app, and Ask Pravnya's replies, in English or Hindi. Pick on the Welcome screen or any time from Profile.",
  },
  {
    icon: PencilSimple,
    title: "Fix what you logged",
    body: "Edited an entry by accident? Open it and change the result, the date, the support level — or delete it outright. Only entries you logged yourself.",
  },
  {
    icon: User,
    title: "Your account is yours",
    body: "Change your name, password or language from Profile. Export everything or delete the account with a 30-day grace.",
  },
  {
    icon: Users,
    title: "More than one child?",
    body: "Switch between kids from the Home header. Each gets their own goals, board, schedules and therapist invites.",
  },
];

export default function FeaturesPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "What you can do", path: "/features" }]} />
      <Hero centered eyebrow="What you can do" title="Log it. See it grow. Try it at home." body="Pravnya helps you record what happened, keep your child's goals in one place and see how they are growing. The AI proposes; you decide." />
      <section className="pb-20">
        <div className="container-standard grid gap-12 md:gap-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <article key={feature.title} className="grid min-w-0 items-center gap-8 rounded-2xl border border-border bg-surface p-6 shadow-s md:p-10 lg:grid-cols-[1fr_0.72fr]">
                <div className={index % 2 ? "lg:order-2" : ""}>
                  <Icon className="h-9 w-9 text-forest" weight="duotone" aria-hidden />
                  <h2 className="mt-5 font-display text-4xl leading-tight text-ink">{feature.title}</h2>
                  <p className="mt-4 max-w-2xl text-lg leading-8 text-ink-secondary">{feature.body}</p>
                  {"href" in feature && feature.href ? (
                    <Link
                      href={feature.href}
                      className="mt-5 inline-flex items-center gap-1.5 text-base font-semibold text-forest transition hover:gap-2"
                    >
                      See more <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                  ) : null}
                </div>
                <PhoneMockup src={feature.src} label={feature.title} alt={feature.alt} caption={feature.caption} className="max-w-[270px]" />
              </article>
            );
          })}
        </div>
      </section>
      <section className="bg-forest-subtle py-16">
        <div className="container-standard">
          <SectionHeading title="A few more things, worth saying out loud." />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {smallCards.map((card) => <FeatureCard key={card.title} {...card} />)}
          </div>
        </div>
      </section>
      <CtaBanner title="Start with one note in the beta." body="All parent features are free for six months. No credit card required." cta="Join the beta" />
    </>
  );
}

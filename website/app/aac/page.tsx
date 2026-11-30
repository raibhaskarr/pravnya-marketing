import type { Metadata } from "next";
import { ChatCircleText, Microphone, UsersThree, WifiSlash, Image as ImageIcon } from "@phosphor-icons/react/dist/ssr";
import { Hero } from "@/components/sections/hero";
import { FeatureCard } from "@/components/ui/feature-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { PhoneMockup, TwoPhoneComparison } from "@/components/ui/screenshot-presentations";
import { CtaBanner } from "@/components/ui/cta-banner";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("aac");

const cards = [
  {
    icon: UsersThree,
    title: "The therapist sets it up. The parent can edit too.",
    body: "The speech therapist or special educator decides what goes on the board — core words, topic pages, the words this child actually needs. The parent can add their own buttons at home. A weekly summary shows which words the child tapped most, and which pages stay quiet, so the therapist can adjust.",
  },
  {
    icon: ChatCircleText,
    title: "Start with a ready-made board.",
    body: "21 built-in templates from Pravnya, in English and Hindi: a 24-cell core board, First Words, Mealtime, Play, Feelings, Bedtime, School, plus topic boards for actions, body parts, feelings, clothes, prepositions, wh-questions, and more. Centres can save their own templates for all their kids.",
  },
  {
    icon: Microphone,
    title: "Your voice, not a robot.",
    body: "Record a real voice for any word — mama in the child's own tone, a sibling's name, the word for water in your language. Short clips, kept on the child's board. The phone's voice is the fallback; your voice is the first choice.",
  },
  {
    icon: WifiSlash,
    title: "Works even without signal.",
    body: "The board is kept on the phone. Your child can still talk if the Wi-Fi drops, in a car park, in a metro tunnel, at a doctor's office with bad reception. The pictures are cached; the voices are cached; the app opens.",
  },
  {
    icon: ImageIcon,
    title: "Pictures made for Indian families.",
    body: "Buttons use ARASAAC pictograms (open-licensed, Indian-language friendly) with Mulberry as a fallback. If a word isn't in the picture library — your grandmother's face, your dog's name, the exact bowl on your kitchen shelf — add a photo you took yourself.",
  },
];

export default function AacPage() {
  return (
    <>
      <Hero
        centered
        eyebrow="AAC talking board"
        title="Hand them the phone. Let them talk."
        body="A picture board that works offline, in English or Hindi, shaped around what your child actually wants to say. Tap pictures to build a sentence, play it back, keep going."
      />

      <section className="pb-20">
        <div className="container-standard grid items-center gap-10 lg:grid-cols-2">
          <SectionHeading
            align="left"
            title="Tap pictures to build a sentence."
            body="Big buttons. One tap says the word out loud. Tap several and the sentence bar at the top fills up — tap it to speak the whole thing. A page button opens the next topic (food, feelings, actions). Hold to exit so a child's tap by accident doesn't close it."
          />
          <PhoneMockup label="Pravnya screenshot"
            src="/assets/screenshots/screenshot-aac-board.webp"
            alt="Pravnya AAC board open on a core 24-cell page, with four words in the sentence bar at the top"
            caption="A core board on the home page, sentence bar on top."
          />
        </div>
      </section>

      <section className="bg-forest-subtle py-20">
        <div className="container-standard">
          <SectionHeading title="Built for children who need to talk, right now." />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {cards.map((card) => <FeatureCard key={card.title} {...card} />)}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-standard grid items-center gap-10 lg:grid-cols-2">
          <SectionHeading
            align="left"
            title="English or हिन्दी, or both."
            body="Every built-in board comes in English and Hindi. A child can have one in each; a parent can switch languages for the same board. The spoken voice follows the board's language, with a Hindi word for water instead of an English one when you tap पानी."
          />
          <TwoPhoneComparison
            left={{
              src: "/assets/screenshots/screenshot-aac-english.webp",
              label: "App screenshot: AAC board in English",
              alt: "English Core-24 AAC board open on the Home page",
            }}
            right={{
              src: "/assets/screenshots/screenshot-aac-hindi.webp",
              label: "App screenshot: AAC board in Hindi",
              alt: "Hindi Mealtime AAC board with Devanagari labels and ARASAAC pictograms",
            }}
          />
        </div>
      </section>

      <section className="bg-forest-subtle py-20">
        <div className="container-standard grid items-center gap-10 lg:grid-cols-2">
          <PhoneMockup label="Pravnya screenshot"
            src="/assets/screenshots/screenshot-aac-weekly.webp"
            alt="Weekly AAC usage card on the parent's Home screen showing top words tapped and quiet pages"
            caption="The weekly summary a parent sees on Home."
          />
          <SectionHeading
            align="left"
            title="The therapist can see what's working."
            body="Pravnya counts taps (never what was said, never audio). Per-day bars, top words, quiet pages, cells never tapped. The therapist looks at that view before the next session and moves words the child uses to easier squares, retires pages that stay empty, adds the words the child is asking for by pointing elsewhere."
          />
        </div>
      </section>

      <CtaBanner
        title="Try the talking board."
        body="Open Pravnya in a browser or install from Google Play. If your child uses picture cards today, you can start with a built-in board tonight."
      />
    </>
  );
}

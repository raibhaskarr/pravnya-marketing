import type { Metadata } from "next";
import { ChatCircleText, Microphone, UsersThree, WifiSlash, Image as ImageIcon, CurrencyInr, Translate, LinkSimple, DeviceMobile, Images } from "@phosphor-icons/react/dist/ssr";
import { Hero } from "@/components/sections/hero";
import { FeatureCard } from "@/components/ui/feature-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { IpadMockup, PhoneMockup, TwoPhoneComparison } from "@/components/ui/screenshot-presentations";
import { CtaBanner } from "@/components/ui/cta-banner";
import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";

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
      <Breadcrumbs items={[{ name: "Talking board", path: "/aac" }]} />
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
          <IpadMockup label="Pravnya screenshot"
            src="/assets/screenshots/screenshot-aac-board-ipad.webp"
            alt="Pravnya core AAC board on an iPad: 12 big cells (I, you, want, more, not, help, go, all done, plus four topic folders), sentence bar on top showing &ldquo;I want help&rdquo;"
            caption="A core board on an iPad, sentence bar showing &ldquo;I want help.&rdquo;"
          />
        </div>
      </section>

      <section className="pb-20">
        <div className="container-standard">
          <SectionHeading
            title="How Pravnya's talking board is different."
            body="If your child already uses a dedicated AAC app or device, you know they're often expensive, English-only, and don't talk to the rest of your child's therapy record."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {[
              { icon: CurrencyInr, title: "Free.", body: "Not ₹25,000. Not ₹40,000. Free on the parent app for every child you add." },
              { icon: Translate, title: "Hindi-first, not a translation.", body: "English and Hindi boards side by side. Speech in both languages. Add your own words in either." },
              { icon: LinkSimple, title: "Part of the same record.", body: "The taps go to the same place as therapy notes, IEP goals and home sessions — not a separate silo." },
              { icon: DeviceMobile, title: "The phone you already own.", body: "Works on any Android phone or iPad with a browser. No dedicated AAC device to buy and carry." },
              { icon: Images, title: "Imagery made for India.", body: "ARASAAC pictograms (open-licensed, Indian-language friendly) with Mulberry as a fallback. Add real photos from your kitchen or family." },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-border bg-surface p-5 shadow-s">
                <item.icon className="h-6 w-6 text-forest" aria-hidden />
                <h3 className="mt-3 font-display text-lg text-ink">{item.title}</h3>
                <p className="mt-2 text-[15px] leading-6 text-ink-secondary">{item.body}</p>
              </div>
            ))}
          </div>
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
              label: "App screenshot: Mealtime AAC board in English",
              alt: "English Mealtime AAC board — 12 cells with English labels and ARASAAC pictograms",
            }}
            right={{
              src: "/assets/screenshots/screenshot-aac-hindi.webp",
              label: "App screenshot: Mealtime AAC board in Hindi",
              alt: "Hindi Mealtime AAC board — same 12 cells with Devanagari labels",
            }}
          />
        </div>
      </section>

      <section className="bg-forest-subtle py-20">
        <div className="container-standard grid items-center gap-10 lg:grid-cols-2">
          <PhoneMockup
            src="/assets/screenshots/screenshot-aac-weekly.webp"
            label="Weekly AAC usage summary"
            alt="Parent Home screen showing the weekly AAC usage card: top words (I, want, help, more, go), a seven-day bar chart of taps per day, pages visited this week (Home, Actions, Feelings), and cells the child hasn't tried yet."
            caption="What the parent sees every time they open Pravnya."
          />
          <SectionHeading
            align="left"
            title="Both of you see the same picture."
            body="Pravnya counts taps (never what was said, never audio) and turns them into a weekly summary: top words the child used, a day-by-day chart, pages visited, and cells they haven't tried yet. The parent sees it on Home. The therapist sees the same data in more detail before the next session, and quietly adjusts the board based on what's working."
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

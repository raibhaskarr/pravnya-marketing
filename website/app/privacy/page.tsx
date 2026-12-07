import type { Metadata } from "next";
import { CheckCircle, Lock, ShieldCheck, XCircle } from "@phosphor-icons/react/dist/ssr";
import { Hero } from "@/components/sections/hero";
import { FeatureCard } from "@/components/ui/feature-card";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("privacy");

const lastUpdated = "July 3, 2026";

export default function PrivacyPage() {
  return (
    <>
      <Hero centered eyebrow="Privacy" title="Your child's story belongs to your family. Not to us." body="Privacy is not a feature we added. It is the foundation we built on." />
      <p className="pb-8 text-center text-sm text-ink-secondary">Last updated: {lastUpdated}</p>
      <section className="pb-16 md:pb-20">
        <div className="container-standard">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-forest">Privacy at a glance</p>
            <h2 className="mt-3 font-display text-3xl text-ink md:text-4xl">You stay in charge of the record.</h2>
            <p className="mt-4 text-lg leading-8 text-ink-secondary">These are the promises that matter most when you are deciding whether to put your child&apos;s information in an app.</p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              ["Not sold", "We do not sell your child's information."],
              ["Not used to train AI", "Your family record is not used to train our AI models."],
              ["Parent-controlled", "You decide who joins the care team and can remove them."],
              ["Export or delete", "You can export your record or delete your account."],
            ].map(([title, body]) => <FeatureCard key={title} icon={CheckCircle} title={title} body={body} />)}
          </div>
        </div>
      </section>
      <section className="bg-forest-subtle py-20">
        <div className="container-standard">
          <h2 className="text-center font-display text-4xl">Three things that will never happen.</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              ["We will never sell your data.", "Your child's developmental record is not for sale, at any price, to any party, for any purpose."],
              ["We will never use your record to train AI models.", "What you observe about your child stays in your record."],
              ["We will never share your data without your explicit permission.", "Your record is shared only when you initiate a share."],
            ].map(([title, body]) => <FeatureCard key={title} icon={XCircle} title={title} body={body} />)}
          </div>
        </div>
      </section>
      <section className="py-20">
        <div className="container-standard grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-4xl">What happens to your data — specifically.</h2>
            <div className="mt-8 space-y-5 text-base leading-7 text-ink-secondary">
              <p>Your record is stored on secure servers. All data is encrypted at rest and in transit.</p>
              <p>The AI models Pravnya uses are trained on general datasets, not on individual family records.</p>
              <p>Export your complete record or delete a child&apos;s profile any time, right from the app — Data and Export on a child&apos;s profile, or Danger Zone settings to delete. You can also email <a href="mailto:support@pravnya.com" className="text-forest underline">support@pravnya.com</a> if you&apos;d rather we handle a request for you.</p>
              <p>When enabled for the marketing site only (pravnya.com), Pravnya uses Google Analytics 4 to understand which pages parents find useful and where onboarding falls apart. We send which page you visited and basic clicks like tapping Join the beta — never your child&apos;s information. IP addresses are anonymised, advertising cookies are off, and Google can&apos;t use what it receives from us to personalise ads. The parent app itself (where your child&apos;s record lives) runs no analytics. Sign-in uses a token stored on your device, not a cookie. The marketing site does not load this measurement unless its deployment has a Google Analytics ID configured.</p>
              <p>Your data is stored and processed in the United States today, regardless of where your family is located.</p>
            </div>
          </div>
          <div className="grid gap-5">
            <FeatureCard icon={Lock} title="Encrypted in transit" body="All production data flows must use encrypted transport." />
            <FeatureCard icon={ShieldCheck} title="Access is limited" body="Production access is limited to authorized personnel only." />
          </div>
        </div>
      </section>
      <section className="bg-surface py-16 md:py-20">
        <div className="container-standard grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-forest">When AI is involved</p>
            <h2 className="mt-3 font-display text-3xl text-ink md:text-4xl">The AI helps organise your record. It does not take over.</h2>
          </div>
          <div className="space-y-4 text-lg leading-8 text-ink-secondary">
            <p>Your note, photo, voice note or plan may be sent to the AI service needed for that feature to work.</p>
            <p>Pravnya asks the AI to work from your child&apos;s goals and record. It proposes a match or answer; you review it before anything is saved.</p>
            <p>AI suggestions are not a diagnosis, treatment plan or substitute for your child&apos;s therapist, teacher or doctor. If Pravnya cannot answer safely, it should say so.</p>
            <p>For the specific services involved and what each receives, see <a href="#service-providers" className="font-semibold text-forest underline underline-offset-4">the service provider list below</a>.</p>
          </div>
        </div>
      </section>
      <section id="service-providers" className="bg-forest-subtle py-20 scroll-mt-24">
        <div className="container-standard">
          <h2 className="font-display text-4xl">Who we work with.</h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-ink-secondary">
            A small number of vendors process data on our behalf so Pravnya can work. None of them can use your child&apos;s record for anything except providing the service listed below to us.
          </p>
          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-forest/20 text-ink-secondary">
                  <th className="py-3 pr-4 font-semibold">Vendor</th>
                  <th className="py-3 pr-4 font-semibold">What they receive</th>
                  <th className="py-3 font-semibold">Used for</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-forest/10">
                {[
                  ["Anthropic", "Notes, observations, and images you or Pravnya's AI generate — never used to train their models.", "Ask Pravnya and other AI features"],
                  ["Google (Gemini, Vertex AI, Cloud Storage)", "Same as above, plus voice recordings and photos/videos you upload.", "AI features and secure media storage"],
                  ["MSG91", "Your phone number and one-time verification codes only.", "Phone verification"],
                  ["Google Workspace", "Names and email addresses for messages Pravnya sends on your behalf.", "Account and invitation emails"],
                  ["Google Analytics 4 (marketing site only)", "Anonymised page views and clicks on pravnya.com. Never your child's record.", "Understanding which pages help parents"],
                  ["Cloudinary", "Centre/organization logo images only — never your child's data.", "Centre branding"],
                  ["Render", "Your account and record data, encrypted at rest.", "Application hosting (United States)"],
                ].map(([vendor, receives, usedFor]) => (
                  <tr key={vendor}>
                    <td className="py-3 pr-4 font-semibold text-ink">{vendor}</td>
                    <td className="py-3 pr-4 text-ink-secondary">{receives}</td>
                    <td className="py-3 text-ink-secondary">{usedFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}

"use client";

import { useState } from "react";
import { Microphone, NotePencil, Image as ImageIcon, Target, Sparkle, ArrowRight } from "@phosphor-icons/react";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

type Scenario = {
  id: string;
  chipLabel: string;
  inputIcon: typeof NotePencil;
  inputKind: string;
  inputBody: string;
  goals: { domain: string; skill: string; support: "Independent" | "With a cue" | "With support" }[];
  activity: string;
};

const scenarios: Scenario[] = [
  {
    id: "speech-fruit",
    chipLabel: "After speech therapy",
    inputIcon: Microphone,
    inputKind: "A voice note the parent recorded on the way home",
    inputBody:
      "Today Aarav identified an apple and a banana independently. He needed a little help saying the words.",
    goals: [
      { domain: "Receptive language", skill: "Identifies familiar objects", support: "Independent" },
      { domain: "Expressive language", skill: "Names familiar objects", support: "With a cue" },
    ],
    activity:
      "At snack time, lay out an apple and a banana. Point and ask “apple or banana?” — give him a moment, then model the word with a short, clear “apple”. Celebrate the pointing, not just the word.",
  },
  {
    id: "ot-dressing",
    chipLabel: "After an OT session",
    inputIcon: NotePencil,
    inputKind: "A line a parent typed on the Home screen",
    inputBody:
      "Maya pulled her socks on by herself today. Still needs help lining up the heel and smoothing the top.",
    goals: [
      { domain: "Self-care", skill: "Puts on socks", support: "With a cue" },
      { domain: "Fine motor", skill: "Pinch and pull with both hands", support: "Independent" },
    ],
    activity:
      "Keep practising first thing in the morning, sitting on the bed. Hand her the sock with the heel-cup already facing the right way for a week — the heel step tends to generalise once the pull part is reliable.",
  },
  {
    id: "home-moment",
    chipLabel: "A moment at home",
    inputIcon: ImageIcon,
    inputKind: "A photo of a worksheet + one line",
    inputBody:
      "Rohan drew a face today — eyes, mouth and hair. First time he added hair without being asked.",
    goals: [{ domain: "Drawing & pre-writing", skill: "Adds features to a face", support: "Independent" }],
    activity:
      "Keep this one in the Journey. Show it to the OT this week — this is the kind of generalising-without-cue she asks about. A few more faces over the next fortnight tells us it's stable, not a one-off.",
  },
];

const supportToneClass: Record<Scenario["goals"][number]["support"], string> = {
  Independent: "bg-forest-subtle text-forest",
  "With a cue": "bg-[#FBF1D9] text-[#8A5A1C]",
  "With support": "bg-[#FBE4DC] text-[#8A3A1C]",
};

export function InteractiveDemo() {
  const [activeId, setActiveId] = useState(scenarios[0].id);
  const active = scenarios.find((s) => s.id === activeId) ?? scenarios[0];
  const Input = active.inputIcon;

  return (
    <div>
      <div role="tablist" aria-label="Choose a scenario" className="flex flex-wrap gap-2">
        {scenarios.map((s) => {
          const isActive = s.id === activeId;
          return (
            <button
              key={s.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                if (s.id !== activeId) {
                  setActiveId(s.id);
                  trackEvent("demo_scenario_switch", { scenario: s.id });
                }
              }}
              className={cn(
                "rounded-full border px-5 py-2 text-sm font-semibold transition",
                isActive
                  ? "border-forest bg-forest text-background"
                  : "border-border bg-surface text-ink-secondary hover:border-forest hover:text-forest",
              )}
            >
              {s.chipLabel}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <div className="rounded-2xl border border-border bg-surface p-6 shadow-s">
          <div className="flex items-center gap-2 text-forest">
            <Input className="h-5 w-5" aria-hidden />
            <p className="text-xs font-semibold uppercase tracking-[0.08em]">{active.inputKind}</p>
          </div>
          <p className="mt-4 text-lg leading-7 text-ink">&ldquo;{active.inputBody}&rdquo;</p>
        </div>

        <div className="rounded-2xl border border-border bg-background p-6 shadow-s">
          <div className="flex items-center gap-2 text-forest">
            <Target className="h-5 w-5" aria-hidden />
            <p className="text-xs font-semibold uppercase tracking-[0.08em]">
              Pravnya suggests these goal entries
            </p>
          </div>
          <ul className="mt-4 space-y-3">
            {active.goals.map((g) => (
              <li
                key={`${g.domain}-${g.skill}`}
                className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-xl border border-border bg-surface px-4 py-3"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.06em] text-ink-tertiary">
                    {g.domain}
                  </p>
                  <p className="mt-0.5 text-[15px] font-semibold text-ink">{g.skill}</p>
                </div>
                <span
                  className={cn(
                    "rounded-full px-3 py-1 text-xs font-semibold",
                    supportToneClass[g.support],
                  )}
                >
                  {g.support}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-ink-tertiary">
            In the real app, nothing is saved until you approve it.
          </p>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-forest/30 bg-forest-subtle p-6 shadow-s">
        <div className="flex items-center gap-2 text-forest">
          <Sparkle className="h-5 w-5" aria-hidden />
          <p className="text-xs font-semibold uppercase tracking-[0.08em]">A small thing to try</p>
        </div>
        <p className="mt-3 text-[16px] leading-7 text-ink">{active.activity}</p>
      </div>

      <p className="mt-5 flex items-center justify-between gap-3 text-xs text-ink-tertiary">
        <span>Illustrative examples — synthetic children, no AI runs on this page.</span>
        <a
          href="/features"
          className="inline-flex items-center gap-1 font-semibold text-forest hover:gap-2 transition"
        >
          See how it works in the app <ArrowRight className="h-3.5 w-3.5" aria-hidden />
        </a>
      </p>
    </div>
  );
}

import { User } from "@phosphor-icons/react/dist/ssr";
import { company } from "@/content/company";

/** The founder note shown on /about. Set `company.founder.name` in content/company.ts
 *  to turn the placeholder (generic silhouette + draft copy) into a signed note with
 *  the real photo. No code change needed to go live. */
export function FounderStory({ variant = "full" }: { variant?: "full" | "home" }) {
  const { founder } = company;
  const filled = Boolean(founder.name);
  const compact = variant === "home";

  const title = compact
    ? "Why we built Pravnya."
    : "Built with understanding. Designed with purpose.";

  return (
    <section className={compact ? "py-16" : "bg-surface py-20"}>
      <div className="container-standard max-w-4xl">
        <div className="grid items-center gap-10 md:grid-cols-[auto_1fr]">
          <div className="justify-self-center">
            <PhotoOrPlaceholder src={founder.photoSrc} initials={initialsFor(founder.name)} size={compact ? 112 : 144} />
          </div>
          <div>
            <h2 className="font-display text-3xl leading-tight text-ink md:text-4xl">{title}</h2>
            <p className="mt-5 text-[17px] leading-8 text-ink-secondary">{founder.message}</p>
            <p className="mt-5 text-base font-semibold text-ink">
              {filled ? (
                <>
                  — {founder.url ? (
                    <a href={founder.url} rel="noopener noreferrer" target="_blank" className="hover:text-forest">
                      {founder.name}
                    </a>
                  ) : (
                    founder.name
                  )}
                  {founder.role ? <span className="ml-1 text-ink-secondary">· {founder.role}</span> : null}
                </>
              ) : (
                <span className="text-ink-secondary">— The team at Pravnix Labs</span>
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function PhotoOrPlaceholder({ src, initials, size }: { src?: string; initials: string; size: number }) {
  if (src) {
    return (
      <img
        src={src}
        alt=""
        aria-hidden
        className="rounded-full border-4 border-forest-subtle object-cover shadow-l"
        style={{ width: size, height: size }}
      />
    );
  }
  return (
    <div
      className="flex items-center justify-center rounded-full border-4 border-forest-subtle bg-forest-subtle text-forest shadow-l"
      style={{ width: size, height: size }}
      aria-hidden
    >
      {initials ? (
        <span className="font-display text-3xl font-semibold">{initials}</span>
      ) : (
        <User weight="duotone" className="h-14 w-14" />
      )}
    </div>
  );
}

function initialsFor(name: string): string {
  if (!name) return "";
  return name
    .split(/\s+/)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .filter(Boolean)
    .slice(0, 2)
    .join("");
}

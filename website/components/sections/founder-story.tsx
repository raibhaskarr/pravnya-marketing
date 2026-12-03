import Link from "next/link";
import { ArrowRight, User } from "@phosphor-icons/react/dist/ssr";
import { company } from "@/content/company";

/** The founder story shown on /about. Renders the shared `message` + one card per
 *  person in `company.founders.people`. Each card shows a photo (or a silhouette
 *  placeholder when `photoSrc` is omitted), the name and the role. To go live,
 *  fill names + photos in `content/company.ts` — no code change needed. */
export function FounderStory() {
  const { founders } = company;
  const people = founders.people.filter((p) => p.name) ?? [];
  const hasPeople = people.length > 0;

  return (
    <section className="bg-surface py-20">
      <div className="container-standard max-w-4xl text-center">
        <h2 className="font-display text-3xl leading-tight text-ink md:text-4xl">
          Built with understanding. Designed with purpose.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-[17px] leading-8 text-ink-secondary">
          {founders.message}
        </p>

        <div
          className={
            hasPeople && people.length > 1
              ? "mt-12 grid gap-10 sm:grid-cols-2"
              : "mt-12 flex justify-center"
          }
        >
          {hasPeople ? (
            people.map((person) => <FounderCard key={person.name} person={person} />)
          ) : (
            <PlaceholderCard />
          )}
        </div>
      </div>
    </section>
  );
}

function FounderCard({ person }: { person: { name: string; role: string; photoSrc?: string; url?: string } }) {
  return (
    <div className="flex flex-col items-center">
      <PhotoOrPlaceholder src={person.photoSrc} initials={initialsFor(person.name)} size={140} />
      <p className="mt-5 font-display text-xl font-semibold text-ink">
        {person.url ? (
          <a href={person.url} rel="noopener noreferrer" target="_blank" className="hover:text-forest">
            {person.name}
          </a>
        ) : (
          person.name
        )}
      </p>
      <p className="mt-1 max-w-xs text-sm text-ink-secondary">{person.role}</p>
    </div>
  );
}

function PlaceholderCard() {
  return (
    <div className="flex flex-col items-center">
      <PhotoOrPlaceholder size={140} initials="" />
      <p className="mt-5 text-base font-semibold text-ink-secondary">— The team at Pravnix Labs</p>
    </div>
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

/** Compact variant shown on the home page. Two small avatars + one tight line +
 *  a link to /about. Uses the same `company.founders` content; renders a neutral
 *  placeholder when no names are filled. */
export function FounderTeaser() {
  const { founders } = company;
  const people = founders.people.filter((p) => p.name) ?? [];
  const hasPeople = people.length > 0;

  const names = hasPeople
    ? people.map((p) => p.name).join(" & ")
    : "the team at Pravnix Labs";

  return (
    <section className="py-14">
      <div className="container-standard">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 rounded-2xl border border-border bg-surface p-8 shadow-s md:flex-row md:gap-8 md:p-10">
          <div className="flex shrink-0 -space-x-4">
            {hasPeople ? (
              people.slice(0, 2).map((person) => (
                <PhotoOrPlaceholder
                  key={person.name}
                  src={person.photoSrc}
                  initials={initialsFor(person.name)}
                  size={72}
                />
              ))
            ) : (
              <PhotoOrPlaceholder size={72} initials="" />
            )}
          </div>
          <div className="flex-1 text-center md:text-left">
            <p className="font-display text-xl text-ink md:text-2xl">
              Built by a mother and an aunt, raising a child on the autism spectrum.
            </p>
            <p className="mt-2 text-sm text-ink-secondary">{names} · Pravnix Labs</p>
          </div>
          <Link
            href="/about"
            className="inline-flex shrink-0 items-center gap-2 font-semibold text-forest transition hover:gap-3"
          >
            Read our story <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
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

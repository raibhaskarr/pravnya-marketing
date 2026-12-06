import { Button } from "@/components/ui/button";
import { PlaceholderFrame } from "@/components/ui/placeholder-frame";
import { siteConfig } from "@/content/site";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  title: string;
  body?: string;
  primaryCta?: string;
  primaryHref?: string;
  secondaryCta?: string;
  secondaryHref?: string;
  placeholder?: string;
  visualSrc?: string;
  visualAlt?: string;
  visualCaption?: string;
  centered?: boolean;
};

export function Hero({
  eyebrow,
  title,
  body,
  primaryCta = "Join the beta",
  primaryHref = siteConfig.betaUrl,
  secondaryCta,
  secondaryHref = "/how-it-works",
  placeholder,
  visualSrc,
  visualAlt,
  visualCaption,
  centered = false,
}: Props) {
  return (
    <section className="w-full max-w-full overflow-hidden py-14 md:py-24">
      <div className={cn("container-standard grid items-center gap-12", centered ? "text-center" : "lg:grid-cols-[1.08fr_0.92fr]")}>
        <div className={cn("min-w-0", centered ? "mx-auto max-w-4xl" : "max-w-3xl")}>
          {eyebrow ? (
            <p className="mb-5 inline-flex border-b border-forest pb-2 text-[13px] font-semibold uppercase tracking-[0.08em] text-forest">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="max-w-full break-words font-display text-[36px] font-semibold leading-[1.08] text-ink sm:text-[44px] md:text-[58px] lg:text-[68px]">
            {title}
          </h1>
          {body ? <p className={cn("mt-6 max-w-full break-words text-lg leading-8 text-ink-secondary md:text-xl md:leading-9", centered && "mx-auto max-w-3xl")}>{body}</p> : null}
          <div className={cn("mt-8 flex w-full max-w-full flex-col gap-4 sm:w-auto sm:flex-row", centered && "justify-center")}>
            <Button href={primaryHref} className="w-full sm:w-auto">{primaryCta}</Button>
            {secondaryCta ? (
              <Button href={secondaryHref} variant="ghost" className="w-full sm:w-auto">
                {secondaryCta}
              </Button>
            ) : null}
          </div>
        </div>
        {!centered && visualSrc ? (
          <figure className="min-w-0 max-w-full rounded-2xl border border-border bg-surface p-4 shadow-l">
            <div className="overflow-hidden rounded-xl border border-border bg-background">
              <img src={visualSrc} alt={visualAlt ?? ""} className="h-full min-h-[440px] w-full max-w-full object-cover" />
            </div>
            {visualCaption ? <figcaption className="mt-4 text-center text-sm text-ink-secondary">{visualCaption}</figcaption> : null}
          </figure>
        ) : !centered && placeholder ? (
          <PlaceholderFrame label={placeholder} tall />
        ) : null}
      </div>
    </section>
  );
}

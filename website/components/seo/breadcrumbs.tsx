import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd } from "@/lib/seo";

type BreadcrumbItem = {
  name: string;
  path: string;
};

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(items)} />
      <nav aria-label="Breadcrumb" className="container-standard pt-5 text-sm text-ink-tertiary">
        <ol className="flex flex-wrap items-center gap-2">
          <li><Link href="/" className="transition hover:text-forest">Home</Link></li>
          {items.map((item, index) => (
            <li key={item.path} className="flex items-center gap-2">
              <span aria-hidden="true">/</span>
              {index === items.length - 1 ? (
                <span aria-current="page" className="text-ink-secondary">{item.name}</span>
              ) : (
                <Link href={item.path} className="transition hover:text-forest">{item.name}</Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

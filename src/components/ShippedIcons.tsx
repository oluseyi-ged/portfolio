import Image from "next/image";
import { work } from "@/content/work";

/**
 * The six files as their real shipped app icons, pulled from each App Store
 * listing. Fidelity Bank has no public listing, so it keeps its name instead.
 */
export function ShippedIcons() {
  return (
    <ul className="grid grid-cols-3 gap-3">
      {work.map((p) => (
        <li key={p.slug}>
          <a
            href={`#${p.slug}`}
            className="group block focus-visible:outline-3"
            aria-label={`${p.name}, ${p.client}`}
          >
            {p.icon ? (
              <Image
                src={p.icon}
                alt={`${p.name} app icon`}
                width={512}
                height={512}
                sizes="(max-width: 768px) 28vw, 10vw"
                className="aspect-square w-full object-cover transition-transform duration-300 group-hover:-translate-y-1"
              />
            ) : (
              <span className="flex aspect-square w-full items-center justify-center bg-surface p-3 text-center text-ink transition-transform duration-300 group-hover:-translate-y-1">
                <span className="t-small font-medium">{p.name}</span>
              </span>
            )}
          </a>
        </li>
      ))}
    </ul>
  );
}

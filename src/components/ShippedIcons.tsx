import Image from "next/image";
import { work } from "@/content/work";

/**
 * Every filed project as its real shipped app icon, pulled from each App Store
 * listing. Anything without a public listing keeps its name instead.
 *
 * `compact` packs them tighter where the grid is a side note rather than one of
 * the page's pictures.
 */
export function ShippedIcons({ compact = false }: { compact?: boolean }) {
  return (
    <ul
      className={
        compact ? "grid grid-cols-4 gap-2.5" : "grid grid-cols-3 gap-3"
      }
    >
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
                sizes={
                  compact
                    ? "(max-width: 768px) 22vw, 8vw"
                    : "(max-width: 768px) 30vw, 11vw"
                }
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

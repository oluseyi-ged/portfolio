import type { Metadata } from "next";
import { Cabinet } from "@/components/Cabinet";
import { Reveal } from "@/components/Reveal";
import { ShippedIcons } from "@/components/ShippedIcons";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Banking, payments and customer conversations: Quickteller, Prospa, GIGXPad, MySME, Fidelity Bank and eBanqo Chat.",
};

export default function WorkPage() {
  return (
    <section className="py-12 md:py-20">
      <div className="mx-(--page-x) mb-14 grid gap-10 md:grid-cols-12 md:gap-12">
        <Reveal className="md:col-span-7">
          <h1 className="t-display mb-5 max-w-[12ch]">The cabinet</h1>
          <p className="t-sub mb-5 max-w-[40ch]">
            Six products I helped ship: banking, payments and the customer
            conversations around them.
          </p>
          <p className="t-body max-w-[56ch] text-muted">
            One folder per engagement. Every number below appears on my CV; where
            a project has no public listing, it is here as words only. Pull a tab
            to open the file, or filter the drawer by what a thing was built with.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-4 md:col-start-9 md:self-end">
          <h2 className="t-small mb-3 text-muted">Shipped and on the stores</h2>
          <ShippedIcons compact />
        </Reveal>
      </div>

      <Cabinet />
    </section>
  );
}

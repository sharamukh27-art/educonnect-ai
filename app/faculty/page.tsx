import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { faculty, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Faculty",
  description: `The teachers at ${site.name} and how they teach.`,
};

export default function Faculty() {
  return (
    <>
      <PageIntro title="The people who teach here">
        {site.isDemo
          ? "These are sample profiles. A real institute's teachers, photographs and qualifications go here."
          : "Meet the teachers and see how each of them runs a class."}
      </PageIntro>
      <ul className="wrap grid gap-x-14 pb-20 md:grid-cols-2">
        {faculty.map((t) => (
          <li key={t.name} className="border-t border-rule py-8">
            <h2>{t.name}</h2>
            <p className="mt-1 font-semibold text-gold-ink">{t.teaches}</p>
            <p className="mt-4 max-w-prose">{t.approach}</p>
          </li>
        ))}
      </ul>
    </>
  );
}

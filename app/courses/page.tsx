import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { courses } from "@/lib/site";

export const metadata: Metadata = {
  title: "Courses",
  description: "Mathematics, science and English classes for Classes 6 to 12, with days and timings.",
};

export default function Courses() {
  return (
    <>
      <PageIntro title="Courses for Classes 6 to 12">
        Every course below has a fixed batch. Fees depend on the number of subjects, so we share them when you enquire.
      </PageIntro>
      <ul className="wrap pb-20">
        {courses.map((c) => (
          <li key={c.id} id={c.id} className="grid gap-x-10 gap-y-3 border-t border-rule py-7 target:bg-paper md:grid-cols-[1.1fr_1.6fr_1fr]">
            <div>
              <h2 className="text-2xl sm:text-3xl">{c.name}</h2>
              <p>{c.classes}</p>
            </div>
            <p className="max-w-prose">{c.covers}</p>
            <div className="md:text-right">
              <p className="font-semibold text-navy">{c.days}</p>
              <p className="tabular-nums">{c.time}</p>
              <Link
                href={`/admissions?${new URLSearchParams({ grade: c.grade, subject: c.subject })}`}
                aria-label={`Enquire about ${c.name}, ${c.classes}`}
                className="text-link mt-2 inline-flex min-h-11 items-center"
              >
                Enquire
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

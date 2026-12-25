import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `How ${site.name} teaches, and what parents can expect.`,
};

const principles = [
  ["Batches stay small", "A teacher should be able to look at every notebook in the room during a class. When a batch gets too big for that, we open another."],
  ["Tests come back marked", "Each chapter ends with a written test. Students get it back with corrections, then redo the questions they missed."],
  ["Parents hear from us early", "If a student falls behind or misses classes, we call home that week and do not wait for the exam."],
];

export default function About() {
  return (
    <>
      <PageIntro title="A coaching centre run like a good classroom">
        {site.name} teaches mathematics, science and English to students in Classes 6 to 12.
      </PageIntro>
      <div className="wrap pb-16">
        {principles.map(([title, text]) => (
          <section key={title} className="grid gap-3 border-t border-rule py-8 md:grid-cols-[1fr_1.6fr] md:gap-10">
            <h2 className="text-2xl sm:text-3xl">{title}</h2>
            <p className="max-w-prose">{text}</p>
          </section>
        ))}
      </div>
      <div className="bg-paper">
        <div className="wrap flex flex-wrap items-center justify-between gap-6 py-12">
          <h2>See whether it suits your child</h2>
          <Link href="/admissions" className="button">Start an enquiry</Link>
        </div>
      </div>
    </>
  );
}

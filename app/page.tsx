import Link from "next/link";
import { Star } from "@/components/Star";
import { Timetable } from "@/components/Timetable";
import { grades, site, subjects } from "@/lib/site";

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy text-ivory">
        <Star className="pointer-events-none absolute -top-24 -right-40 size-[34rem] text-white/[0.045]" />
        {/* A plain GET form: it opens /admissions with the answers filled in, even without JavaScript. */}
        <form action="/admissions" className="wrap relative py-16 sm:py-24">
          <h1 className="sr-only">{site.name}: coaching for Classes 6 to 12</h1>
          <p className="max-w-4xl font-display text-[2.6rem] leading-[1.35] sm:text-6xl sm:leading-[1.35]">
            My child is in{" "}
            <select name="grade" aria-label="Class" defaultValue="Class 10" className="blank">
              {grades.map((g) => <option key={g}>{g}</option>)}
            </select>{" "}
            and needs help with{" "}
            <select name="subject" aria-label="Subject" defaultValue="Mathematics" className="blank">
              {subjects.map((s) => <option key={s}>{s}</option>)}
            </select>
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <button className="button-gold">Start an enquiry</button>
            <p className="max-w-sm text-ivory/85">Fill in the blanks, leave a number, and a teacher will call you back.</p>
          </div>
        </form>
      </section>

      <section className="wrap py-16 sm:py-24">
        <h2>This week at {site.shortName}</h2>
        <p className="mt-3 mb-8 max-w-2xl">Choose a class to see what it covers. Classes 6 to 8 finish by 5:15 pm on weekdays.</p>
        <Timetable />
      </section>

      <section className="bg-paper">
        <div className="wrap grid gap-10 py-16 sm:py-20 md:grid-cols-[1fr_1.4fr] md:gap-16">
          <h2>What happens after you enquire</h2>
          <ol className="list-decimal space-y-5 pl-6 marker:font-display marker:text-2xl marker:text-gold-ink">
            <li className="pl-3">A staff member reads your enquiry and calls you to understand what the student needs.</li>
            <li className="pl-3">The student sits in on one class to see whether the pace and the teacher suit them.</li>
            <li className="pl-3">You get the batch timing and fees in writing, and decide in your own time.</li>
          </ol>
        </div>
      </section>

      <section className="wrap py-16 sm:py-20">
        <h2 className="max-w-2xl">Four teachers, and every student knows all of them</h2>
        <p className="mt-4 max-w-2xl">
          Read how each of them runs a class on the <Link href="/faculty" className="text-link">faculty page</Link>.
        </p>
      </section>
    </>
  );
}

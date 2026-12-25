import Link from "next/link";
import { courses } from "@/lib/site";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** A weekly timetable on wide screens, and a day-by-day list on phones. */
export function Timetable() {
  return (
    <div className="grid border-t-2 border-navy md:grid-cols-6 md:border-b">
      {days.map((day) => (
        <section key={day} className="grid grid-cols-[4rem_1fr] border-b border-rule md:block md:border-r md:border-b-0 md:last:border-r-0">
          <h3 className="pt-4 text-xl md:border-b md:border-rule md:px-3 md:pb-3">{day}</h3>
          <ul>
            {courses
              .filter((c) => c.days.split(", ").includes(day))
              .sort((a, b) => parseFloat(a.time.replace(":", ".")) - parseFloat(b.time.replace(":", ".")))
              .map((c) => (
                <li key={c.id} className="border-b border-rule last:border-b-0">
                  <Link href={`/courses#${c.id}`} className="block py-3.5 leading-snug hover:bg-paper md:px-3">
                    <span className="block font-semibold text-navy">{c.name}</span>
                    <span className="block text-base">{c.classes}</span>
                    <span className="block text-base tabular-nums">{c.time}</span>
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

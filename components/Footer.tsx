import Link from "next/link";
import { mapsUrl, whatsappUrl } from "@/lib/links";
import { site } from "@/lib/site";

export function Footer() {
  const whatsapp = whatsappUrl();
  return (
    <footer className="bg-navy text-ivory">
      <div className="wrap grid gap-8 py-12 sm:grid-cols-2">
        <div>
          <p className="font-display text-2xl">{site.name}</p>
          <p className="mt-2 max-w-sm text-ivory/80">{site.address}. Open {site.hours}.</p>
        </div>
        <ul className="sm:justify-self-end">
          {[
            ["/admissions", "Send an enquiry"],
            [`mailto:${site.email}`, site.email],
            [mapsUrl(), "Open in Google Maps"],
            ...(whatsapp ? [[whatsapp, "Message on WhatsApp"]] : []),
            ["/contact#privacy", "How we use your details"],
          ].map(([href, label]) => (
            <li key={href}>
              <Link href={href} className="inline-flex min-h-10 items-center decoration-gold decoration-2 underline-offset-4 hover:underline">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

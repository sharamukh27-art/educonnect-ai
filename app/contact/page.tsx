import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { mapsUrl, whatsappUrl } from "@/lib/links";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Address, opening hours and contact details for ${site.name}.`,
};

export default function Contact() {
  const whatsapp = whatsappUrl();
  return (
    <>
      <PageIntro title="Visit, write or message">
        For admission, the <Link href="/admissions" className="text-link">enquiry form</Link> is quickest because it reaches the right teacher.
      </PageIntro>
      <dl className="wrap grid pb-16 md:grid-cols-3 md:gap-10">
        <div className="border-t border-rule py-6">
          <dt className="font-display text-2xl text-navy">Address</dt>
          <dd className="mt-2">
            {site.address}
            <br />
            <a href={mapsUrl()} target="_blank" rel="noopener noreferrer" className="text-link inline-flex min-h-11 items-center">Open in Google Maps</a>
          </dd>
        </div>
        <div className="border-t border-rule py-6">
          <dt className="font-display text-2xl text-navy">Hours</dt>
          <dd className="mt-2">{site.hours}</dd>
        </div>
        <div className="border-t border-rule py-6">
          <dt className="font-display text-2xl text-navy">Write to us</dt>
          <dd className="mt-2">
            <a href={`mailto:${site.email}`} className="text-link inline-flex min-h-11 items-center">{site.email}</a>
            {whatsapp && (
              <>
                <br />
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="text-link inline-flex min-h-11 items-center">Message on WhatsApp</a>
              </>
            )}
          </dd>
        </div>
      </dl>
      <section id="privacy" className="bg-paper">
        <div className="wrap py-14">
          <h2>How we use your details</h2>
          <div className="mt-4 max-w-prose space-y-4">
            <p>We store what you enter in the enquiry form so that our staff can contact you about admission. We do not sell it.</p>
            <p>An automated tool reads the class, subject and message to sort enquiries for our staff. It does not receive the name, phone number or email fields, and it makes no admission decisions.</p>
            <p>To see, correct or delete your details, write to <a href={`mailto:${site.email}`} className="text-link">{site.email}</a>.</p>
          </div>
        </div>
      </section>
    </>
  );
}

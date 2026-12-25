import type { Metadata } from "next";
import { Suspense } from "react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { PageIntro } from "@/components/PageIntro";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Admissions",
  description: `Send an admission enquiry to ${site.name}.`,
};

export default function Admissions() {
  return (
    <>
      <PageIntro title="Tell us about the student">
        It takes about two minutes. A staff member reads every enquiry and calls you back.
        {site.isDemo && " This is a demonstration, so please use made-up details."}
      </PageIntro>
      <div className="wrap pb-20">
        <Suspense fallback={<p>Loading the form</p>}>
          <EnquiryForm />
        </Suspense>
      </div>
    </>
  );
}

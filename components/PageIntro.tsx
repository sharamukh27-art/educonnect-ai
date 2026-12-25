import type { ReactNode } from "react";

export function PageIntro({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="wrap pt-14 pb-10 sm:pt-20 sm:pb-14">
      <h1 className="max-w-3xl">{title}</h1>
      <p className="mt-5 max-w-2xl text-xl leading-relaxed">{children}</p>
    </div>
  );
}

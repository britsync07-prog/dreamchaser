import type { Metadata } from "next";
import { ASSET } from "@/components/sites/dreamchasersac/site-data";

export const metadata: Metadata = { title: "Personal Professional Development - Dream Chasers" };

const a = (p: string) => `${ASSET}/${p}`;

export default function PersonalProfessionalDevelopmentPage() {
  return (
    <main className="flex-1 bg-dc-cream">
      <div className="mx-auto max-w-[1240px] px-6 py-16">
        <h1 className="font-display text-[32px] font-medium text-dc-navy">
          Personal Professional Development
        </h1>
        <p className="mt-5 text-[15px] leading-[27px] text-dc-ink">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec
          ullamcorper mattis, pulvinar dapibus leo. Pellentesque eget nisl at nunc
          consequat blandit. Proin id magna in metus vehicula laoreet. Nulla facilisi.
        </p>
      </div>
    </main>
  );
}

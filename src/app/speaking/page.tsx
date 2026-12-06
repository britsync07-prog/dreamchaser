import type { Metadata } from "next";
import { ASSET } from "@/components/sites/dreamchasersac/site-data";
import { PageHero } from "@/components/sites/dreamchasersac/PageHero";

export const metadata: Metadata = { title: "Speaking - Dream Chasers" };

const a = (p: string) => `${ASSET}/${p}`;

export default function SpeakingPage() {
  return (
    <main className="flex-1">
      <PageHero
        image={a("2025/12/Flyer-General.1-1024x576.png")}
        title="Speaking"
        subtitle="Treasured Teachers"
        overlay={0.35}
      />

      <section className="bg-dc-cream py-16 md:py-24">
        <div className="mx-auto max-w-[1240px] px-6">
          <p className="font-slab text-[26px] font-medium text-dc-navy mb-8">
            I am available for speaking engagements, workshops and seminars. Inquire for booking
            at:{" "}
            <a
              href="mailto:uta@dream-chasers.org"
              className="font-semibold text-dc-primary hover:underline"
            >
              uta@dream-chasers.org
            </a>
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={a("2025/12/Uta-Schmidt-1536x864.png")}
              alt="Uta Schmidt"
              className="w-full rounded-lg object-cover shadow-lg"
            />
            <div>
              <h2 className="font-display text-[30px] font-semibold leading-[38px] text-dc-navy">
                Treasured Teachers
              </h2>
              <p className="mt-4 text-[15px] leading-[27px] text-dc-ink">
                Uta Schmidt has interviewed prominent leaders from different walks of life on
                matters of personal growth and destiny. Among these leaders are the late Desmond
                Tutu, Les Brown, Bill Johnson, Paul Young, Rolland & Heidi Baker, Loren
                Cunningham, Andrew White and more. With the insights she has gained she brings
                about ground-breaking insight in self-retrieval, realization and healing. My
                sessions with her helped me release a lot of tension, get to the roots of my
                self-sabotaging behavior and solving them. I felt immediate improvement in my
                daily life!
              </p>
              <p className="mt-5 text-[15px] leading-[27px] text-dc-ink">
                She brings about ground-breaking insight in self-retrieval, realization and healing.
                My sessions with her helped me release a lot of tension, get to the roots of my
                self-sabotaging behavior and solving them. I felt immediate improvement in my
                daily life!
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

import type { Metadata } from "next";
import { ASSET } from "@/components/sites/dreamchasersac/site-data";
import { PageHero } from "@/components/sites/dreamchasersac/PageHero";

export const metadata: Metadata = { title: "Media - Dream Chasers" };

const a = (p: string) => `${ASSET}/${p}`;

export default function MediaPage() {
  return (
    <main className="flex-1">
      <PageHero
        image={a("2024/07/GNF-Uta-0235-scaled-1.jpg")}
        title="Media"
        overlay={0.4}
      />

      <section className="bg-dc-cream py-16 md:py-24">
        <div className="mx-auto max-w-[1240px] px-6">
          <h2 className="font-display text-[30px] font-semibold leading-[38px] text-dc-navy mb-8">
            Radio Interview
          </h2>
          <div className="bg-white rounded-lg shadow-sm p-8 flex flex-col md:flex-row md:items-center md:gap-8">
            <div className="flex items-center gap-4 text-dc-ink">
              <span className="text-[20px]">🎙️</span>
              <div>
                <p className="font-display text-[18px] font-semibold text-dc-navy">
                  1 UCB Interview with author Uta Schmidt
                </p>
                <p className="text-[13px] text-dc-ink/70">9:02</p>
              </div>
            </div>
            <div className="mt-4 flex-1 md:mt-0">
              <audio controls className="w-full" preload="metadata">
                <source
                  src={a("2024/09/UCB-Interview-with-authour-Uta-Schmidt.mp3")}
                  type="audio/mpeg"
                />
              </audio>
            </div>
          </div>

          <h2 className="mt-16 font-display text-[30px] font-semibold leading-[38px] text-dc-navy mb-8">
            TV-Interview
          </h2>
          <p className="text-[15px] leading-[27px] text-dc-ink max-w-[800px]">
            Interview at Club36 broadcast with Dr. Sandra Kennedy &amp; me 2019.
          </p>
          <div className="mt-6 aspect-video w-full max-w-[800px] rounded-lg overflow-hidden">
            <iframe
              src="https://www.youtube.com/embed/QEuSHzHGmkQ?controls=1&rel=0&playsinline=0&cc_load_policy=0&autoplay=0"
              title="Club36 broadcast Interview with Uta Schmidt and Dr. Sandra Kennedy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              className="w-full h-full"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </main>
  );
}

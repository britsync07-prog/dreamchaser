import type { Metadata } from "next";
import Link from "next/link";
import { ASSET } from "@/components/sites/dreamchasersac/site-data";
import { PageHero } from "@/components/sites/dreamchasersac/PageHero";

export const metadata: Metadata = { title: "Free Webinar - Dream Chasers" };

const a = (p: string) => `${ASSET}/${p}`;

const phases = [
  { letter: "T", title: "Touch your Treasure", text: "reconnect with buried dreams" },
  { letter: "R", title: "Reality Check", text: "assess where you are at in all honesty" },
  { letter: "E", title: "Embrace your Destiny", text: "understand and prepare for the demands of the journey" },
  { letter: "A", title: "Align with your Identity", text: "know who you truly are and live from a place of authenticity" },
  { letter: "S", title: "Strategize", text: "craft a masterplan with actionable steps to turn your vision into reality" },
  { letter: "U", title: "Unleash your hidden Potential", text: "remove internal roadblocks that have been blocking you" },
  { letter: "R", title: "Ride the Wind", text: "learn wisdom and resilience from seasoned leaders" },
  { letter: "E", title: "Enjoy new Heights", text: "move from striving to serving and creating a true legacy" },
];

export default function FreeWebinarPage() {
  return (
    <main className="flex-1">
      <PageHero
        image={a("2026/01/Dream-Chasers-Model_Blueprint.jpg")}
        title="Join the Free Webinar"
        subtitle="Discover the eight phases of the Dream Chasers TREASURE Program and how it can transform your life!"
        overlay={0.45}
        eyebrow="Register Now - It's Free"
      />

      <section className="bg-dc-cream py-16 md:py-24">
        <div className="mx-auto max-w-[1240px] px-6">
          <div className="grid gap-8 md:grid-cols-2 md:gap-14">
            <div>
              <p className="font-display text-[24px] font-medium leading-[34px] text-dc-navy md:text-[28px]">
                Why should I join?
              </p>
              <ul className="mt-5 space-y-3 text-[15px] leading-[26px] text-dc-ink">
                <li>understand what success really is</li>
                <li>learn about the true nature of the journey of destiny</li>
                <li>rediscover your vision and rise with greater resilience</li>
                <li>see beyond the challenge and move forward with purpose</li>
              </ul>
            </div>
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={a("2025/12/Dream-Chasers-Academy-300x127.png")}
                alt="Dream Chasers Academy webinar"
                className="w-full rounded-lg shadow-lg"
              />
            </div>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3 lg:grid-cols-4">
            {phases.map((p) => (
              <div
                key={p.letter}
                className="bg-white rounded-lg shadow-sm p-6 text-center"
              >
                <span className="inline-block w-[48px] h-[48px] rounded-full bg-dc-primary flex items-center justify-center font-display text-[20px] font-semibold text-white">
                  {p.letter}
                </span>
                <h3 className="mt-4 font-display text-[17px] font-semibold leading-5 text-dc-navy">
                  {p.title}
                </h3>
                <p className="mt-2 text-[13px] text-dc-ink/80">{p.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link
              href="/free-webinar"
              className="inline-block rounded-[5px] bg-dc-primary px-10 py-5 text-[18px] font-medium text-white transition-colors hover:bg-dc-primary-hover"
            >
              Register Now
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

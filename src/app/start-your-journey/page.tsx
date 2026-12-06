import type { Metadata } from "next";
import Link from "next/link";
import { ASSET } from "@/components/sites/dreamchasersac/site-data";
import { PageHero } from "@/components/sites/dreamchasersac/PageHero";

export const metadata: Metadata = { title: "Start your journey - Dream Chasers" };

const a = (p: string) => `${ASSET}/${p}`;

const bullets = [
  "10 weekly live Treasure Sessions",
  "Small Groups, Interactive, Specific Action plans, Q&amp;A",
  "Access to online Success path",
  "Life Long Access, Practical Action Tips",
  "Live access to recordings",
  "Life-long access, recording of #1, within 48 hours online. in case you missed it or want to re-view",
  "Blueprint to success: personal TREASURE map",
  "Destiny road map",
  "BONUS 1: Copy to DREAM-Chasers Book",
  "Choose between E-book or audiobook",
  "BONUS 2: Ticket(s) to live event",
  "under reserve, depending on number of participants",
  "BONUS 3: Personal Assessment",
  "BONUS 4: Two individual Unleashing your hidden Potential coaching sessions",
];

export default function StartYourJourneyPage() {
  return (
    <main className="flex-1">
      <PageHero
        image={a("2026/01/Uta-Schmidt.png")}
        title="Step Into Your Purpose."
        subtitle="Unearth the treasure you carry inside."
        overlay={0.45}
        eyebrow="DESTINY IS CALLING! MAKE 2026 YOUR YEAR with the DREM CHASERS TREASURE PROGRAM"
      />

      <section className="bg-dc-cream py-16 md:py-24">
        <div className="mx-auto max-w-[1240px] px-6">
          <div className="grid gap-12 md:grid-cols-2 md:gap-16">
            <div>
              <h2 className="font-display text-[24px] font-medium leading-[34px] text-dc-navy md:text-[30px]">
                What is the TREASURE Program?
              </h2>
              <ul className="mt-5 space-y-3 text-[15px] leading-[26px] text-dc-ink">
                <li>A compass that shows you the truth about being successful</li>
                <li>A blueprint that shows you how to navigate the journey of destiny and fulfill your ultimate calling</li>
                <li>A series of life-lessons from ordinary people who became extraordinary</li>
                <li>Your key to live your destiny here and now</li>
              </ul>
            </div>
            <div>
              <h2 className="font-display text-[24px] font-medium leading-[34px] text-dc-navy md:text-[30px]">
                What you will get inside the TREASURE Program?
              </h2>
              <ul className="mt-5 space-y-2 text-[15px] leading-[26px] text-dc-ink">
                {bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <span className="mt-1.5 text-dc-primary">✦</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12">
            <h2 className="font-display text-[24px] font-medium leading-[34px] text-dc-navy md:text-[30px]">
              SPECIAL LAUNCH OFFER
            </h2>
            <p className="mt-4 font-display text-[28px] font-semibold text-dc-navy">
              JOIN THE TREASURE PROGRAM TODAY
            </p>
            <p className="mt-3 text-[15px] leading-[26px] text-dc-ink max-w-[640px]">
              get 10 live weekly sessions, full access to success tools and recordings, a personal
              success roadmap, exclusive bonuses&mdash;including coaching, assessments, a live
              event ticket, and the DREAM-Chasers book
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <div className="bg-white/50 p-6 rounded-lg shadow-sm min-w-[220px]">
                <p className="text-[12px] font-medium uppercase tracking-wide text-dc-ink/70">REAL VALUE</p>
                <p className="font-display text-[32px] font-semibold text-dc-navy">$3921.00 USD</p>
                <p className="mt-1 text-[13px] text-dc-ink/70">Full program value including coaching, tools, and community.</p>
              </div>
              <div className="bg-dc-primary p-6 rounded-lg shadow-sm min-w-[220px] text-white">
                <p className="text-[12px] font-medium uppercase tracking-wide">LIMITED-TIME OFFER</p>
                <p className="font-display text-[32px] font-semibold">$997.00 USD with promo code</p>
                <p className="mt-1 text-[13px]">PROMO CODE: UYG2</p>
                <p className="text-[13px]">Expires February 7th, 12:00 am</p>
              </div>
            </div>

            <div className="mt-12">
              <Link
                href="/start-your-journey"
                className="inline-block rounded-[5px] bg-dc-primary px-10 py-5 text-[18px] font-medium text-white transition-colors hover:bg-dc-primary-hover"
              >
                Join TREASURE Program
              </Link>
            </div>

            <h3 className="mt-10 font-display text-[24px] font-semibold text-dc-navy md:text-[30px] text-center">
              Choose Your Treasure Program Payment Plan
            </h3>
            <p className="mt-3 text-center text-[15px] text-dc-ink">
              Select the option that works best for you and get instant access to the program
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {[
                { price: "$997.00 USD", label: "Full Payment", detail: "Pay in Full" },
                { price: "$350.00 USD", label: "3 Installments", detail: "3 × $350" },
                { price: "$275.00 USD", label: "4 Installments", detail: "4 × $275" },
              ].map((p) => (
                <div key={p.label} className="bg-white rounded-lg shadow-sm p-6 text-center">
                  <p className="font-display text-[28px] font-semibold text-dc-navy">{p.price}</p>
                  <p className="mt-1 text-[15px] text-dc-ink">{p.label}</p>
                  <p className="mt-1 text-[14px] text-dc-ink/70">{p.detail}</p>
                  <button
                    type="button"
                    className="mt-6 w-full rounded-[5px] bg-dc-primary px-6 py-3 text-[14px] font-medium text-white transition-colors hover:bg-dc-primary-hover"
                  >
                    Join
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <Link
                href="/start-your-journey"
                className="inline-block rounded-[5px] border-2 border-dc-primary px-8 py-3 text-[14px] font-medium text-dc-primary transition-colors hover:bg-dc-primary/5"
              >
                Program Details &amp; FLYER
              </Link>
              <Link
                href="/start-your-journey"
                className="ml-4 inline-block rounded-[5px] bg-dc-primary px-8 py-3 text-[14px] font-medium text-white transition-colors hover:bg-dc-primary-hover"
              >
                DOWNLOAD FLYER
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

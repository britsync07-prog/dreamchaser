import type { Metadata } from "next";
import Link from "next/link";
import { ASSET } from "@/components/sites/dreamchasersac/site-data";
import { PageHero } from "@/components/sites/dreamchasersac/PageHero";

export const metadata: Metadata = { title: "Leadership Training - TRESASURE Program - Dream Chasers" };

const a = (p: string) => `${ASSET}/${p}`;

export default function TrainingPage() {
  return (
    <main className="flex-1">
      <PageHero
        image={a("2024/08/compass-and-antique-map-douglas-pulsipher.jpg")}
        title="Leadership Training"
        subtitle="The Dream Chasers Treasure Program™"
        overlay={0.45}
      />

      <section className="bg-dc-cream py-16 md:py-24">
        <div className="mx-auto grid max-w-[1240px] gap-12 px-6 md:grid-cols-2 md:gap-16">
          <div className="text-[15px] leading-[27px] text-dc-ink">
            <p className="font-display text-[24px] font-medium leading-[34px] text-dc-navy md:text-[28px]">
              Every person carries within them a hidden treasure &mdash; a unique blend of talents,
              passions, and purpose waiting to be discovered. The most extraordinary leaders of our
              time are not superheroes; they are ordinary people who uncovered their God-given
              potential and dared to live it out fully.
            </p>
            <p className="mt-5">
              Over the past decade, I have studied and met with many of these remarkable
              individuals to uncover the so-called &ldquo;secret&rdquo; to their success. What I
              found was simple yet profound &mdash; there are no secrets. What sets them apart is
              not what they have, but what they have discovered within themselves.
            </p>
            <p className="mt-5 font-semibold text-dc-navy">
              And here&rsquo;s what I know about you &mdash; even without meeting you:
            </p>
            <p className="mt-4 text-dc-ink">
              You have a treasure inside you that is waiting to be discovered and to be released.
              It&rsquo;s your divine blueprint &mdash; your dreams, your giftings, your purpose &
mdash; placed within you for a reason. You were created for such a time as this.
            </p>
            <p className="mt-5">
              The Dream Chasers TREASURE Program™ is a transformational journey &mdash; a guided
              process of uncovering the divine potential within you and learning how to live it out
              with confidence and purpose. Each life-lesson helps you align more fully with who God
              created you to be, empowering you to lead, to live wholeheartedly and to shine His
              light wherever you go.
            </p>
            <p className="mt-5 font-semibold text-dc-navy">
              This is an invitation to step into the fullness of your calling.
            </p>
            <p className="mt-3 text-dc-ink">
              To live a life that reflects the treasure within you &mdash; a life of purpose, joy
              and impact.
            </p>
            <p className="mt-5 font-display text-[24px] font-medium leading-[34px] text-dc-navy">
              Unearth your treasure.
              <br />
              Live your purpose.
              <br />
              Let the world shine with your light.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/training"
                className="inline-block rounded-[5px] bg-dc-primary px-10 py-5 text-[18px] font-medium text-white transition-colors hover:bg-dc-primary-hover"
              >
                Read more
              </Link>
              <Link
                href="/contact"
                className="inline-block rounded-[5px] border-2 border-dc-primary px-10 py-5 text-[18px] font-medium text-dc-primary transition-colors hover:bg-dc-primary/5"
              >
                Book a discovery call
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={a("2025/01/Dream-Chasers-Leadership-Model.001.jpeg")}
              alt="Dream Chasers Leadership Model Blueprint"
              className="w-full rounded-lg shadow-lg object-cover"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={a("2025/12/compass-sample-landing.png")}
              alt="Compass sample landing"
              className="w-full rounded-lg shadow-lg object-cover"
            />
          </div>
        </div>
      </section>
    </main>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ASSET, featuredImage } from "@/components/sites/dreamchasersac/site-data";
import { Newsletter } from "@/components/sites/dreamchasersac/Newsletter";

export const metadata: Metadata = {
  title: "Home - Dream Chasers",
};

const a = (p: string) => `${ASSET}/${p}`;

type SlideshowImage = { src: string; alt: string };

const heroSlides: SlideshowImage[] = [
  { src: a("2024/08/AdobeStock_291886292.jpg"), alt: "Meditation by the sea" },
  { src: a("2024/08/change.jpg"), alt: "Walking the path of change" },
  { src: a("2025/01/Compass-KeysDreamChasers1-1.jpeg"), alt: "Compass on an antique map" },
  { src: a("2024/07/Paraglider1.jpg"), alt: "Paraglider in flight" },
];

const resourceCards = [
  {
    title: "Free Resources",
    image: featuredImage.iconDownload,
    lines: ["Group Discussion Starters", "free download"],
    href: "/ressources",
  },
  {
    title: "Online Courses",
    image: featuredImage.iconFire,
    lines: ['Free Module "Keys To Unlock', 'Your Destiny Basic Training"'],
    href: "/ressources/online-courses",
  },
  {
    title: "Personal Tranformation",
    image: featuredImage.iconEvent,
    lines: ["book your first session", "with 50% discount!"],
    href: "/coaching",
  },
  {
    title: "Keys To Unlock Your Destiny",
    image: featuredImage.iconDownload,
    lines: ["Download Free Chapter!"],
    href: "/keys-to-unlock-your-destiny",
  },
];

export default function Home() {
  return (
    <main className="flex-1">
      {/* 1. Hero — crossfading slideshow */}
      <section className="relative h-[520px] overflow-hidden md:h-[900px]">
        {heroSlides.map((s, i) => (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            key={s.src}
            src={s.src}
            alt={s.alt}
            className="dc-slide absolute inset-0 h-full w-full object-cover"
            style={i === 0 ? undefined : { opacity: 0, animationDelay: `${i * 6}s` }}
          />
        ))}
        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute inset-x-0 top-0 flex h-full flex-col items-center px-6 text-center text-white">
          <h1 className="mt-16 max-w-[880px] font-display text-[34px] font-semibold leading-[44px] md:mt-28 md:text-[50px] md:leading-[64px]">
            Step Into Your Purpose.
            <br />
            Live A Wholehearted Life.
          </h1>
          <p className="mt-5 max-w-[620px] text-[15px] leading-7 md:text-[17px]">
            Unlock your hidden potential and embrace the life you were meant to live.
          </p>
          <Link
            href="/ressources"
            className="mt-10 inline-block rounded-[5px] bg-dc-primary px-10 py-5 text-[18px] font-medium text-white shadow-lg transition-colors hover:bg-dc-primary-hover md:mt-12"
          >
            Access here
          </Link>
        </div>
      </section>

      {/* 2. Treasure intro */}
      <section className="bg-dc-gray py-14 md:py-20">
        <div className="mx-auto grid max-w-[1240px] gap-10 px-6 md:grid-cols-2 md:gap-14">
          <div className="flex flex-col items-center justify-center gap-8 md:border-r md:border-dc-ink/10 md:pr-14">
            <Link
              href="/ressources"
              className="inline-block rounded-[5px] bg-dc-primary px-10 py-5 text-[18px] font-medium text-white transition-colors hover:bg-dc-primary-hover"
            >
              Access here
            </Link>
            <p className="max-w-[460px] text-center text-[14px] leading-[22px] text-dc-ink">
              Everybody has a destiny, but not everybody lives is. Everybody has greatness in them,
              but not everybody displays it. Why is that so? According to research one of the most
              predominant reasons is that most people don&rsquo;t understand the spiritual and
              personal growth process required to walk it out!
              <br />
              <br />
              I help people navigate the real-life challenges that stand between them and their
              calling &ndash; setbacks, loss, disappointments, and broken dreams!
              <br />
              <br />
              Through mentorship, online courses, and transformational coaching, you&rsquo;ll
              gain clarity, build resilience, and take strategic steps toward walking out your
              destiny and a more purpose-driven, fulfilling life.
            </p>
          </div>
          <div className="flex flex-col">
            <h2 className="text-center font-display text-[26px] font-semibold leading-[36px] text-dc-navy md:text-[30px]">
              You have a Treasure inside of you
              <br />
              that is waiting to be discovered and to be released!
            </h2>
            <p className="mx-auto mt-6 max-w-[480px] text-center text-[14px] leading-[22px] text-dc-ink">
              No matter where you are in the journey, it&rsquo;s not too late to rise, rebuild, and
              step into your destiny!
            </p>
          </div>
        </div>
      </section>

      {/* 3. Orange cards */}
      <section className="bg-dc-primary py-10 md:py-12">
        <div className="mx-auto grid max-w-[1240px] grid-cols-2 gap-x-6 gap-y-4 px-6 md:grid-cols-4">
          {resourceCards.map((c) => (
            <div key={c.title} className="flex flex-col items-center rounded bg-white/10 p-6 text-center text-white">
              <h3 className="mb-4 h-[52px] font-display text-[19px] font-semibold leading-6">
                {c.title}
              </h3>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.image} alt="" width={87} height={87} className="mb-4 h-[87px] w-[87px] object-contain" />
              {c.lines.map((l) => (
                <p key={l} className="mb-1 text-[14px] leading-5 text-white/95">
                  {l}
                </p>
              ))}
              <p className="mb-4 h-5 text-[14px] text-white/95" />
              <Link
                href={c.href}
                className="mt-auto rounded-[3px] bg-white px-6 py-3 text-[15px] font-medium text-dc-primary transition-colors hover:bg-white/90"
              >
                Click here
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Leadership Training */}
      <section className="bg-dc-blue py-14 md:py-20">
        <div className="mx-auto grid max-w-[1240px] items-center gap-10 px-6 md:grid-cols-2 md:gap-14">
          <div>
            <h2 className="font-display text-[30px] font-medium leading-[38px] text-dc-navy">
              Leadership Training
            </h2>
            <p className="mt-6 text-[15px] leading-[26px] text-dc-ink">
              The Dream Chasers Treasure Program is a series of transformational sessions that
              activate the gifts you carry inside and translate them into confident, purposeful
              leadership. Through personalized one-on-one Treasure Sessions, you&rsquo;ll receive
              prophetic insight paired with actionable strategies that bring clarity to your
              calling, sharpen your decision-making, and strengthen your ability to lead with
              integrity, impact and purpose.
            </p>
            <Link
              href="/training"
              className="mt-8 inline-block rounded-[5px] bg-dc-primary px-10 py-5 text-[18px] font-medium text-white transition-colors hover:bg-dc-primary-hover"
            >
              Read more
            </Link>
          </div>
          <div className="overflow-hidden rounded-lg shadow-lg">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={a("2025/01/Dream-Chasers-Leadership-Model.001.jpeg")}
              alt="The Dream Chasers Leadership Model"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 5. Publications */}
      <section className="bg-dc-blue pb-14 md:pb-20">
        <div className="mx-auto grid max-w-[1240px] items-center gap-10 px-6 md:grid-cols-2 md:gap-14">
          <div className="overflow-hidden rounded-lg shadow-lg">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={a("2024/08/AdobeStock_291886292-1536x1024.jpg")}
              alt="Open bible on the sand"
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <h2 className="font-display text-[30px] font-medium leading-[38px] text-dc-navy">
              Dream Chasers Publications
            </h2>
            <p className="mt-6 text-[15px] leading-[26px] text-dc-ink">
              On your journey towards your destiny and unlocking your Treasure you will get
              insight into the hearts and minds of some of the greatest leaders of our time and
              learn from their profound life experiences. Along with it you will receive free
              resources such as an accompanying group discussion guide, personal growth journal
              and other Treasure resources to support your on your journey.
            </p>
            <Link
              href="/dream-chasers"
              className="mt-8 inline-block rounded-[5px] bg-dc-primary px-10 py-5 text-[18px] font-medium text-white transition-colors hover:bg-dc-primary-hover"
            >
              Discover free resources
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Personal Transformation */}
      <section className="bg-dc-blue pb-16 pt-14 md:pb-20">
        <div className="mx-auto grid max-w-[1240px] items-center gap-10 px-6 md:grid-cols-2 md:gap-14">
          <div>
            <h2 className="font-display text-[30px] font-medium leading-[38px] text-dc-navy">
              Personal Transformation
            </h2>
            <p className="mt-6 text-[15px] leading-[26px] text-dc-ink">
              My Personal Transformation Sessions enable you to break free from
              what&rsquo;s been holding you back &mdash; overcoming inner barriers rooted in the
              past wounds, and awakening the God-given potential within you.
            </p>
            <p className="mt-4 text-[15px] leading-[26px] text-dc-ink">
              Grounded in a scientifically proven framework, these sessions equip you with
              practical tools and prophetic insight to help you discover your unique Treasure and
              move forward with clarity, confidence, and purpose.
            </p>
            <Link
              href="/coaching"
              className="mt-8 inline-block rounded-[5px] bg-dc-primary px-10 py-5 text-[18px] font-medium text-white transition-colors hover:bg-dc-primary-hover"
            >
              Read more
            </Link>
          </div>
          <div className="overflow-hidden rounded-lg shadow-lg">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={a("2024/08/AdobeStock_291886292.jpg")}
              alt="Meditation by the sea"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 7. Full-bleed slideshow band */}
      <section className="relative h-[520px] overflow-hidden md:h-[900px]">
        {[
          { src: a("2026/08/UtaSchmidt-19-New-Audience-scaled.jpg"), alt: "Uta Schmidt" },
          { src: a("2026/08/UtaSchmidt-08_v2-scaled.jpg"), alt: "Uta Schmidt speaking" },
          { src: a("2026/08/UtaSchmidt-21_v2-scaled.jpg"), alt: "Uta Schmidt" },
          { src: a("2026/08/UtaSchmidt-24_New-Audience-scaled.jpg"), alt: "Uta Schmidt" },
        ].map((s, i) => (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            key={s.src}
            src={s.src}
            alt={s.alt}
            className="dc-slide absolute inset-0 h-full w-full object-cover"
            style={i === 0 ? undefined : { opacity: 0, animationDelay: `${i * 6}s` }}
          />
        ))}
      </section>

      {/* 8. Newsletter */}
      <section className="bg-dc-blue py-16 md:py-24">
        <Newsletter />
      </section>

      {/* 9. Unleash CTA band */}
      <section className="bg-dc-blue pb-16">
        <div className="mx-auto max-w-[1240px] px-6">
          <div className="relative overflow-hidden rounded-lg">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={a("2026/08/UtaSchmidt-01_v2-scaled.jpg")}
              alt="Unleash your hidden power"
              className="h-[380px] w-full object-cover object-[60%_center] md:h-[430px]"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-black/60 via-black/20 to-transparent" />
            <div className="absolute inset-y-0 right-0 flex max-w-[520px] flex-col justify-center gap-4 p-8 md:p-12 md:text-left">
              <h3 className="font-display text-[28px] font-medium leading-9 text-white md:text-[32px]">
                Unleash Your Hidden Power
              </h3>
              <p className="text-[14px] leading-6 text-white/90">
                Every human being carries a hidden power that, once discovered, changes everything.
                Step into the journey of destiny and let your Treasure be set free.
              </p>
              <div className="mt-2 flex flex-wrap gap-3">
                <Link
                  href="/keys-to-unlock-your-destiny"
                  className="rounded-[5px] bg-dc-primary px-6 py-3 text-[14px] font-medium text-white transition-colors hover:bg-dc-primary-hover"
                >
                  Get Free Chapter
                </Link>
                <Link
                  href="/dream-chasers"
                  className="rounded-[5px] bg-white px-6 py-3 text-[14px] font-medium text-dc-ink-dark transition-colors hover:bg-white/90"
                >
                  Read More
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

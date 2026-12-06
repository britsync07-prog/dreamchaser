import type { Metadata } from "next";
import Link from "next/link";
import { ASSET } from "@/components/sites/dreamchasersac/site-data";
import { PageHero } from "@/components/sites/dreamchasersac/PageHero";

export const metadata: Metadata = { title: "Keys To Unlock Your Destiny - Dream Chasers" };

const a = (p: string) => `${ASSET}/${p}`;

export default function KeysPage() {
  return (
    <main className="flex-1">
      <PageHero
        image={a("2024/10/AD-1-1536x590.png")}
        title="Keys To Unlock Your Destiny:"
        subtitle="Engaging On The Journey From Longing To Belonging"
        overlay={0.3}
      />

      <section className="bg-dc-cream py-16 md:py-24">
        <div className="mx-auto grid max-w-[1240px] gap-12 px-6 md:grid-cols-2 md:gap-16">
          <div className="flex flex-col items-center gap-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={a("2024/07/Mockup2-5-1024x651.png")}
              alt="Keys To Unlock Your Destiny book mockup"
              className="w-full max-w-[460px] rounded-lg shadow-lg object-contain"
            />
            <div className="max-w-[320px] text-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={a("2025/01/Les-Brown-Endorsement-1024x536.jpg")}
                alt="Les Brown endorsement"
                className="w-full rounded-lg shadow-lg"
              />
            </div>
          </div>

          <div className="text-[15px] leading-[27px] text-dc-ink">
            <p className="font-display text-[24px] font-medium leading-[34px] text-dc-navy md:text-[28px]">
              Do you know that deep longing for your life to matter and your heart to be fulfilled?
            </p>
            <p className="mt-5">
              In our attempt to satisfy this deep yearning we pursue all kinds of goals and
              dreams in the hope to finally get to a place of happiness. But your destiny is not
              your destination. The key to unlocking your destiny is to engage on the journey that
              leads you from longing to belonging.
            </p>
            <p className="mt-5">
              This book unravels misconceptions of our Western mindset of what a truly successful
              and fulfilling life is. Uta Schmidt highlights nine keys she has identified in her
              interviews with high profile leaders and role-models of our time. This book draws
              attention to the hidden treasures of wisdom in approaching life, which are not widely
              discussed and often overlooked.
            </p>
            <p className="mt-5">
              Keys To Unlock Your Destiny is full of eye-openers and offers practical exercises
              for direct application in your own life. You will be able to identify key factors
              that will direct you towards authenticity, develop meaningful relationships, discover
              your true purpose, live your life with intentionality, and pinpoint the areas of
              growth that will make the greatest impact on your journey!
            </p>
            <Link
              href="/keys-to-unlock-your-destiny"
              className="mt-8 inline-block rounded-[5px] bg-dc-primary px-10 py-5 text-[18px] font-medium text-white transition-colors hover:bg-dc-primary-hover"
            >
              Get the book
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

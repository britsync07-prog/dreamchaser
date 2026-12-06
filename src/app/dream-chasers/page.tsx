import type { Metadata } from "next";
import Link from "next/link";
import { ASSET } from "@/components/sites/dreamchasersac/site-data";
import { PageHero } from "@/components/sites/dreamchasersac/PageHero";

export const metadata: Metadata = { title: "Dream Chasers - Dream Chasers" };

const a = (p: string) => `${ASSET}/${p}`;

const endorsements = [
  {
    name: "William Paul Young",
    role: "Author, The Shack",
    text:
      "Every human being IS a story. Dream Chasers is an exploration of raw human experience; invitations to look through the eyes of another's story and back at our own. Such self-reflection is essential to transformation, and there is no place safer than inside the holy ground of another person's story.",
  },
  {
    name: "Sally McClung",
    role: "Missionary and Co-Founder, All Nations, South Africa",
    text:
      "Dream Chasers is encouraging, thought provoking, inspiring, and very well written. It will impact everyone who reads it! We all have dreams. The challenge is finding how to live them out. We can learn from the stories told in this book of how to work with the Lord in fulfilling the dreams He's put on our hearts for the world in which we live!",
  },
  {
    name: "Canon Andrew White",
    role: "Vicar Emeritus of Baghdad, Author of Faith Under Fire and The Vicar of Baghdad",
    text:
      "Dream Chasers is a book that encourages the reader to pursue the fullness of his calling and destiny. This is a book about getting up when life knocks you down. It is about taking risks and seeing the glory of God's kingdom come in all its fullness. It is about how love changes everything. It is a book that must be read!",
  },
  {
    name: "Founder & Author, Youth With A Mission (YWAM)",
    role: "Author of Is it really You, God?",
    text:
      "If you have a dream inside of you and you want to know how to make your dream come true, you must read this book! Dream Chasers is full of spiritual insights and practical life lessons from those who have navigated through setbacks, disappointments and hardships while holding on to their dreams. You will get hungry to pick up your dream again and know how to pursue greatness!",
  },
  {
    name: "Motivational Speaker and Author",
    role: "Live Your Dreams",
    text:
      "Dream Chasers is a great project that gets to the heart of the challenge of the Christian life: navigating through seasons of pain and contradiction by trusting God, who is always good. You can't help but be inspired as you read the stories of trials and victories of some of my personal heroes. I'm sure you will find hope and courage to follow through on your own journey as you pursue your destiny and fulfill your God-given dreams!",
  },
];

export default function DreamChasersPage() {
  return (
    <main className="flex-1">
      <PageHero
        image={a("2024/10/bg_dream-1.jpg")}
        title="Dream Chasers: Becoming Resilient In The Face Of Hardship"
        subtitle="New Edition · Available on Amazon"
        overlay={0.3}
      />

      <section className="bg-dc-cream py-16 md:py-24">
        <div className="mx-auto grid max-w-[1240px] gap-12 px-6 md:grid-cols-2 md:gap-16">
          <div className="text-[15px] leading-[27px] text-dc-ink">
            <p className="font-display text-[24px] font-medium leading-[34px] text-dc-navy md:text-[28px]">
              Dream Chasers: Becoming Resilient in the Face of Hardship
            </p>
            <p className="mt-5">
              Everybody has a destiny, but not everybody fulfills it. Everybody has greatness in
              them, but not everybody displays it. Why is that so? People have many reasons for
              that, but according to a study from Fuller Theological Seminar on destiny, one of the
              predominant reasons why many people do not fulfill their ultimate life call is that
              they do not understand the maturing process God takes them through on their way to
              their destiny.
            </p>
            <p className="mt-5">
              Many people set out with great vision, but lose sight or even give up when they face
              contradictory circumstances, disappointment, loss, tragedy or resistance.
            </p>
            <p className="mt-5">
              Uta has interviewed prominent leaders from different walks of life on this maturing
              process and asked them about the most difficult seasons they have encountered and how
              they navigated through these challenging times. Dream Chasers takes you on a journey
              into the hearts and minds of amazing people such as Les Brown, Bill Johnson, Rolland
              and Heidi Baker, Loren Cunningham, Dr. Sandra Kennedy, Canon Andrew White, Wm Paul
              Young, and Desmond Tutu.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/dream-chasers"
                className="inline-block rounded-[5px] bg-dc-primary px-10 py-5 text-[18px] font-medium text-white transition-colors hover:bg-dc-primary-hover"
              >
                DISCOVER MORE
              </Link>
              <Link
                href="/dream-chasers"
                className="inline-block rounded-[5px] border-2 border-dc-primary px-10 py-5 text-[18px] font-medium text-dc-primary transition-colors hover:bg-dc-primary/5"
              >
                Get audiobook
              </Link>
            </div>
          </div>

          <div className="flex flex-col items-center gap-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={a("2024/11/Dream-Chasers-Mockup1-.png")}
              alt="Dream Chasers book mockup"
              className="w-full max-w-[460px] object-contain"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={a("2024/08/audiobook-1024x1024.png")}
              alt="Audiobook cover"
              className="w-full max-w-[220px] object-contain"
            />
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-[1240px] px-6">
          <h2 className="font-display text-[30px] font-medium leading-[38px] text-dc-navy text-center">
            Endorsements
          </h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {endorsements.map((e) => (
              <div
                key={e.name}
                className="bg-white rounded-lg shadow-sm p-6 md:p-8"
              >
                <p className="text-[15px] leading-[27px] text-dc-ink flex-1">
                  &ldquo;{e.text}&rdquo;
                </p>
                <div className="mt-6">
                  <p className="font-display text-[17px] font-semibold text-dc-navy">
                    {e.name}
                  </p>
                  <p className="text-[13px] text-dc-ink/70">{e.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

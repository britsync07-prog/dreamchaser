import type { Metadata } from "next";
import Link from "next/link";
import { ASSET } from "@/components/sites/dreamchasersac/site-data";
import { PageHero } from "@/components/sites/dreamchasersac/PageHero";

export const metadata: Metadata = { title: "Personal Transformation - Dream Chasers" };

const a = (p: string) => `${ASSET}/${p}`;

const gains = [
  {
    icon: "💚",
    title: "Healing from the Past",
    text: "Release the pain, patterns, and beliefs that have kept you stuck and find freedom at the root level.",
  },
  {
    icon: "🎯",
    title: "Clarity About Your Purpose",
    text: "Identify the unique \"Treasure\" God has placed within you and gain insight into how to walk it out confidently.",
  },
  {
    icon: "📋",
    title: "A Proven Path to Transformation",
    text: "Each session follows a structured, research-supported approach that brings lasting breakthrough and alignment.",
  },
  {
    icon: "🚀",
    title: "Empowerment to Move Forward",
    text: "Leave each session lighter, clearer, and more deeply connected to your identity, calling, and future.",
  },
];

const testimonials = [
  {
    quote:
      "I dealt with fear, which created many obstacles in the progress of my life and dreams. This approach opened new perspectives for my life and for facing the obstacles I encountered. As a result, I felt secure and confident in my actions. I stood much stronger. The most important insight and effect for me was that with realizing the real problem, I also solved it.",
    name: "Tanya Dimitrova",
    role: "MSC Lecturer, Rotterdam Business School",
    photo: a("2024/08/tanya-e1446398806712-150x150.jpg"),
  },
  {
    quote:
      "Uta is very knowledgeable and energetic in her work. She brings about ground-breaking insight in self-retrieval, realization and healing. My sessions with her helped me release a lot of tension, get to the roots of my self-sabotaging behavior and solving them. I felt immediate improvement in my daily life!",
    name: "Antonio Palacio",
    role: "Export Director, Spain",
    photo: a("2024/09/y8i7u03r-150x150.jpg"),
  },
  {
    quote:
      "This coaching program has brought significant change to my life. The first phase has helped me put meaning and purpose to my day. With the principles learned in strategizing I now feel more accomplished in my daily life. Going through all the stages of the program has inspired me to take courage's steps and seek purpose. Most of all, I have discovered the real treasure hidden inside of me and I am now on my way to actualize my God given dreams, talents, desires, and passions.",
    name: "Colette Randall",
    role: "EX-Engineer, Now Dream Chaser",
    photo: a("2024/10/Colette-Randall-100x100-1.jpg"),
  },
  {
    quote:
      "Through these personal transformation sessions I am learning a lot about myself. It has allowed my soul to begin a healing process that I have never experienced before. With this coaching I now know what to pray about to God to gain spiritual and emotional healing. And now I have more compassion for myself and less condemnation. Emotional healing definitely is a process and this coaching is where it begins.",
    name: "Angela Fagan",
    role: "Augusta GA",
    photo: a("2024/08/angella-150x150.png"),
  },
  {
    quote:
      "As the director of an addiction recovery program I have witnessed the deep inner healings of women who have participated in the coaching provided by Uta Schmidt. She is able to assist them in reaching wounds that are held captive in their subconscious minds, bring them into the light with the help of God's Spirit and then deal with them as a step toward soul healing. After a session most of the women will comment that they had no idea that the memory recovered had had so much impact on their life. I have observed very positive changes in their way of thinking about themselves and their behavior through this process.",
    name: "Sally Gray",
    role: "Director, River Gate",
    photo: a("2024/08/sally-150x150.png"),
  },
  {
    quote:
      "I am so glad I made the decision to go through these personal transformation sessions. They have helped me start to face the fears of my past by acknowledging their existence. This powerful coaching helped look at those feelings that once paralyzed me. Because of this extraordinary method of tapping into my suppressed emotions, I have started to find my joy again and am able to maintain balance better with things that would normally trigger me!",
    name: "Stacy Piazzi",
    role: "Director, Aglow River Gate",
    photo: a("2024/08/452f726e-cc5d-4932-bc42-89c165caade6-150x150.jpg"),
  },
];

export default function CoachingPage() {
  return (
    <main className="flex-1">
      <PageHero
        image={a("2024/08/AdobeStock_282128453.jpg")}
        title="Personal Transformation"
        subtitle="Unlock the Treasure inside of You!"
        overlay={0.5}
      />

      <section className="bg-dc-cream py-16 md:py-24">
        <div className="mx-auto max-w-[1240px] px-6">
          <div className="mx-auto max-w-[800px] text-center">
            <p className="font-display text-[24px] font-medium leading-[34px] text-dc-navy md:text-[28px]">
              Are you ready to move beyond the obstacles that are holding you back and step boldly
              into the life you were created for?
            </p>
            <p className="mt-5 text-[15px] leading-[27px] text-dc-ink">
              Our Personal Transformation Sessions are designed to guide you through deep, lasting
              change&mdash;helping you heal from the past, break through mental and emotional
              barriers, and activate the full potential God has placed within you.
            </p>
            <p className="mt-5 text-[15px] leading-[27px] text-dc-ink">
              Rooted in a scientifically proven framework, these sessions offer a clear and
              powerful path forward. Together, we&rsquo;ll uncover the unique Treasure you carry,
              equipping you with practical tools and spiritual insight to live with purpose,
              clarity, and confidence.
            </p>
            <p className="mt-6 font-display text-[22px] font-medium leading-[32px] text-dc-navy">
              Heal. Rise. Walk in your destiny.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2 md:gap-10">
            {gains.map((g) => (
              <div
                key={g.title}
                className="bg-white rounded-lg shadow-sm p-6 md:p-8"
              >
                <span className="text-[36px]">{g.icon}</span>
                <h3 className="mt-4 font-display text-[20px] font-semibold leading-[28px] text-dc-navy">
                  {g.title}
                </h3>
                <p className="mt-2 text-[15px] leading-[26px] text-dc-ink">{g.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-dc-blue py-16 md:py-24">
        <div className="mx-auto max-w-[1240px] px-6">
          <div className="mx-auto max-w-[800px] text-center">
            <h2 className="font-display text-[40px] font-semibold leading-[1.1] text-dc-navy md:text-[49px]">
              What People Are Saying
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="bg-white rounded-lg shadow-sm p-6 md:p-8 flex flex-col"
              >
                <p className="text-[15px] leading-[27px] text-dc-ink flex-1">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-6 flex items-center gap-4">
                  <img
                    src={t.photo}
                    alt=""
                    width={60}
                    height={60}
                    className="rounded-full w-[60px] h-[60px] object-cover"
                  />
                  <div>
                    <p className="font-display text-[17px] font-semibold text-dc-navy">
                      {t.name}
                    </p>
                    <p className="text-[13px] text-dc-ink/70">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/coaching"
              className="inline-block rounded-[5px] bg-dc-primary px-10 py-5 text-[18px] font-medium text-white transition-colors hover:bg-dc-primary-hover"
            >
              Book Your Personal Transformation Session
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

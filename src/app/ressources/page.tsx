import type { Metadata } from "next";
import Link from "next/link";
import { ASSET } from "@/components/sites/dreamchasersac/site-data";
import { PageHero } from "@/components/sites/dreamchasersac/PageHero";
import { Newsletter } from "@/components/sites/dreamchasersac/Newsletter";

export const metadata: Metadata = { title: "Resources - Dream Chasers" };

const a = (p: string) => `${ASSET}/${p}`;

export default function ResourcesPage() {
  return (
    <main className="flex-1">
      <PageHero
        image={a("2024/07/new-heights-2.jpg")}
        title="Free Resources"
        overlay={0.45}
      />

      {/* Keys To Unlock training */}
      <section className="bg-dc-cream py-16 md:py-24">
        <div className="mx-auto grid max-w-[1240px] gap-12 px-6 md:grid-cols-2 md:gap-16">
          <div className="text-[15px] leading-[27px] text-dc-ink">
            <h2 className="font-slab text-[26px] font-medium leading-[36px] text-dc-navy md:text-[30px]">
              Keys To Unlock Your Destiny Training
            </h2>
            <p className="mt-5">
              Have you ever wondered what your purpose is and where to find the place you belong?
              Many people do, but most people try to find that place by chasing after their
              longings. They go from one speaker, program, conference, church or relationship to
              another &ndash; only to find they are chasing the carrot! If you can identify with
              that, this training is for you, because the key to purpose and belonging is not
              somewhere &ldquo;out there&rdquo; &ndash; it is inside of you!
            </p>
            <p className="mt-5">
              In this foundational course, I am sharing eight life-lessons that will guide you to
              your unique pathway from a place of longing to belonging! This course covers these
              four fundamental life questions:
            </p>
            <ul className="mt-5 space-y-2 pl-5 list-disc marker:text-dc-primary">
              <li>What&rsquo;s next? &ndash; What is God&rsquo;s will for my Life?</li>
              <li>What if I don&rsquo;t have what it takes? &ndash; What if I fail?</li>
              <li>
                How do I bridge the gap between what I know and what I do?
              </li>
              <li>How do I fully participate in life and make a difference here and now.</li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/ressources/online-courses"
                className="inline-block rounded-[5px] bg-dc-primary px-10 py-5 text-[18px] font-medium text-white transition-colors hover:bg-dc-primary-hover"
              >
                Get Access
              </Link>
            </div>
          </div>
          <div className="flex flex-col gap-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={a("2024/07/Masterclass-Online-Course-Laptop-Instagram-Post-4-1024x1024.png")}
              alt="Keys To Unlock Your Destiny training"
              className="w-full rounded-lg shadow-lg object-cover"
            />
          </div>
        </div>
      </section>

      {/* Free Downloads */}
      <section className="bg-dc-blue py-16 md:py-24">
        <div className="mx-auto max-w-[1240px] px-6">
          <h2 className="font-slab text-[26px] font-medium leading-[36px] text-dc-navy md:text-[30px] text-center">
            Free Downloads
          </h2>
          <p className="mt-3 text-center text-[15px] text-dc-ink">
            Choose your language to download the group discussion starters.
          </p>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="bg-white rounded-lg shadow-sm p-8 flex flex-col">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={a("2024/09/1-1-300x300.png")}
                alt="Group Discussion Starters"
                className="w-[180px] h-[180px] object-contain"
              />
              <h3 className="mt-6 font-slab text-[22px] font-medium text-dc-navy">
                Free Download: Group Discussion Starters
              </h3>
              <p className="mt-3 text-[15px] leading-[26px] text-dc-ink flex-1">
                This Group Discussion Starter Guide offers a wide variety questions and quotes from
                each chapter of Dream Chasers and enables you to dive deeper into the life lessons
                shared in the individual chapters.
              </p>
              <p className="mt-3 text-[15px] leading-[26px] text-dc-ink">
                You can lead a small group discussion or use the guide for individual reflection
                and study to help you take practical steps in your own transformation process and
                journey toward your destiny.
              </p>
              <p className="mt-3 text-[15px] leading-[26px] text-dc-ink">
                This guide will transform your group discussions and foster a new level of growth,
                openness and authenticity!
              </p>
              <Link
                href="/ressources"
                className="mt-6 inline-block rounded-[5px] bg-dc-primary px-8 py-4 text-[16px] font-medium text-white transition-colors hover:bg-dc-primary-hover self-start"
              >
                Download
              </Link>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-8 flex flex-col">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={a("2026/01/Free-Download-5-300x300.png")}
                alt="Kick-Starter für Gruppendiskussionen"
                className="w-[180px] h-[180px] object-contain"
              />
              <h3 className="mt-6 font-slab text-[22px] font-medium text-dc-navy">
                Gratis Download: Kick-Starter für Gruppendiskussionen
              </h3>
              <p className="mt-3 text-[15px] leading-[26px] text-dc-ink flex-1">
                Dieser Leitfaden für Gruppendiskussionen bietet eine Vielzahl von Fragen und
                Zitaten aus jedem Kapitel von Im Auge des Sturms (Dream Chasers) und ermöglicht es
                dir, tiefer in die Lebenslektionen der einzelnen Kapitel einzutauchen.
              </p>
              <p className="mt-3 text-[15px] leading-[26px] text-dc-ink">
                Du kannst eine kleine Gruppendiskussion leiten oder den Leitfaden für persönliche
                Reflexion und Studium nutzen, um dir zu helfen, praktische Schritte in deinem
                eigenen Transformationsprozess und auf deinem Weg in deine Berufung zu gehen.
              </p>
              <p className="mt-3 text-[15px] leading-[26px] text-dc-ink">
                Dieser Leitfaden wird deine Gruppendiskussionen verändern und ein neues Level von
                Wachstum, Offenheit und Authentizität fördern!
              </p>
              <Link
                href="/ressources"
                className="mt-6 inline-block rounded-[5px] bg-dc-primary px-8 py-4 text-[16px] font-medium text-white transition-colors hover:bg-dc-primary-hover self-start"
              >
                Download
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-dc-blue pb-16">
        <Newsletter />
      </section>
    </main>
  );
}

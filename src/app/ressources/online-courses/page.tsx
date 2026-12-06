import type { Metadata } from "next";
import Link from "next/link";
import { ASSET } from "@/components/sites/dreamchasersac/site-data";
import { PageHero } from "@/components/sites/dreamchasersac/PageHero";

export const metadata: Metadata = { title: "Online Courses - Dream Chasers" };

const a = (p: string) => `${ASSET}/${p}`;

const curriculum = [
  {
    title: "Module 1: Lorem ipsum",
    badge: "Free Access",
    lessons: [
      { title: "Lesson 1.1 Lorem Ipsum", meta: "00:24", body: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula, aliquet nec, vulputate eget, arcu. In enim justo, rhoncus dapibus. Vivamus elementum semper nisi. Aenean vulputate eleifend tellus. Aenean leo ligula, porttitor eu, consequat vitae, eleifend ac, enim." },
      { title: "Lesson 1.2 Lorem Ipsum", meta: null, body: null },
    ],
  },
  {
    title: "Module 2: Lorem ipsum",
    badge: "Locked",
    lessons: [
      { title: "Lesson 1.1 (Lorem Ipsum)", meta: null, body: null },
      { title: "Lesson 1.2 (Lorem Ipsum)", meta: null, body: null },
    ],
  },
  { title: "Module 3: Lorem ipsum", badge: "Locked", lessons: [] },
  { title: "Module 4: Lorem ipsum", badge: "Locked", lessons: [] },
];

export default function OnlineCoursesPage() {
  return (
    <main className="flex-1">
      <PageHero
        image={a("2025/12/compass-sample-landing.png")}
        title="Online Courses"
        overlay={0.45}
      />

      <section className="bg-dc-cream py-16 md:py-24">
        <div className="mx-auto max-w-[1100px] px-6">
          <div className="grid gap-10 md:grid-cols-[380px_1fr] md:gap-14">
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={a("2026/01/Masterclass-Online-Course-Laptop-Instagram-Post-1-1024x1024.png")}
                alt="Keys to Unlock Your Destiny course"
                className="w-full rounded-lg shadow-lg object-cover"
              />
            </div>
            <div>
              <h2 className="font-sans text-[32px] font-semibold leading-[40px] text-dc-navy md:text-[40px]">
                Keys to Unlock Your Destiny
              </h2>
              <p className="mt-4 text-[15px] leading-[26px] text-dc-ink">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec
                ullamcorper mattis, pulvinar dapibus leo.
              </p>
              <div className="mt-5 flex items-center gap-2 text-[14px] text-dc-ink/80">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://secure.gravatar.com/avatar/aaa1d432d38a075b4d524bdf66b6b1320e40d73bba6d2b85c5d999f60005a510?s=90&d=mm&r=g"
                  alt=""
                  width={36}
                  height={36}
                  className="rounded-full"
                />
                <span className="font-semibold text-dc-navy">admin2020</span>
              </div>
              <div className="mt-5 flex flex-wrap gap-6 text-[15px] font-medium text-dc-navy">
                <span>4 Modules</span>
                <span>8 Lessions</span>
                <span>5h 20m</span>
              </div>
              <Link
                href="/ressources/online-courses"
                className="mt-8 inline-block rounded-[5px] bg-dc-primary px-10 py-5 text-[18px] font-medium text-white transition-colors hover:bg-dc-primary-hover"
              >
                Unlock Full Course
              </Link>
            </div>
          </div>

          <h2 className="mt-16 font-slab text-[26px] font-semibold text-dc-navy md:text-[30px]">
            Course Curriculum
          </h2>

          <div className="mt-8 space-y-4">
            {curriculum.map((mod) => (
              <div key={mod.title} className="bg-white rounded-lg shadow-sm overflow-hidden">
                <div className="flex items-center justify-between gap-4 border-b border-border/60 px-6 py-4">
                  <span className="font-display text-[18px] font-semibold text-dc-navy">
                    {mod.title}
                  </span>
                  <span
                    className={
                      mod.badge === "Free Access"
                        ? "text-[13px] font-semibold text-dc-primary"
                        : "text-[13px] font-medium text-dc-ink/60"
                    }
                  >
                    {mod.badge === "Locked" ? "(Locked)" : mod.badge}
                  </span>
                </div>
                {mod.lessons.length > 0 && (
                  <div className="divide-y divide-border/50">
                    {mod.lessons.map((lesson) => (
                      <div key={lesson.title} className="px-6 py-4">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-[15px] font-medium text-dc-navy">
                            {lesson.title}
                          </span>
                          {lesson.meta && (
                            <span className="text-[13px] text-dc-ink/60">{lesson.meta}</span>
                          )}
                        </div>
                        {lesson.body && (
                          <p className="mt-2 text-[14px] leading-[24px] text-dc-ink">
                            {lesson.body}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
                {mod.badge === "Locked" && (
                  <p className="px-6 py-3 text-[13px] text-dc-ink/60">
                    This module is part of paid course. Enroll to unlock all lessons.
                  </p>
                )}
              </div>
            ))}
          </div>

          <p className="mt-6 font-display text-[24px] font-semibold text-dc-navy">100 €</p>
        </div>
      </section>
    </main>
  );
}

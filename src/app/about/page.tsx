import type { Metadata } from "next";
import { ASSET } from "@/components/sites/dreamchasersac/site-data";
import { PageHero } from "@/components/sites/dreamchasersac/PageHero";

export const metadata: Metadata = { title: "About - Dream Chasers" };

const a = (p: string) => `${ASSET}/${p}`;

export default function AboutPage() {
  return (
    <main className="flex-1">
      <PageHero
        image={a("2024/07/GNF-Uta-0235-scaled-1.jpg")}
        title="Uta Schmidt"
        subtitle="About me"
        overlay={0.35}
      />

      <section className="bg-dc-cream py-16 md:py-24">
        <div className="mx-auto grid max-w-[1240px] gap-12 px-6 md:grid-cols-[minmax(0,1fr)_420px] md:gap-16">
          <div className="text-[15px] leading-[27px] text-dc-ink">
            <p className="font-display text-[24px] font-medium leading-[34px] text-dc-navy md:text-[28px]">
              What is the difference between those who start out with a great vision in life but
              eventually fail to achieve it, and those who see a fulfillment of their dream and
              walk out their destiny in full?
            </p>
            <p className="mt-6">
              Over the past decade I have interviewed a number of prominent leaders on this
              question, as well as on important life lessons and on overcoming tragedy,
              disappointment and losses on the way of pursuing their dream and walking out their
              destiny. Among these leaders are the late Desmond Tutu, Les Brown, Bill Johnson, Paul
              Young, Rolland &amp; Heidi Baker, Loren Cunningham, Andrew White and more. With the
              insights I have gained I have developed a powerful training program &ndash; The Dream
              Chasers Treasure Program &ndash; and written the books{" "}
              <em>Dream Chasers: Becoming Resilient In the Face of Hardship</em> (Second revised
              Edition 2023) and{" "}
              <em>Keys To Unlock Your Destiny: Engaging On The Journey From Longing to Belonging</em>{" "}
              (2023).
            </p>
            <p className="mt-5">
              I am passionate about teaching and training people to step into their destiny and
              release more of their potential. I have worked as a university and college teacher in
              the Netherlands for more than a decade and worked in a USA based ministry for young
              women with addiction backgrounds to help them rise from the ashes of broken dreams,
              receive healing from trauma and pursue their destiny from the basis of their true
              identity. My heart beats for Southern Africa and I work with several ministries in
              South African townships and in Mozambique. I now live in Heidelberg, Germany, where I
              teach at high school and train people to discover their potential and step into their
              purpose.
            </p>
            <p className="mt-5">
              I am available for speaking engagements, workshops and seminars. Inquire for booking
              at:{" "}
              <a
                href="mailto:uta@dream-chasers.org"
                className="font-semibold text-dc-primary hover:underline"
              >
                uta@dream-chasers.org
              </a>
            </p>
          </div>

          <div className="flex flex-col gap-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={a("2025/11/3_Uta-Schmidt.jpeg")}
              alt="Uta Schmidt"
              className="w-full rounded-lg object-cover shadow-lg"
            />
          </div>
        </div>

        {/* mosaic of leader photos */}
        <div className="mx-auto mt-12 grid max-w-[1240px] grid-cols-2 gap-4 px-6 md:grid-cols-3">
          {[
            { src: a("2025/01/IMG-Bill-JohnsonREV-768x771.jpg"), alt: "Bill Johnson" },
            { src: a("2025/11/IMG_8392-2-768x576.jpg"), alt: "Uta Schmidt" },
            { src: a("2025/01/IMG_TutuOrg1-2-768x517.jpg"), alt: "Desmond Tutu" },
            { src: a("2025/01/Heidi-Uta-768x512.jpg"), alt: "Heidi Baker and Uta Schmidt" },
          ].map((img) => (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              key={img.src}
              src={img.src}
              alt={img.alt}
              className="aspect-[4/3] w-full rounded-lg object-cover shadow-sm"
            />
          ))}
        </div>
      </section>
    </main>
  );
}

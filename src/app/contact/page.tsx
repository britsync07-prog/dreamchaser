import type { Metadata } from "next";
import { ASSET } from "@/components/sites/dreamchasersac/site-data";
import { PageHero } from "@/components/sites/dreamchasersac/PageHero";

export const metadata: Metadata = { title: "Contact - Dream Chasers" };

const a = (p: string) => `${ASSET}/${p}`;

export default function ContactPage() {
  return (
    <main className="flex-1">
      <PageHero
        image={a("2024/07/1000_F_251376624_4bMDhqEAJ9bNFmai0is6spgnnez552p0.jpg")}
        title="Contact"
        overlay={0.4}
      />

      <section className="bg-dc-cream py-16 md:py-24">
        <div className="mx-auto grid max-w-[1240px] gap-12 px-6 md:grid-cols-2 md:gap-16">
          <div className="text-[15px] leading-[27px] text-dc-ink">
            <p className="font-display text-[24px] font-medium leading-[34px] text-dc-navy md:text-[28px]">
              Adresse
            </p>
            <p className="mt-4 font-medium text-dc-navy">Uta Schmidt</p>
            <address className="mt-2 not-italic text-dc-ink">
              Bachstrasse 30<br />
              69221 Dossenheim<br />
              DEUTSCHLAND
            </address>
            <p className="mt-6 text-dc-ink">
              Tel.: +49 177 8392466<br />
              E-Mail:{" "}
              <a
                href="mailto:usmdca777@gmail.com"
                className="font-semibold text-dc-primary hover:underline"
              >
                usmdca777@gmail.com
              </a>
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-8 md:p-12">
            <h3 className="font-display text-[24px] font-medium leading-[34px] text-dc-navy">
              Send Message
            </h3>
            <form className="mt-6 grid gap-5" action="#" method="POST">
              <div className="grid gap-4 md:grid-cols-2">
                <input
                  type="text"
                  name="first_name"
                  placeholder="First Name"
                  required
                  className="h-[46px] rounded-[4px] border border-dc-gray bg-white px-3 text-[14px] text-dc-ink outline-none focus:border-dc-primary"
                />
                <input
                  type="text"
                  name="last_name"
                  placeholder="Last Name"
                  required
                  className="h-[46px] rounded-[4px] border border-dc-gray bg-white px-3 text-[14px] text-dc-ink outline-none focus:border-dc-primary"
                />
              </div>
              <input
                type="email"
                name="email"
                placeholder="Email Address *"
                required
                className="h-[46px] rounded-[4px] border border-dc-gray bg-white px-3 text-[14px] text-dc-ink outline-none focus:border-dc-primary"
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                className="h-[46px] rounded-[4px] border border-dc-gray bg-white px-3 text-[14px] text-dc-ink outline-none focus:border-dc-primary"
              />
              <textarea
                name="message"
                placeholder="Message"
                rows={5}
                className="rounded-[4px] border border-dc-gray bg-white p-3 text-[14px] text-dc-ink outline-none focus:border-dc-primary resize-none"
              />
              <button
                type="submit"
                className="h-[46px] rounded-[4px] bg-dc-primary text-[14px] font-medium text-white transition-colors hover:bg-dc-primary-hover"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}

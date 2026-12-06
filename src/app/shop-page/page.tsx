import type { Metadata } from "next";
import { ASSET } from "@/components/sites/dreamchasersac/site-data";

export const metadata: Metadata = { title: "Shop-page - Dream Chasers" };

const a = (p: string) => `${ASSET}/${p}`;

type Product = {
  image: string;
  title: string;
  category?: string;
  price: string;
  oldPrice?: string;
};

const products: Product[] = [
  {
    image: a("2026/01/flyer-image-300x300.jpg"),
    title: "The Dream Chasers TREASURE Program (4-Installments)",
    price: "$275.00 / Month For 3 Months and $275 sign-up fee",
  },
  {
    image: a("2026/01/flyer-image-300x300.jpg"),
    title: "The Dream Chasers TREASURE Program (3-Installments)",
    price: "$350.00 / Month For 2 Months and $350 sign-up fee",
  },
  {
    image: a("2026/01/flyer-image-300x300.jpg"),
    category: "Mastermind Training",
    title: "The Dream Chasers TREASURE Program (Full Payment)",
    oldPrice: "$3,921.00",
    price: "$997.00",
  },
  {
    image: a("2024/08/Mockup-Dream-Chasers-300x300.png"),
    category: "Book",
    title: "Dream Chasers: Becoming Resilient In The Face of Hardship",
    oldPrice: "$20.99",
    price: "$20.00",
  },
  {
    image: a("2024/08/Audiobook-1-300x300.jpg"),
    category: "Unkategorisiert",
    title: "Audiobook Dream Chasers: Becoming Resilient In The Face of Hardship",
    oldPrice: "$29.99",
    price: "$20.99",
  },
  {
    image: a("2024/08/banner-2-510x382-1-300x300.png"),
    category: "Coaching",
    title: "Personal Transformation Coaching",
    oldPrice: "$180.00",
    price: "$120.00",
  },
  {
    image: a("2024/08/Cover-MockUp-2-1-300x300.png"),
    title: "Keys To Unlock Your Destiny: Engaging in the Journey from Longing To Belonging",
    oldPrice: "$18.97",
    price: "$15.00",
  },
  {
    image: a("2024/08/1739547274-300x300.png"),
    category: "Book, Buch",
    title: "Dream Chasers: The Journey of Nine Ordinary People Who Became Extraordinary",
    oldPrice: "$14.99",
    price: "$12.00",
  },
];

export default function ShopPage() {
  return (
    <main className="flex-1 bg-dc-cream">
      <div className="mx-auto max-w-[1240px] px-6 py-12 md:py-16">
        <h1 className="font-display text-[32px] font-normal text-dc-navy">Shop-page</h1>

        <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          {products.map((p) => (
            <div key={p.title} className="flex flex-col">
              <div className="bg-white p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.image}
                  alt={p.title}
                  className="mx-auto aspect-square w-full max-w-[268px] object-contain"
                />
              </div>
              {p.category && (
                <p className="mt-3 text-[13px] font-semibold uppercase tracking-wide text-dc-primary">
                  {p.category}
                </p>
              )}
              <h2 className="mt-1 font-display text-[16px] font-semibold leading-[22px] text-dc-navy">
                {p.title}
              </h2>
              <p className="mt-2 text-[14px] text-dc-ink">
                {p.oldPrice && (
                  <>
                    <span className="text-dc-ink/60 line-through">
                      Original price was: {p.oldPrice}.
                    </span>{" "}
                    Current price is:{" "}
                  </>
                )}
                <span className="font-semibold text-dc-navy">{p.price}</span>
              </p>
              <button
                type="button"
                className="mt-4 self-start rounded-[3px] border border-dc-primary px-5 py-2 text-[13px] font-medium text-dc-primary transition-colors hover:bg-dc-primary hover:text-white"
              >
                Add to cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

import type { Metadata } from "next";
import { Playfair_Display, Open_Sans, Roboto_Slab } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/sites/dreamchasersac/SiteHeader";
import { SiteFooter } from "@/components/sites/dreamchasersac/SiteFooter";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-open-sans",
  display: "swap",
});

const robotoSlab = Roboto_Slab({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-roboto-slab",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Home - Dream Chasers",
  description:
    "Step into your purpose. Live a wholehearted life. Dream Chasers Academy — mentorship, online courses, books and transformational coaching with Uta Schmidt.",
  icons: { icon: "/sites/dreamchasersac/uploads/2025/12/Dream-Chasers-Academy-200x85.png" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${openSans.variable} ${robotoSlab.variable} antialiased`}
    >
      <body className="flex min-h-screen flex-col">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}

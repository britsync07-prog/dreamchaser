/**
 * Shared navigation + content constants for the Dream Chasers Academy clone.
 * Asset paths point at /public/sites/dreamchasersac/.
 */
export const ASSET = "/sites/dreamchasersac/uploads";

export type NavLink = { label: string; href: string };
export type NavGroup = { label: string; href: string; children?: NavLink[] };

export const NAV: NavGroup[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  {
    label: "Books",
    href: "/dream-chasers",
    children: [
      { label: "Dream Chasers", href: "/dream-chasers" },
      { label: "Keys To Unlock Your Destiny", href: "/keys-to-unlock-your-destiny" },
    ],
  },
  {
    label: "Services",
    href: "/coaching",
    children: [
      { label: "Personal Transformation", href: "/coaching" },
      { label: "Leadership Training – TRESASURE Program", href: "/training" },
      { label: "Personal Professional Development", href: "/personal-professional-development" },
    ],
  },
  {
    label: "Resources",
    href: "/ressources",
    children: [{ label: "Online Courses", href: "/ressources/online-courses" }],
  },
  {
    label: "More",
    href: "/blog",
    children: [
      { label: "Blog", href: "/blog" },
      { label: "Media", href: "/media" },
      { label: "Speaking", href: "/speaking" },
    ],
  },
  { label: "Shop", href: "/shop-page" },
];

export const CONTACT_EMAIL = "info@dream-chasers.de";

export const FOOTER_LINKS: NavLink[] = [
  { label: "Imprint", href: "/impressum" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms and conditions", href: "/terms-and-conditions" },
];

export const featuredImage = {
  hero: `${ASSET}/2024/07/Masterclass-Online-Course-Laptop-Instagram-Post-5-1024x1024.png`,
  iconDownload: `${ASSET}/2024/08/herunterladen.png`,
  iconEvent: `${ASSET}/2024/08/virtuelles-ereignis.png`,
  iconFire: `${ASSET}/2024/08/feuer.png`,
  compass: `${ASSET}/2025/01/Compass-KeysDreamChasers1-1.jpeg`,
  bible: `${ASSET}/2024/08/AdobeStock_291886292.jpg`,
  links: `${ASSET}/2024/09/1-1.png`,
};

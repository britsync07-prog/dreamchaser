import type { Metadata } from "next";
import { ASSET } from "@/components/sites/dreamchasersac/site-data";

export const metadata: Metadata = { title: "Privacy Policy - Dream Chasers" };

const a = (p: string) => `${ASSET}/${p}`;

export default function PrivacyPolicyPage() {
  return (
    <main className="flex-1 bg-dc-cream">
      <div className="mx-auto max-w-[1240px] px-6 py-16">
        <h1 className="font-display text-[32px] font-medium text-dc-navy">Privacy Policy</h1>

        <div className="mt-8 space-y-10 text-[15px] leading-[27px] text-dc-ink">
          <p>
            This privacy policy has been compiled to better serve those who are concerned with how
            their &lsquo;Personally identifiable information&rsquo; (PII) is being used online.
          </p>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-dc-navy mb-4">
              What personal information do we collect from the people that visit our blog, website
              or app?
            </h2>
            <p>
              When ordering or registering on our site, as appropriate, you may be asked to enter
              your name, email address, credit card information, PayPal or other details to help
              you with your experience.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-dc-navy mb-4">
              When do we collect information?
            </h2>
            <p>
              We collect information from you when you register on our site, place an order,
              subscribe to a newsletter or enter information on our site.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-dc-navy mb-4">
              How do we use your information?
            </h2>
            <p>
              We may use the information we collect from you when you register, make a purchase,
              sign up for our newsletter, respond to a survey or marketing communication, surf the
              website, or use certain other site features.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-dc-navy mb-4">
              How do we protect visitor information?
            </h2>
            <p>Our website is scanned on a regular basis for security holes and known vulnerabilities in order to make your visit to our site as safe as possible.</p>
            <p>We use regular Malware Scanning.</p>
            <p>
              Your personal information is contained behind secured networks and is only accessible
              by a limited number of persons who have special access rights to such systems, and
              are required to keep the information confidential.
            </p>
            <p>
              We implement a variety of security measures when a user places an order to maintain
              the safety of your personal information. All security measures comply with the
              Payment Card Industry standards.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-dc-navy mb-4">
              Do we use &lsquo;cookies&rsquo;?
            </h2>
            <p>We do not use cookies for tracking purposes.</p>
            <p>
              You can choose to have your computer warn you each time a cookie is being sent, or
              you can choose to turn off all cookies. You do this through your browser settings.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-dc-navy mb-4">
              Third-party disclosure
            </h2>
            <p>
              We do not sell, trade, or otherwise transfer to outside parties your personally
              identifiable information unless we provide users with advance notice. This does not
              include website hosting partners and other parties who assist us in operating our
              website, conducting our business, or serving our users, so long as those parties
              agree to keep this information confidential.
            </p>
            <p>
              However, non-personally identifiable visitor information may be provided to other
              parties for marketing, advertising, or other uses.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-dc-navy mb-4">
              Third-party links
            </h2>
            <p>
              Occasionally, at our discretion, we may include or offer third-party products or
              services on our website. These third-party sites have separate and independent
              privacy policies. We therefore have no responsibility or liability for the content
              and activities of these linked sites. Nonetheless, we seek to protect the integrity
              of our site and welcome any feedback about these sites.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-dc-navy mb-4">
              Google
            </h2>
            <p>
              Google&rsquo;s advertising requirements can be summed up by Google&rsquo;s
              Advertising Principles. They are put in place to provide a positive experience for
              users. We have not enabled Google AdSense on our site but we may do so in the
              future.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-dc-navy mb-4">
              California Online Privacy Protection Act
            </h2>
            <p>
              CalOPPA is the first state law in the nation to require commercial websites and
              online services to post a privacy policy. The law&rsquo;s reach stretches well
              beyond California to require any person or company in the United States (and
              conceivably the world) that operates websites collecting Personally Identifiable
              Information from California consumers to post a conspicuous privacy policy on its
              website stating exactly the information being collected and those individuals or
              entities with whom it is being shared.
            </p>
            <p>According to CalOPPA we agree to the following:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>Users can visit our site anonymously.</li>
              <li>
                Once this privacy policy is created, we will add a link to it on our home page or
                as a minimum on the first significant page after entering our website.
              </li>
              <li>
                Our Privacy Policy link includes the word &lsquo;Privacy&rsquo; and can easily be
                found on the page specified above.
              </li>
              <li>
                Users will be notified of any Privacy Policy changes on our Privacy Policy Page.
              </li>
              <li>Users are able to change their personal information by emailing us.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-dc-navy mb-4">
              How does our site handle Do Not Track signals?
            </h2>
            <p>
              We honor Do Not Track signals and do not track, plant cookies, or use advertising
              when a Do Not Track (DNT) browser mechanism is in place.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-dc-navy mb-4">
              Does our site allow third-party behavioral tracking?
            </h2>
            <p>
              It&rsquo;s also important to note that we do not allow third-party behavioral
              tracking.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-dc-navy mb-4">
              COPPA (Children Online Privacy Protection Act)
            </h2>
            <p>
              When it comes to the collection of personal information from children under 13, the
              Children&rsquo;s Online Privacy Protection Act (COPPA) puts parents in control. The
              Federal Trade Commission, United States&rsquo; consumer protection agency, enforces
              the COPPA Rule, which spells out what websites and online services must do to protect
              children&rsquo;s privacy and safety online.
            </p>
            <p>
              We do not specifically market to children under 13.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-dc-navy mb-4">
              Fair Information Practices
            </h2>
            <p>
              The Fair Information Practices Principles form the backbone of privacy law in the
              United States and the concepts they include have played a significant role in the
              development of data protection laws around the globe.
            </p>
            <p>
              In order to be in line with Fair Information Practices we will take the following
              responsive action, should a data breach occur:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>We will notify the users via email &bull; Within 7 business days</li>
              <li>We will notify the users via in-site notification &bull; Within 7 business days</li>
            </ul>
            <p>
              We also agree to the Individual Redress Principle, which requires that individuals
              have a right to pursue legally enforceable rights against data collectors and
              processors who fail to adhere to the law.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-dc-navy mb-4">
              CAN SPAM Act
            </h2>
            <p>
              The CAN-SPAM Act is a law that sets the rules for commercial email, establishes
              requirements for commercial messages, gives recipients the right to have emails
              stopped from being sent to them, and spells out tough penalties for violations.
            </p>
            <p>We collect your email address in order to:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>Send information, respond to inquiries, and/or other requests or questions</li>
              <li>Process orders and to send information and updates pertaining to orders</li>
              <li>Send you additional information related to your product and/or service</li>
              <li>Market to our mailing list or continue to send emails to our clients after the original transaction has occurred</li>
            </ul>
            <p>To be in accordance with CANSPAM we agree to the following:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>Not use false or misleading subjects or email addresses</li>
              <li>Identify the message as an advertisement in some reasonable way</li>
              <li>Include the physical address of our business or site headquarters</li>
              <li>Monitor third-party email marketing services for compliance, if one is used</li>
              <li>Honor opt-out/unsubscribe requests quickly</li>
              <li>Allow users to unsubscribe by using the link at the bottom of each email</li>
            </ul>
            <p>
              If at any time you would like to unsubscribe from receiving future emails, you can
              email us at{" "}
              <a
                href="mailto:uta@dream-chasers.org"
                className="text-dc-primary hover:underline"
              >
                uta@dream-chasers.org
              </a>{" "}
              and we will promptly remove you from ALL correspondence.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-dc-navy mb-4">
              Contacting Us
            </h2>
            <p>If there are any questions regarding this privacy policy you may contact us using the information below.</p>
            <p>www.dreamchasersapproach.com</p>
            <p>Geerweg 78</p>
            <p>Delft, Zuid Holland 2611 VR</p>
            <p>Netherlands</p>
            <p>
              <a
                href="mailto:uta@dreamchasersapproach.com"
                className="text-dc-primary hover:underline"
              >
                uta@dreamchasersapproach.com
              </a>
            </p>
            <p className="text-[13px] text-dc-ink/60">Last Edited on 2016-02-11</p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-dc-navy mb-4">
              DISCLAIMER OF WARRANTIES
            </h2>
            <p>
              THE CONTENT ON THE WEBSITE IS PROVIDED &ldquo;AS IS&rdquo; AND WITHOUT WARRANTY OF
              ANY KIND, EXPRESSED OR IMPLIED. TO THE FULLEST EXTENT PERMITTED BY APPLICABLE LAW,
              WE DISCLAIM ALL WARRANTIES, EXPRESS OR IMPLIED, INCLUDING, BUT NOT LIMITED TO,
              IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE.
            </p>
            <p>
              WE EXPLICITLY DISCLAIM ANY RESPONSIBILITY FOR THE ACCURACY, COMPLETENESS OR
              AVAILABILITY OF INFORMATION, CONTENT AND MATERIALS FOUND ON SITES THAT LINK TO OR
              FROM OUR SITE.
            </p>
            <p>
              THE WEBSITE AND PRODUCTS/SERVICES CONTAINED THEREON ARE NOT SUBSTITUTES FOR THE
              ADVICE AND TREATMENT OF A LICENSED HEALTH CARE PROFESSIONAL. NOT ALL PRODUCTS AND
              SERVICES ARE AVAILABLE IN ALL AREAS.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}

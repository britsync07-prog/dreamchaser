import type { Metadata } from "next";
import { ASSET } from "@/components/sites/dreamchasersac/site-data";

export const metadata: Metadata = { title: "Imprint - Dream Chasers" };

const a = (p: string) => `${ASSET}/${p}`;

export default function ImpressumPage() {
  return (
    <main className="flex-1 bg-dc-cream">
      <div className="mx-auto max-w-[1240px] px-6 py-16">
        <h1 className="font-display text-[32px] font-medium text-dc-navy">Imprint</h1>

        <div className="mt-8 space-y-10 text-[15px] leading-[27px] text-dc-ink">
          <section>
            <p className="font-semibold text-dc-navy">dream-chasers.de</p>
            <p>Uta Schmidt</p>
            <address className="not-italic">
              Bachstrasse 30<br />
              69221 Dossenheim<br />
              DEUTSCHLAND
            </address>
            <p>+49 177 8392466</p>
            <p>
              usmdca777@gmail.com
            </p>
            <p className="font-medium">
              Person responsible for content according to § 55 RStV: Uta Schmidt | Bachstrasse 30 |
              69221 Dossenheim
            </p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-dc-navy mb-4">
              Terms of Use/Disclaimer
            </h2>
            <p>
              (1) This website is subject to the following terms of use, which are binding in the
              relationship between the user and the service provider when accessing this website. If
              special conditions for individual uses of this website deviate from the following
              terms of use, this will be expressly stated at the appropriate point on the website.
              In this case, the special terms of use will apply in addition in each individual
              case.
            </p>
            <p>
              This website contains data and information of all kinds that are protected by
              trademark and/or copyright in favor of the service provider or, in individual cases,
              in favor of third parties. It is therefore not permitted to download, copy and/or
              distribute the website in its entirety or individual parts thereof. In particular,
              technically necessary copying for the purpose of browsing is permitted, provided that
              this action does not serve any commercial purposes, as well as permanent copying for
              personal use.
            </p>
            <p>
              (2) It is permitted to set a link to this website as long as it serves solely as a
              cross-reference. The service provider reserves the right to revoke the permission.
              Framing of this website is not permitted.
            </p>
            <p>
              (3) The service provider assumes liability for the content of its website in
              accordance with the statutory provisions. No guarantee is given for the accuracy and
              completeness of the information on the website. References and links to third-party
              websites do not mean that the service provider adopts the content behind the reference
              or link. The content does not constitute any responsibility on the part of the service
              provider for the data and information made available there. The service provider has
              no influence on the content behind the link. The service provider is therefore not
              liable for illegal, incorrect or incomplete content and for damage caused by the use
              of content behind the link.
            </p>
            <p>
              (4) Die Nutzung des Internets erfolgt auf eigene Gefahr des Nutzers. Der
              Diensteanbieter haftet vor allem nicht für den technisch bedingten Ausfall des
              Internets bzw. des Zugangs zum Internet.
            </p>
            <p>
              (5) If the contractual partner is a merchant, a legal entity under public law or a
              special fund under public law, the place of jurisdiction is the registered office of
              the service provider. German law applies, excluding the UN Convention on Contracts
              for the International Sale of Goods.
            </p>
            <p>
              (6) In the event that the user is a consumer (not a businessperson), reference is
              made to the possibility of out-of-court dispute resolution in accordance with Article
              14 of Regulation (EU) No. 524/2013 – ODR Regulation. Details can be found in the
              aforementioned regulation and at{" "}
              <a
                href="https://ec.europa.eu/consumers/odr"
                target="_blank"
                rel="noopener noreferrer"
                className="text-dc-primary hover:underline"
              >
                https://ec.europa.eu/consumers/odr
              </a>
              . According to Section 36 Paragraph 1 of the Consumer Dispute Resolution Act (VSBG),
              I am neither willing nor obliged to participate in a dispute resolution procedure
              before a consumer arbitration board.
            </p>
            <p>
              (7) The service provider reserves the right to modify these terms of use from time to
              time and to adapt them to technical and legal developments. The user – if he has
              registered – will be informed separately of the change. In the event that individual
              provisions of this user agreement are invalid, the validity of the remaining
              provisions remains unaffected.
            </p>
          </section>

          <section>
            <hr className="my-6 border-dc-gray/40" />
            <p className="font-medium">Bachstraße 30</p>
            <p className="font-medium">
              Verantwortlich für den Inhalt nach § 55 RStV: Uta Schmidt | Bachstraße 30 | 69221
              Dossenheim
            </p>
            <h2 className="font-display text-[20px] font-semibold text-dc-navy mt-6 mb-4">
              Nutzungsbedingungen/Haftungsausschluss
            </h2>
            <p>
              (1) Diese Website unterliegt den folgenden Nutzungsbedingungen, die im Verhältnis
              zwischen Nutzer und Diensteanbieter bei Aufruf dieser Website verbindlich sind.
              Sofern besondere Bedingungen für einzelne Nutzungen dieser Website von den folgenden
              Nutzungsbedingungen abweichen, wird dies an entsprechender Stelle der Website
              ausdrücklich angegeben. In diesem Fall gelten zusätzlich die besonderen
              Nutzungsbedingungen im jeweiligen Einzelfall.
            </p>
            <p>
              Diese Website enthält Daten und Informationen aller Art, die marken- und/oder
              urheberrechtlich zugunsten des Diensteanbieters oder – im Einzelfall – auch zugunsten
              Dritter geschützt sind. Es ist daher nicht gestattet, die Website insgesamt oder
              einzelne Teile davon herunterzuladen, zu kopieren und/oder zu verbreiten.
              Insbesondere sind technisch notwendige Vervielfältigungen zum Zweck des Browsing
              erlaubt, sofern diese Handlung keinen kommerziellen Zwecken dient, ebenso wie eine
              dauerhafte Vervielfältigung für den eigenen Gebrauch.
            </p>
            <p>
              (2) Es ist gestattet, einen Link auf diese Website zu setzen, solange dieser allein
              als Querverweis dient. Der Diensteanbieter behält sich das Recht vor, die Erlaubnis
              zu widerrufen. Das Framing dieser Website ist nicht gestattet.
            </p>
            <p>
              (3) Der Diensteanbieter übernimmt die Haftung für die Inhalte seiner Website gemäß
              den gesetzlichen Bestimmungen. Für die Richtigkeit und Vollständigkeit der
              Informationen auf der Website wird keine Gewähr übernommen. Verweise und Links auf
              Websites Dritter bedeuten nicht, dass sich der Diensteanbieter die hinter dem Verweis
              oder Link liegenden Inhalte zu eigen macht. Die Inhalte begründen keine
              Verantwortung des Diensteanbieters für die dort bereitgestellten Daten und
              Informationen. Der Diensteanbieter hat keinen Einfluss auf die Inhalte hinter dem
              Link. Der Diensteanbieter haftet daher nicht für illegale, fehlerhafte oder
              unvollständige Inhalte und für Schäden, die durch die Nutzung von Inhalten hinter dem
              Link verursacht werden.
            </p>
            <p>
              (5) Ist der Vertragspartner ein Kaufmann, eine juristische Person des öffentlichen
              Rechts oder ein öffentlich-rechtliches Sondervermögen, ist Gerichtsstand der Sitz des
              Diensteanbieters. Es gilt deutsches Recht unter Ausschluss des UN-Kaufrechts.
            </p>
            <p>
              (6) Für den Fall, dass der Nutzer Verbraucher (kein Kaufmann) ist, wird auf die
              Möglichkeit einer außergerichtlichen Streitbeilegung gemäß Artikel 14 der Verordnung
              (EU) Nr. 524/2013 – ODR-Verordnung – hingewiesen. Einzelheiten sind in der genannten
              Verordnung und unter{" "}
              <a
                href="https://ec.europa.eu/consumers/odr"
                target="_blank"
                rel="noopener noreferrer"
                className="text-dc-primary hover:underline"
              >
                https://ec.europa.eu/consumers/odr
              </a>
              zu finden. Nach § 36 Absatz 1 VSBG bin ich weder bereit noch verpflichtet, an einem
              Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
            </p>
            <p>
              (7) Der Diensteanbieter behält sich das Recht vor, diese Nutzungsbedingungen von Zeit
              zu Zeit zu ändern und an technische sowie rechtliche Entwicklungen anzupassen. Der
              Nutzer – falls registriert – wird über die Änderung gesondert informiert. Sollten
              einzelne Bestimmungen dieser Nutzungsvereinbarung unwirksam sein, bleibt die
              Gültigkeit der übrigen Bestimmungen unberührt.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}

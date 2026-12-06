import type { Metadata } from "next";
import { ASSET } from "@/components/sites/dreamchasersac/site-data";

export const metadata: Metadata = { title: "Terms and conditions - Dream Chasers" };

const a = (p: string) => `${ASSET}/${p}`;

export default function TermsPage() {
  return (
    <main className="flex-1 bg-dc-cream">
      <div className="mx-auto max-w-[1240px] px-6 py-16">
        <h1 className="font-display text-[32px] font-medium text-dc-navy">Terms and conditions</h1>

        <div className="mt-8 space-y-10 text-[15px] leading-[27px] text-dc-ink">
          <section>
            <h2 className="font-display text-[20px] font-semibold text-dc-navy mb-4">
              General Terms and Conditions for a Webshop
            </h2>
            <ul className="space-y-2 pl-5 list-disc marker:text-dc-primary">
              <li>Scope</li>
              <li>Contractual Partner</li>
              <li>Conclusion of the Contract</li>
              <li>Right of Withdrawal</li>
              <li>Prices and Shipping Costs</li>
              <li>Delivery</li>
              <li>Payment</li>
              <li>Retention of Title</li>
              <li>Dispute Resolution</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-dc-navy mb-4">
              Scope
            </h2>
            <p>
              These General Terms and Conditions (GTC) apply to all deliveries made by Uta Schmidt
              (hereinafter referred to as &ldquo;Dream Chasers&rdquo;) to consumers. A consumer is
              any natural person who enters into a legal transaction for purposes that are
              predominantly outside their trade, business, or profession.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-dc-navy mb-4">
              Contractual Partner
            </h2>
            <p>
              The purchase contract is concluded with Dream Chasers, represented by Uta Schmidt,
              Bachstraße 30, 69221 Dossenheim, Germany.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-dc-navy mb-4">
              Conclusion of the Contract
            </h2>
            <p>
              The presentation of products in the online shop does not constitute a legally binding
              offer, but merely an invitation to place an order.
            </p>
            <p>
              By clicking the button [Buy/order with obligation to pay], you make a binding order
              for the goods listed on the order page. Your purchase contract is concluded when we
              accept your order by means of an order confirmation sent by email immediately after
              receiving your order.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-dc-navy mb-4">
              Right of Withdrawal
            </h2>
            <p>
              If you are a consumer (i.e., a natural person who places the order for a purpose that
              cannot be attributed to your commercial or independent professional activity), you
              have the right to withdraw from this contract within fourteen days without giving any
              reason.
            </p>
            <p>
              The withdrawal period is fourteen days from the day on which you or a third party
              named by you, who is not the carrier, has taken possession of the goods.
            </p>
            <p>
              To exercise your right of withdrawal, you must inform us [Dream Chasers &ndash;
              Bachstraße 30, 69221 Dossenheim, Germany] by means of a clear statement (e.g., a
              letter sent by post, fax or email) of your decision to withdraw from this contract.
            </p>
            <p>
              To meet the withdrawal deadline, it is sufficient for you to send the notification
              concerning your exercise of the right of withdrawal before the withdrawal period has
              expired.
            </p>
            <p className="font-semibold text-dc-navy">Consequences of Withdrawal</p>
            <p>
              If you withdraw from this contract, we shall reimburse to you all payments received
              from you, including delivery costs (except for the additional costs arising because
              you chose a type of delivery other than the least expensive type of standard delivery
              offered by us), without undue delay and in any event not later than fourteen days
              from the day on which we are informed of your decision to withdraw from this
              contract.
            </p>
            <p>
              You must return the goods immediately and in any event no later than fourteen days
              from the day on which you inform us of the withdrawal from this contract to us.
            </p>
            <p>
              You bear the direct cost of returning the goods.
            </p>
            <p>
              You are only liable for any diminished value of the goods resulting from the handling
              other than what is necessary to establish the nature, characteristics, and functioning
              of the goods.
            </p>
            <p className="text-[13px] text-dc-ink/60">
              (¹ This withdrawal policy does not apply to the separate delivery of goods.)
            </p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-dc-navy mb-4">
              Prices and Shipping Costs
            </h2>
            <p>
              The prices listed on the product pages include statutory VAT and other price
              components.
            </p>
            <p>
              In addition to the stated prices, we charge a flat rate of €6.90 per order for
              delivery within Germany. The shipping costs will be clearly communicated to you
              before the purchase is concluded.
            </p>
            <p>
              For payment by cash on delivery, an additional fee of €2 will be due, which will be
              collected by the delivery agent on-site. No additional taxes or costs are incurred.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-dc-navy mb-4">
              Delivery
            </h2>
            <p>Delivery is only available within Germany via DHL.</p>
            <p>The delivery time is up to 3 days. Any deviations in delivery time will be indicated on the respective product page.</p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-dc-navy mb-4">
              Payment
            </h2>
            <p>Payment can be made either by prepayment or cash on delivery.</p>
            <p>
              If you select the prepayment method, we will provide you with our bank details in
              the order confirmation, and the goods will be delivered upon receipt of payment.
            </p>
            <p>
              If you select cash on delivery, the payment is made directly to the delivery agent.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-dc-navy mb-4">
              Retention of Title
            </h2>
            <p>The goods remain our property until full payment has been made.</p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-dc-navy mb-4">
              Dispute Resolution
            </h2>
            <p>
              The EU Commission has created an internet platform for online dispute resolution.
              This platform serves as a contact point for the extrajudicial resolution of disputes
              between consumers and traders. Details can be found at{" "}
              <a
                href="https://ec.europa.eu/consumers/odr"
                target="_blank"
                rel="noopener noreferrer"
                className="text-dc-primary hover:underline"
              >
                https://ec.europa.eu/consumers/odr
              </a>
              .
            </p>
          </section>

          <hr className="my-10 border-dc-gray/40" />

          <section>
            <h2 className="font-display text-[20px] font-semibold text-dc-navy mb-4">
              Allgemeine Geschäftsbedingungen für einen Webshop
            </h2>
            <ul className="space-y-2 pl-5 list-disc marker:text-dc-primary">
              <li>Geltungsbereich</li>
              <li>Vertragspartner</li>
              <li>Vertragsschluss</li>
              <li>Widerrufsrecht</li>
              <li>Preise und Versandkosten</li>
              <li>Lieferung</li>
              <li>Zahlung</li>
              <li>Eigentumsvorbehalt</li>
              <li>Streitbeilegung</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-dc-navy mb-4">
              Geltungsbereich
            </h2>
            <p>
              Diese Allgemeinen Geschäftsbedingungen (AGB) gelten für alle Lieferungen von Uta
              Schmidt (nachfolgend &ldquo;Dream Chasers&rdquo;) an Verbraucher. Ein Verbraucher
              ist jede natürliche Person, die ein Rechtsgeschäft zu einem Zweck abschließt, der
              überwiegend weder ihrer gewerblichen noch ihrer selbstständigen beruflichen Tätigkeit
              zugerechnet werden kann.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-dc-navy mb-4">
              Vertragspartner
            </h2>
            <p>
              Der Kaufvertrag kommt zustande mit Dream Chasers, Inhaberin: Uta Schmidt,
              Bachstraße 30, 69221 Dossenheim, Deutschland.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-dc-navy mb-4">
              Vertragsschluss
            </h2>
            <p>
              Die Darstellung der Produkte im Online-Shop stellt kein rechtlich bindendes Angebot
              dar, sondern nur eine Aufforderung zur Bestellung.
            </p>
            <p>
              Durch Anklicken des Buttons [Kaufen/kostenpflichtig bestellen] geben Sie eine
              verbindliche Bestellung der auf der Bestellseite aufgelisteten Waren ab. Der
              Kaufvertrag kommt zustande, wenn wir Ihre Bestellung durch eine Bestätigung per
              E-Mail unmittelbar nach dem Eingang Ihrer Bestellung annehmen.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-dc-navy mb-4">
              Widerrufsrecht
            </h2>
            <p>
              Wenn Sie Verbraucher sind (d.h. eine natürliche Person, die die Bestellung zu einem
              Zweck abgibt, der überwiegend weder Ihrer gewerblichen noch Ihrer selbstständigen
              beruflichen Tätigkeit zugerechnet werden kann), haben Sie ein Widerrufsrecht
              gemäß § 355 BGB.
            </p>
            <p>
              Sie haben das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag
              zu widerrufen.
            </p>
            <p>
              Die Widerrufsfrist beträgt vierzehn Tage ab dem Tag, an dem Sie oder ein von Ihnen
              benannter Dritter, der nicht der Beförderer ist, die Waren in Besitz genommen haben
              bzw. hat.
            </p>
            <p>
              Um Ihr Widerrufsrecht auszuüben, müssen Sie uns (Dream Chasers, Uta Schmidt,
              Bachstraße 30, 69221 Dossenheim, Deutschland) mittels einer eindeutigen Erklärung
              (z. B. ein mit der Post versandter Brief, Telefax oder E-Mail) über Ihren Entschluss,
              diesen Vertrag zu widerrufen, informieren.
            </p>
            <p>
              Zur Wahrung der Widerrufsfrist reicht es aus, dass Sie die Mitteilung über die
              Ausübung des Widerrufsrechts vor Ablauf der Widerrufsfrist absenden.
            </p>
            <p className="font-semibold text-dc-navy">Folgen des Widerrufs</p>
            <p>
              Wenn Sie diesen Vertrag widerrufen, haben wir Ihnen alle Zahlungen, die wir von
              Ihnen erhalten haben, einschließlich der Lieferkosten (mit Ausnahme der zusätzlichen
              Kosten, die sich daraus ergeben, dass Sie eine andere Art der Lieferung als die von
              uns angebotene, günstigste Standardlieferung gewählt haben), unverzüglich und
              spätestens binnen vierzehn Tagen ab dem Tag zurückzuzahlen, an dem die Mitteilung
              über Ihren Widerruf dieses Vertrags bei uns eingegangen ist.
            </p>
            <p>
              Sie haben die Waren unverzüglich und in jedem Fall spätestens binnen vierzehn Tagen
              ab dem Tag, an dem Sie uns über den Widerruf dieses Vertrags unterrichten, an uns
              zurückzusenden oder zu übergeben.
            </p>
            <p>Sie tragen die unmittelbaren Kosten der Rücksendung der Waren.</p>
            <p>
              Sie müssen für einen etwaigen Wertverlust der Waren nur aufkommen, wenn dieser
              Wertverlust auf einen zur Prüfung der Beschaffenheit, Eigenschaften und
              Funktionsweise der Waren nicht notwendigen Umgang mit ihnen zurückzuführen ist.
            </p>
            <p className="text-[13px] text-dc-ink/60">
              (¹ Das Widerrufsrecht besteht nicht bei Verträgen zur Lieferung von Waren, die
              nach Kundenspezifikationen angefertigt werden oder eindeutig auf die persönlichen
              Bedürfnisse zugeschnitten sind.)
            </p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-dc-navy mb-4">
              Preise und Versandkosten
            </h2>
            <p>Die auf den Produktseiten genannten Preise enthalten die gesetzliche Mehrwertsteuer und sonstige Preisbestandteile.</p>
            <p>Zusätzlich zu den angegebenen Preisen berechnen wir für die Lieferung innerhalb Deutschlands eine Pauschale von €6,90 pro Bestellung. Die Versandkosten werden Ihnen vor Abschluss des Kaufvertrages deutlich mitgeteilt.</p>
            <p>Bei Zahlung per Nachnahme fällt eine zusätzliche Gebühr von €2 an, die vom Zusteller vor Ort erhoben wird. Es fallen keine weiteren Steuern oder Kosten an.</p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-dc-navy mb-4">
              Lieferung
            </h2>
            <p>Die Lieferung erfolgt nur innerhalb Deutschlands mit DHL.</p>
            <p>Die Lieferzeit beträgt bis zu 3 Tage. Abweichende Lieferzeiten werden auf der jeweiligen Produktseite angegeben.</p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-dc-navy mb-4">
              Zahlung
            </h2>
            <p>Die Zahlung erfolgt wahlweise per Vorkasse oder per Nachnahme.</p>
            <p>Bei Auswahl der Zahlungsart Vorkasse nennen wir Ihnen unsere Bankverbindung in der Auftragsbestätigung und liefern die Ware nach Zahlungseingang.</p>
            <p>Bei Auswahl der Zahlungsart Nachnahme erfolgt die Zahlung direkt an den Zusteller.</p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-dc-navy mb-4">
              Eigentumsvorbehalt
            </h2>
            <p>Die Ware bleibt bis zur vollständigen Bezahlung unser Eigentum.</p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-dc-navy mb-4">
              Streitbeilegung
            </h2>
            <p>
              Die EU-Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit, die
              Sie unter{" "}
              <a
                href="https://ec.europa.eu/consumers/odr"
                target="_blank"
                rel="noopener noreferrer"
                className="text-dc-primary hover:underline"
              >
                https://ec.europa.eu/consumers/odr
              </a>
              finden.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}

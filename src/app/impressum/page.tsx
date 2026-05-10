import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { owner, siteName } from "@/lib/site";

export const metadata: Metadata = {
  title: "Impressum",
  description: `Impressum und Anbieterkennzeichnung von ${siteName}.`,
  alternates: { canonical: "/impressum" },
  robots: { index: true, follow: true },
};

export default function ImpressumPage() {
  return (
    <LegalPage
      title="Impressum"
      intro="Angaben gemäß § 5 TMG und § 18 Abs. 2 MStV."
      notice={
        <>
          <strong className="font-semibold">Hinweis:</strong> Postleitzahl und
          Stadt sind in der hinterlegten Anschrift noch zu ergänzen. Diese
          Angaben sind für eine vollständige Anbieterkennzeichnung gesetzlich
          erforderlich. Bitte vor Veröffentlichung prüfen und ergänzen.
        </>
      }
    >
      <h2>Anbieter</h2>
      <p>
        {owner.name}
        <br />
        {owner.street}
        <br />
        [PLZ und Ort ergänzen]
        <br />
        Deutschland
      </p>

      <h2>Kontakt</h2>
      <p>
        Telefon:{" "}
        <a href={`tel:${owner.phone}`}>{owner.phoneDisplay}</a>
        <br />
        E-Mail: <a href={`mailto:${owner.email}`}>{owner.email}</a>
      </p>

      <h2>Verantwortlich für den Inhalt</h2>
      <p>
        Verantwortlich gemäß § 18 Abs. 2 MStV: {owner.name}, Anschrift wie oben.
      </p>

      <h2>Streitschlichtung</h2>
      <p>
        Die Europäische Kommission stellt eine Plattform zur
        Online-Streitbeilegung (OS) bereit:{" "}
        <a
          href="https://ec.europa.eu/consumers/odr/"
          target="_blank"
          rel="noopener noreferrer"
        >
          https://ec.europa.eu/consumers/odr/
        </a>
        . Die E-Mail-Adresse ist oben angegeben.
      </p>
      <p>
        Ich bin nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor
        einer Verbraucherschlichtungsstelle teilzunehmen.
      </p>

      <h2>Haftung für Inhalte</h2>
      <p>
        Die Inhalte dieser Seiten wurden mit größtmöglicher Sorgfalt erstellt.
        Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte kann
        jedoch keine Gewähr übernommen werden. Als Diensteanbieter bin ich für
        eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen
        verantwortlich.
      </p>

      <h2>Haftung für Links</h2>
      <p>
        Diese Website kann Verlinkungen zu externen Websites Dritter enthalten,
        auf deren Inhalte ich keinen Einfluss habe. Für die Inhalte der
        verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der
        Seiten verantwortlich. Bei Bekanntwerden von Rechtsverletzungen werden
        derartige Links umgehend entfernt.
      </p>

      <h2>Urheberrecht</h2>
      <p>
        Die durch den Seitenbetreiber erstellten Inhalte und Werke auf diesen
        Seiten unterliegen dem deutschen Urheberrecht. Vervielfältigung,
        Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der
        Grenzen des Urheberrechts bedürfen der schriftlichen Zustimmung des
        jeweiligen Autors bzw. Erstellers.
      </p>

      <hr />

      <p className="text-[13px] text-faint">
        Hinweis: Diese Angaben stellen die technische Grundstruktur eines
        Impressums bereit und sollten vor Veröffentlichung rechtlich geprüft
        werden.
      </p>
    </LegalPage>
  );
}

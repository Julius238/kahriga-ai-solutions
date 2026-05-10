import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { owner, siteName } from "@/lib/site";

export const metadata: Metadata = {
  title: "Datenschutz",
  description: `Datenschutzhinweise zu ${siteName}.`,
  alternates: { canonical: "/datenschutz" },
  robots: { index: true, follow: true },
};

export default function DatenschutzPage() {
  return (
    <LegalPage
      title="Datenschutz"
      intro="Information zur Verarbeitung personenbezogener Daten beim Besuch dieser Website und bei der Nutzung des Kontaktformulars."
      notice={
        <>
          <strong className="font-semibold">
            Platzhalter — bitte rechtlich prüfen lassen.
          </strong>{" "}
          Dieser Text bildet die technische und inhaltliche Grundstruktur
          basierend auf den tatsächlichen Funktionen dieser Website ab. Er
          ersetzt keine rechtliche Beratung. Vor Veröffentlichung sollte er
          durch eine fachkundige Stelle (z. B. Rechtsanwalt oder
          Datenschutzbeauftragten) geprüft und an die konkrete
          Hosting-Konfiguration und alle eingebundenen Drittdienste angepasst
          werden.
        </>
      }
    >
      <h2>1. Verantwortlicher</h2>
      <p>
        Verantwortlich für die Datenverarbeitung im Sinne der DSGVO ist:
      </p>
      <p>
        {owner.name}
        <br />
        {owner.street}
        <br />
        [PLZ und Ort ergänzen]
        <br />
        Deutschland
        <br />
        E-Mail: <a href={`mailto:${owner.email}`}>{owner.email}</a>
        <br />
        Telefon:{" "}
        <a href={`tel:${owner.phone}`}>{owner.phoneDisplay}</a>
      </p>

      <h2>2. Zugriffsdaten beim Besuch der Website</h2>
      <p>
        Beim Aufruf dieser Website werden durch den von mir eingesetzten
        Hosting-Anbieter technisch notwendige Daten erfasst, die Ihr Browser
        automatisch übermittelt. Diese sogenannten Server-Logdaten umfassen
        typischerweise:
      </p>
      <ul>
        <li>IP-Adresse (in gekürzter oder anonymisierter Form, sofern möglich)</li>
        <li>Datum und Uhrzeit der Anfrage</li>
        <li>Aufgerufene URL und HTTP-Statuscode</li>
        <li>Übertragene Datenmenge</li>
        <li>Browser-Typ, Betriebssystem und Referrer (sofern übermittelt)</li>
      </ul>
      <p>
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse
        am stabilen, sicheren Betrieb der Website). Die genaue Speicherdauer
        richtet sich nach der Konfiguration des Hosting-Anbieters und ist dort
        zu konkretisieren.
      </p>

      <h2>3. Kontaktformular</h2>
      <p>
        Wenn Sie das Kontaktformular nutzen, werden die von Ihnen eingegebenen
        Angaben (Name, E-Mail, optional Telefon, Art des Projekts und Ihre
        Nachricht) zum Zweck der Bearbeitung Ihrer Anfrage und für mögliche
        Rückfragen verarbeitet.
      </p>
      <p>
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche
        Maßnahmen) bzw. Art. 6 Abs. 1 lit. a DSGVO (Einwilligung). Die Daten
        werden ausschließlich zur Beantwortung Ihrer Anfrage genutzt und nicht
        ohne Ihre Einwilligung an Dritte weitergegeben. Eine Übermittlung in
        Drittstaaten findet nicht statt.
      </p>
      <p>
        Sobald die Anfrage abgeschlossen ist und keine gesetzlichen
        Aufbewahrungspflichten (z. B. nach AO oder HGB) entgegenstehen, werden
        Ihre Angaben gelöscht. Sie können einer weiteren Verarbeitung jederzeit
        widersprechen.
      </p>

      <h2>4. Cookies und Tracking</h2>
      <p>
        Diese Website setzt aktuell <strong>keine eigenen Cookies</strong> und
        verwendet <strong>keine Analyse- oder Tracking-Dienste</strong>. Es
        werden keine Reichweitenmessungen, Werbe-Pixel oder
        Social-Media-Plug-ins eingebunden.
      </p>
      <p>
        Falls in Zukunft entsprechende Dienste ergänzt werden, wird diese
        Erklärung aktualisiert und — wo erforderlich — eine Einwilligung über
        ein Consent-Banner eingeholt.
      </p>

      <h2>5. Externe Inhalte und Dienste</h2>
      <p>
        Diese Website lädt aktuell keine Schriftarten, Bilder oder Skripte von
        externen Servern (z. B. Google Fonts) nach. Schriftarten werden über
        die System-Schriftfamilie des jeweiligen Endgeräts dargestellt.
      </p>

      <h2>6. Hosting</h2>
      <p>
        Die Website wird bei einem von mir beauftragten Hosting-Anbieter
        betrieben. Im Rahmen des Hostings können personenbezogene Daten
        (insbesondere Server-Logdaten, siehe Abschnitt 2) auf den Servern des
        Anbieters verarbeitet werden. Mit dem Hosting-Anbieter besteht ein
        Vertrag zur Auftragsverarbeitung gemäß Art. 28 DSGVO. Der konkrete
        Anbieter ist hier zu ergänzen, sobald das Hosting eingerichtet ist.
      </p>

      <h2>7. Ihre Rechte</h2>
      <p>Sie haben jederzeit das Recht:</p>
      <ul>
        <li>auf Auskunft über die zu Ihrer Person gespeicherten Daten (Art. 15 DSGVO),</li>
        <li>auf Berichtigung unrichtiger Daten (Art. 16 DSGVO),</li>
        <li>auf Löschung Ihrer Daten (Art. 17 DSGVO),</li>
        <li>auf Einschränkung der Verarbeitung (Art. 18 DSGVO),</li>
        <li>auf Datenübertragbarkeit (Art. 20 DSGVO),</li>
        <li>
          auf Widerspruch gegen die Verarbeitung (Art. 21 DSGVO) sowie auf
          Widerruf erteilter Einwilligungen mit Wirkung für die Zukunft (Art. 7
          Abs. 3 DSGVO).
        </li>
      </ul>
      <p>
        Zur Ausübung Ihrer Rechte genügt eine formlose E-Mail an{" "}
        <a href={`mailto:${owner.email}`}>{owner.email}</a>.
      </p>

      <h2>8. Beschwerderecht bei der Aufsichtsbehörde</h2>
      <p>
        Sie haben gemäß Art. 77 DSGVO das Recht, sich bei einer
        Datenschutz-Aufsichtsbehörde zu beschweren, wenn Sie der Ansicht sind,
        dass die Verarbeitung Ihrer personenbezogenen Daten gegen die DSGVO
        verstößt. Zuständig ist die Aufsichtsbehörde des Bundeslandes, in dem
        der Verantwortliche seinen Sitz hat.
      </p>

      <h2>9. Datensicherheit</h2>
      <p>
        Die Übertragung dieser Website erfolgt über eine verschlüsselte
        TLS-Verbindung (HTTPS), sofern der Hosting-Anbieter dies — wie
        empfohlen — bereitstellt. Damit werden alle übermittelten Daten,
        einschließlich der Eingaben im Kontaktformular, gegen Mitlesen durch
        Dritte geschützt.
      </p>

      <h2>10. Aktualität dieser Erklärung</h2>
      <p>
        Diese Datenschutzerklärung kann bei Änderungen der Website oder der
        rechtlichen Rahmenbedingungen angepasst werden. Es gilt jeweils die
        aktuelle, auf dieser Seite veröffentlichte Fassung.
      </p>

      <hr />

      <p className="text-[13px] text-faint">
        Stand: Entwurf. Bitte vor Veröffentlichung anwaltlich prüfen lassen und
        alle eingebundenen Drittanbieter (Hosting, Mail-Provider, ggf.
        Analytics) konkret benennen.
      </p>
    </LegalPage>
  );
}

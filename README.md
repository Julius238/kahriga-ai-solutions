# Kahriga AI Solutions — Website

Moderne Business-Website für **Kahriga AI Solutions** (Julius Eggert).
Stack: Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion.

## Lokales Setup

```bash
# 1. Abhängigkeiten installieren
npm install

# 2. Entwicklungsserver starten
npm run dev
```

Anschließend ist die Seite unter `http://localhost:3000` erreichbar.

## Production Build

```bash
npm run build
npm run start
```

## Projektstruktur

```
src/
├── app/
│   ├── api/contact/route.ts   # Endpunkt für das Kontaktformular
│   ├── globals.css            # Globale Styles + Tailwind-Layer
│   ├── layout.tsx             # Root-Layout, Metadaten, SEO
│   └── page.tsx               # Hauptseite (One-Pager)
└── components/
    ├── Navbar.tsx
    ├── Hero.tsx
    ├── Section.tsx            # Wiederverwendbares Section-Layout
    ├── About.tsx
    ├── Services.tsx
    ├── Process.tsx
    ├── WhyMe.tsx
    ├── Contact.tsx            # Inkl. Formular-Logik
    └── Footer.tsx             # Inkl. Impressum
```

## Kontaktformular

Das Formular sendet an `POST /api/contact`. Validiert wird auf **Client und
Server** über das gemeinsame Schema in `src/lib/contact-form.ts` — Regeln
ändern Sie nur an einer Stelle.

**Aktueller Stand:** Anfragen werden serverseitig nur geloggt (siehe
`deliver()` in `src/app/api/contact/route.ts`). Für den Produktivbetrieb
binden Sie einen Mail-Provider an. Der Code enthält fertige Snippets für
Resend, Nodemailer/SMTP und ähnliche Dienste.

### Beispiel: Resend in 3 Schritten

```bash
npm install resend
```

`.env.local`:

```env
RESEND_API_KEY=re_...
CONTACT_TO=ihre-adresse@domain.de
CONTACT_FROM="Kahriga AI Solutions <noreply@ihre-domain.de>"
```

In `src/app/api/contact/route.ts` die Funktion `deliver(input)` ersetzen
(Snippet ist in den Kommentaren bereits hinterlegt).

### Beispiel: Nodemailer (jeder SMTP-Anbieter)

```bash
npm install nodemailer
npm install -D @types/nodemailer
```

`.env.local`:

```env
SMTP_HOST=smtp.your-host.com
SMTP_PORT=465
SMTP_USER=...
SMTP_PASS=...
CONTACT_TO=ihre-adresse@domain.de
```

Auch hier: `deliver(input)` durch das Snippet aus den Kommentaren ersetzen.

### Schutz vor Spam

Das Formular hat einen versteckten Honeypot (`website`-Feld). Bots, die alle
Felder ausfüllen, werden serverseitig still ignoriert. Für höhere Last
empfiehlt sich zusätzlich Rate-Limiting per Middleware oder ein CAPTCHA
(z. B. Cloudflare Turnstile, hCaptcha).

## Anpassen

- **Farben & Akzente:** `tailwind.config.ts` (`colors`, `backgroundImage`)
- **Globale Effekte:** `src/app/globals.css`
- **Inhalte:** direkt in den Komponenten unter `src/components/`
- **Metadaten / SEO:** `src/app/layout.tsx`
- **Site-URL, Owner-Daten:** `src/lib/site.ts`

## Site-URL produktiv setzen

Sitemap, Robots, OpenGraph und JSON-LD nutzen `siteUrl` aus
[`src/lib/site.ts`](src/lib/site.ts). Über eine Umgebungsvariable lässt sich
die URL ohne Code-Änderung überschreiben:

```env
# .env.local
NEXT_PUBLIC_SITE_URL=https://ihre-domain.de
```

## Chatbot — n8n Webhook anbinden

Der Floating-Chatbot unten rechts ruft die interne Route `/api/chat` auf.
Diese leitet die Anfrage server-seitig an einen n8n-Webhook weiter — die URL
ist **nie** im Browser sichtbar.

In `.env.local` eintragen:

```env
N8N_CHAT_WEBHOOK_URL=https://jul1us.app.n8n.cloud/webhook/7c290b9b-92e7-4afc-9726-681293977afa
```

`.env.local` ist über die `.gitignore` ausgeschlossen — Secrets niemals
einchecken. Die Vorlage `.env.example` darf gepflegt werden.

**Demo-Modus:** Wenn `N8N_CHAT_WEBHOOK_URL` nicht gesetzt ist, liefert
`/api/chat` eine freundliche Demo-Antwort — die UI bleibt voll bedienbar.

### Webhook mit curl testen

```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Hallo, ich brauche eine neue Webseite.",
    "sessionId": "test-session",
    "currentPage": "/",
    "timestamp": "2026-05-10T10:00:00Z",
    "chatHistory": [],
    "visitorInfo": { "source": "curl-test", "language": "de" },
    "leadData": {
      "projectType": null, "budget": null, "timeline": null,
      "email": null, "phone": null
    }
  }'
```

Erwartete Antwort:

```json
{ "success": true, "reply": "..." }
```

### Was an n8n geschickt wird

```jsonc
{
  "message": "aktuelle Nachricht",
  "sessionId": "stabile uuid pro Browser-Tab",
  "currentPage": "/",
  "timestamp": "ISO-Zeitstempel",
  "chatHistory": [
    { "role": "user", "content": "..." },
    { "role": "assistant", "content": "..." }
  ],
  "visitorInfo": { "source": "website-chatbot", "language": "de" },
  "leadData": { "projectType": null, "budget": null, "timeline": null, "email": null, "phone": null }
}
```

`chatHistory` ist auf die letzten 10 Nachrichten begrenzt.

### Antwortformate, die `/api/chat` parsen kann

```jsonc
// alle drei werden zu { success: true, reply: "Antworttext" } normalisiert
{ "reply": "Antworttext" }

[ { "reply": "Antworttext" } ]

[
  {
    "success": true,
    "reply": "Antworttext",
    "chat": { "botMessage": "Antworttext" }
  }
]
```

Zusätzlich werden die Felder `message`, `text`, `output`, `response`,
`answer`, `content` sowie verschachtelte `data`/`json`-Wrapper toleriert. Reine
Plain-Text-Antworten werden ebenfalls akzeptiert.

### Deployment-Hinweise

- **Vercel/Netlify/etc.**: `N8N_CHAT_WEBHOOK_URL` als Server-Environment-
  Variable hinterlegen (nicht als `NEXT_PUBLIC_…`!).
- **Edge vs. Node**: die Route nutzt `runtime = "nodejs"` für stabilen
  `fetch`-Timeout per `AbortController`.
- **Timeout**: 25 s — passt zu typischen n8n-Workflows mit LLM-Aufrufen.
- **CORS**: Da der Browser nur `/api/chat` (same-origin) aufruft, ist keine
  CORS-Konfiguration nötig.

## SEO-Assets

- **`/sitemap.xml`** — generiert aus [`src/app/sitemap.ts`](src/app/sitemap.ts)
- **`/robots.txt`** — generiert aus [`src/app/robots.ts`](src/app/robots.ts)
- **Favicon** — [`src/app/icon.svg`](src/app/icon.svg) (Next nutzt es automatisch)
- **Open-Graph-Bild** — Datei `public/og.png` (1200 × 630 px) hinterlegen.
  Solange keine Datei existiert, ist die Referenz zwar gesetzt, liefert aber
  einen 404. Bitte vor Launch ergänzen.
- **JSON-LD** — `ProfessionalService`-Schema im Root-Layout

## Legal-Seiten

- **`/impressum`** — Grundstruktur nach § 5 TMG / § 18 MStV. PLZ und Stadt
  müssen vor Veröffentlichung ergänzt werden (siehe Hinweis-Banner auf der
  Seite).
- **`/datenschutz`** — Vollständig als Platzhalter markierter Entwurf.
  **Vor Veröffentlichung rechtlich prüfen lassen.** Beschreibt nur Funktionen,
  die diese Website tatsächlich enthält. Konkrete Hosting- und Mail-Provider
  müssen dort namentlich ergänzt werden, sobald sie eingerichtet sind.

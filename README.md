# puls-berufe.ch – Payload CMS Demo

Demo-Instanz für **puls-berufe.ch** (OdA Gesundheit Zürich) basierend auf Payload CMS v3 mit visuellem Page Builder, Gen-Z Design und vollständig deutschen Inhalten.

## Tech Stack

| Technologie | Version | Zweck |
|---|---|---|
| [Payload CMS](https://payloadcms.com) | 3.76.1 | CMS & API |
| [Next.js](https://nextjs.org) | 15 | Frontend & Routing |
| [SQLite](https://www.sqlite.org) | — | Datenbank (zero-config) |
| [TailwindCSS](https://tailwindcss.com) | v4 | Styling |
| [Framer Motion](https://www.framer.com/motion) | 11 | Animationen |
| [shadcn/ui](https://ui.shadcn.com) | — | UI-Komponenten |

## Features

- **Visueller Page Builder** mit 11 konfigurierbaren Blöcken
- **Zielgruppen-Navigation** – Schüler:innen / Eltern / Bildungsinstitute
- **Berufe-Kollektion** – 23 Gesundheitsberufe (EBA, EFZ, HF, Bachelor, Master)
- **Veranstaltungs-Verwaltung** – Infotage, Schnuppertage, Messen, Webinare
- **Blog** mit Kategorien und Veröffentlichungs-Workflow
- **Draft Preview & Live Preview** direkt im Admin-Panel
- **Dark/Light Mode**, vollständig responsive
- **Deutsche Seed-Daten** – sofort demo-fähig

## Quick Start

```bash
# 1. Repository klonen
git clone https://github.com/oda-gesundheit-zh/payload-demo-pb.git
cd payload-demo-pb

# 2. Abhängigkeiten installieren
npm install

# 3. Umgebungsvariablen setzen
cp .env.example .env
# (Optional) .env anpassen – Standard-Werte funktionieren für lokale Entwicklung

# 4. Entwicklungsserver starten
npm run dev
```

Die App ist unter **http://localhost:3000** erreichbar.
Das Admin-Panel ist unter **http://localhost:3000/admin** erreichbar.

## Demo-Daten einrichten

Beim ersten Start öffne das Admin-Panel und erstelle einen Admin-Benutzer.
Danach kannst du die Datenbank über den "Seed"-Link im Admin-Panel mit Demo-Daten befüllen:

**http://localhost:3000/next/seed**

Oder direkt als API-Aufruf (nach dem Login):
```
GET http://localhost:3000/next/seed
```

### Demo-Login (nach Seed)

| Feld | Wert |
|---|---|
| E-Mail | `redaktion@puls-berufe.ch` |
| Passwort | `demo1234!` |

> Hinweis: Das Seeden der Datenbank löscht alle vorhandenen Daten. Nur für neue/Test-Installationen verwenden.

## Projektstruktur

```
src/
├── app/
│   ├── (frontend)/          # Next.js Seiten
│   │   ├── page.tsx         # Homepage (/)
│   │   ├── [slug]/          # Dynamische CMS-Seiten
│   │   ├── berufe/          # Berufe-Übersicht
│   │   ├── veranstaltungen/ # Events-Listing & Detail
│   │   ├── schueler/        # Schüler:innen-Landingpage
│   │   ├── eltern/          # Eltern-Landingpage
│   │   ├── bildungsinstitute/ # Bildungsinstitute-Landingpage
│   │   └── posts/           # Blog
│   └── (payload)/           # Payload Admin-Panel
├── blocks/                  # Page Builder Blöcke
│   ├── StatsBlock/          # Animierte Statistiken
│   ├── TestimonialBlock/    # Erfahrungsberichte
│   ├── AccordionBlock/      # FAQ / Accordion
│   ├── VideoBlock/          # YouTube/Vimeo Einbettung
│   ├── AudienceCardsBlock/  # Zielgruppen-Karten
│   ├── EventsListingBlock/  # Veranstaltungs-Liste
│   └── ProfessionsGridBlock/ # Berufe-Grid
├── collections/
│   ├── Events/              # Veranstaltungen
│   └── Professions/         # Gesundheitsberufe
├── endpoints/seed/          # Seed-Skript mit Demo-Daten
└── Header/, Footer/         # Navigation & Footer
```

## Page Builder Blöcke

| Block | Beschreibung |
|---|---|
| `Hero` | Hauptbanner mit Bild, Text und CTA |
| `Content` | Redaktioneller Text-Block (Lexical) |
| `CallToAction` | CTA-Block mit Links |
| `StatsBlock` | Animierte Zahlen/Statistiken |
| `TestimonialBlock` | Erfahrungsberichte mit Zielgruppen-Badge |
| `AccordionBlock` | FAQ / Akkordeon mit Animation |
| `VideoBlock` | YouTube/Vimeo mit Thumbnail-Preview |
| `AudienceCardsBlock` | 3 Zielgruppen-Karten (Schüler/Eltern/Institute) |
| `EventsListingBlock` | Nächste Veranstaltungen |
| `ProfessionsGridBlock` | Berufe in Grid/Bento/List-Layout |
| `MediaBlock` | Bild-Block |

## Umgebungsvariablen

```env
# Datenbank (SQLite – kein Server erforderlich)
DATABASE_URI=file:./payload.db

# Payload Secret (beliebiger sicherer String)
PAYLOAD_SECRET=dein-geheimes-passwort-hier

# Server URL
NEXT_PUBLIC_SERVER_URL=http://localhost:3000

# Cron-Secret für Scheduled Jobs
CRON_SECRET=dein-cron-secret
```

## Scripts

```bash
npm run dev          # Entwicklungsserver starten
npm run build        # Production-Build erstellen
npm run start        # Production-Server starten
npm run generate:types  # Payload TypeScript-Typen generieren
npm run lint         # ESLint ausführen
```

## Produktions-Deployment

### Vercel (empfohlen für Demo)

```bash
npm i -g vercel
vercel
```

Für Vercel-Deployments empfiehlt sich der Wechsel zu einer managed Datenbank:
- **Vercel Postgres** (`@payloadcms/db-vercel-postgres`)
- **Neon** (PostgreSQL, serverless)
- **PlanetScale** (MySQL)

### Self-hosting (VPS / Docker)

```bash
npm run build
npm run start
```

## Brand-Farben

| Variable | Farbe | HEX |
|---|---|---|
| `--puls-magenta` | Magenta (Primary) | `#E6007E` |
| `--puls-blue` | Blau (Secondary) | `#008BD2` |
| `--violet` | Violett (Bildungsinstitute) | `#7C3AED` |

## Kontakt

OdA Gesundheit Zürich
Maneggstrasse 37, 8041 Zürich
[puls-berufe@oda-g-zh.ch](mailto:puls-berufe@oda-g-zh.ch)

---

Erstellt mit [Payload CMS](https://payloadcms.com) · [puls-berufe.ch](https://www.puls-berufe.ch)

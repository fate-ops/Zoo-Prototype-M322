# Zooh! · Flow, Controls und Feedback

Klickbarer Prototyp für Modul 322, Aufgabe 6.2. Er führt Familien durch einen Beispielbesuch im Zoo und enthält Abzweigungen für einen alternativen Beobachtungsauftrag, eine Schulklasse und ein Demo-Ticket.

## Lokal starten

Voraussetzung ist Node.js 24 mit npm.

    npm ci
    npm run dev

Vite zeigt die lokale URL im Terminal an. Den Produktionsbuild prüfst du mit `npm run build` und anschliessend `npm run preview`. `npm run lint` prüft den Quellcode.

Die App läuft im Browser. Vite löst die Importe aus `react-native` über React Native Web auf. React Router setzt die Pfade aus der Miro-Übergabe um. Die Karte zeigt eine schematische Beispielroute. Beim Ticket gibt es eine lokale Bestätigung, ohne Zahlung oder E-Mail-Versand.

## Hauptflow und Screenshots

Start → Besuch planen → Karte → Elefanten → Pause → Karte / Regenwald → Rückweg → Abschluss. Über den Elefanten-Stopp ist bei Bedarf ein alternativer Beobachtungsauftrag erreichbar.

| Key Screen | Route | Screenshot | Befund der Gruppe |
| --- | --- | --- | --- |
| Start | `/` | [01-start.png](screenshots/01-start.png) | |
| Planen | `/besuch-planen` | [02-planen.png](screenshots/02-planen.png) | |
| Karte | `/karte` | [03-karte.png](screenshots/03-karte.png) | |
| Tierdetail | `/tiere/elefant` | [04-tierdetail.png](screenshots/04-tierdetail.png) | |
| Alternative | `/tiere/elefant/alternative` | [05-alternative.png](screenshots/05-alternative.png) | |
| Pause | `/pausen` | [06-pause.png](screenshots/06-pause.png) | |
| Rückweg | `/rueckweg` | [07-rueckweg.png](screenshots/07-rueckweg.png) | |
| Klassenplan | `/klassenplan` | [08-klassenplan.png](screenshots/08-klassenplan.png) | |
| Ticket | `/ticket` | [09-ticket.png](screenshots/09-ticket.png) | |

Der Switch ändert die Beispielroute sofort von 90 auf 80 Minuten und gibt die Auswahl als URL-Parameter an die Karte weiter. Das Demo-Total ergibt sich aus CHF 30 je erwachsene Person und CHF 15 je Kind. Die Bestätigung zeigt beide Ticketarten und das daraus berechnete Total. Über «Ticketauswahl ändern» gelangst du mit der Auswahl zurück zum Formular. Die E-Mail bleibt während der aktuellen Sitzung im Formular und erscheint nicht in der URL.

## Walkthrough in der Gruppe

Eine Person übernimmt die Rolle eines Elternteils mit zwei Kindern. Die anderen beobachten ohne Hilfestellung.

1. Plane 90 Minuten ein, öffne den ersten Tierstopp und finde einen Auftrag für den Fall, dass der Elefant nicht zu sehen ist. Lege danach eine Pause ein und beende den Besuch über den Rückweg.
2. Öffne den Klassenplan. Finde den Treffpunkt und markiere eine Aufgabe als erledigt.
3. Erstelle ein Demo-Ticket für zwei Erwachsene und ein Kind. Gib erst `falsch`, dann `familie@beispiel.ch` ein. Prüfe die Meldung am Feld, das Total auf der Bestätigung und den Weg zurück zum Formular.

Erkennt die Person ihre Möglichkeiten? Ist die Wirkung einer Aktion sichtbar? Findet sie zurück oder kann sie einen Fehler selbst korrigieren? Haltet pro Screen höchstens einen Befund in einem Satz fest. Im Gruppenboard gibt es neben jedem Screenshot ein Feld dafür. Benutzt keine Namen. [Gruppen-Walkthrough in Miro](https://miro.com/app/board/uXjVHsaa-wc=/?moveToWidget=3458764692913995920)

## Quellen

- [Zooh! · Screen-Übersicht und React-Übergabe in Miro](https://miro.com/app/board/uXjVHsaa-wc=/?moveToWidget=3458764689299446896)
- Das Elefantenmotiv `public/elefant.webp` wurde mit OpenAI ImageGen erstellt. Der Bildprompt steht in den Metadaten der Datei.

## Aufgabe 6.1 mit Expo

Die neun Expo-Routen liegen direkt unter `src/app/` und verwenden die Pfade aus der Tabelle oben. Installiere die Abhängigkeiten einmal mit `npm ci` im Zooh-Projektordner.

| Befehl im Projektordner | Startet |
| --- | --- |
| `npm run dev` | Vite-Klickprototyp für Aufgabe 6.2 |
| `npm run web` | Expo-Prototyp für Aufgabe 6.1 im Browser |
| `npm start` | Expo mit QR-Code für eine zu SDK 56 passende Expo-Go-Version |

Ein Expo-Export lässt sich mit `npm run build:expo` erstellen. [Expo Router](https://docs.expo.dev/versions/v56.0.0/sdk/router/)

Für die Abgabe 6.1 stehen der [Expo-Startscreen](screenshots/6.1-expo-start.png), die [Annahmen-Map V2 in Miro](https://miro.com/app/board/uXjVHsaa-wc=/?moveToWidget=3458764692912898399) und die [Hypothesen und Testszenarien im Repo](ANNAHMEN-MAP.md) bereit.

## Aufgaben 7.1 und 7.2

- [Expert Review mit Hallway-Rollenspiel](docs/Zooh-7.1-Expert-Review.pdf). Das Protokoll enthält die priorisierten Befunde, Quick Fixes und simulierten Hallway-Notizen.
- [Usability-Testplan](docs/Zooh-7.2-Usability-Testplan.pdf). Die Druckbögen für Protokoll und SUS stehen auf Seite 3 und 4.

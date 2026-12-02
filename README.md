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

Der Switch ändert die Beispielroute sofort von 90 auf 80 Minuten und gibt die Auswahl als URL-Parameter an die Karte weiter. Das Ticket-Total ergibt sich aus Anzahl × CHF 30. Die Bestätigung übernimmt Anzahl und Total aus der URL. Die E-Mail bleibt während der aktuellen Sitzung im Formular und erscheint nicht in der URL.

## Walkthrough in der Gruppe

Eine Person übernimmt die Rolle eines Elternteils mit zwei Kindern. Die anderen beobachten ohne Hilfestellung.

1. Plane 90 Minuten ein, öffne den ersten Tierstopp und finde einen Auftrag für den Fall, dass der Elefant nicht zu sehen ist. Lege danach eine Pause ein und beende den Besuch über den Rückweg.
2. Öffne den Klassenplan. Finde den Treffpunkt und markiere eine Aufgabe als erledigt.
3. Erstelle zwei Demo-Tickets. Gib erst `falsch`, dann `familie@beispiel.ch` ein. Prüfe die Meldung am Feld, das Total auf der Bestätigung und den Weg zurück zum Formular.

Erkennt die Person ihre Möglichkeiten? Ist die Wirkung einer Aktion sichtbar? Findet sie zurück oder kann sie einen Fehler selbst korrigieren? Pro Screen höchstens einen Befund in einem Satz festhalten. Verwende dafür die neun Zeilen der Tabelle und keine Namen.

## Quellen

- [Zooh! · Screen-Übersicht und React-Übergabe in Miro](https://miro.com/app/board/uXjVHsaa-wc=/?moveToWidget=3458764689299446896)
- Das Elefantenmotiv `public/elefant.webp` wurde mit OpenAI ImageGen erstellt. Der Bildprompt steht in den Metadaten der Datei.
"# Zoo-Prototype-M322" 

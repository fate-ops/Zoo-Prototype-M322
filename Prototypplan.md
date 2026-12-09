# Zooh! – Projektplan Prototyp (Modul 322)

## 1. Ausgangslage

**Was schon da ist**

- Miro-Board «Zoo Proto»: 5 Proto-Personas, Problemstatements, 5 Proto-Journeys mit Opportunity Areas, Ideen-Raster, Annahmen-Map (A1–A8) und die Übersicht «Vom Bedarf zum Key Screen».
- Repo mit lauffähigem Prototyp (React, Vite, `react-native-web`): 9 Screens, Komponenten `Feld`, `Zaehler`, `PrimaerButton`, `RouteMap`, Screenshots pro Screen, Walkthrough im README.
- Technik: Vite mit `react-native-web` (so setzt es die Gruppe um).

**Was noch fehlt (Pflichtartefakte der Dokumentation)**

| Artefakt | Stand | Offen |
|---|---|---|
| 1 Problem Statement | vorhanden | Beleg aus Interview oder Beobachtung |
| 2 Personas | vorhanden (als «Proto») | Verweis auf Interviews oder Beobachtungen |
| 3 User Journey Ist | vorhanden | – |
| 4 Annahmen-Map | teilweise | Teststatus (bestätigt, widerlegt, offen) mit Verweis auf Finding; Annahmen messbar formulieren |
| 5 Key Screens und Flow | teilweise | Zweck, Hauptaktion und Rückweg pro Screen; Flow-Diagramm mit beschrifteten Übergängen |
| 6 Findings, Issue Map, SUS | fehlt | entsteht aus 7.1 und 7.3 |
| 7 Barrierefreiheitsprüfung | fehlt | Checkliste, Mängel mit Korrektur, Vorher-Nachher |
| 8 Reflexion | fehlt | nach den Tests |

Weitere Abgaben: Änderungsprotokoll, Video (max. 3 Min.), Selbstbewertung, Lernjournal pro Person, Präsentation (8 + 2 Min.).

---

## 2. Kernidee

**Zooh! hilft Besuchenden, ihren Zoobesuch mit begrenzter Zeit zu planen und rechtzeitig zum Ausgang zu kommen.** (Vorschlag)

Hypothese dahinter: Besuchende mit knapper Zeit (Finance Guy, Familienmutter) planen mit Zooh! einen Besuch und finden den Rückweg rechtzeitig, weil die App Zeitbudget, Pausen und Puffer zusammen zeigt.

Test-Zielgruppe: Personen, die zu Familienmutter oder Finance Guy passen. Passt eine Testperson nicht, Personen von ausserhalb ergänzen (Familie, andere Klasse).

---

## 3. Key Screens (Vorschlag: 8 statt 9)

Das Raster gibt volle Punkte für **5 bis 8 Key Screens**. Aktuell sind es 9. Vorschlag: **«Alternative» als Zustand in «Tierdetail» einbauen** (Zustand «Tier nicht sichtbar»). Alternativ bei der Lehrperson fragen, ob Abzweigungen mitzählen.

| Nr | Screen | Route | Zweck | Hauptaktion | Rückweg |
|---|---|---|---|---|---|
| 1 | Start | `/` | Einstieg, Überblick | Besuch starten | – |
| 2 | Besuch planen | `/besuch-planen` | Dauer und Personen wählen | Plan erstellen | zum Start |
| 3 | Karte | `/karte` | Route mit Stopps sehen | Tierstopp öffnen | zu «Planen» |
| 4 | Tierdetail (mit Alternative) | `/tiere/elefant` | Info zum Tier, Auftrag oder Alternative | Pause oder Alternative wählen | zur Karte |
| 5 | Pausen | `/pausen` | WC und Sitzplatz finden | Pause einplanen | zur Karte |
| 6 | Rückweg | `/rueckweg` | Rückweg mit Puffer sehen | Besuch beenden | zur Karte |
| 7 | Klassenplan | `/klassenplan` | Treffpunkt, Aufgaben, Zählhilfe | Aufgabe abhaken | zum Start |
| 8 | Ticket | `/ticket` | Demo-Ticket erstellen | Ticket bestätigen | zum Start |

(Zweck, Aktion und Rückweg sind aus dem Miro-Entwurf abgeleitet. Mit dem tatsächlichen Verhalten im Prototyp abgleichen und korrigieren.)

**Hauptflow:** Start → Planen → Karte → Tierdetail → Pausen → Rückweg
**Abzweigungen:** Klassenplan, Ticket

---

## 4. Aufteilung in drei Teile (Vorschlag)

Ein Gruppenprototyp, drei Zuständigkeiten. So kann jede Person «ihren» Screen erklären, und Beiträge sind in Repo und Board sichtbar.

| Teil | Screens | Annahmen | Zuständigkeit |
|---|---|---|---|
| 1 Planen und Rückweg | Planen, Karte, Rückweg | A1 Orientierung, A3 Zeitbudget | Rolle 1 |
| 2 Unterwegs | Tierdetail (mit Alternative), Pausen | A2 Bedürfnisse, A6 Erlebnis erhalten | Rolle 2 |
| 3 Gruppe und Eintritt | Start, Klassenplan, Ticket | A4 Aufsicht, A5 Ticket offline | Rolle 3 |

Jede Person macht in ihrem Teil selbst:

- Barrierefreiheit der eigenen Screens (Labels, Kontrast, Touch-Ziele) mit Vorher-Nachher
- die Quick Fixes aus dem Expert Review, die ihre Screens betreffen
- Zweck, Hauptaktion und Rückweg der eigenen Screens auf dem Board
- Commits unter eigenem Namen und Lernjournal (mind. 6 datierte Einträge plus Schlusseintrag)

---

## 5. Test (für 7.2 und 7.3)

### Hypothesen (Vorschlag, Zahlen anpassen)

| Nr | Annahme | Hypothese | Bestätigt, wenn |
|---|---|---|---|
| H1 | A3 Zeitbudget | Besuchende planen ohne Hilfe einen Besuch mit vorgegebener Dauer. | mind. 4 von 5 schaffen es in unter 2 Minuten |
| H2 | A2 Bedürfnisse | Besuchende finden bei Müdigkeit eine Pause. | mind. 4 von 5 finden WC und Sitzplatz in unter 1 Minute |
| H3 | A3 Zeitbudget | Besuchende erkennen, wann sie spätestens losgehen müssen. | mind. 4 von 5 nennen die richtige Zeit |

### Testaufgaben (Vorschlag)

Regel: Szenario mit Ziel, **kein Weg**, keine Wörter, die im Prototyp als Beschriftung stehen, keine Ja/Nein-Fragen. Vor dem Test gegen die echten Beschriftungen prüfen.

| Nr | Szenario (Kurzform) | Erfolgskriterium | Hyp. |
|---|---|---|---|
| A1 | «Sie haben heute nur 90 Minuten Zeit im Zoo. Ihr Kind möchte unbedingt ein bestimmtes Tier sehen. Bereiten Sie Ihren Besuch vor.» | Plan mit 90 Minuten und dem Tierstopp erstellt | H1 |
| A2 | «Ihr Kind ist müde und braucht eine Auszeit. Was machen Sie?» | WC und Sitzplatz gefunden | H2 |
| A3 | «Es sind noch 20 Minuten bis zum Ende Ihrer Zeit. Wann müssen Sie losgehen?» | Richtige Zeit genannt, Rückweg geöffnet | H3 |

### Testpersonen

5 Personen, davon mind. 4 im Unterricht. Im Protokoll nur Rolle und Altersgruppe (z. B. «Lernende, 16–20»), keine Namen, keine Fotos. Einwilligung mündlich.

| Slot | Runde | Rolle, Alter | Herkunft |
|---|---|---|---|
| 1 | 1 | | |
| 2 | 1 | | |
| 3 | 1 | | |
| 4 | 2 | | |
| 5 | 2 | | |
| Reserve | ausserhalb | | |

### Ablauf pro Test (max. 7 Minuten)

1. Begrüssung, Einwilligung mündlich
2. Think-Aloud erklären
3. Aufgaben vorlesen, nicht helfen, neutral nachfragen
4. SUS-Bogen (10 Aussagen unverändert, nach den Aufgaben)
5. Dank

Auswertung: Issue Map (Finding mit Ort, Schweregrad 0–4, betroffener Annahme und Häufigkeit x von N), SUS pro Person und Mittelwert (Vergleich mit 68), Erfolgsquote pro Aufgabe.

---

## 6. Bauliste für den Prototyp

### Sofort (zeigt Flow, Controls, Feedback)

- [ ] Plus/Minus-Buttons im `Zaehler` von 44 × 44 auf mindestens **48 × 48** vergrössern. **Vorher** Screenshot oder Messwert festhalten.
- [ ] Auf jedem Screen einen sichtbaren Weg zurück oder zum Start.
- [ ] Fehlermeldung am Ticket-Feld mit nächstem Schritt, z. B. «In der E-Mail fehlt das @. Bitte ergänzen.»
- [ ] Sichtbare Rückmeldung nach «Pause einplanen» und nach Ticket-Bestätigung.
- [ ] Ladezustand dort, wo etwas «gesendet» wird.

### Barrierefreiheit (mind. 5 Mängel mit Vorher-Nachher)

- [ ] Alle interaktiven Elemente mit Label oder sichtbarem Namen, wo nötig mit Rolle
- [ ] Kontrast: Text 4.5:1, grosser Text und Icons 3:1 (Messwerte dokumentieren)
- [ ] Touch-Ziele mind. 48
- [ ] Tab-Reihenfolge und sichtbarer Fokus prüfen
- [ ] Jeden Mangel mit Prüfpunkt (WCAG, POUR) und Korrektur festhalten

### Iteration 2

- [ ] Änderungsprotokoll anlegen: pro Zeile Finding, Änderung, betroffener Screen
- [ ] Alle Findings mit Schweregrad 3 und 4 beheben
- [ ] Im Walkthrough-Video mindestens zwei Änderungen mit dem auslösenden Finding erklären

---

## 7. Offene Punkte

- [ ] Zählt «Alternative» als eigener Key Screen? (Lehrperson fragen oder als Zustand in «Tierdetail» einbauen)
- [ ] Gibt es echte Interviews hinter den Personas? Falls nicht, 1–2 kurze Befragungen nachholen und auf dem Board verlinken.
- [ ] Passt das Hallway-Szenario aus 7.1 (Ticketkauf für 2 Erwachsene und 1 Kind) zum Hauptflow? Sonst nach Rücksprache anpassen.
- [ ] Annahmen A1–A7 messbar formulieren («mind. 4 von 5 …»)

---

## 8. Quellen

- Projektauftrag 90.1 und Aufgaben 6.2, 7.1, 7.2, 7.3 (BBW, Mike Diethelm)
- [Miro-Board «Zoo Proto»](https://miro.com/app/board/uXjVHsaa-wc=/)
- Entwurf und Formulierungen: Claude (Anthropic)

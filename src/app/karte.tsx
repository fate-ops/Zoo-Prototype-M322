import Screen from '../native/Screen'

// H1: Den Elefanten-Stopp ohne Hilfe finden.
export default function Karte() {
  return (
    <Screen
      title="Deine Route im Zoo"
      description="Schematische Übersicht vom Eingang bis zum Ausgang."
      platzhalter="Kartenplatzhalter · Eingang und vier Stationen"
      rows={[
        "Zweck: Tierstopp und Einrichtungen finden",
        "Hauptaktion: Elefanten-Stopp öffnen",
        "Elefanten, Pausenplatz, Regenwald, Ausgang",
      ]}
      links={[
        ["/tiere/elefant", "Elefanten-Stopp öffnen"],
        ["/pausen", "WC und Pause öffnen"],
        ["/rueckweg", "Zum Rückweg"],
        ["/besuch-planen", "Zur Planung"],
      ]}
    />
  )
}


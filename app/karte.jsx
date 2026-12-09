import Screen from '../src/native/Screen.jsx'

export default function Karte() {
  return (
    <Screen
      title="Deine Route im Zoo"
      description="Schematische Übersicht vom Eingang bis zum Ausgang."
      panelTitle="Stationen in Reihenfolge"
      rows={[
        "1. Elefanten",
        "2. WC und Pausenplatz",
        "3. Regenwald",
        "4. Ausgang",
      ]}
      links={[
        ["/tiere/elefant","Elefanten-Stopp öffnen"],
        ["/pausen","WC und Pause öffnen"],
        ["/rueckweg","Zum Rückweg"],
        ["/besuch-planen","Zur Planung"],
      ]}
    />
  )
}

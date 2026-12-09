import Screen from '../native/Screen'

export default function Start() {
  return (
    <Screen
      title="Zooh!"
      description="Übersicht für einen kurzen Zoobesuch."
      platzhalter="Bildplatzhalter · Startmotiv"
      rows={[
        "Zweck: Besuch vorbereiten",
        "Hauptaktion: Besuch planen",
        "Beispiel: 90 Minuten",
      ]}
      links={[
        ["/besuch-planen", "Besuch planen"],
        ["/karte", "Karte öffnen"],
        ["/tiere/elefant", "Elefanten entdecken"],
        ["/tiere/elefant/alternative", "Beobachtungsauftrag öffnen"],
        ["/pausen", "WC und Pause finden"],
        ["/rueckweg", "Rückweg ansehen"],
        ["/klassenplan", "Mit einer Schulklasse unterwegs?"],
        ["/ticket", "Demo-Ticket öffnen"],
      ]}
      start
    />
  )
}


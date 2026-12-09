import Screen from '../native/Screen'

// H2: Einen Pausenort mit geeigneter Ausstattung finden.
export default function Pause() {
  return (
    <Screen
      title="Eine kleine Verschnaufpause"
      description="Stopp 2 der Beispielroute."
      platzhalter="Listenplatzhalter · Ausstattung am Pausenplatz"
      rows={[
        "Zweck: Geeigneten Pausenort finden",
        "Hauptaktion: Zur Route zurückkehren",
        "WC, Wickeltisch und Sitzplätze",
      ]}
      links={[
        ["/karte", "Zurück zur Route"],
        ["/rueckweg", "Besuch verkürzen"],
      ]}
    />
  )
}


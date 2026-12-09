import Screen from '../src/native/Screen.jsx'

export default function Pause() {
  return (
    <Screen
      title="Eine kleine Verschnaufpause"
      description="Stopp 2 · Auf deiner Route sind zehn Minuten Pause eingeplant."
      panelTitle="WC am Pausenplatz"
      rows={[
        "WC",
        "Wickeltisch",
        "Sitzplätze",
      ]}
      links={[
        ["/karte","Zurück zur Route"],
        ["/rueckweg","Besuch verkürzen"],
      ]}
    />
  )
}

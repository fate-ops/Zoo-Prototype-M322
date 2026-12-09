import Screen from '../native/Screen'

// H3: Zeitbudget, Gehzeit und Puffer verstehen.
export default function Planen() {
  return (
    <Screen
      title="Besuch planen"
      description="Beispielroute für eine Familie mit zwei Kindern."
      platzhalter="Listenplatzhalter · Zeitplan und Stopps"
      rows={[
        "Zweck: Besuchsdauer und Stopps überblicken",
        "Hauptaktion: Beispielroute ansehen",
        "90 Minuten mit Tierstopps, Pause und Puffer",
      ]}
      links={[
        ["/karte", "Beispielroute ansehen"],
      ]}
    />
  )
}


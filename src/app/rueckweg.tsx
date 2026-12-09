import Screen from '../native/Screen'

// H3: Den nötigen Zeitpunkt für den Rückweg ableiten.
export default function Rueckweg() {
  return (
    <Screen
      title="Entspannt zum Ausgang"
      description="Du hast noch 20 Minuten bis zum Ende des Besuchs."
      platzhalter="Kartenplatzhalter · Weg zum Ausgang"
      rows={[
        "Zweck: Zeitpunkt für den Rückweg einschätzen",
        "Hauptaktion: Besuch am Ausgang beenden",
        "10 Minuten Gehzeit und 10 Minuten Puffer",
      ]}
      links={[
        ["/", "Besuch beenden"],
        ["/karte", "Zur Route"],
      ]}
    />
  )
}


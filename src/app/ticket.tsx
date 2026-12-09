import Screen from '../native/Screen'

export default function Ticket() {
  return (
    <Screen
      title="Dein Demo-Ticket"
      description="Muster für einen Familienbesuch."
      platzhalter="Bildplatzhalter · Demo-Ticket mit QR-Bereich"
      rows={[
        "Zweck: Ticket beim Eingang schnell wiederfinden",
        "Hauptaktion: Eingang auf der Karte öffnen",
        "Muster · nicht gültig",
      ]}
      links={[
        ["/karte", "Eingang in der Übersicht ansehen"],
      ]}
    />
  )
}


import Screen from '../../../native/Screen'

export default function Elefant() {
  return (
    <Screen
      title="Elefanten entdecken"
      description="Stopp 1 der Beispielroute."
      platzhalter="Bildplatzhalter · Elefanten"
      rows={[
        "Zweck: Tier und Beobachtungsfrage entdecken",
        "Hauptaktion: Weiter zur Pause oder zur Alternative",
        "Beobachtung: Wie benutzen Elefanten ihren Rüssel?",
      ]}
      links={[
        ["/tiere/elefant/alternative", "Alternative entdecken"],
        ["/pausen", "Weiter zur Pause"],
        ["/karte", "Zur Route"],
      ]}
    />
  )
}


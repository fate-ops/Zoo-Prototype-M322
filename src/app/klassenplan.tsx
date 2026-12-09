import Screen from '../native/Screen'

export default function Klassenplan() {
  return (
    <Screen
      title="Klassenplan"
      description="Beispielroute für Lernen und Aufsicht."
      platzhalter="Listenplatzhalter · Checkliste der Klasse"
      rows={[
        "Zweck: Treffpunkt und Zählaufgabe finden",
        "Hauptaktion: Gemeinsame Route ansehen",
        "Treffpunkt: Pausenplatz",
      ]}
      links={[
        ["/karte", "Gemeinsame Route ansehen"],
      ]}
    />
  )
}


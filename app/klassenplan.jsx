import Screen from '../src/native/Screen.jsx'

export default function Klassenplan() {
  return (
    <Screen
      title="Klassenplan"
      description="Eine Beispielroute für Lernen und Aufsicht."
      panelTitle="Treffpunkt am Pausenplatz"
      rows={[
        "Vor dem Weitergehen die Gruppe zählen.",
        "Lernauftrag besprechen und Treffpunkt ansagen.",
        "Regenplan: Lernort mit Überdachung suchen.",
      ]}
      links={[
        ["/karte","Gemeinsame Route ansehen"],
        ["/","Zur Startseite"],
      ]}
    />
  )
}

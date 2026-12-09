import Screen from '../src/native/Screen.jsx'

export default function Ticket() {
  return (
    <Screen
      title="Dein Demo-Ticket"
      description="Muster für einen Familienbesuch."
      panelTitle="Muster · nicht gültig"
      rows={[
        "Das Muster zeigt, wo ein Ticket im Prototyp zu finden ist.",
      ]}
      links={[
        ["/karte","Eingang in der Übersicht ansehen"],
        ["/","Zur Startseite"],
      ]}
    />
  )
}

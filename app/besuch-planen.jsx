import Screen from '../src/native/Screen.jsx'

export default function Planen() {
  return (
    <Screen
      title="Besuch planen"
      description="Eine Beispielroute für eine Familie mit zwei Kindern."
      panelTitle="Deine Beispielroute · 90 Minuten"
      rows={[
        "Elefanten · 25 Minuten",
        "WC und Pause · 10 Minuten",
        "Regenwald · 25 Minuten",
        "Wege, Rückweg und Puffer · 30 Minuten",
      ]}
      links={[
        ["/karte","Beispielroute ansehen"],
        ["/","Zur Startseite"],
      ]}
    />
  )
}

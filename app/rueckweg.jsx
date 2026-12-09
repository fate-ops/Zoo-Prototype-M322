import Screen from '../src/native/Screen.jsx'

export default function Rueckweg() {
  return (
    <Screen
      title="Entspannt zum Ausgang"
      description="Du hast noch 20 Minuten Zeit."
      panelTitle="Zeit bis zum Ausgang"
      rows={[
        "10 Minuten Gehzeit",
        "10 Minuten Zeitpuffer",
      ]}
      links={[
        ["/","Besuch beenden"],
        ["/karte","Zur Route"],
      ]}
    />
  )
}

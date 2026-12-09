import Screen from '../src/native/Screen.jsx'

export default function Start() {
  return (
    <Screen
      title="Wen möchtest du entdecken?"
      description="Plane deinen Zoobesuch mit Tierstopps, einer Pause und genug Zeit für den Rückweg."
      panelTitle="90 Minuten im Zoo"
      rows={[
        "2 Tierstopps · 1 Pause",
        "Rückweg mit Puffer",
      ]}
      links={[
        ["/besuch-planen","Besuch planen"],
        ["/karte","Karte öffnen"],
        ["/pausen","WC und Pause finden"],
        ["/klassenplan","Mit einer Schulklasse unterwegs?"],
      ]}
      photo
    />
  )
}

import Screen from '../../../src/native/Screen.jsx'

export default function Elefant() {
  return (
    <Screen
      title="Elefanten entdecken"
      description="Stopp 1 · Was machen Elefanten mit ihrem Rüssel?"
      panelTitle="Heute nicht zu sehen?"
      rows={[
        "Schau dir den Lebensraum an. Dort findest du Hinweise darauf, was ein Elefant braucht.",
      ]}
      links={[
        ["/tiere/elefant/alternative","Alternative entdecken"],
        ["/pausen","Weiter zur Pause"],
        ["/karte","Zur Route"],
      ]}
      photo
    />
  )
}

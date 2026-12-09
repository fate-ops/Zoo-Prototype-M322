import Screen from '../../../src/native/Screen.jsx'

export default function Alternative() {
  return (
    <Screen
      title="Lebensraum entdecken"
      description="Such am Gehege nach Hinweisen auf das Leben der Elefanten."
      panelTitle="Dein Beobachtungsauftrag"
      rows={[
        "Wo gibt es Wasser?",
        "Wo könnten Elefanten fressen?",
        "Wo finden sie Schatten?",
      ]}
      links={[
        ["/pausen","Weiter zur Pause"],
        ["/tiere/elefant","Zum Tierstopp"],
      ]}
    />
  )
}

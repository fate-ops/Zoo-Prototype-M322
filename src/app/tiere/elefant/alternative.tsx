import Screen from '../../../native/Screen'

export default function Alternative() {
  return (
    <Screen
      title="Lebensraum entdecken"
      description="Beobachtungsauftrag, falls die Elefanten gerade nicht sichtbar sind."
      platzhalter="Bildplatzhalter · Lebensraum der Elefanten"
      rows={[
        "Zweck: Besuch auch ohne Sichtung fortsetzen",
        "Hauptaktion: Auftrag durchführen und zur Pause gehen",
        "Wasser, Futterplätze, Schatten",
      ]}
      links={[
        ["/pausen", "Weiter zur Pause"],
        ["/tiere/elefant", "Zum Tierstopp"],
      ]}
    />
  )
}


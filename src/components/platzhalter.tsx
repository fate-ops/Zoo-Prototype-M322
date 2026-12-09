import { StyleSheet, Text, View } from 'react-native'
import { abstand, farben } from '../theme'

export function Platzhalter({ label }: { label: string }) {
  return (
    <View style={styles.box}>
      <Text style={styles.label}>{label}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: farben.flaeche,
    borderWidth: 1,
    borderColor: farben.rahmen,
    borderStyle: 'dashed',
    borderRadius: 8,
    minHeight: 76,
    justifyContent: 'center',
    alignItems: 'center',
    padding: abstand.m,
  },
  label: { color: farben.textSekundaer, fontSize: 14, textAlign: 'center' },
})

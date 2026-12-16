import { Minus, Plus } from 'lucide-react'
import { Pressable, StyleSheet, Text, View } from 'react-native'

export default function Zaehler({ label, preis, wert, onChange, min = 0, max = 10 }) {
  function button(Icon, accessibleName, step, disabled) {
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label + ' ' + accessibleName}
        accessibilityState={{ disabled }}
        disabled={disabled}
        onPress={() => onChange((previous) => Math.min(max, Math.max(min, previous + step)))}
        style={({ hovered, pressed, focused }) => [
          styles.button,
          hovered && styles.hovered,
          pressed && styles.pressed,
          focused && styles.focused,
          disabled && styles.disabled,
        ]}
      >
        <Icon size={19} color={disabled ? '#758174' : '#234637'} aria-hidden="true" />
      </Pressable>
    )
  }

  return (
    <View style={styles.row}>
      <View>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.preis}>{preis}</Text>
      </View>
      <View style={styles.controls}>
        {button(Minus, 'verringern', -1, wert <= min)}
        <Text style={styles.value} accessibilityLabel={label + ': ' + wert}>{wert}</Text>
        {button(Plus, 'erhöhen', 1, wert >= max)}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' },
  label: { fontFamily: 'Open Sans Variable', fontSize: 15, fontWeight: '700', color: '#192b21' },
  preis: { fontFamily: 'Open Sans Variable', fontSize: 13, color: '#4d6356' },
  controls: { flexDirection: 'row', gap: 4, alignItems: 'center' },
  button: {
    width: 48,
    height: 48,
    borderRadius: 9,
    borderColor: '#9daa9b',
    borderWidth: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  hovered: { backgroundColor: '#edf3df' },
  pressed: { backgroundColor: '#e0eace' },
  focused: { outlineStyle: 'solid', outlineWidth: 2, outlineColor: '#285340', outlineOffset: 2 },
  disabled: { backgroundColor: '#eef0ea', borderColor: '#cbd2c8' },
  value: { minWidth: 34, textAlign: 'center', fontSize: 17, fontWeight: '700', color: '#19382e', fontVariant: ['tabular-nums'] },
})

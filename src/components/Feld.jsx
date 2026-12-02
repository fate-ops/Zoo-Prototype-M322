import { CircleAlert } from 'lucide-react'
import { StyleSheet, Text, TextInput, View } from 'react-native'

export default function Feld({ id, label, fehler, hinweis, ...inputProps }) {
  return (
    <View style={styles.group}>
      <label htmlFor={id} className="field-label">{label}</label>
      <TextInput
        {...inputProps}
        nativeID={id}
        accessibilityLabel={label}
        aria-invalid={Boolean(fehler)}
        aria-describedby={id + '-hinweis'}
        placeholderTextColor="#57655d"
        style={[styles.input, fehler && styles.invalid]}
      />
      <View nativeID={id + '-hinweis'} style={styles.message} accessibilityLiveRegion="polite">
        {fehler && <CircleAlert size={16} aria-hidden="true" color="#942f23" />}
        <Text style={[styles.hint, fehler && styles.error]}>{fehler || hinweis}</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  group: { gap: 7 },
  input: {
    backgroundColor: '#fff',
    borderColor: '#8e9d8f',
    borderWidth: 1,
    borderRadius: 10,
    minHeight: 49,
    paddingHorizontal: 12,
    color: '#192b21',
    fontSize: 16,
    fontFamily: 'Open Sans Variable',
  },
  invalid: { borderColor: '#942f23' },
  message: { flexDirection: 'row', alignItems: 'flex-start', gap: 7, minHeight: 20 },
  hint: { fontFamily: 'Open Sans Variable', fontSize: 13, color: '#4d6356', flexShrink: 1 },
  error: { color: '#942f23' },
})

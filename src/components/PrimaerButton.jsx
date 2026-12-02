import { ArrowRight } from 'lucide-react'
import { Pressable, StyleSheet, Text } from 'react-native'
import { AppLink } from '../navigation.jsx'

export function Aktionslink({ to, children, icon: Icon = ArrowRight }) {
  return (
    <AppLink to={to} className="action-link">
      {children}
      <Icon size={19} aria-hidden="true" />
    </AppLink>
  )
}

export function PrimaerButton({ children, onPress, disabled = false, icon: Icon = ArrowRight }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed, hovered, focused }) => [
        styles.button,
        hovered && styles.hovered,
        pressed && styles.pressed,
        focused && styles.focused,
        disabled && styles.disabled,
      ]}
    >
      <Text style={[styles.label, disabled && styles.disabledLabel]}>{children}</Text>
      <Icon size={19} color={disabled ? '#5b655d' : '#192b21'} aria-hidden="true" />
    </Pressable>
  )
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    gap: 12,
    minHeight: 52,
    paddingHorizontal: 17,
    paddingVertical: 10,
    backgroundColor: '#d9ec8b',
    borderRadius: 12,
  },
  hovered: { backgroundColor: '#cde477' },
  pressed: { backgroundColor: '#c0d66a' },
  focused: { outlineStyle: 'solid', outlineWidth: 2, outlineColor: '#285340', outlineOffset: 3 },
  disabled: { backgroundColor: '#e3e7dd' },
  label: { color: '#192b21', fontFamily: 'Open Sans Variable', fontSize: 15, fontWeight: '700', flexShrink: 1 },
  disabledLabel: { color: '#5b655d' },
})

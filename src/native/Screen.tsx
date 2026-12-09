import { Link, type Href } from 'expo-router'
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { Platzhalter } from '../components/platzhalter'
import { abstand, farben } from '../theme'

type ScreenProps = {
  title: string
  description: string
  platzhalter: string
  rows: string[]
  links: [Href, string][]
  start?: boolean
}

function Jump({ href, label, primary = false }: { href: Href; label: string; primary?: boolean }) {
  return (
    <Link asChild href={href}>
      <Pressable
        accessibilityRole="link"
        style={StyleSheet.flatten([styles.link, primary && styles.primary])}
      >
        <Text style={[styles.linkText, primary && styles.primaryText]}>{label}</Text>
      </Pressable>
    </Link>
  )
}

export default function Screen({ title, description, platzhalter, rows, links, start = false }: ScreenProps) {
  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.page}>
      <View style={styles.content}>
        <Text accessibilityRole="header" style={styles.heading}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
        <Platzhalter label={platzhalter} />
        <View style={styles.rows}>
          {rows.map((row) => <Text key={row} style={styles.row}>{row}</Text>)}
        </View>
        <View style={styles.actions}>
          {start && <Text accessibilityRole="header" style={styles.linkHeading}>Key Screens</Text>}
          {links.map(([href, label], index) => <Jump key={String(href)} href={href} label={label} primary={index === 0} />)}
          {!start && !links.some(([href]) => href === '/') && <Jump href="/" label="Zur Startseite" />}
        </View>
        <Text style={styles.footer}>Orte, Wege und Zeiten sind Beispieldaten.</Text>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  page: { flexGrow: 1, padding: abstand.m },
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', gap: abstand.m },
  heading: { fontSize: 29, fontWeight: '700', color: farben.text },
  description: { color: farben.textSekundaer, fontSize: 15, lineHeight: 21 },
  rows: { gap: abstand.s },
  row: { fontSize: 14, lineHeight: 20, color: farben.text },
  actions: { gap: abstand.s },
  linkHeading: { fontSize: 18, fontWeight: '700', color: farben.text },
  link: {
    justifyContent: 'center', minHeight: 48, paddingHorizontal: abstand.m,
    paddingVertical: abstand.s, borderRadius: 6, backgroundColor: farben.flaeche,
  },
  primary: { backgroundColor: farben.primaer },
  linkText: { color: farben.text, fontSize: 15, fontWeight: '600' },
  primaryText: { color: farben.primaerText },
  footer: { color: farben.textSekundaer, fontSize: 13 },
})

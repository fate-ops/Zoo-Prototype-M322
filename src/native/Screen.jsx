import { Link } from 'expo-router'
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import elefant from '../../public/elefant.webp'

const navigation = [
  { href: '/', label: 'Start' },
  { href: '/karte', label: 'Karte' },
  { href: '/besuch-planen', label: 'Mein Besuch' },
  { href: '/ticket', label: 'Ticket' },
]

function Jump({ href, label, primary = false }) {
  return (
    <Link asChild href={href}>
      <Pressable accessibilityRole="link" style={({ pressed }) => [
        styles.link, primary && styles.primary, pressed && styles.pressed,
      ]}>
        <Text style={styles.linkText}>{label}</Text>
      </Pressable>
    </Link>
  )
}

export default function Screen({ title, description, panelTitle, rows = [], links, photo = false }) {
  return (
    <ScrollView contentContainerStyle={styles.page}>
      <View style={styles.content}>
        <Text accessibilityRole="header" style={styles.heading}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
        {photo && (
          <Image
            source={elefant}
            style={styles.photo}
            accessibilityLabel="Elefant auf einem Weg zwischen grünen Pflanzen"
            accessible
          />
        )}
        <View style={styles.panel}>
          <Text accessibilityRole="header" style={styles.panelTitle}>{panelTitle}</Text>
          {rows.map((row) => <Text key={row} style={styles.row}>{row}</Text>)}
        </View>
        <View style={styles.actions}>
          {links.map(([href, label], index) => <Jump key={href} href={href} label={label} primary={index === 0} />)}
        </View>
        <View style={styles.nav} accessibilityLabel="Hauptnavigation">
          {navigation.map(({ href, label }) => <Jump key={href} href={href} label={label} />)}
        </View>
        <Text style={styles.footer}>Orte, Wege und Zeiten sind Beispieldaten.</Text>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  page: { flexGrow: 1, padding: 20 },
  content: { width: '100%', maxWidth: 680, alignSelf: 'center', gap: 16, paddingBottom: 18 },
  heading: { fontSize: 36, fontWeight: '800', color: '#19382e', letterSpacing: -1 },
  description: { color: '#4d6356', fontSize: 16, lineHeight: 24 },
  photo: { width: '100%', height: 230, borderRadius: 14 },
  panel: { padding: 18, gap: 8, backgroundColor: '#fffefa', borderWidth: 1, borderColor: '#d8dfd1', borderRadius: 14 },
  panelTitle: { fontSize: 20, fontWeight: '700', color: '#19382e' },
  row: { fontSize: 15, lineHeight: 22, color: '#2f5040' },
  actions: { gap: 8 },
  link: { justifyContent: 'center', minHeight: 46, paddingHorizontal: 13, paddingVertical: 10, borderRadius: 9, backgroundColor: '#e7eddf' },
  primary: { backgroundColor: '#d9ec8b' },
  pressed: { opacity: 0.7 },
  linkText: { color: '#19382e', fontSize: 15, fontWeight: '700' },
  nav: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, borderTopWidth: 1, borderTopColor: '#d8dfd1', paddingTop: 16 },
  footer: { color: '#4d6356', fontSize: 13 },
})

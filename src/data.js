import { Coffee, Flag, Leaf, PawPrint } from 'lucide-react'

export const stopps = [
  { id: 'elefant', name: 'Elefanten entdecken', kurz: 'Elefanten', zeit: 25, icon: PawPrint, href: '/tiere/elefant', x: 28, y: 53 },
  { id: 'pause', name: 'Pause mit WC', kurz: 'WC & Pause', zeit: 10, icon: Coffee, href: '/pausen', x: 49, y: 28 },
  { id: 'regenwald', name: 'Regenwald erkunden', kurz: 'Regenwald', zeit: 25, icon: Leaf, x: 75, y: 40 },
  { id: 'ausgang', name: 'Wege & Rückweg', kurz: 'Ausgang', zeit: 20, icon: Flag, href: '/rueckweg', x: 78, y: 72 },
]

export const fussweg = 10
export const pufferMinuten = 10
export const ticketpreis = 30
export const kinderpreis = 15
export const ticketLimit = 10

export function dauerMitPuffer(puffer) {
  return stopps.reduce((summe, stopp) => summe + stopp.zeit, 0) + (puffer ? pufferMinuten : 0)
}

export function pufferLesen(parameter, standard) {
  const wert = parameter.get('puffer')
  return wert === '1' || (wert !== '0' && standard)
}

export const chf = (betrag) => 'CHF ' + betrag + '.–'

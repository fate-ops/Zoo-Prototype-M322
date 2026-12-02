import { useEffect, useRef } from 'react'
import { Crosshair, MapPin } from 'lucide-react'
import { AppLink } from '../navigation.jsx'
import { stopps } from '../data.js'

function Kartenzeichnung() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = ref.current.getContext('2d')
    ctx.clearRect(0, 0, 900, 600)
    ctx.fillStyle = '#e8ecdb'
    ctx.fillRect(0, 0, 900, 600)

    const pfad = new Path2D('M130 478 C175 450 186 365 253 318 S335 266 382 210 Q418 168 441 168 C532 168 562 253 675 240 C754 229 801 309 741 384 Q722 405 702 434')
    const wege = [
      'M0 321 C154 279 208 340 331 379 S528 482 686 440 S855 413 900 461',
      'M84 0 C196 116 156 214 253 318 S306 444 310 600',
      'M530 0 C532 87 492 124 441 168 S337 303 413 365 S538 480 560 600',
      'M900 135 C751 130 705 83 628 156 Q586 225 675 240',
      'M702 434 Q727 528 850 600',
    ]
    const flaechen = [
      ['#dce6c8', 'M0 19 Q120 18 146 91 Q179 161 143 238 Q92 258 0 211 Z'],
      ['#cddbb4', 'M290 0 L473 0 Q471 98 401 141 Q338 164 247 124 Q214 89 290 0 Z'],
      ['#d7e2bf', 'M626 0 L900 0 L900 105 Q798 109 724 82 Q650 97 601 64 Z'],
      ['#d3dfbc', 'M0 379 Q74 340 113 381 Q130 425 87 491 Q63 541 0 537 Z'],
      ['#d5e0bd', 'M203 478 Q230 436 272 479 Q303 518 272 600 L155 600 Q153 533 203 478 Z'],
      ['#cfdcb4', 'M459 389 Q505 367 579 382 Q644 399 632 450 Q560 505 484 464 Q457 447 459 389 Z'],
      ['#d5e1bd', 'M800 270 Q842 212 900 218 L900 373 Q855 397 802 372 Q761 332 800 270 Z'],
      ['#d4dfbb', 'M746 506 Q800 479 900 515 L900 600 L841 600 Q770 560 746 506 Z'],
      ['#b7d4ce', 'M61 109 Q103 71 127 122 Q127 151 104 174 Q102 213 59 202 Q42 195 55 172 Q31 141 61 109 Z'],
      ['#bed7d0', 'M333 422 Q363 389 394 414 Q429 428 420 471 Q390 503 364 478 Q329 469 333 422 Z'],
    ]
    for (const [color, form] of flaechen) {
      ctx.fillStyle = color
      ctx.fill(new Path2D(form))
    }

    ctx.lineCap = 'round'
    ctx.strokeStyle = '#fbfbf1'
    ctx.lineWidth = 12
    for (const weg of wege) ctx.stroke(new Path2D(weg))

    ctx.fillStyle = '#a9bd90'
    const baumgruppen = [[60, 235], [230, 92], [325, 49], [733, 61], [781, 163], [537, 317], [824, 324], [221, 532], [542, 508]]
    for (const [x, y] of baumgruppen) {
      for (const [dx, dy, radius] of [[-16, 7, 6], [0, -10, 9], [18, 3, 7], [3, 17, 5]]) {
        ctx.beginPath()
        ctx.arc(x + dx, y + dy, radius, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    ctx.strokeStyle = '#f9faee'
    ctx.lineWidth = 16
    ctx.stroke(pfad)
    ctx.strokeStyle = '#38694d'
    ctx.lineWidth = 5
    ctx.setLineDash([9, 10])
    ctx.stroke(pfad)
  }, [])

  return <canvas ref={ref} className="map-drawing" width="900" height="600" aria-hidden="true" />
}

export default function RouteMap({ puffer }) {
  return (
    <div className="map-frame">
      <div className="map-top">
        <span><Crosshair size={17} aria-hidden="true" /> Schematische Übersicht</span>
      </div>
      <div className="map">
        <Kartenzeichnung />
        <span className="map-point entrance" style={{ left: '14.5%', top: '80%' }}>
          <span className="map-marker"><MapPin size={18} aria-hidden="true" /></span>
          <span className="map-point-label">Eingang</span>
        </span>
        {stopps.map((stopp, i) => (
          <AppLink
            key={stopp.id}
            className={'map-point stop-' + stopp.id}
            style={{ left: stopp.x + '%', top: stopp.y + '%' }}
            to={(stopp.href || '/karte') + '?puffer=' + Number(puffer) + (stopp.href ? '' : '&stopp=regenwald')}
            aria-label={stopp.kurz + ' auf der Karte öffnen'}
          >
            <span className="map-marker">{i + 1}</span>
            <span className="map-point-label">{stopp.kurz}</span>
          </AppLink>
        ))}
      </div>
      <div className="map-legend"><span><i aria-hidden="true" /> Beispielroute</span><span>Startpunkt · Eingang</span></div>
    </div>
  )
}

import { useState } from 'react'
import {
  ArrowRight, Check, CircleCheck, Clock3, Coffee, Flag, Footprints, Leaf,
  Lightbulb, Map, MapPin, PawPrint, Ticket, Users,
} from 'lucide-react'
import { Switch } from 'react-native'
import { useSearchParams } from 'react-router-dom'
import { Aktionslink, PrimaerButton } from './components/PrimaerButton.jsx'
import Feld from './components/Feld.jsx'
import RouteMap from './components/RouteMap.jsx'
import Zaehler from './components/Zaehler.jsx'
import { AppLink } from './navigation.jsx'
import { useFlowNavigation } from './navigation.js'
import { chf, dauerMitPuffer, fussweg, pufferLesen, pufferMinuten, stopps, kinderpreis, ticketLimit, ticketpreis } from './data.js'

function Einleitung({ titel, children }) {
  return <div className="intro"><h1 tabIndex={-1}>{titel}</h1>{children && <p>{children}</p>}</div>
}

function Kurzlink({ to, icon: Icon, children }) {
  return (
    <AppLink to={to} className="shortcut">
      {Icon && <Icon size={21} aria-hidden="true" />}
      <span>{children}</span>
      <ArrowRight size={17} aria-hidden="true" />
    </AppLink>
  )
}

function Foto({ hero = false }) {
  return (
    <figure className={'animal-photo' + (hero ? ' hero-photo' : '')}>
      <img src="/elefant.webp" alt="Elefant auf einem Weg zwischen grünen Pflanzen" />
      <figcaption><MapPin size={17} aria-hidden="true" /> Stopp 1 · Elefanten</figcaption>
    </figure>
  )
}

function Feedback({ children }) {
  return <div className="feedback" role="status"><CircleCheck size={20} aria-hidden="true" /><span>{children}</span></div>
}

function Zeitplan({ puffer }) {
  return (
    <section className="timeline" aria-label="Ablauf des Besuchs">
      <h2>Deine Beispielroute</h2>
      <ol>
        {stopps.map(({ id, name, zeit, icon: Icon }) => (
          <li key={id}>
            <span className="timeline-icon"><Icon size={21} aria-hidden="true" /></span>
            <span>{name}</span>
            <strong>{zeit + (id === 'ausgang' && puffer ? pufferMinuten : 0)} Min.</strong>
          </li>
        ))}
      </ol>
    </section>
  )
}

function usePuffer(standard) {
  const [params] = useSearchParams()
  return pufferLesen(params, standard)
}

function mitPuffer(path, puffer) {
  return path + '?puffer=' + Number(puffer)
}

export function Start() {
  return (
    <div className="screen-layout home-layout">
      <div>
        <Einleitung titel="Wen möchtest du entdecken?">
          Plane deinen Zoobesuch mit Tierstopps, einer Pause und genug Zeit für den Rückweg.
        </Einleitung>
        <div className="home-summary">
          <Clock3 className="summary-icon" size={24} aria-hidden="true" />
          <div><strong>90 Minuten voller Tiermomente</strong><p>2 Tierstopps · 1 Pause · Rückweg mit Puffer</p></div>
        </div>
        <Aktionslink to="/besuch-planen">Besuch planen</Aktionslink>
        <nav className="shortcuts" aria-label="Direkt zu">
          <Kurzlink to="/karte" icon={Map}>Karte öffnen</Kurzlink>
          <Kurzlink to="/pausen" icon={Coffee}>WC &amp; Pause finden</Kurzlink>
          <Kurzlink to="/klassenplan" icon={Users}>Mit einer Schulklasse unterwegs?</Kurzlink>
        </nav>
      </div>
      <Foto hero />
    </div>
  )
}

export function Planen({ puffer, setPuffer, resetFortschritt }) {
  const weiter = useFlowNavigation()
  return (
    <div className="screen-layout">
      <div>
        <Einleitung titel="Besuch planen">Eine Beispielroute für eine Familie mit zwei Kindern.</Einleitung>
        <Zeitplan puffer={puffer} />
      </div>
      <aside className="panel plan-panel">
        <div className="panel-icon"><Clock3 size={25} aria-hidden="true" /></div>
        <h2>Dein Zeitbudget</h2>
        <div className="big-value" aria-live="polite">{dauerMitPuffer(puffer)} <span>Minuten</span></div>
        <div className="switch-line">
          <label htmlFor="route-puffer">Rückweg-Puffer einplanen</label>
          <Switch
            ref={(input) => { if (input) input.id = 'route-puffer' }}
            style={{ width: 48, height: 25 }}
            accessibilityLabel="Rückweg-Puffer einplanen"
            value={puffer}
            onValueChange={setPuffer}
            trackColor={{ false: '#8c9a8b', true: '#315b46' }}
            thumbColor="#fff"
            activeThumbColor="#fff"
          />
        </div>
        <p className="muted small" aria-live="polite">
          {puffer ? 'Aktiv · 10 Minuten zusätzlich für den Rückweg.' : 'Aus · Der Rückweg ist ohne zusätzlichen Puffer geplant.'}
        </p>
        <PrimaerButton onPress={() => {
          resetFortschritt()
          weiter(mitPuffer('/karte', puffer))
        }}>Beispielroute ansehen</PrimaerButton>
      </aside>
    </div>
  )
}

export function Karte({ standardPuffer, pauseErledigt }) {
  const puffer = usePuffer(standardPuffer)
  const [params] = useSearchParams()
  const regenwald = params.get('stopp') === 'regenwald'
  const weiter = useFlowNavigation()
  return (
    <div className="screen-layout">
      <div>
        <Einleitung titel="Deine Route im Zoo">Beispielroute ab Eingang · {dauerMitPuffer(puffer)} Minuten</Einleitung>
        <div className="status-row"><Clock3 size={17} aria-hidden="true" />{puffer ? '10 Minuten Rückweg-Puffer' : 'Rückweg ohne zusätzlichen Puffer'}</div>
        {pauseErledigt && <Feedback>Pause beendet. Als Nächstes kommt der Regenwald.</Feedback>}
        {regenwald && <div className="inline-note" role="status"><Leaf size={22} aria-hidden="true" /><div><strong>Stopp 3 · Regenwald</strong><p>Plane hier 25 Minuten ein. Von dort führt die Route zum Ausgang.</p></div></div>}
        <div className="actions">
          {regenwald ? (
            <PrimaerButton onPress={() => weiter(mitPuffer('/rueckweg', puffer))}>Zum Rückweg</PrimaerButton>
          ) : pauseErledigt ? (
            <PrimaerButton onPress={() => weiter(mitPuffer('/karte', puffer) + '&stopp=regenwald')}>Regenwald-Stopp ansehen</PrimaerButton>
          ) : (
            <PrimaerButton onPress={() => weiter(mitPuffer('/tiere/elefant', puffer))}>Elefanten-Stopp öffnen</PrimaerButton>
          )}
          <Kurzlink to={mitPuffer('/pausen', puffer)} icon={Coffee}>WC &amp; Pause in der Route</Kurzlink>
          <Kurzlink to={mitPuffer('/rueckweg', puffer)} icon={Flag}>Wenig Zeit? Zum Ausgang</Kurzlink>
        </div>
      </div>
      <RouteMap puffer={puffer} />
    </div>
  )
}

export function Tier({ standardPuffer }) {
  const puffer = usePuffer(standardPuffer)
  const weiter = useFlowNavigation()
  return (
    <div className="screen-layout">
      <div>
        <Einleitung titel="Elefanten entdecken">Stopp 1 · Was machen Elefanten mit ihrem Rüssel?</Einleitung>
        <div className="inline-note">
          <PawPrint size={24} aria-hidden="true" />
          <div><strong>Heute nicht zu sehen?</strong><p>Tiere entscheiden selbst, wo sie sich aufhalten. In ihrem Lebensraum gibt es trotzdem etwas zu entdecken.</p></div>
        </div>
        <div className="actions">
          <PrimaerButton onPress={() => weiter(mitPuffer('/tiere/elefant/alternative', puffer))}>Alternative entdecken</PrimaerButton>
          <Kurzlink to={mitPuffer('/pausen', puffer)} icon={Coffee}>Weiter zur eingeplanten Pause</Kurzlink>
        </div>
      </div>
      <Foto />
    </div>
  )
}

export function Alternative({ standardPuffer, auftragErledigt, setAuftragErledigt }) {
  const puffer = usePuffer(standardPuffer)
  const weiter = useFlowNavigation()
  function abschliessen() {
    setAuftragErledigt(true)
    weiter(mitPuffer('/pausen', puffer))
  }

  return (
    <div className="screen-layout">
      <div>
        <Einleitung titel="Lebensraum entdecken">Auch wenn du keinen Elefanten siehst, kannst du am Gehege auf Spurensuche gehen.</Einleitung>
        {auftragErledigt && <Feedback>Beobachtungsauftrag erledigt.</Feedback>}
        <div className="actions">
          <PrimaerButton onPress={abschliessen}>Auftrag beenden &amp; Pause finden</PrimaerButton>
        </div>
      </div>
      <section className="panel alt-panel">
        <div className="panel-icon"><Leaf size={27} aria-hidden="true" /></div>
        <h2>Schau genau hin</h2>
        <ul className="observations">
          <li>Wo findest du Wasser?</li>
          <li>Wo könnte der Elefant fressen?</li>
          <li>Wo hätte er Schatten?</li>
        </ul>
        <p className="muted">Wo würde sich ein Elefant hier wohlfühlen?</p>
      </section>
    </div>
  )
}

export function Pause({ standardPuffer, auftragErledigt, setPauseErledigt }) {
  const puffer = usePuffer(standardPuffer)
  const weiter = useFlowNavigation()
  function pauseBeenden() {
    setPauseErledigt(true)
    weiter(mitPuffer('/karte', puffer))
  }

  return (
    <div className="screen-layout">
      <div>
        <Einleitung titel="Eine kleine Verschnaufpause">Stopp 2 · Auf deiner Route sind 10 Minuten Pause eingeplant.</Einleitung>
        {auftragErledigt && <Feedback>Beobachtungsauftrag erledigt. Jetzt ist Zeit für eine Pause.</Feedback>}
        <div className="actions">
          <PrimaerButton onPress={pauseBeenden}>Pause beendet · zurück zur Route</PrimaerButton>
          <Kurzlink to={mitPuffer('/rueckweg', puffer)} icon={Flag}>Besuch verkürzen · zum Ausgang</Kurzlink>
        </div>
      </div>
      <section className="panel">
        <div className="panel-icon"><Coffee size={26} aria-hidden="true" /></div>
        <h2>WC am Pausenplatz</h2>
        <ul className="amenities">
          {['WC', 'Wickeltisch', 'Sitzplätze'].map((punkt) => <li key={punkt}><Check size={17} aria-hidden="true" />{punkt}</li>)}
        </ul>
        <p className="muted">Nach der Pause geht es zum Regenwald-Stopp.</p>
      </section>
    </div>
  )
}

export function Rueckweg({ standardPuffer, besuchErledigt, setBesuchErledigt }) {
  const puffer = usePuffer(standardPuffer)
  const total = fussweg + (puffer ? pufferMinuten : 0)
  return (
    <div className="screen-layout">
      <div>
        <Einleitung titel={besuchErledigt ? 'Besuch abgeschlossen' : 'Entspannt zum Ausgang'}>
          {besuchErledigt ? 'Deine Beispielroute endet am Ausgang.' : 'Du hast noch 20 Minuten Zeit. Entscheide, wann du Richtung Ausgang gehst.'}
        </Einleitung>
        {besuchErledigt && <Feedback>Der Beispielbesuch ist abgeschlossen.</Feedback>}
        <div className="actions">
          {besuchErledigt ? (
            <Aktionslink to="/">Zur Startseite</Aktionslink>
          ) : (
            <PrimaerButton icon={Check} onPress={() => setBesuchErledigt(true)}>Beispielbesuch abschliessen</PrimaerButton>
          )}
          <Kurzlink to={mitPuffer('/karte', puffer)} icon={Map}>Rückweg in der Routenübersicht</Kurzlink>
        </div>
      </div>
      <section className="panel">
        <div className="panel-icon"><Footprints size={26} aria-hidden="true" /></div>
        <h2>Zeit bis zum Ausgang</h2>
        <div className="big-value">{total} <span>Minuten</span></div>
        <dl className="time-breakdown">
          <div><dt>Rückweg</dt><dd>{fussweg} Min.</dd></div>
          <div><dt>Zeitpuffer</dt><dd>{puffer ? pufferMinuten + ' Min.' : 'Keiner'}</dd></div>
        </dl>
        <p className="muted small">Die Gehzeit ist ein Beispielwert. Der Weg ist schematisch dargestellt.</p>
      </section>
    </div>
  )
}

const klassenPunkte = [
  'Gruppe vor dem Weitergehen gezählt',
  'Lernauftrag besprochen',
  'Treffpunkt allen bekannt',
]

export function Klassenplan({ checks, setChecks, puffer }) {
  const weiter = useFlowNavigation()
  const erledigt = checks.filter(Boolean).length
  function umschalten(index) {
    setChecks((vorher) => vorher.map((checked, i) => i === index ? !checked : checked))
  }

  return (
    <div className="screen-layout">
      <div>
        <Einleitung titel="Klassenplan">Eine Beispielroute für Lernen und Aufsicht · {dauerMitPuffer(puffer)} Minuten</Einleitung>
        <div className="inline-note"><Lightbulb size={23} aria-hidden="true" /><div><strong>Lernfrage</strong><p>Wie nutzen Tiere ihren Lebensraum?</p></div></div>
        <div className="actions">
          <PrimaerButton onPress={() => weiter(mitPuffer('/karte', puffer))}>Gemeinsame Route ansehen</PrimaerButton>
        </div>
      </div>
      <section className="panel">
        <div className="panel-icon"><Users size={27} aria-hidden="true" /></div>
        <h2>Treffpunkt am Pausenplatz</h2>
        <div className="checklist" role="group" aria-label="Checkliste für die Klasse">
          {klassenPunkte.map((punkt, i) => (
            <label key={punkt} className="check-row">
              <input type="checkbox" checked={checks[i]} onChange={() => umschalten(i)} />
              <span>{punkt}</span>
            </label>
          ))}
        </div>
        <p className="check-progress" role="status">{erledigt} von {klassenPunkte.length} erledigt</p>
        <p className="muted small"><strong>Regenplan:</strong> Wählt einen überdachten Lernort und bearbeitet dieselbe Lernfrage.</p>
      </section>
    </div>
  )
}

export function TicketScreen({ erwachsene, setErwachsene, kinder, setKinder, email, setEmail }) {
  const [params] = useSearchParams()
  const weiter = useFlowNavigation()
  const [beruehrt, setBeruehrt] = useState(false)
  const adresse = email.trim()
  const emailGueltig = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(adresse)
  const fehler = beruehrt && !emailGueltig
    ? 'Bitte gib eine vollständige E-Mail-Adresse ein, z. B. name@beispiel.ch.'
    : undefined
  const anzahl = erwachsene + kinder
  const total = erwachsene * ticketpreis + kinder * kinderpreis
  const bereit = anzahl > 0 && emailGueltig

  // Ältere Demo-Ticket-Links enthalten nur die Anzahl zum bisherigen Einheitspreis.
  const alterLink = !params.has('erwachsene') && !params.has('kinder') && params.has('anzahl')
  const bestaetigteErwachsene = Number(params.get(alterLink ? 'anzahl' : 'erwachsene'))
  const bestaetigteKinder = Number(params.get('kinder'))
  const bestaetigteAnzahl = bestaetigteErwachsene + bestaetigteKinder
  const bestaetigtesTotal = bestaetigteErwachsene * ticketpreis + bestaetigteKinder * kinderpreis
  const bestaetigt = (alterLink || (params.has('erwachsene') && params.has('kinder'))) &&
    Number.isInteger(bestaetigteErwachsene) && bestaetigteErwachsene >= 0 &&
    Number.isInteger(bestaetigteKinder) && bestaetigteKinder >= 0 &&
    bestaetigteAnzahl > 0 && bestaetigteAnzahl <= ticketLimit &&
    Number(params.get('total')) === bestaetigtesTotal

  function ticketErstellen() {
    setBeruehrt(true)
    if (bereit) {
      const auswahl = new URLSearchParams({ erwachsene, kinder, total })
      weiter('/ticket?' + auswahl.toString())
    }
  }

  function auswahlAendern() {
    setErwachsene(bestaetigteErwachsene)
    setKinder(bestaetigteKinder)
    setBeruehrt(false)
    weiter('/ticket')
  }

  if (bestaetigt) {
    return (
      <div className="screen-layout">
        <div>
          <Einleitung titel="Dein Demo-Ticket">Dein Muster ist bereit. Den Eingang findest du auf der Karte.</Einleitung>
          <Feedback>Demo-Ticket erstellt.</Feedback>
          <div className="actions">
            <PrimaerButton onPress={auswahlAendern}>Ticketauswahl ändern</PrimaerButton>
            <Kurzlink to="/karte" icon={MapPin}>Eingang in der Übersicht ansehen</Kurzlink>
          </div>
        </div>
        <section className="panel ticket-panel">
          <div className="panel-icon"><Ticket size={26} aria-hidden="true" /></div>
          <h2>Familienbesuch</h2>
          <p>Muster · nicht gültig</p>
          <dl className="time-breakdown">
            {alterLink ? (
              <div><dt>Tickets</dt><dd>{bestaetigteAnzahl}</dd></div>
            ) : (
              <>
                <div><dt>Erwachsene</dt><dd>{bestaetigteErwachsene}</dd></div>
                <div><dt>Kinder</dt><dd>{bestaetigteKinder}</dd></div>
              </>
            )}
            <div><dt>Demo-Total</dt><dd>{chf(bestaetigtesTotal)}</dd></div>
          </dl>
          <p className="muted small">Es wird keine Zahlung ausgelöst und keine E-Mail verschickt.</p>
        </section>
      </div>
    )
  }

  return (
    <div className="screen-layout">
      <div>
        <Einleitung titel="Demo-Ticket erstellen">Übe den Ablauf mit einem Muster für deinen Familienbesuch.</Einleitung>
        <div className="inline-note"><Ticket size={24} aria-hidden="true" /><div><strong>Muster · nicht gültig</strong><p>Es wird keine Zahlung ausgelöst und keine E-Mail verschickt.</p></div></div>
        <div className="actions"><Kurzlink to="/karte" icon={MapPin}>Eingang in der Übersicht ansehen</Kurzlink></div>
      </div>
      <section className="panel ticket-panel" aria-label="Ticketformular">
        <h2>Familienbesuch</h2>
        <Zaehler label="Erwachsene" preis={chf(ticketpreis)} wert={erwachsene} onChange={setErwachsene} max={ticketLimit - kinder} />
        <Zaehler label="Kinder" preis={chf(kinderpreis)} wert={kinder} onChange={setKinder} max={ticketLimit - erwachsene} />
        <div className="ticket-total" role="status"><span>Demo-Total</span><strong>{chf(total)}</strong></div>
        <Feld
          id="ticket-email"
          label="E-Mail für das Ticket"
          placeholder="name@beispiel.ch"
          keyboardType="email-address"
          autoComplete="email"
          autoCapitalize="none"
          autoCorrect={false}
          value={email}
          fehler={fehler}
          hinweis="Verwende für den Test eine Beispieladresse."
          onBlur={() => setBeruehrt(true)}
          onChangeText={(text) => {
            setEmail(text)
            if (text.trim()) setBeruehrt(true)
          }}
          onSubmitEditing={ticketErstellen}
        />
        <PrimaerButton disabled={!bereit} onPress={ticketErstellen}>Demo-Ticket erstellen</PrimaerButton>
        {anzahl === 0 && <p className="muted small" role="status">Wähle mindestens ein Ticket, um weiterzumachen.</p>}
      </section>
    </div>
  )
}

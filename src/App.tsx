import { useEffect, useState } from 'react'
import { clearSave, newGame, useGameState } from './game/store'
import { SCENES } from './game/helpers'
import { Title } from './screens/Title'
import { Intro } from './screens/Intro'
import { World } from './screens/World'
import { Explore } from './screens/Explore'
import { Battle } from './screens/Battle'
import { Epilogue } from './screens/Epilogue'
import { TeacherPanel } from './components/TeacherPanel'
import { ReportButton } from './components/ReportButton'
import { WordProvider } from './components/Words'
import { ENEMIES } from './data/enemies'
import { ACHIEVEMENTS, achieved } from './data/collection'
import { OUTFITS } from './data/school'
import { sfx } from './game/sfx'
import { KEYWORDS, KEYWORD_DONE, PHRASAL_BATCHES } from './data/keywords'
import { newCard } from './game/cards'
import { MemoryFrame } from './components/MemoryFrame'
import { MemoryTransitions } from './components/MemoryTransitions'
import { isMemoryScene } from './game/memory'
import { isB2WindowScene } from './game/b2Window'
import { setStaticRevealed } from './game/staticName'
import { WindowFrame } from './components/WindowFrame'

/** Epílogo de la torre de 2056 (final de A1) y primera escena de A2 */
const A1_FINAL_EPILOGUE = 'office-future-epilogue'
const A2_START = 'a2-hospital'

/** Un capítulo terminado cuyo final todavía no se vio (por si se cerró el juego en medio) */
function pendingEpilogue(s: ReturnType<typeof useGameState>['state']) {
  const scene = SCENES[s.sceneId]
  const boss = scene?.entities.find((e) => e.type === 'boss')
  return !!(scene?.epilogue && boss && 'id' in boss && s.defeated.includes(boss.id) && !s.opened.includes(scene.epilogue))
}

export default function App() {
  const { state, update, setState } = useGameState()
  // B2-14: después de la revelación, los nombres con estática se ven como "García" (game/staticName.ts)
  setStaticRevealed(state.opened.includes('b2-14-reveal'))
  const [flash, setFlash] = useState(0)
  const [toast, setToast] = useState<{ kind: 'logro' | 'fichas'; text: string }[]>([])

  // Logros nuevos: se avisan una vez (se guardan en opened como logro-<id>) y entregan su premio
  useEffect(() => {
    if (state.screen === 'title' || state.screen === 'intro') return
    const fresh = ACHIEVEMENTS.filter((a) => !state.opened.includes(`logro-${a.id}`) && achieved(a, state))
    if (!fresh.length) return
    update((s) => ({
      ...s,
      opened: [...s.opened, ...fresh.map((a) => `logro-${a.id}`)],
      outfits: [...s.outfits, ...fresh.map((a) => a.reward).filter((r): r is string => !!r && !s.outfits.includes(r))],
    }))
    sfx('item')
    setToast((t) => [...t, ...fresh.map((a) => ({ kind: 'logro' as const, text: a.reward ? `${a.name} · Premio: ${OUTFITS[a.reward].name}` : a.name }))])
  }, [state, update])

  // Al terminar un escenario, sus palabras clave entran solas a las fichas (un mazo por lugar)
  useEffect(() => {
    if (state.screen === 'title' || state.screen === 'intro') return
    const doneOf = (id: string) => SCENES[id]?.epilogue ?? KEYWORD_DONE[id]
    const ready = Object.keys(KEYWORDS).filter((id) => SCENES[id] && doneOf(id) && state.opened.includes(doneOf(id)) && !state.opened.includes(`deck-${id}`))
    if (!ready.length) return
    update((s) => {
      const have = new Set(s.cards.map((c) => c.id))
      const cards = [...s.cards]
      for (const id of ready)
        for (const [en, es, ex] of KEYWORDS[id]) {
          if (have.has(en.toLowerCase())) continue
          have.add(en.toLowerCase())
          cards.push(newCard(en, es, ex, { deck: SCENES[id].name }))
        }
      return { ...s, cards, opened: [...s.opened, ...ready.map((id) => `deck-${id}`)] }
    })
    setToast((t) => [...t, { kind: 'fichas' as const, text: ready.length > 2 ? `Palabras clave de ${ready.length} lugares: ya están en tus fichas para repasar.` : `Palabras clave de ${ready.map((id) => SCENES[id].name).join(' y ')}: ya están en tus fichas para repasar.` }])
  }, [state, update])

  // Mazo "Phrasal verbs": entra por lotes (A1 y A2 al empezar A2; los de B1 al cerrar sus misiones), cada lote una sola vez
  useEffect(() => {
    const ready = PHRASAL_BATCHES.filter((b) => state.opened.includes(b.after) && !state.opened.includes(b.saved))
    if (!ready.length) return
    update((s) => {
      const have = new Set(s.cards.map((c) => c.id))
      const cards = [...s.cards]
      for (const b of ready)
        for (const [en, es, ex] of b.cards) {
          if (have.has(en)) continue
          have.add(en)
          cards.push(newCard(en, es, ex, { deck: 'Phrasal verbs' }))
        }
      return { ...s, cards, opened: [...s.opened, ...ready.map((b) => b.saved).filter((x) => !s.opened.includes(x))] }
    })
    setToast((t) => [...t, ...[...new Set(ready.map((b) => b.toast))].map((text) => ({ kind: 'fichas' as const, text }))])
  }, [state, update])

  useEffect(() => {
    if (!toast.length) return
    const t = window.setTimeout(() => setToast([]), 4500)
    return () => window.clearTimeout(t)
  }, [toast])

  function go(screen: typeof state.screen) {
    update((s) => ({ ...s, screen }))
  }

  function startBattle(enemyId: string) {
    const enemy = ENEMIES[enemyId]
    setFlash(Date.now())
    window.setTimeout(() => {
      update((s) => ({
        ...s,
        screen: 'battle',
        battle: { enemyId, enemyHp: enemy.hp, returnTo: { ...s.pos } },
      }))
    }, 260)
  }

  let screen
  switch (state.screen) {
    case 'title':
      screen = (
        <Title
          state={state}
          onContinue={() =>
            go(state.battle ? 'battle' : pendingEpilogue(state) ? 'epilogue' : 'world')
          }
          onNew={() => {
            clearSave()
            setState(newGame())
          }}
        />
      )
      break
    case 'intro':
      screen = (
        <Intro
          state={state}
          onDone={({ lessonDone, hero, interest }) =>
            update((s) => ({
              ...s,
              hero,
              interest,
              seenLesson: lessonDone && !s.seenLesson.includes('to-be') ? [...s.seenLesson, 'to-be'] : s.seenLesson,
              // Primer combate: entrenamiento con Leo
              screen: 'battle',
              battle: { enemyId: 'leo-trainer', enemyHp: ENEMIES['leo-trainer'].hp, returnTo: { ...s.pos } },
            }))
          }
        />
      )
      break
    case 'world':
      screen = (
        <World
          // Se vuelve a montar si un salto del modo profesor cambia la escena o el avance de B1 estando en el mapa
          key={`${state.sceneId}|${state.opened.filter((o) => o.startsWith('b1-')).length}`}
          state={state}
          update={update}
          onTitle={() => go('title')}
          onEnter={(sceneId) => update((s) => ({ ...s, sceneId, pos: s.sceneId === sceneId ? s.pos : { ...SCENES[sceneId].start }, screen: 'explore' }))}
        />
      )
      break
    case 'explore':
      screen = <Explore state={state} update={update} onBattle={startBattle} onWorld={() => go('world')} />
      break
    case 'battle':
      screen = state.battle ? <Battle key={state.battle.enemyId} state={state} update={update} onExit={() => setFlash(0)} /> : null
      break
    case 'epilogue':
      screen = (
        <Epilogue
          state={state}
          onDone={() =>
            update((s) => {
              // Final con combate en medio: al terminar la primera parte empieza el combate (y el final sigue después)
              const duel = SCENES[s.sceneId]?.duel
              if (duel && !s.defeated.includes(duel)) {
                return { ...s, hp: s.maxHp, screen: 'battle', battle: { enemyId: duel, enemyHp: ENEMIES[duel].hp, returnTo: { ...s.pos } } }
              }
              const id = SCENES[s.sceneId].epilogue ?? 'school-epilogue'
              const opened = s.opened.includes(id) ? s.opened : [...s.opened, id]
              // Final de A1: A2 empieza en el hospital justo después
              if (id === A1_FINAL_EPILOGUE && SCENES[A2_START])
                return { ...s, opened, sceneId: A2_START, pos: { ...SCENES[A2_START].start }, battle: null, screen: 'explore' }
              return { ...s, opened, screen: 'world' }
            })
          }
        />
      )
      break
  }

  // B1: las escenas de recuerdo se ven con el filtro de recuerdo (exploración y combate)
  if ((state.screen === 'explore' || state.screen === 'battle') && isMemoryScene(state.sceneId)) {
    screen = (
      <MemoryFrame
        entering={state.memory?.phase === 'in'}
        onEntered={() => update((s) => (s.memory?.phase === 'in' ? { ...s, memory: { ...s.memory, phase: undefined } } : s))}
      >
        {screen}
      </MemoryFrame>
    )
  }

  // B2: las escenas de Ventana se ven con el filtro azul (exploración y combate)
  if ((state.screen === 'explore' || state.screen === 'battle') && isB2WindowScene(state.sceneId)) {
    screen = (
      <WindowFrame
        year={state.b2Window?.year ?? 2061}
        entering={state.b2Window?.phase === 'in'}
        onEntered={() => update((s) => (s.b2Window?.phase === 'in' ? { ...s, b2Window: { ...s.b2Window, phase: undefined } } : s))}
      >
        {screen}
      </WindowFrame>
    )
  }

  return (
    <main className="relative h-full w-full overflow-hidden">
      <WordProvider state={state} update={update}>
        {screen}
      </WordProvider>
      <MemoryTransitions state={state} update={update} />
      <TeacherPanel state={state} update={update} />
      <ReportButton state={state} />
      {toast.length > 0 && (
        <div className="pointer-events-none absolute inset-x-0 top-3 z-50 flex justify-center px-3" role="status">
          <div className="anim-fade-in max-w-sm rounded-2xl border-2 border-gold bg-panel px-4 py-2 shadow-lg">
            {(['logro', 'fichas'] as const).map((k) => {
              const items = toast.filter((t) => t.kind === k)
              if (!items.length) return null
              return (
                <div key={k}>
                  <p className="font-display text-[15px] text-gold">{k === 'logro' ? '★ ¡Logro desbloqueado!' : '🗂 Fichas nuevas'}</p>
                  {items.slice(0, 3).map((t) => <p key={t.text} className="text-sm text-paper/85">{t.text}</p>)}
                  {items.length > 3 && <p className="text-xs text-paper/60">y {items.length - 3} más</p>}
                </div>
              )
            })}
          </div>
        </div>
      )}
      {flash > 0 && state.screen === 'explore' && (
        <div key={flash} className="anim-wipe pointer-events-none absolute inset-0 z-50 bg-paper" />
      )}
    </main>
  )
}

import { useState } from 'react'
import type { GameState } from '../game/types'
import type { ArcadeEntry, LooseGame } from '../game/arcade'
import { NPCS } from '../data/npcs'
import { interestFriend } from '../data/friends'
import { fillNames } from '../data/diary'
import { fillDeep } from '../game/gender'
import { heroLook } from '../game/helpers'
import { isB2WindowScene } from '../game/b2Window'
import { VocabActivity } from './Activities'
import { SPORTS_VOCAB } from '../data/activities'
import { WhereIsIt } from './WhereIsIt'
import { PickGame } from './PickGame'
import { CoachSays } from './CoachSays'
import { Directions } from './Directions'
import { CafeOrder } from './CafeOrder'
import { GuessAnimal } from './GuessAnimal'
import { WhichDog } from './WhichDog'
import { Reporter } from './Reporter'
import { WhatIf } from './WhatIf'
import { MusicChallenge } from './MusicChallenge'
import { AnimalPens } from './AnimalPens'
import { Planner } from './Planner'
import { Attendance } from './Attendance'
import { SoundSacks } from './SoundSacks'
import { Predict } from './Predict'
import { Speech } from './Speech'
import { BrokenClocks } from './BrokenClocks'
import { OneMoreRound } from './OneMoreRound'
import { PartyPlan } from './PartyPlan'
import { TourPlan } from './TourPlan'
import { LessonPlan } from './LessonPlan'
import { Timeline } from './Timeline'
import { SequenceMaster } from './SequenceMaster'
import { FixRadio } from './FixRadio'
import { CommandPuzzle } from './CommandPuzzle'
import { Unheard } from './Unheard'
import { Inscriptions } from './Inscriptions'
import { MemoryChest } from './MemoryChest'
import { LostLuggage } from './LostLuggage'
import { EnoughForEveryone } from './EnoughForEveryone'
import { FittingRoom } from './FittingRoom'
import { TextOnly } from './TextOnly'
import { FinePrint } from './FinePrint'
import { FactCheck } from './FactCheck'
import { RouteChallenge } from './RouteChallenge'
import { FuturePlanner } from './FuturePlanner'
import { MagicBook } from './MagicBook'
import { DebateTalk } from './DebateTalk'
import { Reconstruct } from './Reconstruct'
import { Mystery } from './Mystery'
import { VerbBook } from './VerbBook'

/** Juegos sueltos de la escuela y la ciudad (no son tareas) */
function LooseArcadeGame({ game, state, onClose }: { game: LooseGame; state: GameState; onClose: () => void }) {
  // Sin escudos, para que el repaso no diga que ya se tiene el máximo
  const practice = { ...state, items: { ...state.items, shield: 0 } }
  switch (game) {
    case 'where': return <WhereIsIt onClose={onClose} />
    case 'whose':
    case 'many':
    case 'these':
    case 'ing':
    case 'have': return <PickGame game={game} onClose={onClose} />
    case 'coach': return <CoachSays look={heroLook(state)} onClose={onClose} />
    case 'sports': return <VocabActivity state={practice} words={SPORTS_VOCAB} place="Patio · Coach Mike" title="Palabras de deportes" rewardText="Repaso completado." onClose={onClose} />
    case 'library': return <VocabActivity state={practice} rewardText="Repaso completado." onClose={onClose} />
    case 'directions': return <Directions onClose={onClose} />
    case 'cafe': return <CafeOrder name={state.hero.name} onClose={onClose} />
  }
}

/**
 * Repite un minijuego de la historia desde la Sala de juegos.
 * No toca la partida: sin premios, sin quitar vida y sin marcar nada (update no hace nada).
 */
export function ArcadeGame({ entry, state, onClose }: { entry: ArcadeEntry; state: GameState; onClose: () => void }) {
  if (entry.loose) return <LooseArcadeGame game={entry.loose} state={state} onClose={onClose} />
  return <TaskArcadeGame entry={entry} state={state} onClose={onClose} />
}

function TaskArcadeGame({ entry, state, onClose }: { entry: Extract<ArcadeEntry, { task: object }>; state: GameState; onClose: () => void }) {
  const fill = (t: string) => fillNames(t, state.hero.name, state.interest.name, state.hero.gender, state.interest.gender)
  const fillAll = <T,>(v: T) => fillDeep(v, state)
  const npcOf = (id: string) => {
    const n = NPCS[id]
    if (!n?.interest) return n
    const f = interestFriend(state.interest)
    return { ...n, name: f.name, look: f.look }
  }
  // Vida de mentira para One More Round!: la de la partida no cambia
  const [hp, setHp] = useState(state.maxHp)
  const t = fillAll(entry.task)
  const who = npcOf(t.npc ?? entry.id)
  const done = () => onClose()
  const noUpdate = () => {}

  switch (t.activity) {
    case 'guess': return <GuessAnimal onClose={done} />
    case 'whichdog': return <WhichDog rounds={t.whichdog!} onClose={done} />
    case 'reporter': return <Reporter {...fillAll(t.reporter!)} names={{ leo: 'Leo', maya: 'Maya', special: npcOf('b1-14-special').name }} onClose={done} />
    case 'whatif': return <WhatIf {...t.whatif!} onClose={done} />
    case 'music': return <MusicChallenge {...t.music!} onClose={done} />
    case 'pens': return <AnimalPens onClose={done} />
    case 'planner': return <Planner onClose={done} />
    case 'attendance': return <Attendance onClose={done} />
    case 'sounds': return <SoundSacks onClose={done} />
    case 'predict': return <Predict content={t.predict} onClose={done} />
    case 'speech': return <Speech onClose={done} />
    case 'clocks': return <BrokenClocks onClose={done} />
    case 'round': return <OneMoreRound name={who.name} look={who.look} items={t.round!.items} lines={t.round!.lines} visual={t.round!.visual} hp={hp} maxHp={state.maxHp} onHurt={() => setHp((n) => Math.max(1, n - 1))} onClose={done} />
    case 'party60': return <PartyPlan content={t.party} onClose={done} />
    case 'tour': return <TourPlan onClose={done} />
    case 'plan': return <LessonPlan onClose={done} />
    case 'timeline': return <Timeline onClose={done} />
    case 'sequence': {
      const s = t.sequence!
      const r = s.race
      const race = r && { runners: r.runners, legs: r.legs, rival: r.rival, start: r.startBy?.find((b) => state.opened.includes(b.flag))?.position ?? r.start }
      return <SequenceMaster title={s.title} intro={s.intro} steps={s.steps} hint={s.hint} race={race} onClose={done} />
    }
    case 'fixradio': return <FixRadio name={who.name} look={who.look} title={t.fixradio!.title} intro={t.fixradio!.intro} steps={t.fixradio!.steps} onClose={done} />
    case 'command': {
      const c = t.command!
      if (c.mode === 'text') return isB2WindowScene(entry.sceneId) ? <Unheard place={who.name} room={c} onClose={done} /> : <CommandPuzzle mode="text" name={who.name} look={who.look} room={c} onClose={done} />
      return <CommandPuzzle name={who.name} look={who.look} title={c.title} intro={c.intro} verbs={c.verbs} objects={c.objects} steps={c.steps} scene={c.scene} finish={c.finish} onClose={done} />
    }
    case 'inscriptions': {
      const r = t.inscriptions!
      return <Inscriptions title={r.title} intro={r.intro} scene={r.scene} plates={r.plates} finish={r.finish} onClose={done} />
    }
    case 'memory': return <MemoryChest name={who.name} look={who.look} title={t.memory!.title} intro={t.memory!.intro} pairs={t.memory!.pairs} onClose={done} />
    case 'luggage': return <LostLuggage content={fillAll(t.luggage)} onClose={done} />
    case 'enough': return <EnoughForEveryone friend={state.interest.name} onClose={done} />
    case 'fitting': return <FittingRoom friend={state.interest.name} onClose={done} />
    case 'textonly': return <TextOnly content={t.textOnly!} before={t.steps.map((st) => ({ text: fill(st.text), es: fill(st.es) }))} onClose={done} />
    case 'fineprint': return <FinePrint name={who.name} look={who.look} {...t.fineprint!} onClose={done} />
    case 'factcheck': return <FactCheck {...t.factcheck!} onClose={done} />
    case 'route': return <RouteChallenge name={who.name} content={t.route} onClose={done} />
    case 'futureplan': return <FuturePlanner name={who.name} content={t.planner} onClose={done} />
    case 'book': return <MagicBook name={who.name} onClose={done} />
    case 'debate': return <DebateTalk name={t.debate!.name ?? who.name} look={entry.id === 'b2-03-adult' ? heroLook(state) : who.look} title={t.debate!.title} turns={fillAll(t.debate!.turns)} endings={fillAll(t.debate!.endings)} ask={t.debate!.ask} onClose={done} />
    case 'reconstruct': return <Reconstruct title={t.reconstruct!.title} intro={t.reconstruct!.intro} items={t.reconstruct!.items} onClose={done} />
    case 'mystery': return <Mystery onClose={done} />
    case 'verbs': return <VerbBook state={state} update={noUpdate} onClose={done} />
    case 'vocab': return <VocabActivity state={{ ...state, items: { ...state.items, shield: 0 } }} words={t.vocab!.words} place={t.vocab!.place} title={t.vocab!.title} rewardText="Repaso completado." onClose={done} />
    default: return null
  }
}

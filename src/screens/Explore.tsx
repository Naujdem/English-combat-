import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { isB2Unlocked } from '../data/b2World'
import type { DialogLine, Entity, GameState } from '../game/types'
import type { Update } from '../game/store'
import { SCENES, bossDoorOpen, friendById, heroLook } from '../game/helpers'
import { OUTFITS } from '../data/school'
import { ENEMIES } from '../data/enemies'
import { LESSONS } from '../data/lessons'
import { Lesson } from '../components/Lesson'
import type { LessonStep, TopicId } from '../game/types'
import { applyCasual, completeStory, FRIEND_REWARDS, talkTo } from '../game/social'
import { ReadingActivity, Timetable, VocabActivity } from '../components/Activities'
import { nextSession, SESSIONS, sessionFor } from '../data/schedule'
import { SPORTS_VOCAB } from '../data/activities'
import { Chest, FLOOR, T, Tile, VOCAB, walkable } from '../components/Tiles'
import { SpriteBody } from '../components/Sprite'
import { DPad } from '../components/DPad'
import { Joystick } from '../components/Joystick'
import { useDesktop } from '../game/device'
import { SpeakButton } from '../components/SpeakButton'
import { ConversationView } from '../components/Conversation'
import { FriendsPanel } from '../components/FriendsPanel'
import { Notebook } from '../components/Notebook'
import { LostAsk } from '../components/LostAsk'
import { LOST_INTRO, LOST_ITEMS } from '../data/lostFound'
import { NPCS } from '../data/npcs'
import { ALL_DIARY as DIARY, fillNames, unlockedPages } from '../data/diary'
import { fillDeep } from '../game/gender'
import { Diary } from '../components/Diary'
import { FRIENDS, interestFriend } from '../data/friends'
import { OneMoreRound } from '../components/OneMoreRound'
import { Practice } from '../components/Practice'
import { Registration } from '../components/Registration'
import { WhereIsIt } from '../components/WhereIsIt'
import { PickGame } from '../components/PickGame'
import { sfx } from '../game/sfx'
import { Tappable } from '../components/Words'
import { CoachSays } from '../components/CoachSays'
import { Directions } from '../components/Directions'
import { CafeOrder } from '../components/CafeOrder'
import { MiniTalk } from '../components/MiniTalk'
import { FragmentJoin } from '../components/FragmentJoin'
import { SpriteL } from '../components/SpriteL'
import { BlurFace, BlurFaceIcon } from '../components/BlurFace'
import { exitMemory, isMemoryScene } from '../game/memory'
import { isB2WindowScene } from '../game/b2Window'
import { Unheard } from '../components/Unheard'
import { B2_03_CLOSE, B2_03_EXITED, B2_03_SCHOOL_ID, B2_LEO_ADULT_LOOK } from '../data/b2Frozen'
import { WindowExit } from '../components/WindowFrame'
import { B2_06_CLOSE, B2_06_EXITED, B2_06_LAB_ID } from '../data/b2Lab'
import { B2_08_CLOSE, B2_08_EXITED, B2_08_VOCALIS_ID } from '../data/b2Pitch'
import { B2_10_CLOSE, B2_10_EXITED, B2_10_SCHOOL_ID } from '../data/b2Card'
import { B2_12_CLOSE, B2_12_EXITED, B2_12_ROOM_ID } from '../data/b2Countdown'
import { B2_13_CLOSE, B2_13_EXITED, B2_13_SCHOOL_ID } from '../data/b2Fire'
import { MemoriesTab } from '../components/MemoriesTab'
import { Inscriptions } from '../components/Inscriptions'
import { B1_DEMO_TABLET } from '../data/b1TabletDemo'
import { B1_01_FRIEND, B1_LEO_PHONE } from '../data/b1Accident'
import { B1_02_CLOSE, B1_02_FRAGMENTS, B1_02_LANDED, B1_02_LUMEN_ID, b1PlaneLines } from '../data/b1NewCity'
import { CallForHelp, TheAccident } from '../components/CallForHelp'
import { MemoryScript } from '../components/MemoryScript'
import { NotebookIcon } from '../components/LNotebook'
import { B1_03_NOTEBOOK, B1_03_PHONE } from '../data/b1Words'
import { B1_05_BOX, B1_05_BOXES, B1_05_ENVELOPE, B1_05_NOTEBOOK, B1_05_PAPERS } from '../data/b1Flat'
import { B1_04_CLOSE, B1_04_FRAGMENTS, B1_04_FRIEND, B1_04_MAYA, B1_04_MAYA_BANK, B1_04_MAYA_LOBBY, B1_04_MOSCU, B1_04_RESIDENCE_ID, B1_04_RICARDO } from '../data/b1Residence'
import { B2_01_SPECIAL_CHAT, B2_04_LEO_CHAT, B2_09_MAYA_CHAT } from '../data/friends'
import { B2_11_BOSS, B2_11_CLOSE, B2_11_FRAGMENTS, B2_11_FRIEND_LEO, B2_11_FRIEND_MAYA, B2_11_FRIEND_SPECIAL, B2_11_HERALD_ID, B2_11_LEO, B2_11_LEO_CHAT, B2_11_MAYA, B2_11_MAYA_CHAT, B2_11_SPECIAL, B2_11_SPECIAL_CHAT, B2_FIFTH_SEGMENT } from '../data/b2WhoIsG'
import { B2_07_CLOSE, B2_07_FRAGMENTS, B2_07_OLDTOWN_ID, B2_THIRD_SEGMENT } from '../data/b2OldBuilding'
import { B2_09_BOSS, B2_09_CLOSE, B2_09_FRAGMENTS, B2_09_FRIEND, B2_09_GALLERY_ID, B2_09_MAYA, B2_FOURTH_SEGMENT } from '../data/b2Gallery'
import { B2_05_CLOSE, B2_05_FRAGMENTS, B2_05_PORT_ID, B2_SECOND_SEGMENT } from '../data/b2VoiceBlackouts'
import { B2_04_BOSS, B2_04_CLOSE, B2_04_FRAGMENTS, B2_04_FRIEND, B2_04_HALF_SEGMENT, B2_04_LEO, B2_04_RESIDENCE_ID } from '../data/b2FakeProfile'
import { B2_01_BOSS, B2_01_FRIEND, B2_01_SPECIAL } from '../data/b2CatchingUp'
import { B2_02_CLOSE, B2_02_FRAGMENTS, B2_02_HERALD_ID, B2_FIRST_SEGMENT } from '../data/b2Herald'
import { B1_04_MAYA_CHAT, B1_06_LEO_CHAT, B1_08_SPECIAL_CHAT, B1_10_LEO_CHAT, B1_12_LEO_CHAT, B1_12_MAYA_CHAT, B1_12_SPECIAL_CHAT } from '../data/friends'
import { B1_12_GARDEN_MAYA, B1_12_LEO, B1_12_LEO_FRIEND, B1_12_LEO_LESSON, B1_12_MAYA_FRIEND, B1_12_MAYA_LESSON, B1_12_SPECIAL, B1_12_SPECIAL_FRIEND, B1_12_SPECIAL_LESSON } from '../data/b1HostGarden'
import { B1_12_CLOSE, B1_12_FRAGMENTS, B1_12_PLAZA_ID } from '../data/b1HostPlaza'
import { B1_10_CLOSE, B1_10_FRAGMENTS, B1_10_FRIEND, B1_10_LEO, B1_10_STAGE_ID } from '../data/b1Stage'
import { B1_08_CLOSE, B1_08_CONCOURSE_ID, B1_08_FRAGMENTS, B1_08_FRIEND, B1_08_SPECIAL_CHAT as B1_08_SPECIAL_CHAT_NPC } from '../data/b1Concourse'
import { B1_06_CLOSE, B1_06_FRAGMENTS, B1_06_FRIEND, B1_06_LEO, B1_06_OFFICE_ID } from '../data/b1EstebanOffice'
/** B1-04: quién acompaña la práctica guiada (si no, Leo) */
const PRACTICE_GUIDES = [B1_04_MAYA, B1_04_MAYA_BANK, B1_04_RICARDO]
import { B1_04_TOOLBOX } from '../data/b1Neighbours'
import { B1_06_BOARD, B1_06_DESK } from '../data/b1Shelter'
import { ToolboxIcon, ToolboxPortrait } from '../components/ToolboxIcon'
import { FinePrint } from '../components/FinePrint'
import { FactCheck } from '../components/FactCheck'
import { TextOnly } from '../components/TextOnly'
import { isB1Unlocked } from '../data/b1World'
import { B1_CALL, B1_PHONE } from '../data/b1Home'
import { B1_HOME_ID, B1_OPENING } from '../data/b1World'
import { NPC_TASKS, PARTY_ITEMS, taskOf } from '../data/tasks'
import { PartyAsk } from '../components/PartyAsk'
import { AnimalSprite, ANIMALS } from '../components/Animals'
import { GuessAnimal } from '../components/GuessAnimal'
import { WhichDog } from '../components/WhichDog'
import { MusicChallenge } from '../components/MusicChallenge'
import { WhatIf } from '../components/WhatIf'
import { Reporter } from '../components/Reporter'
import { B1Exam } from '../components/B1Exam'
import { B2_EXAM } from '../data/b2Exam'
import { ReviewWriter } from '../components/ReviewWriter'
import { ShelterDog } from '../components/ShelterDog'
import { B1_06_DOG_NPCS } from '../data/b1Kennels'
import { B1_07_DEVICE_ROOM, B1_07_NOTEBOOK, B1_07_TV } from '../data/b1Room'
import { B1_07_CRACK, B1_07_DEVICE, B1_07_ESCAPE_NPC } from '../data/b1Market'
import { AnimalPens } from '../components/AnimalPens'
import { Planner } from '../components/Planner'
import { Attendance } from '../components/Attendance'
import { SoundSacks } from '../components/SoundSacks'
import { VerbBook } from '../components/VerbBook'
import { Mystery } from '../components/Mystery'
import { Timeline } from '../components/Timeline'
import { SequenceMaster } from '../components/SequenceMaster'
import { Reconstruct } from '../components/Reconstruct'
import { FixRadio } from '../components/FixRadio'
import { CommandPuzzle } from '../components/CommandPuzzle'
import { MemoryChest } from '../components/MemoryChest'
import { LostLuggage } from '../components/LostLuggage'
import { RouteChallenge } from '../components/RouteChallenge'
import { MagicBook } from '../components/MagicBook'
import { DebateTalk } from '../components/DebateTalk'
import { LessonPlan } from '../components/LessonPlan'
import { TourPlan } from '../components/TourPlan'
import { FuturePlanner } from '../components/FuturePlanner'
import { EraExam } from '../components/EraExam'
import { PartyPlan } from '../components/PartyPlan'
import { Predict } from '../components/Predict'
import { Speech } from '../components/Speech'
import { BrokenClocks } from '../components/BrokenClocks'
import { FittingRoom } from '../components/FittingRoom'
import { EnoughForEveryone } from '../components/EnoughForEveryone'
import { SHOP, isShopOpen } from '../data/a2Market'
import { voiceOf, type Voice } from '../game/speech'
import { btn, btnGhost, Hearts, KeyIcon, Overlay, Panel } from '../components/ui'
import { ExploreTutorial, tutorialSeen } from '../components/ExploreTutorial'

const VIEW = 11

/**
 * En el celular el mapa usa todo el ancho y muestra más filas si el alto lo permite
 * (la cámara sigue al personaje). Se reserva espacio para la barra de arriba, los mensajes y los controles.
 */
function useViewRows(desktop: boolean) {
  const calc = () => {
    if (desktop || typeof window === 'undefined') return VIEW
    const w = Math.min(window.innerWidth, 448) - 24
    const tile = w / VIEW
    const free = window.innerHeight - 350
    return Math.max(8, Math.min(15, Math.floor(free / tile)))
  }
  const [n, setN] = useState(calc)
  useEffect(() => {
    const on = () => setN(calc())
    on()
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [desktop])
  return n
}

/** Quién habla en un mensaje 'Nombre: "..."', para leerlo con voz de hombre o de mujer */
function voiceFor(text: string, state: GameState): Voice {
  const m = /^([^:"]{2,40}): "/.exec(text)
  if (!m) return 'neutral'
  const name = m[1].trim()
  const npc = Object.values(NPCS).find((n) => n.name === name)
  if (npc) return voiceOf(npc.look)
  const enemy = Object.values(ENEMIES).find((e) => e.person === name)
  if (enemy) return voiceOf(enemy.look)
  if (name === state.interest.name) return state.interest.gender === 'female' ? 'female' : 'male'
  if (name === 'Maya') return 'female'
  return 'male'
}

/** sub = nota en español que siempre se ve · es = traducción de lo que se dice, se ve al tocar Traducir */
type Msg = { text: string; sub?: string; es?: string; tone?: 'info' | 'good' | 'warn'; say?: string }
type Talk = {
  friendId: string
  /** Índice del momento de historia, o null si es una charla casual */
  story: number | null
  lines: DialogLine[]
  title: string
  level?: string
  note?: string
  /** Charla especial de una misión */
  quest?: 'lostIntro' | 'b1-02-plane' | 'b1-04-maya' | 'b1-06-leo' | 'b1-08-special' | 'b1-10-leo' | 'b1-12-leo' | 'b1-12-maya' | 'b1-12-special' | 'b2-01-special' | 'b2-04-leo' | 'b2-09-maya' | 'b2-11-maya' | 'b2-11-leo' | 'b2-11-special'
}

/** Lo que pasa al terminar cada juego de PickGame */
const PICK_END = {
  whose: { flag: 'school-whose', who: 'Mr. Brown', line: 'Thank you! Now every thing is with its owner.', es: '¡Gracias! Ahora cada cosa está con su dueño.' },
  many: { flag: 'school-many', who: 'Ben', line: 'Good game! You are a great player!', es: '¡Buen juego! ¡Juegas muy bien!' },
  these: { flag: 'city-these', who: 'Olivia', line: 'Great job! That was perfect!', es: '¡Muy bien! ¡Eso estuvo perfecto!' },
  ing: { flag: 'barrio-ing', who: 'Lucy', line: 'Yay! You are learning fast!', es: '¡Bien! ¡Estás aprendiendo rápido!' },
  have: { flag: 'barrio-have', who: 'Emma', line: 'Well done! You have got it!', es: '¡Muy bien! ¡Lo entendiste!' },
}

export function Explore({ state, update, onBattle, onWorld }: { state: GameState; update: Update; onBattle: (enemyId: string) => void; onWorld: () => void }) {
  // Textos de las tareas con {name} / {iname}, y personajes con el nombre y el aspecto que eligió el jugador (la persona especial)
  const fill = (t: string) => fillNames(t, state.hero.name, state.interest.name, state.hero.gender, state.interest.gender)
  // Lo mismo para un dato completo (guion, charla…): también resuelve {h:…|…} y {i:…|…} (game/gender.ts)
  const fillAll = <T,>(v: T) => fillDeep(v, state)
  const npcOf = (id: string) => {
    const n = NPCS[id]
    if (!n?.interest) return n
    const f = interestFriend(state.interest)
    return { ...n, name: f.name, look: f.look }
  }
  const scene = SCENES[state.sceneId]
  /**
   * Quién guía la lección y la práctica de una tarea. En A1 y A2 es Leo (salvo Maya y Ricardo, B1-04).
   * En B1 es el personaje con el que hablas (cara borrosa en los recuerdos) o el Cuaderno de L; Leo solo si la tarea es suya.
   */
  const taskGuide = (taskId: string) => {
    const t = fillAll(NPC_TASKS[taskId])
    const id = t?.npc ?? taskId
    // B2 (Ventanas): guía lo que hay en el lugar (la pizarra, un cartel, un cuaderno)
    if (t?.placeGuide)
      return {
        name: t.placeGuide.name,
        look: FRIENDS.leo.look,
        voice: 'neutral' as const,
        quiet: true,
        place: true,
        icon: <span className="flex h-14 w-14 items-center justify-center rounded-md border-2 border-[#3fa9ff]/60 bg-[#0e1d30] text-2xl text-[#bfe2ff]" aria-hidden="true">{t.placeGuide.icon}</span>,
      }
    if (!t || (!taskId.startsWith('b1-') && !PRACTICE_GUIDES.includes(id))) return undefined
    if (t.notebookPage)
      return {
        name: 'Cuaderno de L',
        look: FRIENDS.leo.look,
        voice: 'neutral' as const,
        quiet: true,
        icon: <span className="flex h-14 w-14 items-center justify-center rounded-md border-2 border-[#8a6a40] bg-[#f4efe4] text-2xl text-[#3a2f25]" aria-hidden="true">✎</span>,
      }
    const n = npcOf(id)
    if (!n || /(^|-)leo(-|$)/.test(id) || n.name === 'Leo') return undefined
    return { name: n.name, look: n.look, voice: voiceOf(n.look), icon: isMemoryScene(scene.id) ? <BlurFaceIcon look={n.look} size={56} /> : undefined }
  }
  const [msg, setMsg] = useState<Msg | null>(null)
  const [talk, setTalk] = useState<Talk | null>(null)
  const [friendsOpen, setFriendsOpen] = useState(false)
  // Lección de Leo que se muestra antes de un combate con un tema nuevo
  // (o antes de una actividad que enseña un tema nuevo)
  const [lesson, setLesson] = useState<{ topics: TopicId[]; enemyId?: string; then?: 'where' | 'coach' | 'directions' | 'cafe'; task?: string; /** B1-07: pasos propios de la tarea (NpcTask.lessonSteps) */ steps?: LessonStep[] } | null>(null)
  // Tarea de un personaje (charla corta con elecciones), ver data/tasks.ts
  const [task, setTask] = useState<string | null>(null)
  // Práctica con charla previa (NpcTask.intro, B1-02 tienda): id de la tarea cuya charla ya se vio en esta visita
  const [introSeen, setIntroSeen] = useState<string | null>(null)
  /** B1-09-C: tarea de Inscriptions con práctica; al terminar las tablillas sigue la práctica (id de la tarea) */
  const [insDone, setInsDone] = useState<string | null>(null)
  /** B1-04: lo que se dice al terminar una tarea (outro), antes de su mensaje de recompensa */
  const [outro, setOutro] = useState<string | null>(null)
  // Al cerrar un escenario sin final de capítulo (A2), su página del diario se abre sola aquí, como en A1
  const [diary, setDiary] = useState(false)
  // Misión de la fiesta de Leo (barrio): lo que falta y a quién se le está preguntando
  const [party, setParty] = useState<{ id: string; name: string; voice: Voice } | null>(null)
  // La mesa de la fiesta se llena cuando ya está todo
  const partyReady = scene.id !== 'barrio' || state.opened.includes('party-ready')
  const partyMissing = useMemo(
    () => (scene.id === 'barrio' && state.opened.includes('party-started') && !state.opened.includes('party-ready') ? PARTY_ITEMS.filter((it) => !state.opened.includes(`party-${it.id}`)).map((it) => it.id) : []),
    [scene.id, state.opened],
  )
  const firstVisit = !state.seenLesson.includes(scene.id)
  const doorOpen = bossDoorOpen(state, scene)
  const hasBoss = scene.entities.some((e) => e.type === 'boss')
  const keys = state.keys[scene.id] ?? 0
  const [activity, setActivity] = useState<'vocab' | 'reading' | 'registration' | 'sports' | 'timetable' | 'where' | 'whose' | 'many' | 'these' | 'ing' | 'have' | 'coach' | 'directions' | 'cafe' | 'sorry' | null>(null)
  const boardNext = nextSession(state.opened, state.defeated)
  const npcTurn = useRef<Record<string, number>>({})
  // La traducción de lo que dicen los personajes se ve solo si se pide
  const [showEs, setShowEs] = useState(false)
  // Controles: flechas o joystick, a elección (se recuerda en este dispositivo)
  const desktop = useDesktop()
  const viewRowsMax = useViewRows(desktop)
  const [controls, setControls] = useState<'dpad' | 'joystick'>(() => {
    try {
      return localStorage.getItem('english-combat-controls') === 'joystick' ? 'joystick' : 'dpad'
    } catch {
      return 'dpad'
    }
  })
  const [notebook, setNotebook] = useState(false)
  // Preguntar "Is this your...?" mientras llevas un objeto perdido
  const [ask, setAsk] = useState<{ itemId: string; npcId: string; npcName: string } | null>(null)
  // Tutorial corto la primera vez que se explora (una sola vez por dispositivo)
  const [tutorial, setTutorial] = useState(() => !tutorialSeen())
  const lf = state.lostFound
  const lostOnMap = lf.started && scene.id === 'school' ? LOST_ITEMS.filter((it) => !lf.picked.includes(it.id)) : []
  const blocked = !!talk || friendsOpen || !!lesson || !!activity || notebook || !!ask || !!task || !!party

  // Sonido al conseguir algo (llave, objeto, recompensa)
  useEffect(() => {
    if (msg?.tone === 'good') sfx('item')
  }, [msg])

  // B1-02 · A New City: al empezar, la charla del avión con la persona especial (una sola vez; se guarda al aterrizar)
  useEffect(() => {
    if (scene.id !== B1_02_LUMEN_ID || state.opened.includes(B1_02_LANDED) || talk) return
    setTalk({ friendId: 'interest', story: null, lines: b1PlaneLines(state.interest), title: 'Charla casual', level: 'B1', quest: 'b1-02-plane' })
  }, [scene.id, state.opened, state.interest, talk])

  const rows = scene.map.length
  const cols = scene.map[0].length

  const alive = useMemo(
    () =>
      scene.entities.filter((e) => {
        // Los enemigos vencidos se quedan en el mapa como estudiantes normales
        if (e.type === 'chest') return !state.opened.includes(e.id)
        // Personajes que solo aparecen después de cierto momento de la historia
        if (e.type === 'npc' && NPCS[e.id]?.after && !state.opened.includes(NPCS[e.id].after!) && !state.defeated.includes(NPCS[e.id].after!)) return false
        // Personajes que se van en cierto momento (el mesero del café se convierte en el eco)
        // `until` también puede ser un enemigo ya vencido (B1-08: la persona especial de la lección se va al vencer a The Champion)
        if (e.type === 'npc' && NPCS[e.id]?.until && (state.opened.includes(NPCS[e.id].until!) || state.defeated.includes(NPCS[e.id].until!))) return false
        // `after` puede ser una tarea cumplida o un enemigo ya vencido (el desconocido de A2-13 sale tras The Silence)
        if (e.type === 'enemy' && e.after && !state.opened.includes(e.after) && !state.defeated.includes(e.after)) return false
        // La persona especial como amiga (charlas) aparece después de cierto momento
        if (e.type === 'interest' && e.after && !state.opened.includes(e.after)) return false
        // Los esbirros que vinieron del presente vuelven a su tiempo al ser vencidos
        if (e.type === 'enemy' && ENEMIES[e.id]?.echo && state.defeated.includes(e.id)) return false
        return true
      }).filter((e, _i, shown) =>
        // Un jefe vencido le deja su casilla a la persona que vuelve a ser ella misma en ese lugar (Oliver en B2-07,
        // Arturo en B2-09, Esteban en B1-06): si no, al chocar se hablaba con el jefe y la persona quedaba inalcanzable
        !(e.type === 'enemy' && state.defeated.includes(e.id) && shown.some((o) => o !== e && o.type === 'npc' && o.x === e.x && o.y === e.y)),
      ),
    [scene, state.defeated, state.opened],
  )

  // En la granja de 1996 el molino está quieto hasta resolver el misterio
  const windmillStill = scene.id === 'farm-past' && !state.opened.includes('past-mystery')
  const tiles = useMemo(
    () =>
      scene.map.flatMap((row, y) =>
        row.split('').map((c, x) => <Tile key={`${x}-${y}`} c={c} x={x} y={y} floor={FLOOR[scene.zoneAt(x, y)]} doorOpen={doorOpen} party={partyReady} still={windmillStill} />),
      ),
    [scene, doorOpen, partyReady, windmillStill],
  )

  /** Termina la tarea de un personaje: si se completó, se guarda su `done` y se muestra su recompensa */
  function finishTask(id: string, done: boolean, extra: string[] = [], bonusShield = false) {
    const t = fillAll(NPC_TASKS[id])
    setTask(null)
    setInsDone(null)
    if (!done || !t) return
    update((s) => ({
      ...s,
      opened: [...s.opened, ...[t.done, ...extra].filter((x, k, all) => !s.opened.includes(x) && all.indexOf(x) === k)],
      items: {
        ...s.items,
        shield: t.shield || bonusShield ? Math.min(2, s.items.shield + 1) : s.items.shield,
        ...(t.soup ? { soup: (s.items.soup ?? 0) + t.soup } : {}),
      },
      outfits: t.outfit && !s.outfits.includes(t.outfit) ? [...s.outfits, t.outfit] : s.outfits,
      hp: t.heal ? s.maxHp : s.hp,
      coins: t.coins ? (s.coins ?? 0) + t.coins : s.coins,
      ...(t.learn ? { seenLesson: [...s.seenLesson, ...t.learn.filter((x) => !s.seenLesson.includes(x))] } : {}),
      // B1: misiones sin jefe recuperan sus temas al cerrarse (y quedan disponibles en Repasar)
      ...(t.recover
        ? {
            recovered: [...s.recovered, ...t.recover.filter((x) => !s.recovered.includes(x))],
            seenLesson: [...s.seenLesson, ...t.recover.filter((x) => !s.seenLesson.includes(x))],
          }
        : {}),
    }))
    // B1: la tarea termina el recuerdo (fundido, despertar y diario: MemoryTransitions)
    if (t.exitMemory) {
      update((s) => exitMemory(s, t.exitMemory!, { close: t.closeMemory }))
      return
    }
    // B1-07: la tarea lleva a otra escena del mismo recuerdo (la Escape Room devuelve a L a su cuarto)
    if (t.goto) update((s) => ({ ...s, sceneId: t.goto!.sceneId, pos: { ...t.goto!.pos } }))
    if (t.outro) setOutro(id)
    else showReward(t)

    if (DIARY.some((c) => c.unlock === t.done) && !state.opened.includes(t.done)) setDiary(true)
  }

  function showReward(t: (typeof NPC_TASKS)[string]) {
    setMsg({ text: fill(t.reward.text), es: t.reward.es && fill(t.reward.es), sub: fill(t.reward.sub), say: t.reward.say && fill(t.reward.say), tone: 'good' })
  }

  /** Igual que en el mapa: al cerrar, el diario ya avisó de las páginas abiertas */
  function closeDiary() {
    setDiary(false)
    update((s) => {
      const add = [
        ...unlockedPages(s.opened).map((p) => `diary-notified-${p.version.id}`),
        ...DIARY.filter((c) => s.opened.includes(c.unlock)).map((c) => `diary-open-${c.id}`),
      ].filter((x) => !s.opened.includes(x))
      return add.length ? { ...s, opened: [...s.opened, ...add] } : s
    })
  }

  const interact = useCallback(
    (e: Entity) => {
      if (e.type === 'npc') {
        const npc = npcOf(e.id)
        // B2-11 · Who Is G?: los quintos momentos de amistad de B2, después de vencer a The Spoiler, en orden: Maya → Leo → la persona especial
        if (state.defeated.includes(B2_11_BOSS)) {
          const chat =
            e.id === B2_11_MAYA && !state.opened.includes(B2_11_FRIEND_MAYA)
              ? { c: B2_11_MAYA_CHAT, friendId: 'maya', quest: 'b2-11-maya' as const }
              : e.id === B2_11_LEO && state.opened.includes(B2_11_FRIEND_MAYA) && !state.opened.includes(B2_11_FRIEND_LEO)
                ? { c: B2_11_LEO_CHAT, friendId: 'leo', quest: 'b2-11-leo' as const }
                : e.id === B2_11_SPECIAL && state.opened.includes(B2_11_FRIEND_LEO) && !state.opened.includes(B2_11_FRIEND_SPECIAL)
                  ? { c: B2_11_SPECIAL_CHAT, friendId: 'interest', quest: 'b2-11-special' as const }
                  : null
          if (chat) {
            setMsg(null)
            setTalk({ friendId: chat.friendId, story: null, lines: [{ who: 'friend', text: chat.c.text, es: chat.c.es, options: chat.c.options }], title: 'Charla casual', level: 'B2', quest: chat.quest })
            return
          }
        }
        // B2-09 · The Gallery: la charla de amistad con Maya en el museo, después de vencer a The Curator (una sola vez; se guarda B2_09_FRIEND)
        if (e.id === B2_09_MAYA && state.defeated.includes(B2_09_BOSS) && !state.opened.includes(B2_09_FRIEND)) {
          setMsg(null)
          const c = B2_09_MAYA_CHAT
          setTalk({ friendId: 'maya', story: null, lines: [{ who: 'friend', text: c.text, es: c.es, options: c.options }], title: 'Charla casual', level: 'B2', quest: 'b2-09-maya' })
          return
        }
        // B2-04 · Fake Profile: la charla de amistad con Leo en el vestíbulo, después de vencer a The Catfish (una sola vez; se guarda B2_04_FRIEND)
        if (e.id === B2_04_LEO && state.defeated.includes(B2_04_BOSS) && !state.opened.includes(B2_04_FRIEND)) {
          setMsg(null)
          const c = B2_04_LEO_CHAT
          setTalk({ friendId: 'leo', story: null, lines: [{ who: 'friend', text: c.text, es: c.es, options: c.options }], title: 'Charla casual', level: 'B2', quest: 'b2-04-leo' })
          return
        }
        // B2-01 · Catching Up: la charla de amistad con la persona especial, después de vencer al eco (una sola vez; se guarda B2_01_FRIEND)
        if (e.id === B2_01_SPECIAL && state.defeated.includes(B2_01_BOSS) && !state.opened.includes(B2_01_FRIEND)) {
          setMsg(null)
          const c = B2_01_SPECIAL_CHAT
          setTalk({ friendId: 'interest', story: null, lines: [{ who: 'friend', text: c.text, es: c.es, options: c.options }], title: 'Charla casual', level: 'B2', quest: 'b2-01-special' })
          return
        }
        // B1-04 · House Rules: la charla de amistad con Maya en el vestíbulo (una sola vez; se guarda B1_04_FRIEND)
        if (e.id === B1_04_MAYA_LOBBY && !state.opened.includes(B1_04_FRIEND)) {
          setMsg(null)
          const c = B1_04_MAYA_CHAT
          setTalk({ friendId: 'maya', story: null, lines: [{ who: 'friend', text: c.text, es: c.es, options: c.options }], title: 'Charla casual', level: 'B1', quest: 'b1-04-maya' })
          return
        }
        // B1-06 · First Job: la charla de amistad con Leo en la oficina (una sola vez; se guarda B1_06_FRIEND)
        if (e.id === B1_06_LEO && !state.opened.includes(B1_06_FRIEND)) {
          setMsg(null)
          const c = B1_06_LEO_CHAT
          setTalk({ friendId: 'leo', story: null, lines: [{ who: 'friend', text: c.text, es: c.es, options: c.options }], title: 'Charla casual', level: 'B1', quest: 'b1-06-leo' })
          return
        }
        // B1-10 · Festival Night: la charla de amistad con Leo en el escenario (una sola vez; se guarda B1_10_FRIEND)
        if (e.id === B1_10_LEO && !state.opened.includes(B1_10_FRIEND)) {
          setMsg(null)
          const c = B1_10_LEO_CHAT
          setTalk({ friendId: 'leo', story: null, lines: [{ who: 'friend', text: c.text, es: c.es, options: c.options }], title: 'Charla casual', level: 'B1', quest: 'b1-10-leo' })
          return
        }
        // B1-08 · Game Day: la charla de amistad con la persona especial en el pasillo (una sola vez; se guarda B1_08_FRIEND)
        if (e.id === B1_08_SPECIAL_CHAT_NPC && !state.opened.includes(B1_08_FRIEND)) {
          setMsg(null)
          const c = B1_08_SPECIAL_CHAT
          setTalk({ friendId: 'interest', story: null, lines: [{ who: 'friend', text: c.text, es: c.es, options: c.options }], title: 'Charla casual', level: 'B1', quest: 'b1-08-special' })
          return
        }
        // B1-12 · Old Friends (jardín): la persona especial solo cuando las charlas de Leo y de Maya están hechas
        if (e.id === B1_12_SPECIAL && !(state.opened.includes(B1_12_LEO_FRIEND) && state.opened.includes(B1_12_MAYA_FRIEND))) {
          setMsg({ text: 'Talk to your friends first.', sub: 'Primero habla con tus amigos.', tone: 'warn' })
          return
        }
        // B1-12: la charla de amistad de cada amigo, una sola vez, después de su lección (se guarda b1-12-X-friend)
        {
          const b12 = e.id === B1_12_LEO ? { lesson: B1_12_LEO_LESSON, friend: B1_12_LEO_FRIEND, chat: B1_12_LEO_CHAT, friendId: 'leo', quest: 'b1-12-leo' as const } : e.id === B1_12_GARDEN_MAYA ? { lesson: B1_12_MAYA_LESSON, friend: B1_12_MAYA_FRIEND, chat: B1_12_MAYA_CHAT, friendId: 'maya', quest: 'b1-12-maya' as const } : e.id === B1_12_SPECIAL ? { lesson: B1_12_SPECIAL_LESSON, friend: B1_12_SPECIAL_FRIEND, chat: B1_12_SPECIAL_CHAT, friendId: 'interest', quest: 'b1-12-special' as const } : null
          if (b12 && state.opened.includes(b12.lesson) && !state.opened.includes(b12.friend)) {
            setMsg(null)
            const c = b12.chat
            setTalk({ friendId: b12.friendId, story: null, lines: [{ who: 'friend', text: c.text, es: c.es, options: c.options }], title: 'Charla casual', level: 'B1', quest: b12.quest })
            return
          }
        }
        const pend = taskOf(e.id, [...state.opened, ...state.defeated])
        if (pend && !pend.blocked) {
          const t = pend.task
          setMsg(null)
          if (t.lessonSteps?.length) setLesson({ topics: [], task: pend.id, steps: t.lessonSteps })
          else if (t.lesson && !state.seenLesson.includes(t.lesson)) setLesson({ topics: [t.lesson], task: pend.id })
          else setTask(pend.id)
          return
        }
        if (partyMissing.length && e.id !== 'joe') {
          setMsg(null)
          setParty({ id: e.id, name: npc.name, voice: voiceOf(npc.look) })
          return
        }
        // Lucy en el parque: presente con y sin -ing (antes de su juego de palabras de después de la fiesta)
        if (e.id === 'lucy' && !state.opened.includes('barrio-ing')) {
          setMsg(null)
          setActivity('ing')
          return
        }
        // Emma en su casa: have got frente a have
        if (e.id === 'emma' && !state.opened.includes('barrio-have')) {
          setMsg(null)
          setActivity('have')
          return
        }
        if (pend?.blocked && pend.task.requires?.text) {
          const req = pend.task.requires
          setMsg({ text: fill(req.text), es: fill(req.es), sub: fill(req.sub), tone: 'warn' })
          return
        }
        if (e.id === 'secretary' && !state.opened.includes('school-registration')) {
          setMsg(null)
          setActivity('registration')
        } else if (e.id === 'ana' && !state.opened.includes('school-supplies')) {
          // Ana ayuda a encontrar los útiles: preposiciones de lugar
          setMsg(null)
          if (!state.seenLesson.includes('prepositions')) setLesson({ topics: ['prepositions'], then: 'where' })
          else setActivity('where')
        } else if (e.id === 'librarian' && scene.id === 'school' && !state.opened.includes('school-whose')) {
          // Mr. Brown y los objetos olvidados: el posesivo con 's (Leo's bag)
          setMsg(null)
          setActivity('whose')
        } else if (e.id === 'ben' && scene.id === 'school' && !state.opened.includes('school-many')) {
          // Ben y sus cosas: this + is / these + are
          setMsg(null)
          setActivity('many')
        } else if (e.id === 'olivia' && !state.opened.includes('city-these')) {
          // Olivia y su tienda: this / that / these / those
          setMsg(null)
          setActivity('these')
        } else if (e.id === 'rosa' && !state.opened.includes('city-map')) {
          // La oficial Rosa: there is / there are y direcciones
          setMsg(null)
          if (!state.seenLesson.includes('there-is')) setLesson({ topics: ['there-is'], then: 'directions' })
          else setActivity('directions')
        } else if (e.id === 'lily' && !state.opened.includes('city-coffee')) {
          // Lily, la cajera del café: pedir con Can I have...?
          setMsg(null)
          if (!state.seenLesson.includes('ordering')) setLesson({ topics: ['ordering'], then: 'cafe' })
          else setActivity('cafe')
        } else if (e.id === 'mia' && !state.opened.includes('city-sorry')) {
          // Mia choca contigo: pedir disculpas y responder
          setMsg(null)
          setActivity('sorry')
        } else if (e.id === 'coach') {
          setMsg(null)
          // La primera vez, el entrenador da órdenes (imperativos) antes del repaso de deportes
          if (!state.opened.includes('school-commands')) {
            if (!state.seenLesson.includes('imperatives')) setLesson({ topics: ['imperatives'], then: 'coach' })
            else setActivity('coach')
          } else setActivity('sports')
        } else if (npc.lines) {
          // Los estudiantes de ambiente dicen una frase distinta cada vez
          const k = npcTurn.current[e.id] ?? 0
          npcTurn.current[e.id] = k + 1
          const line = fillAll(npc.lines[k % npc.lines.length])
          setMsg({ text: `${npc.name}: "${line.text}"`, es: line.es, say: line.text })
        } else if (npc.doneLine) {
          setMsg({ text: `${npc.name}: "${fill(npc.doneLine.text)}"`, es: fill(npc.doneLine.es), say: fill(npc.doneLine.text) })
        }
        return
      }
      // Si llevas un objeto perdido, le preguntas a quien sea si es suyo
      const talkable = e.type === 'friend' || e.type === 'interest' || ((e.type === 'enemy' || e.type === 'boss') && state.defeated.includes(e.id))
      if (lf.carrying && talkable && scene.id === 'school') {
        const npcId = e.type === 'friend' ? e.id : e.type === 'interest' ? 'interest' : e.id
        const npcName = e.type === 'friend' || e.type === 'interest' ? friendById(state, npcId)!.name : ENEMIES[e.id].person
        setMsg(null)
        setAsk({ itemId: lf.carrying, npcId, npcName })
        return
      }
      // Preparando la fiesta de Leo: a cualquiera se le puede preguntar "Have you got...?"
      if (talkable && partyMissing.length) {
        const pid = e.type === 'friend' ? e.id : e.type === 'interest' ? 'interest' : e.id
        const f = e.type === 'friend' || e.type === 'interest' ? friendById(state, pid)! : null
        const name = f ? f.name : ENEMIES[pid].person
        setMsg(null)
        setParty({ id: pid, name, voice: f ? voiceOf(f.look) : voiceOf(ENEMIES[pid].look) })
        return
      }
      if ((e.type === 'enemy' || e.type === 'boss') && state.defeated.includes(e.id)) {
        const def = ENEMIES[e.id]
        setMsg({ text: `${def.person}: "${def.freed.text}"`, es: def.freed.es, say: def.freed.text })
        return
      }
      // El profesor Grimm no pelea si te falta el silbato o el uniforme
      if (e.type === 'boss') {
        const missing = scene.requirements.filter((r) => !state.opened.includes(r.id))
        if (missing.length > 0) {
          const first = missing[0]
          setMsg({
            text: `${ENEMIES[e.id].person}: "${first.line.text}"`,
            es: first.line.es,
            sub: `Te falta: ${missing.map((m) => m.name).join(', ')}.`,
            tone: 'warn',
            say: first.line.text,
          })
          return
        }
      }
      // Cada esbirro pide la tiza de su sesión del horario para aceptar el combate
      if (e.type === 'enemy') {
        const ses = sessionFor(e.id)
        if (ses && !state.opened.includes(ses.id)) {
          const person = ENEMIES[e.id].person
          setMsg({
            text: `${person}: "You need a piece of chalk to challenge me! Read the class schedule on the board."`,
            sub: `¡Necesitas una tiza para retarme! Lee el horario de ${ses.subjectEs.toLowerCase()} en la pizarra del aula.`,
            tone: 'warn',
            say: 'You need a piece of chalk to challenge me! Read the class schedule on the board.',
          })
          return
        }
      }
      if (e.type === 'enemy' || e.type === 'boss') {
        setMsg(null)
        const unseen = ENEMIES[e.id].topics.filter((t) => !state.seenLesson.includes(t) && LESSONS[t])
        if (unseen.length) setLesson({ topics: unseen, enemyId: e.id })
        else onBattle(e.id)
        return
      }
      if (e.type === 'animal') {
        const a = ANIMALS[e.kind]
        setMsg({ text: `${a.en[0].toUpperCase()}${a.en.slice(1)}: "${a.sound}"`, sub: `${a.en} = ${a.es} · plural: ${a.plural}`, say: a.en })
        return
      }
      if (e.type === 'chest') {
        const outfit = OUTFITS[e.outfit]
        update((s) => ({
          ...s,
          opened: [...s.opened, e.id],
          outfits: s.outfits.includes(e.outfit) ? s.outfits : [...s.outfits, e.outfit],
          outfit: e.outfit,
        }))
        setMsg({ text: `Abriste un cofre: ${outfit.name}.`, sub: 'Ya la llevas puesta. Puedes cambiarla en Mochila › Atuendos.', tone: 'good' })
        return
      }
      const id = e.type === 'friend' ? e.id : 'interest'
      const friend = friendById(state, id)
      if (!friend) return
      // Después de conocerla, Maya pide ayuda con los objetos perdidos
      if (id === 'maya' && scene.id === 'school' && !lf.started && (state.talks.maya ?? 0) >= 1) {
        if (!(id in state.friendship)) update((s) => ({ ...s, friendship: { ...s.friendship, [id]: 0 } }))
        setMsg(null)
        setTalk({ friendId: id, story: null, lines: LOST_INTRO, title: 'Misión: objetos perdidos', quest: 'lostIntro' })
        return
      }
      const res = talkTo(state, friend)
      if (!(id in state.friendship)) update((s) => ({ ...s, friendship: { ...s.friendship, [id]: 0 } }))
      setMsg(null)
      if (res.kind === 'story') {
        setTalk({ friendId: id, story: res.index, lines: res.conv.lines, title: res.conv.title, level: res.conv.level })
      } else if (res.kind === 'casual') {
        setTalk({
          friendId: id,
          story: null,
          lines: [{ who: 'friend', text: res.chat.text, es: res.chat.es, options: res.chat.options }],
          title: 'Charla casual',
          note: res.note,
        })
      } else {
        setMsg({ text: res.line, sub: res.note, tone: res.note ? 'warn' : 'info' })
      }
    },
    [lf.carrying, onBattle, state, update, partyMissing],
  )

  /** ¿El jugador quedó encerrado en un rincón pequeño, sin salida, por personajes o enemigos vencidos? */
  const trappedAt = useCallback(
    (x0: number, y0: number) => {
      const busy = new Set(alive.map((e) => `${e.x},${e.y}`))
      const flood = (withEntities: boolean) => {
        const seen = new Set([`${x0},${y0}`])
        const q: [number, number][] = [[x0, y0]]
        let exit = false
        while (q.length) {
          const [x, y] = q.shift()!
          for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
            const nx = x + dx
            const ny = y + dy
            const k = `${nx},${ny}`
            if (seen.has(k) || ny < 0 || nx < 0 || ny >= rows || nx >= cols) continue
            if (withEntities && busy.has(k)) continue
            if (scene.linkAt?.(nx, ny, state) ?? scene.links?.[k]) { exit = true; continue }
            if (!walkable(scene.map[ny][nx], doorOpen)) continue
            seen.add(k)
            q.push([nx, ny])
          }
        }
        return { size: seen.size, exit }
      }
      const now = flood(true)
      if (now.exit || now.size > 6) return false
      return flood(false).size > now.size * 2
    },
    [alive, cols, doorOpen, rows, scene, state],
  )

  const move = useCallback(
    (dx: number, dy: number) => {
      if (blocked) return
      const nx = state.pos.x + dx
      const ny = state.pos.y + dy
      const facing = dx < 0 ? 'left' : dx > 0 ? 'right' : state.facing
      if (ny < 0 || nx < 0 || ny >= rows || nx >= cols) return
      const item = lostOnMap.find((it) => it.x === nx && it.y === ny)
      if (item) {
        if (lf.carrying) {
          const holding = LOST_ITEMS.find((it) => it.id === lf.carrying)!
          setMsg({ text: `Ya llevas ${holding.es}.`, sub: 'Devuélvela a su dueño antes de recoger otra cosa.', tone: 'warn' })
          return
        }
        update((s) => ({ ...s, lostFound: { ...s.lostFound, carrying: item.id, picked: [...s.lostFound.picked, item.id] } }))
        const q = item.whose ? `Whose ${item.en} is this?` : `Is this your ${item.en}?`
        setMsg({ text: `Encontraste ${item.es}. ¿De quién será?`, sub: `Pregúntale a la gente: "${q}"`, tone: 'good', say: q })
        return
      }
      const ent = alive.find((e) => e.x === nx && e.y === ny)
      // Red de seguridad: si quedaste encerrado en un rincón (un jefe vencido se queda en su casilla y alguien aparece al
      // lado), puedes pasar por encima de un enemigo vencido o de alguien que ya no tiene nada pendiente contigo
      if (ent && (ent.type === 'enemy' ? state.defeated.includes(ent.id) : ent.type === 'npc' && !taskOf(ent.id, [...state.opened, ...state.defeated])) && trappedAt(state.pos.x, state.pos.y)) {
        setMsg(null)
        update((s) => ({ ...s, pos: { x: nx, y: ny }, facing }))
        return
      }
      if (ent) {
        if (facing !== state.facing) update((s) => ({ ...s, facing }))
        interact(ent)
        return
      }
      const c = scene.map[ny][nx]
      // Zonas cerradas por ahora (B1-02: la puerta del avión y lo que llenan los bloques siguientes)
      const lock = scene.locked?.(nx, ny, state)
      if (lock) {
        if (facing !== state.facing) update((s) => ({ ...s, facing }))
        setMsg({ ...lock, tone: 'warn' })
        return
      }
      // Puerta a otra escena (B1-05: el apartamento ↔ el banco)
      const link = scene.linkAt?.(nx, ny, state) ?? scene.links?.[`${nx},${ny}`]
      if (link) {
        setMsg(null)
        update((s) => ({ ...s, sceneId: link.sceneId, pos: { ...link.pos }, facing }))
        return
      }
      if (walkable(c, doorOpen)) {
        setMsg(null)
        update((s) => ({
          ...s,
          pos: { x: nx, y: ny },
          facing,
          seenLesson: s.seenLesson.includes(scene.id) ? s.seenLesson : [...s.seenLesson, scene.id],
        }))
        return
      }
      if (facing !== state.facing) update((s) => ({ ...s, facing }))
      if (c === 'X') {
        setMsg({
          text: scene.door?.text ?? 'La puerta de la sala de profesores está cerrada.',
          sub: scene.door?.sub ?? `Necesitas ${scene.keysNeeded} llaves. Los estudiantes que guardan tus palabras las tienen.`,
          tone: 'warn',
        })
        return
      }
      if (c === 'L' && scene.id === 'school') {
        setMsg(null)
        setActivity('vocab')
        return
      }
      if (c === 'B' && scene.id === 'school-past') {
        // En 1996, alguien escribió algo en la pizarra
        setMsg({
          text: 'En la pizarra, con letra temblorosa, alguien escribió: "Be brave. Use your voice."',
          sub: 'Sé valiente. Usa tu voz. Es la misma frase de la tarjeta del cumpleaños de Leo...',
          say: 'Be brave. Use your voice.',
          tone: 'warn',
        })
        return
      }
      if (c === 'e' && scene.id === 'city-past') {
        // La cabina donde el desconocido quiso llamar
        setMsg({
          text: 'Una cabina de teléfono vieja. El teléfono cuelga del cable y todavía se balancea.',
          sub: 'Alguien levantó el teléfono hace poco... y no dijo nada.',
          say: 'phone box',
          tone: 'warn',
        })
        return
      }
      if (c === 'i' && scene.id === 'office-future') {
        setMsg({
          text: 'La pantalla de la sala dice: "Goodbye, Diana! Thank you for everything! Party at 5 p.m."',
          sub: 'Hoy Diana, la señora Clark, se jubila.',
          say: 'Goodbye, Diana! Thank you for everything!',
        })
        return
      }
      if (c === 'Z' && scene.id === 'city-future') {
        setMsg({
          text: 'Una estatua junto a la fuente vieja. Dice: "Tony Rossi, the best guide in town. Thank you, Tony!".',
          sub: 'Tony, el repartidor de 1996... y el señor Rossi del presente.',
          say: 'Tony Rossi, the best guide in town.',
        })
        return
      }
      if (c === 'B' && scene.id === 'school') {
        // La pizarra del aula tiene el horario de clases por sesiones
        setMsg(null)
        if (boardNext.session) {
          setActivity('reading')
        } else if (boardNext.blockedBy) {
          const who = ENEMIES[boardNext.blockedBy].person
          setMsg({
            text: 'La pizarra: la siguiente parte del horario está borrosa.',
            sub: `Vence a ${who} para que aparezca la siguiente clase. Toca otra vez la pizarra para ver tu horario.`,
            tone: 'warn',
          })
          setActivity(msg?.text.startsWith('La pizarra') ? 'timetable' : null)
        } else {
          setActivity('timetable')
        }
        return
      }
      // Objetos examinables de la escena (por posición); si no hay, se muestra el vocabulario de siempre
      const ex = scene.examine?.[`${nx},${ny}`]
      if (ex) {
        setMsg({ ...ex })
        return
      }
      const v = VOCAB[c]
      if (v && c !== '#') setMsg({ text: `${v.en[0].toUpperCase()}${v.en.slice(1)}`, sub: `= ${v.es}`, say: v.en })
    },
    [alive, blocked, cols, doorOpen, interact, lf.carrying, lostOnMap, rows, scene, state, trappedAt, state.facing, state.opened, state.pos.x, state.pos.y, update],
  )

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const k: Record<string, [number, number]> = {
        ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0],
        w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0],
      }
      const d = k[e.key]
      if (d && !(e.target instanceof HTMLInputElement)) {
        e.preventDefault()
        move(d[0], d[1])
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [move])

  const viewRows = Math.min(viewRowsMax, rows)
  const camX = Math.max(0, Math.min(cols - VIEW, state.pos.x - Math.floor(VIEW / 2)))
  const camY = Math.max(0, Math.min(rows - viewRows, state.pos.y - Math.floor(viewRows / 2)))
  const look = heroLook(state)
  /** B1: escena de recuerdo (el héroe es L y las caras se ven borrosas) */
  const inMemory = isMemoryScene(scene.id)
  const talkFriend = talk ? friendById(state, talk.friendId) : null

  function friendHasNews(id: string) {
    const f = friendById(state, id)
    if (!f) return false
    if (id === 'maya' && scene.id === 'school' && !lf.started && (state.talks.maya ?? 0) >= 1) return true
    return talkTo(state, f).kind === 'story'
  }

  return (
    <div className={`relative mx-auto flex h-full flex-col gap-2 overflow-y-auto px-3 py-2 ${desktop ? 'max-w-5xl' : 'max-w-md'}`}>
      <header className="flex items-center justify-between gap-2">
        <button className={btnGhost} onClick={onWorld}>Mapa</button>
        <div className="flex items-center gap-3">
          <Hearts hp={state.hp} max={state.maxHp} />
          <div className="flex items-center gap-0.5" aria-label={`Llaves ${keys} de ${scene.keysNeeded}`}>
            {Array.from({ length: scene.keysNeeded }).map((_, i) => (
              <KeyIcon key={i} filled={i < keys} />
            ))}
          </div>
        </div>
        <button className={btnGhost} onClick={() => setFriendsOpen(true)}>Amigos</button>
      </header>

      {/* En PC: mapa grande a la izquierda y panel a la derecha. En el celular: una columna */}
      <div className={desktop ? 'flex min-h-0 flex-1 items-start justify-center gap-5' : 'contents'}>
      {/* El mapa se achica en pantallas bajas para que no tape los controles */}
      <div
        className="mx-auto w-full shrink-0 overflow-hidden rounded-2xl border-2 border-line bg-ink"
        style={{ maxWidth: desktop ? 'min(100%, calc(100svh - 110px))' : '100%', ...(desktop ? { flex: '1 1 auto', margin: 0 } : {}) }}
      >
        <svg viewBox={`0 0 ${VIEW * T} ${viewRows * T}`} className="block w-full" role="img" aria-label={`${scene.name}, vista desde arriba`}>
          <g style={{ transform: `translate(${-camX * T}px, ${-camY * T}px)`, transition: 'transform 180ms ease-out' }}>
            {tiles}
            {scene.labels.map((l) => (
              <text
                key={l.text}
                x={l.x * T + T / 2}
                y={l.y * T + T / 2 + 4}
                textAnchor="middle"
                fontSize="11"
                fontFamily="Fredoka, Nunito, system-ui, sans-serif"
                fontWeight="600"
                fill="#5a4a3a"
                fillOpacity="0.55"
                pointerEvents="none"
              >
                {l.text}
              </text>
            ))}
            {scene.id === 'school' && boardNext.session && (
              <g transform={`translate(${3 * T + 22} 2)`} className="anim-bob">
                <circle cx="5" cy="5" r="5.5" fill="#e0a526" />
                <text x="5" y="8.5" textAnchor="middle" fontSize="9" fontWeight="700" fill="#1c1a17">!</text>
              </g>
            )}
            {alive.map((e) => {
              const key = `${e.type}-${e.x}-${e.y}`
              if (e.type === 'chest') return <Chest key={key} x={e.x} y={e.y} />
              if (e.type === 'animal') {
                return (
                  <g key={key} transform={`translate(${e.x * T} ${e.y * T})`}>
                    <g transform={(e.x + e.y) % 2 ? 'translate(32 0) scale(-1 1)' : undefined}>
                      <AnimalSprite kind={e.kind} />
                    </g>
                  </g>
                )
              }
              if (e.type === 'enemy' || e.type === 'boss') {
                const def = ENEMIES[e.id]
                if (state.defeated.includes(e.id)) {
                  return (
                    <g key={key} transform={`translate(${e.x * T} ${e.y * T})`}>
                      {def.animal ? <AnimalSprite kind={def.animal} /> : <SpriteBody look={{ ...def.look, ...(def.id === 'barrio-boss' ? { skin: state.hero.look.skin, hair: state.hero.look.hair } : {}) }} />}
                    </g>
                  )
                }
                return (
                  <g key={key} transform={`translate(${e.x * T} ${e.y * T})`}>
                    <g transform="translate(32 0) scale(-1 1)">
                      <g className="anim-bob">
                        {def.animal ? <AnimalSprite kind={def.animal} /> : <SpriteBody look={{ ...def.look, ...(def.id === 'barrio-boss' ? { skin: state.hero.look.skin, hair: state.hero.look.hair } : {}) }} />}
                      </g>
                    </g>
                    <rect x="4" y="-3" width="24" height="3.5" rx="1.5" fill={e.type === 'boss' ? '#7a4fa3' : '#d64545'} />
                  </g>
                )
              }
              if (e.type === 'npc') {
                const pending =
                  (e.id === 'secretary' && !state.opened.includes('school-registration')) ||
                  (e.id === 'coach' && !state.opened.includes('school-whistle')) ||
                  (e.id === 'ana' && !state.opened.includes('school-supplies')) ||
                  (e.id === 'librarian' && scene.id === 'school' && !state.opened.includes('school-whose')) ||
                  (e.id === 'ben' && scene.id === 'school' && !state.opened.includes('school-many')) ||
                  (e.id === 'olivia' && !state.opened.includes('city-these')) ||
                  (e.id === 'lucy' && !state.opened.includes('barrio-ing')) ||
                  (e.id === 'emma' && !state.opened.includes('barrio-have')) ||
                  (e.id === 'rosa' && !state.opened.includes('city-map')) ||
                  (e.id === 'lily' && !state.opened.includes('city-coffee')) ||
                  (e.id === 'mia' && !state.opened.includes('city-sorry')) ||
                  (() => {
                    const p = taskOf(e.id, [...state.opened, ...state.defeated])
                    return !!p && !p.blocked
                  })()
                return (
                  <g key={key} transform={`translate(${e.x * T} ${e.y * T})`}>
                    {e.id === 'b1-13-student' ? <SpriteBody look={heroLook(state)} /> : e.id === 'b2-03-adult' || e.id === 'b2-13-adult' ? <SpriteBody look={heroLook(state, { accessory: 'glasses' })} /> : e.id === 'b2-13-reflection' ? <g opacity={0.45}><SpriteBody look={heroLook(state)} /></g> : e.id === 'b2-14-figure' || e.id === 'b2-14-g' || e.id === 'b2-14-g-peace' ? <g opacity={0.55}><SpriteBody look={npcOf(e.id).look} /></g> : e.id === 'b2-13-sign' ? <TabletIcon lit={pending} /> : e.id === 'b2-03-teacher' || e.id === 'b2-13-teacher' || e.id === 'b2-13-leo' ? <SpriteBody look={B2_LEO_ADULT_LOOK} /> : e.id === 'b2-10-board' || e.id === 'b2-12-wall' || e.id === 'b2-s2-tv' || e.id === 'b2-s3-laptop' ? <TabletIcon lit={pending} /> : e.id === 'b2-10-notebook' || e.id === 'b2-s2-board' || e.id === 'b2-s3-bill-paper' || e.id === 'b2-12-list' || e.id === 'b2-12-g-notebook' ? <NotebookIcon lit={pending} /> : e.id === 'b2-12-desk' ? <ToolboxIcon lit={pending} /> : e.id === 'b2-03-board' || e.id === 'b2-03-poster' || e.id === 'b2-03-panel' ? <TabletIcon lit={pending} /> : e.id === 'b2-03-notebook' || e.id === 'b2-06-brochures' || e.id === 'b2-08-proposal' || e.id === 'b2-08-manual' || e.id === 'b2-08-contract' ? <NotebookIcon lit={pending} /> : e.id === 'b2-06-motto' || e.id === 'b2-06-clippings' || e.id === 'b2-06-charts' || e.id === 'b2-06-screen' || e.id === 'b2-08-slogan' || e.id === 'b2-08-survey-npc' || e.id === 'b2-08-laptop' || e.id === 'b2-08-podium' ? <TabletIcon lit={pending} /> : e.id === 'b2-06-memo-npc' ? <NotebookIcon lit={pending} /> : e.id === 'b2-06-archive' || e.id === 'b2-08-desk' ? <ToolboxIcon lit={pending} /> : e.id === 'b1-11-alarm' || e.id === 'b1-11-exit' || e.id === 'b1-13-window' || e.id === 'b2-10-window' ? <g /> : e.id === B1_PHONE || e.id === B1_LEO_PHONE || e.id === B1_03_PHONE || e.id === 'b2-s3-phone' ? <PhoneIcon ringing={pending} /> : e.id === B1_DEMO_TABLET || e.id === B1_05_PAPERS || e.id === B1_07_TV || e.id === 'b1-14-tv' || e.id === 'b1-s2-tv' || e.id === 'b1-09-wall' || e.id === 'b1-09-time-wall' || e.id === 'b1-11-wall' || e.id === 'b1-11-roads-wall' || e.id === 'b1-13-wall' || e.id === B1_07_CRACK || e.id === B1_07_ESCAPE_NPC ? <TabletIcon lit={pending} /> : e.id === B1_03_NOTEBOOK || e.id === B1_05_NOTEBOOK || e.id === B1_07_NOTEBOOK || e.id === 'b1-09-notebook' || e.id === 'b1-11-notebook' || e.id === 'b1-11-page43' || e.id === 'b1-11-page44' || e.id === 'b1-13-notebook' || e.id === 'b1-13-notebook2' || e.id === 'b1-13-page63' || e.id === 'b1-13-journal' || e.id === 'b1-13-bench' || e.id === B1_05_ENVELOPE || e.id === B1_06_BOARD || e.id === B1_06_DESK || e.id === 'b1-06-orders' || e.id === 'b1-08-predict-board' || e.id === 'b1-08-return' || e.id === 'b1-12-album' || e.id === 'b1-s2-board' ? <NotebookIcon lit={pending} /> : B1_06_DOG_NPCS[e.id] ? <ShelterDog who={B1_06_DOG_NPCS[e.id]} /> : e.id === B1_04_MOSCU || e.id === 'b1-s2-moscu' || e.id === 'b2-01-moscu' || e.id === 'b2-s2-moscu' || e.id === 'b2-s2-minus' ? <AnimalSprite kind="cat" /> : e.id === B1_04_TOOLBOX || e.id === B1_05_BOXES || e.id === B1_05_BOX || e.id === B1_07_DEVICE || e.id === B1_07_DEVICE_ROOM || e.id === 'b1-09-stone' || e.id === 'b1-09-clock' || e.id === 'b1-13-camp-clock' || e.id === 'b1-11-clock' || e.id === 'b1-11-stone' ? <ToolboxIcon lit={pending} /> : inMemory ? <BlurFace look={npcOf(e.id).look} /> : <SpriteBody look={npcOf(e.id).look} />}
                    {pending && (
                      <g className="anim-bob">
                        <circle cx="26" cy="2" r="5.5" fill="#e0a526" />
                        <text x="26" y="5.5" textAnchor="middle" fontSize="9" fontWeight="700" fill="#1c1a17">!</text>
                      </g>
                    )}
                  </g>
                )
              }
              const id = e.type === 'friend' ? e.id : 'interest'
              const f = friendById(state, id)!
              return (
                <g key={key} transform={`translate(${e.x * T} ${e.y * T})`}>
                  <SpriteBody look={f.look} />
                  {friendHasNews(id) && (
                    <g className="anim-bob">
                      <circle cx="26" cy="2" r="5.5" fill="#e0a526" />
                      <text x="26" y="5.5" textAnchor="middle" fontSize="9" fontWeight="700" fill="#1c1a17">!</text>
                    </g>
                  )}
                </g>
              )
            })}
            {lostOnMap.map((it) => (
              <g key={it.id} transform={`translate(${it.x * T} ${it.y * T})`}>
                <g className="anim-bob">
                  <ellipse cx="16" cy="27" rx="9" ry="2.5" fill="rgba(0,0,0,0.15)" />
                  {it.id === 'bag' ? (
                    <>
                      <path d="M11 12 Q16 5 21 12" fill="none" stroke={it.color} strokeWidth="2" />
                      <rect x="8" y="11" width="16" height="15" rx="4" fill={it.color} />
                      <rect x="11" y="17" width="10" height="5" rx="1.5" fill="rgba(0,0,0,0.18)" />
                    </>
                  ) : (
                    <>
                      <rect x="8" y="12" width="16" height="13" rx="1.5" fill={it.color} />
                      <rect x="10" y="12" width="2" height="13" fill="rgba(0,0,0,0.25)" />
                      <rect x="14" y="16" width="8" height="2" fill="#f4efe4" />
                    </>
                  )}
                  <circle cx="26" cy="7" r="5" fill="#e0a526" />
                  <text x="26" y="10.5" textAnchor="middle" fontSize="9" fontWeight="700" fill="#1c1a17">?</text>
                </g>
              </g>
            ))}
            <g style={{ transform: `translate(${state.pos.x * T}px, ${state.pos.y * T}px)`, transition: 'transform 150ms linear' }}>
              <g transform={state.facing === 'left' ? 'translate(32 0) scale(-1 1)' : undefined}>
                {/* En los recuerdos de B1 caminas como L, de espaldas */}
                {inMemory ? <SpriteL pose="back" /> : <SpriteBody look={look} mood={state.recovered.length ? 'normal' : 'mute'} />}
              </g>
            </g>
          </g>
        </svg>
      </div>

      <div className={desktop ? 'flex h-full w-80 shrink-0 flex-col gap-3' : 'contents'}>
      {scene.id === 'school' && lf.started && lf.returned.length < LOST_ITEMS.length && (
        <div className="flex items-center justify-between gap-2 rounded-xl border border-gold/40 bg-gold/10 px-3 py-1.5 text-xs">
          <span className="font-semibold text-gold">Misión: objetos perdidos ({lf.returned.length}/{LOST_ITEMS.length})</span>
          <span className="text-paper/70">
            {lf.carrying ? `Llevas: ${LOST_ITEMS.find((it) => it.id === lf.carrying)!.noun}` : 'Busca la mochila y el libro'}
          </span>
        </div>
      )}

      <div className="min-h-[76px] shrink-0">
        {msg ? (
          <Panel className={`anim-fade-in py-3 ${msg.tone === 'good' ? 'border-hp/70' : msg.tone === 'warn' ? 'border-gold/70' : ''}`}>
            <div className="flex items-start gap-2">
              <p className="flex-1 text-[16px] font-semibold">
                {msg.say && msg.text.includes(msg.say) ? (
                  <>
                    {msg.text.slice(0, msg.text.indexOf(msg.say))}
                    <Tappable text={msg.say} />
                    {msg.text.slice(msg.text.indexOf(msg.say) + msg.say.length)}
                  </>
                ) : (
                  msg.text
                )}
              </p>
              {msg.say && <SpeakButton text={msg.say} size="sm" auto voice={voiceFor(msg.text, state)} />}
            </div>
            {msg.es && showEs && <p className="mt-0.5 text-sm text-paper/60">{msg.es}</p>}
            {msg.sub && <p className="mt-0.5 text-sm text-paper/70">{msg.sub}</p>}
            {msg.es && (
              <button className="mt-1 text-xs font-semibold text-paper/55 underline underline-offset-4" onClick={() => setShowEs((v) => !v)}>
                {showEs ? 'Ocultar traducción' : 'Traducir'}
              </button>
            )}
          </Panel>
        ) : (
          <p className="px-1 pt-2 text-sm text-paper/55">
            {fill(firstVisit ? scene.intro.first : typeof scene.intro.later === 'function' ? scene.intro.later(state) : scene.intro.later)}
          </p>
        )}
      </div>

      <div className="mt-auto flex shrink-0 items-end justify-between pb-2">
        <div className="flex flex-col gap-2">
          <Backpack state={state} update={update} chips={scene.chips(state)} hasBoss={hasBoss} onNotebook={() => setNotebook(true)} />
        </div>
        {desktop ? (
          <p className="max-w-[10rem] text-right text-xs leading-snug text-paper/55">
            Muévete con las flechas del teclado o <b>W A S D</b>. Camina hacia alguien para hablar.
          </p>
        ) : (
        <div className="flex flex-col items-end gap-1">
          <button
            className="rounded-full border border-line px-2.5 py-0.5 text-[11px] font-semibold text-paper/65"
            onClick={() => {
              const next = controls === 'dpad' ? 'joystick' : 'dpad'
              setControls(next)
              try {
                localStorage.setItem('english-combat-controls', next)
              } catch {
                /* sin almacenamiento */
              }
            }}
          >
            {controls === 'dpad' ? 'Usar joystick' : 'Usar flechas'}
          </button>
          {controls === 'dpad' ? <DPad onMove={move} disabled={blocked} /> : <Joystick onMove={move} disabled={blocked} />}
        </div>
        )}
      </div>
      </div>
      </div>

      {tutorial && !talk && !lesson && !task && !activity && !diary && !party && !notebook && !ask && !friendsOpen && (
        <ExploreTutorial desktop={desktop} onClose={() => setTutorial(false)} />
      )}

      {talk && talkFriend && (
        <Overlay>
          <ConversationView
            friend={talkFriend}
            lines={fillAll(talk.lines)}
            title={talk.title}
            level={talk.level}
            state={state}
            onDone={(delta) => {
              const t = talk
              setTalk(null)
              if (t.quest === 'lostIntro') {
                update((s) => ({ ...s, lostFound: { ...s.lostFound, started: true } }))
                setMsg({ text: 'Nueva misión: objetos perdidos.', sub: 'Busca la mochila de Maya y el libro de Leo por la escuela.', tone: 'good' })
                return
              }
              if (t.quest === 'b1-02-plane') {
                // Las dos charlas del avión: la amistad cambia con la regla de las charlas casuales y se abre la puerta del avión
                update((s) => {
                  const n = applyCasual(s, 'interest', delta)
                  return { ...n, opened: n.opened.includes(B1_02_LANDED) ? n.opened : [...n.opened, B1_02_LANDED] }
                })
                if (delta < 0) setMsg({ text: `${talkFriend.name} no te entendió. La amistad bajó un poco.`, sub: 'La puerta del avión ya está abierta. Leo espera junto a la cinta de equipaje.', tone: 'warn' })
                else setMsg({ text: `Tu amistad con ${talkFriend.name} creció.`, sub: 'La puerta del avión ya está abierta. Leo espera junto a la cinta de equipaje.', tone: 'good' })
                return
              }
              if (t.quest === 'b2-11-maya' || t.quest === 'b2-11-leo' || t.quest === 'b2-11-special') {
                // Los quintos momentos de amistad de B2 (charla casual): Maya → Leo → la persona especial. Después, Leo cierra la misión
                const step = {
                  'b2-11-maya': { friend: 'maya', flag: B2_11_FRIEND_MAYA, next: 'Leo quiere preguntarte algo.' },
                  'b2-11-leo': { friend: 'leo', flag: B2_11_FRIEND_LEO, next: 'La persona especial te espera junto al tablero.' },
                  'b2-11-special': { friend: 'interest', flag: B2_11_FRIEND_SPECIAL, next: 'Leo te espera en el fondo de la sala.' },
                }[t.quest]
                update((s) => {
                  const n = applyCasual(s, step.friend, delta)
                  return { ...n, opened: n.opened.includes(step.flag) ? n.opened : [...n.opened, step.flag] }
                })
                if (delta < 0) setMsg({ text: `${talkFriend.name} no te entendió. La amistad bajó un poco.`, sub: step.next, tone: 'warn' })
                else setMsg({ text: `Tu amistad con ${talkFriend.name} creció.`, sub: step.next, tone: 'good' })
                return
              }
              if (t.quest === 'b2-09-maya') {
                // Charla casual B2 con Maya: la amistad cambia con la regla de las charlas casuales. Después, la persona especial cierra la misión
                update((s) => {
                  const n = applyCasual(s, 'maya', delta)
                  return { ...n, opened: n.opened.includes(B2_09_FRIEND) ? n.opened : [...n.opened, B2_09_FRIEND] }
                })
                if (delta < 0) setMsg({ text: `${talkFriend.name} no te entendió. La amistad bajó un poco.`, sub: 'La persona especial te espera en la exposición.', tone: 'warn' })
                else setMsg({ text: `Tu amistad con ${talkFriend.name} creció.`, sub: 'La persona especial te espera en la exposición.', tone: 'good' })
                return
              }
              if (t.quest === 'b2-04-leo') {
                // Charla casual B2 con Leo: la amistad cambia con la regla de las charlas casuales. Después, Maya cierra la misión
                update((s) => {
                  const n = applyCasual(s, 'leo', delta)
                  return { ...n, opened: n.opened.includes(B2_04_FRIEND) ? n.opened : [...n.opened, B2_04_FRIEND] }
                })
                if (delta < 0) setMsg({ text: `${talkFriend.name} no te entendió. La amistad bajó un poco.`, sub: 'Maya te espera en el vestíbulo.', tone: 'warn' })
                else setMsg({ text: `Tu amistad con ${talkFriend.name} creció.`, sub: 'Maya te espera en el vestíbulo.', tone: 'good' })
                return
              }
              if (t.quest === 'b2-01-special') {
                // Charla casual B2 con la persona especial: la amistad cambia con la regla de las charlas casuales. Después, Leo cierra la misión
                update((s) => {
                  const n = applyCasual(s, 'interest', delta)
                  return { ...n, opened: n.opened.includes(B2_01_FRIEND) ? n.opened : [...n.opened, B2_01_FRIEND] }
                })
                if (delta < 0) setMsg({ text: `${talkFriend.name} no te entendió. La amistad bajó un poco.`, sub: 'Leo te espera en la mesa del café.', tone: 'warn' })
                else setMsg({ text: `Tu amistad con ${talkFriend.name} creció.`, sub: 'Leo te espera en la mesa del café.', tone: 'good' })
                return
              }
              if (t.quest === 'b1-04-maya') {
                // Charla casual B1 con Maya: la amistad cambia con la regla de las charlas casuales. Después, Marisol cierra la misión
                update((s) => {
                  const n = applyCasual(s, 'maya', delta)
                  return { ...n, opened: n.opened.includes(B1_04_FRIEND) ? n.opened : [...n.opened, B1_04_FRIEND] }
                })
                if (delta < 0) setMsg({ text: `${talkFriend.name} no te entendió. La amistad bajó un poco.`, sub: 'Marisol te espera en el mostrador.', tone: 'warn' })
                else setMsg({ text: `Tu amistad con ${talkFriend.name} creció.`, sub: 'Marisol te espera en el mostrador.', tone: 'good' })
                return
              }
              if (t.quest === 'b1-08-special') {
                // Charla casual B1 con la persona especial: la amistad cambia con la regla de las charlas casuales. Después, la puerta a las gradas cierra la misión
                update((s) => {
                  const n = applyCasual(s, 'interest', delta)
                  return { ...n, opened: n.opened.includes(B1_08_FRIEND) ? n.opened : [...n.opened, B1_08_FRIEND] }
                })
                if (delta < 0) setMsg({ text: `${talkFriend.name} no te entendió. La amistad bajó un poco.`, sub: 'La puerta a las gradas te espera.', tone: 'warn' })
                else setMsg({ text: `Tu amistad con ${talkFriend.name} creció.`, sub: 'La puerta a las gradas te espera.', tone: 'good' })
                return
              }
              if (t.quest === 'b1-12-leo' || t.quest === 'b1-12-maya' || t.quest === 'b1-12-special') {
                // Charlas casuales B1 del jardín (sin respuestas malas): la amistad cambia con la regla de las charlas casuales
                const fid = t.quest === 'b1-12-leo' ? 'leo' : t.quest === 'b1-12-maya' ? 'maya' : 'interest'
                const flag = t.quest === 'b1-12-leo' ? B1_12_LEO_FRIEND : t.quest === 'b1-12-maya' ? B1_12_MAYA_FRIEND : B1_12_SPECIAL_FRIEND
                update((s) => {
                  const n = applyCasual(s, fid, delta)
                  return { ...n, opened: n.opened.includes(flag) ? n.opened : [...n.opened, flag] }
                })
                const next = t.quest === 'b1-12-special' ? 'Vuelve a hablarle: hay algo más.' : 'Habla con tus amigos en el jardín.'
                if (delta < 0) setMsg({ text: `${talkFriend.name} no te entendió. La amistad bajó un poco.`, sub: next, tone: 'warn' })
                else setMsg({ text: `Tu amistad con ${talkFriend.name} creció.`, sub: next, tone: 'good' })
                return
              }
              if (t.quest === 'b1-10-leo') {
                // Charla casual B1 con Leo en el escenario: la amistad cambia con la regla de las charlas casuales. Después, Rutneri cierra la misión
                update((s) => {
                  const n = applyCasual(s, 'leo', delta)
                  return { ...n, opened: n.opened.includes(B1_10_FRIEND) ? n.opened : [...n.opened, B1_10_FRIEND] }
                })
                if (delta < 0) setMsg({ text: `${talkFriend.name} no te entendió. La amistad bajó un poco.`, sub: 'Rutneri te espera en la cabina del DJ.', tone: 'warn' })
                else setMsg({ text: `Tu amistad con ${talkFriend.name} creció.`, sub: 'Rutneri te espera en la cabina del DJ.', tone: 'good' })
                return
              }
              if (t.quest === 'b1-06-leo') {
                // Charla casual B1 con Leo: la amistad cambia con la regla de las charlas casuales. Después, Esteban cierra la misión
                update((s) => {
                  const n = applyCasual(s, 'leo', delta)
                  return { ...n, opened: n.opened.includes(B1_06_FRIEND) ? n.opened : [...n.opened, B1_06_FRIEND] }
                })
                if (delta < 0) setMsg({ text: `${talkFriend.name} no te entendió. La amistad bajó un poco.`, sub: 'Esteban te espera en su escritorio.', tone: 'warn' })
                else setMsg({ text: `Tu amistad con ${talkFriend.name} creció.`, sub: 'Esteban te espera en su escritorio.', tone: 'good' })
                return
              }
              if (t.story !== null) {
                const index = t.story
                update((s) => completeStory(s, t.friendId, index, delta))
                const reward = FRIEND_REWARDS[t.friendId]?.[index + 1]
                setMsg({
                  text: delta < 0 ? `${talkFriend.name} se quedó un poco confundido, pero la historia sigue.` : `Tu amistad con ${talkFriend.name} creció.`,
                  sub: reward,
                  tone: delta < 0 ? 'warn' : 'good',
                })
              } else {
                update((s) => applyCasual(s, t.friendId, delta))
                if (t.note) setMsg({ text: `${talkFriend.name} quiere contarte algo, pero aún no le entiendes.`, sub: t.note, tone: 'warn' })
                else if (delta < 0) setMsg({ text: `${talkFriend.name} no te entendió. La amistad bajó un poco.`, tone: 'warn' })
              }
            }}
          />
        </Overlay>
      )}

      {activity === 'vocab' && (
        <Overlay>
          <VocabActivity
            state={state}
            onClose={(passed) => {
              setActivity(null)
              if (passed && state.items.shield < 2) {
                update((s) => ({ ...s, items: { ...s.items, shield: Math.min(2, s.items.shield + 1) } }))
                setMsg({ text: 'Ganaste un escudo de palabras.', sub: 'En el próximo combate bloqueará un error sin perder vida.', tone: 'good' })
              }
            }}
          />
        </Overlay>
      )}

      {activity === 'sports' && (
        <Overlay>
          <VocabActivity
            state={state}
            words={SPORTS_VOCAB}
            place="Patio · Coach Mike"
            title="Palabras de deportes"
            rewardText="El entrenador te da un escudo de palabras: bloquea un error en combate."
            onClose={(passed) => {
              setActivity(null)
              if (!passed) {
                setMsg({ text: 'Coach Mike: "Try again! You can do it!"', sub: '¡Inténtalo otra vez! Necesitas 4 aciertos.', say: 'Try again! You can do it!' })
                return
              }
              if (!state.opened.includes('school-whistle')) {
                update((s) => ({ ...s, opened: [...s.opened, 'school-whistle'] }))
                setMsg({
                  text: 'Coach Mike: "Great job! Take my whistle. Show it to Mr. Grimm."',
                  sub: '¡Buen trabajo! Toma mi silbato y muéstraselo al profesor Grimm. Conseguiste el silbato.',
                  tone: 'good',
                  say: 'Great job! Take my whistle. Show it to Mr. Grimm.',
                })
              } else if (state.items.shield < 2) {
                update((s) => ({ ...s, items: { ...s.items, shield: Math.min(2, s.items.shield + 1) } }))
                setMsg({ text: 'Coach Mike: "Great job! You are a good player!"', sub: 'Ganaste un escudo de palabras.', tone: 'good', say: 'Great job! You are a good player!' })
              }
            }}
          />
        </Overlay>
      )}

      {activity === 'where' && (
        <Overlay>
          <WhereIsIt
            onClose={(done) => {
              setActivity(null)
              if (!done) return
              update((s) => ({ ...s, opened: s.opened.includes('school-supplies') ? s.opened : [...s.opened, 'school-supplies'] }))
              setMsg({
                text: 'Ana: "Now you have your pencil, your book and your notebook. See you in class!"',
                sub: 'Ahora tienes tu lápiz, tu libro y tu cuaderno. ¡Nos vemos en clase! Conseguiste tus útiles escolares.',
                tone: 'good',
                say: 'Now you have your pencil, your book and your notebook. See you in class!',
              })
            }}
          />
        </Overlay>
      )}

      {(activity === 'whose' || activity === 'many' || activity === 'these' || activity === 'ing' || activity === 'have') && (
        <Overlay>
          <PickGame
            game={activity}
            onClose={(done) => {
              const { flag, who, line, es } = PICK_END[activity]
              setActivity(null)
              if (!done) return
              const shield = state.items.shield < 2
              update((s) => ({
                ...s,
                opened: s.opened.includes(flag) ? s.opened : [...s.opened, flag],
                items: { ...s.items, shield: Math.min(2, s.items.shield + 1) },
              }))
              setMsg({ text: `${who}: "${line}"`, sub: shield ? `${es} Ganaste un escudo de palabras.` : es, tone: 'good', say: line })
            }}
          />
        </Overlay>
      )}

      {activity === 'directions' && (
        <Overlay>
          <Directions
            onClose={(done) => {
              setActivity(null)
              if (!done) return
              update((s) => ({ ...s, opened: s.opened.includes('city-map') ? s.opened : [...s.opened, 'city-map'] }))
              setMsg({
                text: 'Officer Rosa: "The tourist office is next to the fountain. Good luck!"',
                sub: 'La oficina de turismo está al lado de la fuente. ¡Suerte! Conseguiste el mapa de la ciudad.',
                tone: 'good',
                say: 'The tourist office is next to the fountain. Good luck!',
              })
            }}
          />
        </Overlay>
      )}

      {activity === 'sorry' && (
        <Overlay>
          <MiniTalk
            name="Mia"
            look={NPCS.mia.look}
            steps={[
              { text: 'Oh! Sorry! I am in a hurry!', es: '¡Oh! ¡Perdón! ¡Tengo prisa!', choice: { ask: 'Mia chocó contigo. ¿Qué le dices?', options: ["That's OK!", "You're welcome!", 'Nice to meet you!'], answer: 0, tip: 'Cuando alguien pide perdón, se responde "That\'s OK!" (no pasa nada).' } },
              { text: 'Excuse me... Is there a bank near here?', es: 'Disculpa... ¿Hay un banco cerca de aquí?', choice: { ask: 'Hay un banco en Main Street. ¿Qué le respondes?', options: ['Yes, there are a bank.', "Yes, there is. It's on Main Street.", 'No, there have.'], answer: 1, tip: 'Una cosa: Yes, there is. Y dile dónde: It\'s on Main Street.' } },
              { text: 'Thank you so much! Have a nice day!', es: '¡Muchas gracias! ¡Que tengas un buen día!', choice: { ask: '¿Qué le respondes?', options: ['You too! Bye!', 'Sorry!', 'How much is it?'], answer: 0, tip: 'Cuando te desean un buen día: "You too!" (igualmente).' } },
            ]}
            onClose={(done) => {
              setActivity(null)
              if (!done) return
              update((s) => ({ ...s, opened: s.opened.includes('city-sorry') ? s.opened : [...s.opened, 'city-sorry'], items: { ...s.items, shield: Math.min(2, s.items.shield + 1) } }))
              setMsg({ text: 'Mia: "Bye!"', es: '¡Adiós!', sub: 'Ayudaste a Mia. Ganaste un escudo de palabras.', tone: 'good', say: 'Bye!' })
            }}
          />
        </Overlay>
      )}

      {activity === 'cafe' && (
        <Overlay>
          <CafeOrder
            name={state.hero.name}
            onClose={(done) => {
              setActivity(null)
              if (!done) return
              update((s) => ({ ...s, opened: s.opened.includes('city-coffee') ? s.opened : [...s.opened, 'city-coffee'] }))
              setMsg({ text: 'Tienes el café negro del señor Rossi.', sub: 'Llévaselo a la oficina de turismo, al lado de la fuente.', tone: 'good' })
            }}
          />
        </Overlay>
      )}

      {activity === 'coach' && (
        <Overlay>
          <CoachSays
            look={heroLook(state)}
            onClose={(done) => {
              if (!done) {
                setActivity(null)
                setMsg({ text: 'Coach Mike: "Come back when you are ready!"', sub: fill('¡Vuelve cuando estés {h:listo|lista}!'), say: 'Come back when you are ready!' })
                return
              }
              update((s) => ({ ...s, opened: s.opened.includes('school-commands') ? s.opened : [...s.opened, 'school-commands'] }))
              setActivity('sports')
            }}
          />
        </Overlay>
      )}

      {activity === 'registration' && (
        <Overlay>
          <Registration
            state={state}
            onClose={(finished) => {
              setActivity(null)
              if (finished) {
                update((s) => ({
                  ...s,
                  opened: [...s.opened, 'school-registration'],
                  outfits: s.outfits.includes('uniforme') ? s.outfits : [...s.outfits, 'uniforme'],
                  outfit: 'uniforme',
                }))
                setMsg({ text: 'Recibiste tu carnet y el uniforme escolar.', sub: 'Ya lo llevas puesto. Puedes cambiarlo en Mochila › Atuendos.', tone: 'good' })
              }
            }}
          />
        </Overlay>
      )}

      {activity === 'reading' && boardNext.session && (
        <Overlay>
          <ReadingActivity
            state={state}
            session={boardNext.session}
            minionName={ENEMIES[boardNext.session.minion].person}
            onClose={(finished) => {
              const ses = boardNext.session!
              setActivity(null)
              if (!finished) return
              const last = ses.id === SESSIONS[SESSIONS.length - 1].id
              update((s) => ({
                ...s,
                opened: [...s.opened, ses.id],
                outfits: last && !s.outfits.includes('gafas') ? [...s.outfits, 'gafas'] : s.outfits,
              }))
              setMsg({
                text: `Conseguiste una tiza para retar a ${ENEMIES[ses.minion].person}.`,
                sub: last ? 'Completaste el horario. También encontraste unas gafas de lectura: póntelas en Mochila › Atuendos.' : 'Cuando lo venzas, aparecerá la siguiente clase en la pizarra.',
                tone: 'good',
              })
            }}
          />
        </Overlay>
      )}

      {activity === 'timetable' && (
        <Overlay onClose={() => setActivity(null)}>
          <Panel>
            <div className="mb-2 flex items-center justify-between">
              <h2 className="font-display text-xl">Tu horario</h2>
              <button className={btnGhost} onClick={() => setActivity(null)}>Cerrar</button>
            </div>
            <Timetable opened={state.opened} />
            <p className="mt-2 text-xs text-paper/60">
              {SESSIONS.every((x) => state.opened.includes(x.id)) ? 'Horario completo.' : 'Las clases con ? aparecen al leer las siguientes sesiones.'}
            </p>
          </Panel>
        </Overlay>
      )}

      {party && (
        <Overlay>
          <PartyAsk
            name={party.name}
            personId={party.id}
            voice={party.voice}
            missing={partyMissing}
            onClose={() => setParty(null)}
            onGot={(itemId) => {
              const done = partyMissing.length === 1 && partyMissing[0] === itemId
              update((s) => ({ ...s, opened: [...s.opened, `party-${itemId}`, ...(done ? ['party-ready'] : [])] }))
              setMsg(
                done
                  ? { text: '¡Tienes todo para la fiesta!', sub: 'El pastel, los globos y la radio. Vuelve con el abuelo Joe, al lado de la mesa del parque.', tone: 'good' }
                  : { text: `Conseguiste ${PARTY_ITEMS.find((it) => it.id === itemId)!.es}.`, sub: 'Sigue preguntando a los vecinos: Have you got...?', tone: 'good' },
              )
            }}
          />
        </Overlay>
      )}

      {/* B2-11 · cierre: al guardar b2CloseId(11), dos fragmentos llenan el quinto segmento del núcleo (abre la Ventana 12) */}
      {scene.id === B2_11_HERALD_ID && state.opened.includes(B2_11_CLOSE) && !state.opened.includes(B2_11_FRAGMENTS) && !task && !outro && (
        <FragmentJoin
          state={state}
          update={update}
          message={B2_FIFTH_SEGMENT}
          onDone={() => {
            update((s) => (s.opened.includes(B2_11_FRAGMENTS) ? s : { ...s, opened: [...s.opened, B2_11_FRAGMENTS] }))
            onWorld()
          }}
        />
      )}
      {/* B1 · apertura: al colgar, dos fragmentos se juntan. FragmentJoin guarda la apertura (abre el recuerdo 1) */}
      {scene.id === B1_HOME_ID && state.opened.includes(B1_CALL) && !state.opened.includes(B1_OPENING) && !task && (
        <FragmentJoin state={state} update={update} memoryNumber={1} onDone={onWorld} />
      )}
      {/* B1-02 · cierre: al guardar closeId(2), dos fragmentos se juntan (memoryOpenId(3) = closeId(2): el recuerdo 3 queda abierto) */}
      {scene.id === B1_02_LUMEN_ID && state.opened.includes(B1_02_CLOSE) && !state.opened.includes(B1_02_FRAGMENTS) && !task && (
        <FragmentJoin
          state={state}
          update={update}
          memoryNumber={3}
          onDone={() => {
            update((s) => (s.opened.includes(B1_02_FRAGMENTS) ? s : { ...s, opened: [...s.opened, B1_02_FRAGMENTS] }))
            onWorld()
          }}
        />
      )}
      {/* B1-04 · cierre: al guardar closeId(4), dos fragmentos se juntan (memoryOpenId(5) = closeId(4): el recuerdo 5 queda abierto) */}
      {scene.id === B1_04_RESIDENCE_ID && state.opened.includes(B1_04_CLOSE) && !state.opened.includes(B1_04_FRAGMENTS) && !task && !outro && (
        <FragmentJoin
          state={state}
          update={update}
          memoryNumber={5}
          onDone={() => {
            update((s) => (s.opened.includes(B1_04_FRAGMENTS) ? s : { ...s, opened: [...s.opened, B1_04_FRAGMENTS] }))
            onWorld()
          }}
        />
      )}
      {/* B1-06 · cierre: al guardar closeId(6), dos fragmentos se juntan (memoryOpenId(7) = closeId(6): el recuerdo 7 queda abierto) */}
      {scene.id === B1_06_OFFICE_ID && state.opened.includes(B1_06_CLOSE) && !state.opened.includes(B1_06_FRAGMENTS) && !task && !outro && (
        <FragmentJoin
          state={state}
          update={update}
          memoryNumber={7}
          onDone={() => {
            update((s) => (s.opened.includes(B1_06_FRAGMENTS) ? s : { ...s, opened: [...s.opened, B1_06_FRAGMENTS] }))
            onWorld()
          }}
        />
      )}
      {/* B1-08 · cierre: al guardar closeId(8), dos fragmentos se juntan (memoryOpenId(9) = closeId(8): el recuerdo 9 queda abierto) */}
      {scene.id === B1_08_CONCOURSE_ID && state.opened.includes(B1_08_CLOSE) && !state.opened.includes(B1_08_FRAGMENTS) && !task && !outro && (
        <FragmentJoin
          state={state}
          update={update}
          memoryNumber={9}
          onDone={() => {
            update((s) => (s.opened.includes(B1_08_FRAGMENTS) ? s : { ...s, opened: [...s.opened, B1_08_FRAGMENTS] }))
            onWorld()
          }}
        />
      )}
      {/* B1-10 · cierre: al guardar closeId(10), dos fragmentos se juntan (memoryOpenId(11) = closeId(10): el recuerdo 11 queda abierto) */}
      {scene.id === B1_10_STAGE_ID && state.opened.includes(B1_10_CLOSE) && !state.opened.includes(B1_10_FRAGMENTS) && !task && !outro && (
        <FragmentJoin
          state={state}
          update={update}
          memoryNumber={11}
          onDone={() => {
            update((s) => (s.opened.includes(B1_10_FRAGMENTS) ? s : { ...s, opened: [...s.opened, B1_10_FRAGMENTS] }))
            onWorld()
          }}
        />
      )}
      {/* B1-12 · cierre: al guardar closeId(12), dos fragmentos se juntan con el llavero (memoryOpenId(13) = closeId(12): el recuerdo 13 queda abierto) */}
      {scene.id === B1_12_PLAZA_ID && state.opened.includes(B1_12_CLOSE) && !state.opened.includes(B1_12_FRAGMENTS) && !task && !outro && (
        <FragmentJoin
          state={state}
          update={update}
          memoryNumber={13}
          onDone={() => {
            update((s) => (s.opened.includes(B1_12_FRAGMENTS) ? s : { ...s, opened: [...s.opened, B1_12_FRAGMENTS] }))
            onWorld()
          }}
        />
      )}
      {/* B2-13 · cierre: fundido azul y vuelta al presente; se vuelve al mapa con el lugar 14 abierto */}
      {scene.id === B2_13_SCHOOL_ID && state.opened.includes(B2_13_CLOSE) && !state.opened.includes(B2_13_EXITED) && !task && !outro && !msg && (
        <WindowExit
          onDone={() =>
            update((s) => {
              const back = s.b2Window?.returnTo ?? { sceneId: 'b2-11-herald', pos: { x: 3, y: 3 } }
              return { ...s, sceneId: back.sceneId, pos: { ...back.pos }, b2Window: undefined, opened: s.opened.includes(B2_13_EXITED) ? s.opened : [...s.opened, B2_13_EXITED], screen: 'world' }
            })
          }
        />
      )}
      {/* B2-12 · cierre: fundido azul y vuelta al presente; se vuelve al mapa con la Ventana 13 abierta (el núcleo tiembla) */}
      {scene.id === B2_12_ROOM_ID && state.opened.includes(B2_12_CLOSE) && !state.opened.includes(B2_12_EXITED) && !task && !outro && !msg && (
        <WindowExit
          onDone={() =>
            update((s) => {
              const back = s.b2Window?.returnTo ?? { sceneId: 'b2-11-herald', pos: { x: 3, y: 3 } }
              return { ...s, sceneId: back.sceneId, pos: { ...back.pos }, b2Window: undefined, opened: s.opened.includes(B2_12_EXITED) ? s.opened : [...s.opened, B2_12_EXITED], screen: 'world' }
            })
          }
        />
      )}
      {/* B2-10 · cierre: fundido azul y vuelta al presente; se vuelve al mapa con el lugar 11 abierto */}
      {scene.id === B2_10_SCHOOL_ID && state.opened.includes(B2_10_CLOSE) && !state.opened.includes(B2_10_EXITED) && !task && !outro && !msg && (
        <WindowExit
          onDone={() =>
            update((s) => {
              const back = s.b2Window?.returnTo ?? { sceneId: 'b2-09-gallery', pos: { x: 4, y: 4 } }
              return { ...s, sceneId: back.sceneId, pos: { ...back.pos }, b2Window: undefined, opened: s.opened.includes(B2_10_EXITED) ? s.opened : [...s.opened, B2_10_EXITED], screen: 'world' }
            })
          }
        />
      )}
      {/* B2-08 · cierre: fundido azul y vuelta al presente; se vuelve al mapa con el lugar 9 y el Extra Paws Debate abiertos */}
      {scene.id === B2_08_VOCALIS_ID && state.opened.includes(B2_08_CLOSE) && !state.opened.includes(B2_08_EXITED) && !task && !outro && !msg && (
        <WindowExit
          onDone={() =>
            update((s) => {
              const back = s.b2Window?.returnTo ?? { sceneId: 'b2-07-oldtown', pos: { x: 14, y: 3 } }
              return { ...s, sceneId: back.sceneId, pos: { ...back.pos }, b2Window: undefined, opened: s.opened.includes(B2_08_EXITED) ? s.opened : [...s.opened, B2_08_EXITED], screen: 'world' }
            })
          }
        />
      )}
      {/* B2-06 · cierre: fundido azul y vuelta al presente; se vuelve al mapa con el lugar 7 abierto */}
      {scene.id === B2_06_LAB_ID && state.opened.includes(B2_06_CLOSE) && !state.opened.includes(B2_06_EXITED) && !task && !outro && !msg && (
        <WindowExit
          onDone={() =>
            update((s) => {
              const back = s.b2Window?.returnTo ?? { sceneId: 'b2-05-port', pos: { x: 12, y: 3 } }
              return { ...s, sceneId: back.sceneId, pos: { ...back.pos }, b2Window: undefined, opened: s.opened.includes(B2_06_EXITED) ? s.opened : [...s.opened, B2_06_EXITED], screen: 'world' }
            })
          }
        />
      )}
      {/* B2-03 · cierre: fundido azul y vuelta al presente (al último lugar donde estabas); se vuelve al mapa con el lugar 4 abierto */}
      {scene.id === B2_03_SCHOOL_ID && state.opened.includes(B2_03_CLOSE) && !state.opened.includes(B2_03_EXITED) && !task && !outro && !msg && (
        <WindowExit
          onDone={() =>
            update((s) => {
              const back = s.b2Window?.returnTo ?? { sceneId: 'b2-02-herald', pos: { x: 5, y: 3 } }
              return { ...s, sceneId: back.sceneId, pos: { ...back.pos }, b2Window: undefined, opened: s.opened.includes(B2_03_EXITED) ? s.opened : [...s.opened, B2_03_EXITED], screen: 'world' }
            })
          }
        />
      )}
      {/* B2-04 · cierre: al guardar b2CloseId(4), el fragmento de The Catfish se une con el del lugar 1 (medio segundo segmento) */}
      {scene.id === B2_04_RESIDENCE_ID && state.opened.includes(B2_04_CLOSE) && !state.opened.includes(B2_04_FRAGMENTS) && !task && !outro && (
        <FragmentJoin
          state={state}
          update={update}
          message={B2_04_HALF_SEGMENT}
          onDone={() => {
            update((s) => (s.opened.includes(B2_04_FRAGMENTS) ? s : { ...s, opened: [...s.opened, B2_04_FRAGMENTS] }))
            onWorld()
          }}
        />
      )}
      {/* B2-09 · cierre: al guardar b2CloseId(9), dos fragmentos llenan el cuarto segmento del núcleo (abre la Ventana 10) */}
      {scene.id === B2_09_GALLERY_ID && state.opened.includes(B2_09_CLOSE) && !state.opened.includes(B2_09_FRAGMENTS) && !task && !outro && (
        <FragmentJoin
          state={state}
          update={update}
          message={B2_FOURTH_SEGMENT}
          onDone={() => {
            update((s) => (s.opened.includes(B2_09_FRAGMENTS) ? s : { ...s, opened: [...s.opened, B2_09_FRAGMENTS] }))
            onWorld()
          }}
        />
      )}
      {/* B2-07 · cierre: al guardar b2CloseId(7), dos fragmentos llenan el tercer segmento del núcleo (abre la Ventana 8) */}
      {scene.id === B2_07_OLDTOWN_ID && state.opened.includes(B2_07_CLOSE) && !state.opened.includes(B2_07_FRAGMENTS) && !task && !outro && (
        <FragmentJoin
          state={state}
          update={update}
          message={B2_THIRD_SEGMENT}
          onDone={() => {
            update((s) => (s.opened.includes(B2_07_FRAGMENTS) ? s : { ...s, opened: [...s.opened, B2_07_FRAGMENTS] }))
            onWorld()
          }}
        />
      )}
      {/* B2-05 · cierre: al guardar b2CloseId(5), dos fragmentos completan el segundo segmento del núcleo (abre la Ventana 6) */}
      {scene.id === B2_05_PORT_ID && state.opened.includes(B2_05_CLOSE) && !state.opened.includes(B2_05_FRAGMENTS) && !task && !outro && (
        <FragmentJoin
          state={state}
          update={update}
          message={B2_SECOND_SEGMENT}
          onDone={() => {
            update((s) => (s.opened.includes(B2_05_FRAGMENTS) ? s : { ...s, opened: [...s.opened, B2_05_FRAGMENTS] }))
            onWorld()
          }}
        />
      )}
      {/* B2-02 · cierre: al guardar b2CloseId(2), dos fragmentos se juntan y llenan el primer segmento del núcleo (abre la Ventana 3) */}
      {scene.id === B2_02_HERALD_ID && state.opened.includes(B2_02_CLOSE) && !state.opened.includes(B2_02_FRAGMENTS) && !task && !outro && (
        <FragmentJoin
          state={state}
          update={update}
          message={B2_FIRST_SEGMENT}
          onDone={() => {
            update((s) => (s.opened.includes(B2_02_FRAGMENTS) ? s : { ...s, opened: [...s.opened, B2_02_FRAGMENTS] }))
            onWorld()
          }}
        />
      )}
      {outro && fillAll(NPC_TASKS[outro])?.outro && (
        // B1-04: lo que se dice al terminar (Ricardo entrega la tarjeta) y luego el mensaje de recompensa
        <Overlay>
          {(() => {
            const t = fillAll(NPC_TASKS[outro])
            const who = npcOf(t.outro!.npc ?? t.npc ?? outro)
            const steps = t.outro!.steps.map((st) => ({ speaker: st.speaker, text: fill(st.text), es: fill(st.es) }))
            const close = () => {
              setOutro(null)
              showReward(t)
            }
            return <MiniTalk name={who.name} look={who.look} steps={steps} onClose={close} />
          })()}
        </Overlay>
      )}
      {task && (fillAll(NPC_TASKS[task])?.activity === 'practice' || fillAll(NPC_TASKS[task])?.activity === 'command') && !!fillAll(NPC_TASKS[task]).intro?.length && introSeen !== task && (
        // Lo que se dice antes de la práctica o del juego (B1-02: el empleado de la tienda presenta los planes; B1-04: el narrador antes del Repair Shop)
        <Overlay>
          {(() => {
            const who = npcOf(fillAll(NPC_TASKS[task]).npc ?? task)
            const steps = fillAll(NPC_TASKS[task]).intro!.map((st) => ({ speaker: st.speaker, text: fill(st.text), es: fill(st.es), choice: st.choice && { ...st.choice, ask: fill(st.choice.ask), options: st.choice.options.map(fill), tip: fill(st.choice.tip) } }))
            return <MiniTalk name={who.name} look={who.look} steps={steps} icon={fillAll(NPC_TASKS[task]).npc === B1_04_TOOLBOX ? <ToolboxPortrait /> : undefined} onClose={(done) => (done ? setIntroSeen(task) : setTask(null))} />
          })()}
        </Overlay>
      )}
      {task && ((fillAll(NPC_TASKS[task])?.activity === 'practice' && (!fillAll(NPC_TASKS[task]).intro?.length || introSeen === task)) || insDone === task) && fillAll(NPC_TASKS[task]).practice && (
        // Práctica guiada con Leo (pantalla completa): al terminarla se marca la tarea
        <Practice state={state} update={update} review={fillAll(NPC_TASKS[task]).practice} ids={fillAll(NPC_TASKS[task]).practiceIds} guided guide={taskGuide(task)} onClose={() => finishTask(task, false)} onDone={(perfect) => finishTask(task, true, [], perfect && !!fillAll(NPC_TASKS[task]).practiceShield)} />
      )}
      {task && fillAll(NPC_TASKS[task])?.activity === 'script' && fillAll(NPC_TASKS[task]).script && (
        // B1 (recuerdos): secuencia fija con el personaje de la tarea (cara borrosa) y L narrando
        <Overlay>
          <MemoryScript
            lines={fillAll(NPC_TASKS[task].script!)}
            friend={task === 'b2-03-adult' ? heroLook(state, { accessory: 'glasses' }) : npcOf(fillAll(NPC_TASKS[task]).npc ?? task).look}
            friendName={npcOf(fillAll(NPC_TASKS[task]).npc ?? task).name}
            hero={scene.id.startsWith('b2-') ? { name: state.hero.name, look: heroLook(state) } : undefined}
            faces={scene.id.startsWith('b2-')}
            onDone={() => finishTask(task, true)}
          />
        </Overlay>
      )}
      {task && fillAll(NPC_TASKS[task])?.activity === 'callforhelp' && (
        // B1-01: la secuencia del recuerdo 1 (charla, alarma, Call for Help y rescate). Al terminar, se sale del recuerdo
        NPC_TASKS[task]?.callForHelp ? (
          // B2-13: Call for Help a dos voces (misma pantalla, otra configuración)
          <CallForHelp update={update} config={NPC_TASKS[task]!.callForHelp} onDone={() => finishTask(task, true)} />
        ) : (
          <TheAccident state={state} update={update} friend={npcOf(B1_01_FRIEND).look} onDone={() => finishTask(task, true)} />
        )
      )}

      {task && fillAll(NPC_TASKS[task]) && insDone !== task && fillAll(NPC_TASKS[task]).activity !== 'practice' && fillAll(NPC_TASKS[task]).activity !== 'callforhelp' && fillAll(NPC_TASKS[task]).activity !== 'script' && (fillAll(NPC_TASKS[task]).activity !== 'command' || !fillAll(NPC_TASKS[task]).intro?.length || introSeen === task) && (
        <Overlay>
          {(() => {
            const t = fillAll(NPC_TASKS[task])
            const finish = (done: boolean) => finishTask(task, done)
            if (t.activity === 'guess') return <GuessAnimal onClose={finish} />
            if (t.activity === 'whichdog' && t.whichdog) return <WhichDog rounds={t.whichdog} onClose={finish} />
            if (t.activity === 'review' && t.review)
              return (
                <ReviewWriter
                  {...t.review}
                  onClose={() => finishTask(task, false)}
                  onSave={(text) => {
                    update((s) => ({ ...s, writings: { ...(s.writings ?? {}), [t.done]: [text] } }))
                    finishTask(task, true)
                  }}
                />
              )
            if (t.activity === 'b1exam')
              return (
                <B1Exam
                  content={t.examLevel === 'b2' ? B2_EXAM : undefined}
                  onClose={() => finishTask(task, false)}
                  onSave={(r) => {
                    const lv = t.examLevel === 'b2' ? 'b2' : 'b1'
                    const of = lv === 'b2' ? 6 : 5
                    update((s) => ({ ...s, writings: { ...(s.writings ?? {}), [lv]: [r.writing, ...r.speaking], [`${lv}-notas`]: [`Reading ${r.reading}/${of}`, `Listening ${r.listening}/${of}`] } }))
                    finishTask(task, true)
                  }}
                />
              )
            if (t.activity === 'reporter' && t.reporter) return <Reporter {...fillAll(t.reporter)} names={{ leo: 'Leo', maya: 'Maya', special: npcOf('b1-14-special').name }} onClose={(done, perfect) => finishTask(task, done, [], perfect)} />
            if (t.activity === 'whatif' && t.whatif) return <WhatIf {...t.whatif} onClose={(done, perfect) => finishTask(task, done, [], perfect)} />
            if (t.activity === 'music' && t.music) return <MusicChallenge {...t.music} onClose={(done, perfect) => finishTask(task, done, [], perfect)} />
            if (t.activity === 'pens') return <AnimalPens onClose={finish} />
            if (t.activity === 'planner') return <Planner onClose={finish} />
            if (t.activity === 'attendance') return <Attendance onClose={finish} />
            if (t.activity === 'sounds') return <SoundSacks onClose={finish} />
            if (t.activity === 'predict') return <Predict content={t.predict} onClose={finish} />
            if (t.activity === 'speech') return <Speech onClose={finish} />
            if (t.activity === 'clocks') return <BrokenClocks onClose={finish} />
            if (t.activity === 'round' && t.round) {
              const who = npcOf(t.npc ?? task)
              return (
                <OneMoreRound
                  name={who.name}
                  look={who.look}
                  items={t.round.items}
                  lines={t.round.lines}
                  visual={t.round.visual}
                  hp={state.hp}
                  maxHp={state.maxHp}
                  onHurt={() => update((s) => ({ ...s, hp: Math.max(1, s.hp - 1) }))}
                  onClose={finish}
                />
              )
            }
            if (t.activity === 'party60') return <PartyPlan content={t.party} onClose={finish} />
            if (t.activity === 'tour') return <TourPlan onClose={finish} />
            if (t.activity === 'plan') return <LessonPlan onClose={finish} />
            if (t.activity === 'timeline') return <Timeline onClose={finish} />
            if (t.activity === 'sequence' && t.sequence) {
              const r = t.sequence.race
              const race = r && { runners: r.runners, legs: r.legs, rival: r.rival, start: r.startBy?.find((b) => state.opened.includes(b.flag))?.position ?? r.start }
              return <SequenceMaster title={t.sequence.title} intro={t.sequence.intro} steps={t.sequence.steps} hint={t.sequence.hint} race={race} onClose={finish} />
            }
            if (t.activity === 'fixradio' && t.fixradio) {
              const who = npcOf(t.npc ?? task)
              return <FixRadio name={who.name} look={who.look} title={t.fixradio.title} intro={t.fixradio.intro} steps={t.fixradio.steps} onClose={finish} />
            }
            if (t.activity === 'command' && t.command) {
              const who = npcOf(t.npc ?? task)
              const c = t.command
              if (c.mode === 'text' && isB2WindowScene(scene.id)) return <Unheard place={who.name} room={c} onClose={(done, perfect) => finishTask(task, done, [], perfect)} />
              if (c.mode === 'text') return <CommandPuzzle mode="text" name={who.name} look={who.look} room={c} onClose={(done, perfect) => finishTask(task, done, [], perfect)} />
              return <CommandPuzzle name={who.name} look={who.look} title={c.title} intro={c.intro} verbs={c.verbs} objects={c.objects} steps={c.steps} scene={c.scene} finish={c.finish} onClose={(done, perfect) => finishTask(task, done, [], perfect)} />
            }
            if (t.activity === 'inscriptions' && t.inscriptions) {
              const r = t.inscriptions
              return <Inscriptions title={r.title} intro={r.intro} scene={r.scene} plates={r.plates} finish={r.finish} onClose={(done, perfect) => (done && t.practice ? setInsDone(task) : finishTask(task, done, [], perfect))} />
            }
            if (t.activity === 'memory' && t.memory) {
              const who = npcOf(t.npc ?? task)
              return <MemoryChest name={who.name} look={who.look} title={t.memory.title} intro={t.memory.intro} pairs={t.memory.pairs} onClose={finish} />
            }
            if (t.activity === 'luggage') return <LostLuggage content={fillAll(t.luggage)} onClose={finish} />
            if (t.activity === 'enough') return <EnoughForEveryone friend={state.interest.name} onClose={(done, perfect) => finishTask(task, done, [], perfect)} />
            if (t.activity === 'fitting') return <FittingRoom friend={state.interest.name} onClose={(done, perfect) => finishTask(task, done, [], perfect)} />
            if (t.activity === 'textonly' && t.textOnly) return <TextOnly content={t.textOnly} before={t.steps.map((st) => ({ text: fill(st.text), es: fill(st.es) }))} onClose={finish} />
            if (t.activity === 'fineprint' && t.fineprint) {
              const who = npcOf(t.npc ?? task)
              return <FinePrint name={who.name} look={who.look} {...t.fineprint} onClose={(done, perfect) => finishTask(task, done, [], perfect)} />
            }
            if (t.activity === 'factcheck' && t.factcheck) return <FactCheck {...t.factcheck} onClose={(done, perfect) => finishTask(task, done, [], perfect)} />
            if (t.activity === 'route') return <RouteChallenge name={npcOf(t.npc ?? task).name} content={t.route} onClose={finish} />
            if (t.activity === 'exam' && t.exam) {
              const era = t.exam
              return (
                <EraExam
                  era={era}
                  saved={state.writings?.[era]}
                  onClose={() => finishTask(task, !!state.writings?.[era])}
                  onSave={(lines) => {
                    update((s) => ({ ...s, writings: { ...(s.writings ?? {}), [era]: lines } }))
                    finishTask(task, true)
                  }}
                />
              )
            }
            if (t.activity === 'futureplan') return <FuturePlanner name={npcOf(t.npc ?? task).name} content={t.planner} onClose={(done, perfect) => finishTask(task, done, [], perfect)} />
            if (t.activity === 'book') return <MagicBook name={npcOf(t.npc ?? task).name} onClose={(done, perfect) => finishTask(task, done, [], perfect)} />
            if (t.activity === 'debate' && t.debate) {
              const who = npcOf(t.npc ?? task)
              const results = t.debate.results
              return (
                <DebateTalk
                  name={t.debate.name ?? who.name}
                  look={who.look}
                  title={t.debate.title}
                  turns={fillAll(t.debate.turns)}
                  endings={fillAll(t.debate.endings)}
                  ask={t.debate.ask}
                  onClose={(done, tier) => finishTask(task, done, tier && results?.[tier] ? [results[tier]!] : [])}
                />
              )
            }
            if (t.activity === 'reconstruct' && t.reconstruct) return <Reconstruct title={t.reconstruct.title} intro={t.reconstruct.intro} items={t.reconstruct.items} onClose={finish} />
            if (t.activity === 'mystery') return <Mystery onClose={finish} />
            if (t.activity === 'verbs') return <VerbBook state={state} update={update} onClose={finish} />
            if (t.activity === 'vocab' && t.vocab)
              return <VocabActivity state={state} words={t.vocab.words} place={t.vocab.place} title={t.vocab.title} rewardText={t.reward.sub} onClose={finish} />
            const who = npcOf(t.npc ?? task)
            const steps = t.steps.map((st) => ({
              speaker: st.speaker,
              text: fill(st.text),
              es: fill(st.es),
              choice: st.choice && { ...st.choice, ask: fill(st.choice.ask), options: st.choice.options.map(fill), tip: fill(st.choice.tip) },
            }))
            return <MiniTalk name={who.name} look={who.look} steps={steps} onClose={finish} pressure={t.pressure} icon={isMemoryScene(scene.id) ? <BlurFaceIcon look={who.look} size={48} /> : undefined} />
          })()}
        </Overlay>
      )}

      {friendsOpen && <FriendsPanel state={state} onClose={() => setFriendsOpen(false)} />}

      {notebook && <Notebook state={state} update={update} onClose={() => setNotebook(false)} />}

      {ask && (
        <Overlay>
          <LostAsk
            item={LOST_ITEMS.find((it) => it.id === ask.itemId)!}
            npcId={ask.npcId}
            npcName={ask.npcName}
            voice={voiceFor(`${ask.npcName}: "`, state)}
            onDone={(returned) => {
              const a = ask
              setAsk(null)
              if (!returned) return
              const item = LOST_ITEMS.find((it) => it.id === a.itemId)!
              const allDone = lf.returned.length + 1 >= LOST_ITEMS.length
              update((s) => {
                let next = {
                  ...s,
                  lostFound: { ...s.lostFound, carrying: null, returned: [...s.lostFound.returned, item.id] },
                  friendship: { ...s.friendship, [item.owner]: Math.min(30, (s.friendship[item.owner] ?? 0) + 2) },
                }
                if (allDone) {
                  next = {
                    ...next,
                    outfits: next.outfits.includes('rosada') ? next.outfits : [...next.outfits, 'rosada'],
                    items: { ...next.items, shield: Math.min(2, next.items.shield + 1) },
                  }
                }
                return next
              })
              setMsg(
                allDone
                  ? { text: '¡Misión completa! Devolviste todo.', sub: 'Maya te regala una camiseta rosada y ganas un escudo de palabras. Tu amistad con Maya y Leo creció.', tone: 'good' }
                  : { text: `Devolviste ${item.es}.`, sub: 'La amistad subió. Sigue buscando el otro objeto.', tone: 'good' },
              )
            }}
          />
        </Overlay>
      )}

      {diary && <Diary state={state} update={update} onClose={closeDiary} />}
      {lesson && (
        <div className="absolute inset-0 z-40 overflow-y-auto bg-ink">
          <Lesson
            state={state}
            steps={lesson.steps ?? lesson.topics.flatMap((t) => (LESSONS[t] ?? []).map((st) => ({ ...st, topic: t })))}
            title={lesson.enemyId ? 'Leo te alcanza antes del combate' : lesson.task && NPC_TASKS[lesson.task]?.npc?.startsWith('b1-08-') ? 'Día de partido' : lesson.task && NPC_TASKS[lesson.task]?.npc?.startsWith('b1-10-') ? 'Noche de festival' : lesson.task && NPC_TASKS[lesson.task]?.placeGuide ? NPC_TASKS[lesson.task]!.placeGuide!.name : lesson.task && NPC_TASKS[lesson.task]?.notebookPage ? 'Cuaderno de L' : lesson.task && NPC_TASKS[lesson.task]?.phoneLesson ? 'Leo te escribe' : lesson.task && taskGuide(lesson.task) ? undefined : 'Leo te ayuda'}
            defaultGuide={lesson.task ? taskGuide(lesson.task) : undefined}
            phone={lesson.task ? NPC_TASKS[lesson.task]?.phoneLesson : undefined}
            notebook={lesson.task ? NPC_TASKS[lesson.task]?.notebookPage : undefined}
            onDone={() => {
              const { topics, enemyId, then, task: taskId } = lesson
              update((s) => ({ ...s, seenLesson: [...s.seenLesson, ...topics.filter((t) => !s.seenLesson.includes(t))] }))
              setLesson(null)
              if (enemyId) onBattle(enemyId)
              else if (then) setActivity(then)
              else if (taskId) setTask(taskId)
            }}
          />
        </div>
      )}
    </div>
  )
}

function Backpack({ state, update, chips, hasBoss, onNotebook }: { state: GameState; update: Update; chips: { label: string; done: boolean }[]; hasBoss: boolean; onNotebook: () => void }) {
  const [open, setOpen] = useState(false)
  const [tab, setTab] = useState<'goals' | 'outfits' | 'memories'>('goals')
  // B1: pestaña Recuerdos (solo con B1 desbloqueado)
  const b1 = isB1Unlocked(state)
  const pending = chips.filter((c) => !c.done).length
  return (
    <>
      <button className={`${btn} relative flex items-center gap-1.5 px-3 text-sm`} onClick={() => setOpen(true)} aria-label={`Mochila${state.mistakes.length ? `, ${state.mistakes.length} errores en el cuaderno` : ''}`}>
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 6 V5 a3 3 0 0 1 6 0 V6" fill="none" stroke="currentColor" strokeWidth="2" />
          <rect x="5" y="6" width="14" height="15" rx="4" fill="none" stroke="currentColor" strokeWidth="2" />
          <rect x="8" y="13" width="8" height="4" rx="1" fill="currentColor" />
        </svg>
        Mochila
        {state.mistakes.length > 0 && (
          <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-danger px-1 text-[11px] font-bold text-white">
            {state.mistakes.length}
          </span>
        )}
      </button>
      {open && (
        <Overlay onClose={() => setOpen(false)}>
          <Panel className="max-h-[88vh] overflow-y-auto">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-display text-xl text-gold">Mochila</h2>
              <button className={btnGhost} onClick={() => setOpen(false)}>Cerrar</button>
            </div>
            <div className={`mb-3 grid gap-1.5 ${b1 ? 'grid-cols-4' : 'grid-cols-3'}`} role="tablist">
              <button role="tab" aria-selected={tab === 'goals'} className={`rounded-xl border-2 px-2 py-1.5 text-sm font-semibold ${tab === 'goals' ? 'border-gold bg-gold/10 text-gold' : 'border-line text-paper/70'}`} onClick={() => setTab('goals')}>
                Objetivos{pending > 0 ? ` (${pending})` : ''}
              </button>
              <button className={`relative rounded-xl border-2 border-line px-2 py-1.5 text-sm font-semibold text-paper/70`} onClick={() => { setOpen(false); onNotebook() }}>
                Cuaderno
                {state.mistakes.length > 0 && <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-danger px-1 text-[11px] font-bold text-white">{state.mistakes.length}</span>}
              </button>
              <button role="tab" aria-selected={tab === 'outfits'} className={`rounded-xl border-2 px-2 py-1.5 text-sm font-semibold ${tab === 'outfits' ? 'border-gold bg-gold/10 text-gold' : 'border-line text-paper/70'}`} onClick={() => setTab('outfits')}>
                Atuendos
              </button>
              {b1 && (
                <button role="tab" aria-selected={tab === 'memories'} className={`rounded-xl border-2 px-2 py-1.5 text-sm font-semibold ${tab === 'memories' ? 'border-[#9b6ad6] bg-[#9b6ad6]/15 text-[#d9c7f2]' : 'border-line text-paper/70'}`} onClick={() => setTab('memories')}>
                  {/* B2 (ficha 0.3): la pestaña pasa a llamarse "Recuerdos y Ventanas" */}
                  {isB2Unlocked(state) ? 'Recuerdos y Ventanas' : 'Recuerdos'}
                </button>
              )}
            </div>
            {tab === 'memories' ? (
              <MemoriesTab state={state} />
            ) : tab === 'goals' ? (
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-paper/50">{hasBoss ? 'Para llegar al jefe' : 'En este lugar'}</p>
                {chips.length ? (
                  <ul className="grid gap-1.5">
                    {chips.map((c) => (
                      <li key={c.label} className={`flex items-center gap-2 rounded-xl border-2 px-3 py-2 text-[15px] ${c.done ? 'border-hp/50 bg-hp/10 text-hp' : 'border-line text-paper/85'}`}>
                        <span aria-hidden="true">{c.done ? '✓' : '○'}</span>
                        {c.label}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-paper/60">No hay objetivos en este lugar.</p>
                )}
              </div>
            ) : (
              <>
              {isShopOpen(state) && <Shop state={state} update={update} />}
              {state.outfits.length < 2 ? (
              <p className="text-sm text-paper/60">Aún tienes un solo atuendo. Gana más en combates, cofres y misiones.</p>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                {state.outfits.map((o) => {
                  const s2 = { ...state, outfit: o }
                  return (
                    <button
                      key={o}
                      onClick={() => update((s) => ({ ...s, outfit: o }))}
                      className={`flex flex-col items-center rounded-xl border-2 p-2 ${state.outfit === o ? 'border-gold bg-gold/10' : 'border-line'}`}
                    >
                      <svg width="64" height="64" viewBox="0 0 32 32" aria-hidden="true">
                        <SpriteBody look={heroLook(s2)} />
                      </svg>
                      <span className="text-sm">{OUTFITS[o].name}</span>
                    </button>
                  )
                })}
              </div>
            )}
              </>
            )}
          </Panel>
        </Overlay>
      )}
    </>
  )
}

/** Tienda de atuendos de Nadia (se abre al terminar Market Day): se compra con las monedas de misiones y minijuegos */
function Shop({ state, update }: { state: GameState; update: Update }) {
  const coins = state.coins ?? 0
  const [note, setNote] = useState<string | null>(null)
  function buy(id: string, price: number) {
    if (state.outfits.includes(id)) return
    if (coins < price) {
      setNote(`Nadia: "Sorry, you need ${price - coins} more coins." Te faltan ${price - coins} monedas.`)
      return
    }
    update((s) => ({ ...s, coins: (s.coins ?? 0) - price, outfits: [...s.outfits, id], outfit: id }))
    setNote(`Nadia: "It really suits you!" Compraste: ${OUTFITS[id].name}. Ya lo llevas puesto.`)
  }
  return (
    <div className="mb-4 rounded-xl border-2 border-gold/50 p-2">
      <div className="mb-2 flex items-center justify-between px-1">
        <p className="text-xs font-semibold uppercase tracking-wide text-gold">Tienda de Nadia</p>
        <p className="text-sm">Monedas: <b className="text-gold">{coins}</b></p>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {SHOP.map(({ id, price }) => {
          const own = state.outfits.includes(id)
          return (
            <button
              key={id}
              onClick={() => buy(id, price)}
              disabled={own}
              className={`flex flex-col items-center rounded-xl border-2 p-2 ${own ? 'border-hp/50 opacity-60' : coins >= price ? 'border-line' : 'border-line opacity-75'}`}
            >
              <svg width="56" height="56" viewBox="0 0 32 32" aria-hidden="true">
                <SpriteBody look={heroLook({ ...state, outfit: id })} />
              </svg>
              <span className="text-sm">{OUTFITS[id].name}</span>
              <span className="text-xs font-semibold text-gold">{own ? 'Comprado' : `${price} monedas`}</span>
            </button>
          )
        })}
      </div>
      {note && <p className="anim-fade-in mt-2 px-1 text-sm text-paper/80">{note}</p>}
      <p className="mt-1 px-1 text-xs text-paper/50">Ganas monedas en misiones y minijuegos.</p>
    </div>
  )
}

/** El teléfono de tu cuarto (B1, apertura): vibra mientras suena */
function PhoneIcon({ ringing }: { ringing: boolean }) {
  return (
    <g className={ringing ? 'anim-wobble' : undefined} style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
      <ellipse cx="16" cy="27" rx="8" ry="2.2" fill="rgba(0,0,0,0.18)" />
      <rect x="10.5" y="9" width="11" height="18" rx="2.2" fill="#2d2d3a" stroke="#c9c2d6" strokeWidth="1" />
      <rect x="12" y="11" width="8" height="12" rx="1" fill={ringing ? '#8fd0d4' : '#4a5560'} />
      {ringing && <path d="M7 12 q-2 4 0 8 M25 12 q2 4 0 8" fill="none" stroke="#e0a526" strokeWidth="1.4" strokeLinecap="round" />}
    </g>
  )
}

/** Una tablilla de piedra con glifos (B1, Inscriptions): brilla mientras tiene algo que leer */
function TabletIcon({ lit }: { lit: boolean }) {
  return (
    <g>
      <ellipse cx="16" cy="29" rx="9" ry="2.2" fill="rgba(0,0,0,0.2)" />
      <path d="M8 29 V9 Q8 4 16 4 Q24 4 24 9 V29 Z" fill="#4a5568" stroke={lit ? '#e0b84a' : '#2e3542'} strokeWidth="1.2" />
      <path d="M11.5 11 h9 M11.5 15 h6 M11.5 19 h9 M11.5 23 h5" stroke={lit ? '#f6e7b4' : '#8d97a8'} strokeWidth="1.4" strokeLinecap="round" />
    </g>
  )
}

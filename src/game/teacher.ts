import { useSyncExternalStore } from 'react'
import type { GameState } from './types'
import { LESSONS } from '../data/lessons'
import { SESSIONS } from '../data/schedule'
import { CITY } from '../data/city'
import { BARRIO } from '../data/barrio'
import { FARM } from '../data/farm'
import { OFFICE } from '../data/office'
import { SCHOOL_PAST } from '../data/schoolPast'
import { CITY_PAST } from '../data/cityPast'
import { BARRIO_PAST } from '../data/barrioPast'
import { FARM_PAST } from '../data/farmPast'
import { CINEMA_PAST } from '../data/cinemaPast'
import { SCHOOL_FUTURE } from '../data/schoolFuture'
import { CITY_FUTURE } from '../data/cityFuture'
import { BARRIO_FUTURE } from '../data/barrioFuture'
import { FARM_FUTURE } from '../data/farmFuture'
import { TOWER_FUTURE } from '../data/towerFuture'
import { SCHOOL } from '../data/school'
import { A2_HOSPITAL, A2_ECHO } from '../data/a2Hospital'
import { A2_CITY, A2_03_CLOSE } from '../data/a2City'
import { A2_WORKSHOP, A2_04_CLOSE } from '../data/a2Workshop'
import { A2_LIBRARY, A2_05_CLOSE } from '../data/a2Library'
import { A2_FARM_PAST, A2_06_CLOSE } from '../data/a2FarmPast'
import { A2_RACE, A2_07_CLOSE } from '../data/a2Race'
import { A2_CAR, A2_08_CLOSE } from '../data/a2Car'
import { A2_MILL, A2_09_CLOSE } from '../data/a2Mill'
import { A2_LEO_HOUSE, A2_10_CLOSE } from '../data/a2LeoHouse'
import { A2_FUTURE, A2_11_CLOSE } from '../data/a2Future'
import { A2_CONTROL, A2_12_CLOSE } from '../data/a2Control'
import { A2_RETURN, A2_13_CLOSE } from '../data/a2Return'
import { A2_PARTY } from '../data/a2Party'
import { A2_MARKET } from '../data/a2Market'
import { A2_DINNER } from '../data/a2Dinner'
import { B1_HOME } from '../data/b1Home'
import { B1_OPENING, closeId } from '../data/b1World'
import { B1_02_LANDED, B1_02_LUMEN, B1_02_PRACTICE } from '../data/b1NewCity'
import { B1_06_ADVERT, B1_06_READ, B1_06_SHELTER } from '../data/b1Shelter'
import { B1_07_ROOM } from '../data/b1Room'
import { B1_09_VALLEY } from '../data/b1Valley'
import { B1_11_ROOM } from '../data/b1ClockRoom'
import { B1_11_FIRE } from '../data/b1FireNight'
import { B1_11_ROADS } from '../data/b1TempleRoads'
import { B1_11_POINT } from '../data/b1FixedPoint'
import { B1_09_STONES } from '../data/b1TempleStones'
import { B1_09_TIME } from '../data/b1TempleTime'
import { B1_06_KENNELS, B1_06_VOLUNTEER1, B1_06_VOLUNTEER2 } from '../data/b1Kennels'
import { B1_06_OFFICE } from '../data/b1EstebanOffice'
import { B1_08_STADIUM } from '../data/b1Stadium'
import { B1_10_FESTIVAL } from '../data/b1Festival'
import { B1_12_HOUSE } from '../data/b1HostHouse'
import { B1_12_GARDEN } from '../data/b1HostGarden'
import { B1_12_CITY } from '../data/b1HostCity'
import { B1_12_PLAZA } from '../data/b1HostPlaza'
import { B1_13_ECHOES } from '../data/b1TempleEchoes'
import { B1_13_HALL } from '../data/b1EchoHall'
import { B1_13_CAMP } from '../data/b1TempleCamp'
import { B1_13_WINDOW } from '../data/b1Window2056'
import { B1_13_SCHOOL } from '../data/b1SchoolMorning'
import { B1_14_LOUNGE } from '../data/b1Lounge'
import { B1_14_HARBOUR } from '../data/b1Harbour'
import { B1_10_TENT } from '../data/b1GamingTent'
import { B1_10_STAGE } from '../data/b1Stage'
import { B1_10_BOSS_DEF } from '../data/b1HeadlinerBoss'
import { B1_08_STANDS } from '../data/b1Stands'
import { B1_08_BOSS, B1_08_CONCOURSE, B1_08_FAN1, B1_08_FAN2 } from '../data/b1Concourse'
import { B1_04_BOSS, B1_04_FINEPRINT, B1_04_FRIEND, B1_04_PHRASAL, B1_04_RESIDENCE, B1_04_RULES, B1_04_WELCOME } from '../data/b1Residence'
import { B1_05_BANK, B1_05_CHEST, B1_05_FLAT, B1_05_GET_USED_TO, B1_05_JOBS, B1_05_LETTER, B1_05_NOTICE1, B1_05_NOTICE2, B1_05_NOTICE_LETTER, B1_05_USED_TO, B1_05_BOSS } from '../data/b1Flat'
import { B1_05_BANK_SCENE } from '../data/b1Bank'
import { B1_04_JEISON, B1_04_NEIGHBOUR1, B1_04_NEIGHBOUR2, B1_04_REPAIR } from '../data/b1Neighbours'
import { B1_03_DOCTOR, B1_03_HOSPITAL, B1_03_NOTEBOOK, B1_03_NOTEBOOK2, B1_03_STATIC, B1_03_TEXTS, B1_03_UNREAD1, B1_03_UNREAD2, B1_03_UNREAD3 } from '../data/b1Words'
import { B1_02_BOSS, B1_02_JACK, B1_02_LUGGAGE, B1_02_TRAV1, B1_02_TRAV2 } from '../data/b1Airport'
import { B1_02_AGENDA, B1_02_FUTURES, B1_02_ROUTE, B1_02_SHOP } from '../data/b1Office'
import { B1_01_ALARM, B1_01_ECHO, B1_01_MESSAGE, B1_01_PRACTICE, B1_01_SCHOOL, B1_01_TALKED } from '../data/b1Accident'
import { enterMemory, memoryFlag } from './memory'

/**
 * Modo profesor: permisos especiales para revisar el juego sin jugarlo entero.
 * Se activa tocando 5 veces el título "English Combat" y escribiendo la clave.
 * Se guarda aparte de la partida, así sigue activo aunque se empiece otra.
 */
export const TEACHER_PIN = 'grimm'

const KEY = 'english-combat-profe'
type Settings = { on: boolean; answers: boolean }
const DEFAULT: Settings = { on: false, answers: false }

let current: Settings = read()
const listeners = new Set<() => void>()

function read(): Settings {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? { ...DEFAULT, ...JSON.parse(raw) } : DEFAULT
  } catch {
    return DEFAULT
  }
}

export function setTeacher(patch: Partial<Settings>) {
  current = { ...current, ...patch }
  try {
    localStorage.setItem(KEY, JSON.stringify(current))
  } catch {
    /* sin almacenamiento: queda activo solo en esta sesión */
  }
  listeners.forEach((l) => l())
}

export function useTeacher(): Settings {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l)
      return () => listeners.delete(l)
    },
    () => current,
  )
}

const add = (list: string[], items: string[]) => [...list, ...items.filter((x) => !list.includes(x))]

function base(s: GameState): GameState {
  return {
    ...s,
    hero: s.hero.name ? s.hero : { ...s.hero, name: 'Alex' },
    interest: s.interest.name ? s.interest : { ...s.interest, name: 'Sofia' },
    talks: { ...s.talks, leo: Math.max(1, s.talks.leo ?? 0) },
    friendship: { ...s.friendship, leo: Math.max(3, s.friendship.leo ?? 0) },
    battle: null,
    hp: s.maxHp,
    // Cada atajo parte de cero en los escenarios, para que no se mezcle con lo que ya se jugó
    defeated: s.defeated.filter((d) => !SCENE_PREFIX.test(d)),
    opened: s.opened.filter((o) => !SCENE_PREFIX.test(o) && !/^(bus-|diary-open-|diary-notified-)/.test(o)),
    keys: {},
    relics: 0,
    recovered: s.recovered.filter((t) => t === 'greetings'),
  }
}

const SCENE_PREFIX = /^(school|city|barrio|board|party|farm|office|past|future)-/

/** Estados preparados para revisar partes del juego */
export const PRESETS: { id: string; label: string; apply: (s: GameState) => GameState }[] = [
  {
    id: 'school-boss',
    label: 'Escuela: listo para el jefe',
    apply: (s) => {
      const b = base(s)
      return {
        ...b,
        screen: 'explore',
        sceneId: 'school',
        pos: { x: 4, y: 11 },
        defeated: add(b.defeated, ['school-m1', 'school-m2', 'school-m3', 'school-patio']),
        keys: { ...b.keys, school: 4 },
        opened: add(b.opened, [...SESSIONS.map((x) => x.id), ...SCHOOL.requirements.map((r) => r.id), 'school-commands']),
        seenLesson: add(b.seenLesson, ['school', 'greetings', 'to-be', 'possessives', 'prepositions', 'imperatives']),
      }
    },
  },
  {
    id: 'school-done',
    label: 'Escuela: terminada (ver el final)',
    apply: (s) => {
      const b = PRESETS[0].apply(s)
      return {
        ...b,
        screen: 'epilogue',
        defeated: add(b.defeated, ['school-boss']),
        relics: Math.max(1, b.relics),
        recovered: add(b.recovered, ['greetings', 'to-be', 'possessives', 'prepositions', 'imperatives']) as GameState['recovered'],
        outfits: add(b.outfits, ['capa']),
      }
    },
  },
  {
    id: 'city-start',
    label: 'Ciudad: recién llegado',
    apply: (s) => {
      const b = PRESETS[1].apply(s)
      return { ...b, screen: 'explore', sceneId: 'city', pos: { ...CITY.start }, opened: add(b.opened, ['school-epilogue', 'diary-open-school', 'bus-city']) }
    },
  },
  {
    id: 'city-boss',
    label: 'Ciudad: listo para el jefe',
    apply: (s) => {
      const b = PRESETS[2].apply(s)
      return {
        ...b,
        pos: { x: 10, y: 12 },
        defeated: add(b.defeated, ['city-m1', 'city-m2', 'city-m3']),
        keys: { ...b.keys, city: 3 },
        opened: add(b.opened, ['city-map', 'city-coffee', 'city-these']),
        seenLesson: add(b.seenLesson, ['city', 'there-is', 'demonstratives', 'ordering']),
      }
    },
  },
  {
    id: 'city-done',
    label: 'Ciudad: terminada (ver el final)',
    apply: (s) => {
      const b = PRESETS[3].apply(s)
      return {
        ...b,
        screen: 'epilogue',
        defeated: add(b.defeated, ['city-boss']),
        relics: Math.max(2, b.relics),
        recovered: add(b.recovered, ['there-is', 'demonstratives', 'ordering']) as GameState['recovered'],
        outfits: add(b.outfits, ['gorra']),
      }
    },
  },
  {
    id: 'barrio-start',
    label: 'Barrio: recién llegado',
    apply: (s) => {
      const b = PRESETS[4].apply(s)
      return { ...b, screen: 'explore', sceneId: 'barrio', pos: { ...BARRIO.start }, opened: add(b.opened, ['city-epilogue', 'diary-open-city', 'bus-barrio']) }
    },
  },
  {
    id: 'barrio-boss',
    label: 'Barrio: listo para el jefe',
    apply: (s) => {
      const b = PRESETS[5].apply(s)
      return {
        ...b,
        pos: { x: 12, y: 10 },
        defeated: add(b.defeated, ['barrio-m1', 'barrio-m2', 'barrio-m3']),
        keys: { ...b.keys, barrio: 3 },
        opened: add(b.opened, ['barrio-invite', 'barrio-photo', 'barrio-likes', 'barrio-ing', 'barrio-have', 'party-started', 'party-cake', 'party-balloons', 'party-radio', 'party-ready']),
        seenLesson: add(b.seenLesson, ['barrio', 'present-simple', 'likes', 'can', 'present-continuous']),
      }
    },
  },
  {
    id: 'barrio-done',
    label: 'Barrio: terminado (ver el final)',
    apply: (s) => {
      const b = PRESETS[6].apply(s)
      return {
        ...b,
        screen: 'epilogue',
        defeated: add(b.defeated, ['barrio-boss']),
        relics: Math.max(3, b.relics),
        recovered: add(b.recovered, ['present-simple', 'likes', 'can', 'present-continuous', 'have-got']) as GameState['recovered'],
        outfits: add(b.outfits, ['sudadera']),
      }
    },
  },
  {
    id: 'farm-start',
    label: 'Granja: recién llegado',
    apply: (s) => {
      const b = PRESETS[7].apply(s)
      return { ...b, screen: 'explore', sceneId: 'farm', pos: { ...FARM.start }, opened: add(b.opened, ['barrio-epilogue', 'diary-open-barrio', 'bus-farm']) }
    },
  },
  {
    id: 'farm-boss',
    label: 'Granja: lista para el jefe',
    apply: (s) => {
      const b = PRESETS[8].apply(s)
      return {
        ...b,
        pos: { x: 11, y: 5 },
        defeated: add(b.defeated, ['farm-m1', 'farm-m2', 'farm-m3']),
        keys: { ...b.keys, farm: 3 },
        opened: add(b.opened, ['farm-guess', 'farm-pens']),
        seenLesson: add(b.seenLesson, ['farm', 'do-does', 'plurals']),
      }
    },
  },
  {
    id: 'farm-done',
    label: 'Granja: terminada (ver el final)',
    apply: (s) => {
      const b = PRESETS[9].apply(s)
      return {
        ...b,
        screen: 'epilogue',
        defeated: add(b.defeated, ['farm-boss']),
        relics: Math.max(4, b.relics),
        recovered: add(b.recovered, ['do-does', 'plurals']) as GameState['recovered'],
        outfits: add(b.outfits, ['overol']),
      }
    },
  },
  {
    id: 'office-start',
    label: 'Oficina: recién llegado',
    apply: (s) => {
      const b = PRESETS[10].apply(s)
      return { ...b, screen: 'explore', sceneId: 'office', pos: { ...OFFICE.start }, opened: add(b.opened, ['farm-epilogue', 'diary-open-farm', 'bus-office']) }
    },
  },
  {
    id: 'office-boss',
    label: 'Oficina: lista para el jefe',
    apply: (s) => {
      const b = PRESETS[11].apply(s)
      return {
        ...b,
        pos: { x: 12, y: 5 },
        defeated: add(b.defeated, ['office-m1', 'office-m2', 'office-m3']),
        keys: { ...b.keys, office: 3 },
        opened: add(b.opened, ['office-planner', 'office-message']),
        seenLesson: add(b.seenLesson, ['office', 'time', 'object-pronouns', 'could-you']),
      }
    },
  },
  {
    id: 'office-done',
    label: 'Oficina: terminada (final de A1)',
    apply: (s) => {
      const b = PRESETS[12].apply(s)
      return {
        ...b,
        screen: 'epilogue',
        defeated: add(b.defeated, ['office-boss']),
        relics: Math.max(5, b.relics),
        recovered: add(b.recovered, ['time', 'object-pronouns', 'could-you']) as GameState['recovered'],
        outfits: add(b.outfits, ['traje']),
      }
    },
  },
  {
    id: 'past-school-start',
    label: 'Pasado · Escuela 1996: recién llegado',
    apply: (s) => {
      const b = PRESETS[13].apply(s)
      return { ...b, screen: 'explore', sceneId: 'school-past', pos: { ...SCHOOL_PAST.start }, opened: add(b.opened, ['office-epilogue', 'diary-open-office', 'bus-school-past']) }
    },
  },
  {
    id: 'school-past-boss',
    label: 'Pasado · Escuela 1996: listo para el jefe',
    apply: (s) => {
      const b = PRESETS[14].apply(s)
      return {
        ...b,
        pos: { x: 10, y: 9 },
        defeated: add(b.defeated, ['school-past-m1']),
        keys: { ...b.keys, 'school-past': 1 },
        opened: add(b.opened, ['past-attendance']),
        seenLesson: add(b.seenLesson, ['school-past', 'was-were']),
      }
    },
  },
  {
    id: 'past-school-done',
    label: 'Pasado · Escuela 1996: terminada',
    apply: (s) => {
      const b = PRESETS[15].apply(s)
      return {
        ...b,
        screen: 'epilogue',
        defeated: add(b.defeated, ['school-past-boss']),
        recovered: add(b.recovered, ['was-were']) as GameState['recovered'],
        outfits: add(b.outfits, ['chaleco']),
      }
    },
  },
  {
    id: 'past-city-start',
    label: 'Pasado · Ciudad 1996: recién llegado',
    apply: (s) => {
      const b = PRESETS[16].apply(s)
      return { ...b, screen: 'explore', sceneId: 'city-past', pos: { ...CITY_PAST.start }, opened: add(b.opened, ['school-past-epilogue', 'bus-city-past']) }
    },
  },
  {
    id: 'city-past-boss',
    label: 'Pasado · Ciudad 1996: listo para el jefe',
    apply: (s) => {
      const b = PRESETS[17].apply(s)
      return {
        ...b,
        pos: { x: 9, y: 11 },
        defeated: add(b.defeated, ['city-past-m1', 'city-past-m2']),
        keys: { ...b.keys, 'city-past': 2 },
        opened: add(b.opened, ['past-sounds']),
        seenLesson: add(b.seenLesson, ['city-past', 'past-regular']),
      }
    },
  },
  {
    id: 'past-city-done',
    label: 'Pasado · Ciudad 1996: terminada',
    apply: (s) => {
      const b = PRESETS[18].apply(s)
      return {
        ...b,
        screen: 'epilogue',
        defeated: add(b.defeated, ['city-past-boss']),
        recovered: add(b.recovered, ['past-regular']) as GameState['recovered'],
        outfits: add(b.outfits, ['cuadros']),
      }
    },
  },
  {
    id: 'past-barrio-start',
    label: 'Pasado · Green Street 1996: recién llegado',
    apply: (s) => {
      const b = PRESETS[19].apply(s)
      return { ...b, screen: 'explore', sceneId: 'barrio-past', pos: { ...BARRIO_PAST.start }, opened: add(b.opened, ['city-past-epilogue', 'bus-barrio-past']) }
    },
  },
  {
    id: 'barrio-past-boss',
    label: 'Pasado · Green Street 1996: listo para el jefe',
    apply: (s) => {
      const b = PRESETS[20].apply(s)
      return {
        ...b,
        pos: { x: 9, y: 11 },
        defeated: add(b.defeated, ['barrio-past-m1', 'barrio-past-m2']),
        keys: { ...b.keys, 'barrio-past': 2 },
        opened: add(b.opened, ['past-verbbook']),
        seenLesson: add(b.seenLesson, ['barrio-past', 'past-irregular']),
      }
    },
  },
  {
    id: 'past-barrio-done',
    label: 'Pasado · Green Street 1996: terminada',
    apply: (s) => {
      const b = PRESETS[21].apply(s)
      return {
        ...b,
        screen: 'epilogue',
        defeated: add(b.defeated, ['barrio-past-boss']),
        recovered: add(b.recovered, ['past-irregular']) as GameState['recovered'],
        outfits: add(b.outfits, ['casco']),
      }
    },
  },
  {
    id: 'past-farm-start',
    label: 'Pasado · Granja 1996: recién llegado',
    apply: (s) => {
      const b = PRESETS[22].apply(s)
      return { ...b, screen: 'explore', sceneId: 'farm-past', pos: { ...FARM_PAST.start }, opened: add(b.opened, ['barrio-past-epilogue', 'bus-farm-past']) }
    },
  },
  {
    id: 'farm-past-boss',
    label: 'Pasado · Granja 1996: listo para el jefe',
    apply: (s) => {
      const b = PRESETS[23].apply(s)
      return {
        ...b,
        pos: { x: 11, y: 5 },
        defeated: add(b.defeated, ['farm-past-m1', 'farm-past-m2']),
        keys: { ...b.keys, 'farm-past': 2 },
        opened: add(b.opened, ['past-mystery']),
        seenLesson: add(b.seenLesson, ['farm-past', 'past-did']),
      }
    },
  },
  {
    id: 'past-farm-done',
    label: 'Pasado · Granja 1996: terminada',
    apply: (s) => {
      const b = PRESETS[24].apply(s)
      return {
        ...b,
        screen: 'epilogue',
        defeated: add(b.defeated, ['farm-past-boss']),
        recovered: add(b.recovered, ['past-did']) as GameState['recovered'],
        outfits: add(b.outfits, ['sombrero']),
      }
    },
  },
  {
    id: 'past-cinema-start',
    label: 'Pasado · Cine 1996: recién llegado',
    apply: (s) => {
      const b = PRESETS[25].apply(s)
      return { ...b, screen: 'explore', sceneId: 'office-past', pos: { ...CINEMA_PAST.start }, opened: add(b.opened, ['farm-past-epilogue', 'bus-office-past']) }
    },
  },
  {
    id: 'office-past-boss',
    label: 'Pasado · Cine 1996: listo para el jefe',
    apply: (s) => {
      const b = PRESETS[26].apply(s)
      return {
        ...b,
        pos: { x: 9, y: 11 },
        defeated: add(b.defeated, ['office-past-m1', 'office-past-m2']),
        keys: { ...b.keys, 'office-past': 2 },
        opened: add(b.opened, ['past-timeline']),
        seenLesson: add(b.seenLesson, ['office-past', 'past-time']),
      }
    },
  },
  {
    id: 'past-cinema-done',
    label: 'Pasado · Cine 1996: terminado (final del pasado)',
    apply: (s) => {
      const b = PRESETS[27].apply(s)
      return {
        ...b,
        screen: 'epilogue',
        defeated: add(b.defeated, ['office-past-boss']),
        recovered: add(b.recovered, ['past-time']) as GameState['recovered'],
        outfits: add(b.outfits, ['boina']),
      }
    },
  },
  {
    id: 'future-school-start',
    label: 'Futuro · Escuela 2056: recién llegado',
    apply: (s) => {
      const b = PRESETS[28].apply(s)
      return { ...b, screen: 'explore', sceneId: 'school-future', pos: { ...SCHOOL_FUTURE.start }, opened: add(b.opened, ['office-past-epilogue', 'bus-school-future']) }
    },
  },
  {
    id: 'school-future-boss',
    label: 'Futuro · Escuela 2056: listo para el jefe',
    apply: (s) => {
      const b = PRESETS[29].apply(s)
      return {
        ...b,
        pos: { x: 4, y: 11 },
        defeated: add(b.defeated, ['school-future-m1']),
        keys: { ...b.keys, 'school-future': 1 },
        opened: add(b.opened, ['future-plan']),
        seenLesson: add(b.seenLesson, ['school-future', 'going-to']),
      }
    },
  },
  {
    id: 'future-school-done',
    label: 'Futuro · Escuela 2056: terminada',
    apply: (s) => {
      const b = PRESETS[30].apply(s)
      return {
        ...b,
        screen: 'epilogue',
        defeated: add(b.defeated, ['school-future-boss']),
        recovered: add(b.recovered, ['going-to']) as GameState['recovered'],
        outfits: add(b.outfits, ['traje-plata']),
      }
    },
  },
  {
    id: 'future-city-start',
    label: 'Futuro · Ciudad 2056: recién llegado',
    apply: (s) => {
      const b = PRESETS[31].apply(s)
      return { ...b, screen: 'explore', sceneId: 'city-future', pos: { ...CITY_FUTURE.start }, opened: add(b.opened, ['school-future-epilogue', 'bus-city-future']) }
    },
  },
  {
    id: 'city-future-boss',
    label: 'Futuro · Ciudad 2056: listo para el jefe',
    apply: (s) => {
      const b = PRESETS[32].apply(s)
      return {
        ...b,
        pos: { x: 10, y: 12 },
        defeated: add(b.defeated, ['city-future-m1', 'city-future-m2']),
        keys: { ...b.keys, 'city-future': 2 },
        opened: add(b.opened, ['future-tour']),
        seenLesson: add(b.seenLesson, ['city-future', 'going-to-neg']),
      }
    },
  },
  {
    id: 'future-city-done',
    label: 'Futuro · Ciudad 2056: terminada',
    apply: (s) => {
      const b = PRESETS[33].apply(s)
      return {
        ...b,
        screen: 'epilogue',
        defeated: add(b.defeated, ['city-future-boss']),
        recovered: add(b.recovered, ['going-to-neg']) as GameState['recovered'],
        outfits: add(b.outfits, ['gafas-holo']),
      }
    },
  },
  {
    id: 'future-barrio-start',
    label: 'Futuro · Green Street 2056: recién llegado',
    apply: (s) => {
      const b = PRESETS[34].apply(s)
      return { ...b, screen: 'explore', sceneId: 'barrio-future', pos: { ...BARRIO_FUTURE.start }, opened: add(b.opened, ['city-future-epilogue', 'bus-barrio-future']) }
    },
  },
  {
    id: 'barrio-future-boss',
    label: 'Futuro · Green Street 2056: listo para el jefe',
    apply: (s) => {
      const b = PRESETS[35].apply(s)
      return {
        ...b,
        pos: { x: 12, y: 8 },
        defeated: add(b.defeated, ['barrio-future-m1', 'barrio-future-m2']),
        keys: { ...b.keys, 'barrio-future': 2 },
        opened: add(b.opened, ['future-party']),
        seenLesson: add(b.seenLesson, ['barrio-future', 'going-to-wh']),
      }
    },
  },
  {
    id: 'future-barrio-done',
    label: 'Futuro · Green Street 2056: terminada',
    apply: (s) => {
      const b = PRESETS[36].apply(s)
      return {
        ...b,
        screen: 'epilogue',
        defeated: add(b.defeated, ['barrio-future-boss']),
        recovered: add(b.recovered, ['going-to-wh']) as GameState['recovered'],
        outfits: add(b.outfits, ['chaqueta-60']),
      }
    },
  },
  {
    id: 'future-farm-start',
    label: 'Futuro · Granja 2056: recién llegado',
    apply: (s) => {
      const b = PRESETS[37].apply(s)
      return { ...b, screen: 'explore', sceneId: 'farm-future', pos: { ...FARM_FUTURE.start }, opened: add(b.opened, ['barrio-future-epilogue', 'bus-farm-future']) }
    },
  },
  {
    id: 'farm-future-boss',
    label: 'Futuro · Granja 2056: listo para el jefe',
    apply: (s) => {
      const b = PRESETS[38].apply(s)
      return {
        ...b,
        pos: { x: 11, y: 5 },
        defeated: add(b.defeated, ['farm-future-m1', 'farm-future-m2']),
        keys: { ...b.keys, 'farm-future': 2 },
        opened: add(b.opened, ['future-predict']),
        seenLesson: add(b.seenLesson, ['farm-future', 'going-to-predict']),
      }
    },
  },
  {
    id: 'future-farm-done',
    label: 'Futuro · Granja 2056: terminada',
    apply: (s) => {
      const b = PRESETS[39].apply(s)
      return {
        ...b,
        screen: 'epilogue',
        defeated: add(b.defeated, ['farm-future-boss']),
        recovered: add(b.recovered, ['going-to-predict']) as GameState['recovered'],
        outfits: add(b.outfits, ['overol-solar']),
      }
    },
  },
  {
    id: 'future-tower-start',
    label: 'Futuro · Torre 2056: recién llegado',
    apply: (s) => {
      const b = PRESETS[40].apply(s)
      return { ...b, screen: 'explore', sceneId: 'office-future', pos: { ...TOWER_FUTURE.start }, opened: add(b.opened, ['farm-future-epilogue', 'bus-office-future']) }
    },
  },
  {
    id: 'office-future-boss',
    label: 'Futuro · Torre 2056: listo para el jefe',
    apply: (s) => {
      const b = PRESETS[41].apply(s)
      return {
        ...b,
        pos: { x: 12, y: 5 },
        defeated: add(b.defeated, ['office-future-m1', 'office-future-m2']),
        keys: { ...b.keys, 'office-future': 2 },
        opened: add(b.opened, ['future-speech']),
        seenLesson: add(b.seenLesson, ['office-future', 'want-to']),
      }
    },
  },
  {
    id: 'future-tower-done',
    label: 'Futuro · Torre 2056: terminada (fin de A1)',
    apply: (s) => {
      const b = PRESETS[42].apply(s)
      return {
        ...b,
        screen: 'epilogue',
        defeated: add(b.defeated, ['office-future-boss']),
        recovered: add(b.recovered, ['want-to']) as GameState['recovered'],
        outfits: add(b.outfits, ['traje-2056']),
      }
    },
  },
  {
    id: 'office-future-stranger',
    label: 'Futuro · Torre 2056: combate contra el desconocido',
    apply: (s) => {
      const b = PRESETS[43].apply(s)
      return { ...b, screen: 'battle', battle: { enemyId: 'office-future-stranger', enemyHp: 12, returnTo: { ...b.pos } } }
    },
  },
  {
    id: 'future-tower-stranger-done',
    label: 'Futuro · Torre 2056: después del desconocido (hospital, cierre de A1)',
    apply: (s) => {
      const b = PRESETS[43].apply(s)
      return { ...b, screen: 'epilogue', defeated: add(b.defeated, ['office-future-stranger']) }
    },
  },
]

/**
 * A2: cada atajo parte de A1 terminado (con el final del desconocido), borra el avance de A2
 * y marca como cerradas solo las misiones anteriores, para entrar a la misión elegida desde el principio.
 */
const A1_END = PRESETS.findIndex((p) => p.id === 'future-tower-stranger-done')
function a2Start(s: GameState, scene: { id: string; start: { x: number; y: number } }, opened: string[], defeated: string[]): GameState {
  const b = PRESETS[A1_END].apply(s)
  return {
    ...b,
    screen: 'explore',
    sceneId: scene.id,
    pos: { ...scene.start },
    opened: add(b.opened.filter((o) => !o.startsWith('a2-')), ['office-future-epilogue', ...opened]),
    defeated: add(b.defeated.filter((d) => !d.startsWith('a2-')), defeated),
  }
}

/** Los cierres de A2 antes de la misión n (3 a 13); 14 = A2 terminado (para los Extras) */
const A2_UNTIL = (n: number) =>
  [A2_03_CLOSE, A2_04_CLOSE, A2_05_CLOSE, A2_06_CLOSE, A2_07_CLOSE, A2_08_CLOSE, A2_09_CLOSE, A2_10_CLOSE, A2_11_CLOSE, A2_12_CLOSE, A2_13_CLOSE].slice(0, Math.max(0, n - 3))

PRESETS.push(
  { id: 'a2-01', label: 'A2-01 · Hospital: inicio de A2', apply: (s) => a2Start(s, A2_HOSPITAL, [], []) },
  { id: 'a2-03', label: 'A2-03 · Ciudad: recién llegado', apply: (s) => a2Start(s, A2_CITY, [], [A2_ECHO]) },
  { id: 'a2-04', label: 'A2-04 · Taller: recién llegado', apply: (s) => a2Start(s, A2_WORKSHOP, [A2_03_CLOSE], [A2_ECHO]) },
  { id: 'a2-05', label: 'A2-05 · Biblioteca: recién llegado', apply: (s) => a2Start(s, A2_LIBRARY, [A2_03_CLOSE, A2_04_CLOSE], [A2_ECHO]) },
  { id: 'a2-06', label: 'A2-06 · Granja River: recién llegado', apply: (s) => a2Start(s, A2_FARM_PAST, [A2_03_CLOSE, A2_04_CLOSE, A2_05_CLOSE], [A2_ECHO]) },
  { id: 'a2-07', label: 'A2-07 · Hipódromo: recién llegado', apply: (s) => a2Start(s, A2_RACE, [A2_03_CLOSE, A2_04_CLOSE, A2_05_CLOSE, A2_06_CLOSE], [A2_ECHO]) },
  { id: 'a2-08', label: 'A2-08 · Camino: recién llegado', apply: (s) => a2Start(s, A2_CAR, A2_UNTIL(8), [A2_ECHO]) },
  { id: 'a2-09', label: 'A2-09 · Molino: recién llegado', apply: (s) => a2Start(s, A2_MILL, A2_UNTIL(9), [A2_ECHO]) },
  { id: 'a2-10', label: 'A2-10 · Casa de Leo: recién llegado', apply: (s) => a2Start(s, A2_LEO_HOUSE, A2_UNTIL(10), [A2_ECHO]) },
  { id: 'a2-11', label: 'A2-11 · Ciudad 2056: recién llegado', apply: (s) => a2Start(s, A2_FUTURE, A2_UNTIL(11), [A2_ECHO]) },
  { id: 'a2-12', label: 'A2-12 · Centro de control: recién llegado', apply: (s) => a2Start(s, A2_CONTROL, A2_UNTIL(12), [A2_ECHO]) },
  { id: 'a2-13', label: 'A2-13 · Hospital (regreso): recién llegado', apply: (s) => a2Start(s, A2_RETURN, A2_UNTIL(13), [A2_ECHO]) },
  { id: 'a2-s3', label: 'A2 · Extras: Make a Wish', apply: (s) => a2Start(s, A2_PARTY, A2_UNTIL(14), [A2_ECHO]) },
  { id: 'a2-s4', label: 'A2 · Extras: Market Day', apply: (s) => a2Start(s, A2_MARKET, A2_UNTIL(14), [A2_ECHO]) },
  { id: 'a2-s5', label: 'A2 · Extras: A Dinner to Remember', apply: (s) => a2Start(s, A2_DINNER, A2_UNTIL(14), [A2_ECHO]) },
)

/**
 * B1: cada atajo parte de A2 terminado (todas las misiones principales cerradas, incluido A2_13_CLOSE),
 * borra el avance de B1 y deja al jugador en el mapa, en la pestaña B1.
 * done = ids de B1 que se marcan como hechos (la apertura y los cierres de las misiones anteriores).
 */
const A2_DONE = [A2_03_CLOSE, A2_04_CLOSE, A2_05_CLOSE, A2_06_CLOSE, A2_07_CLOSE, A2_08_CLOSE, A2_09_CLOSE, A2_10_CLOSE, A2_11_CLOSE, A2_12_CLOSE, A2_13_CLOSE]
function b1Start(s: GameState, done: string[]): GameState {
  const b = a2Start(s, A2_RETURN, A2_DONE, [A2_ECHO])
  return {
    ...b,
    screen: 'world',
    sceneId: B1_HOME.id,
    pos: { ...B1_HOME.start },
    battle: null,
    memory: undefined,
    opened: add(b.opened.filter((o) => !o.startsWith('b1-')), done),
    defeated: b.defeated.filter((d) => !d.startsWith('b1-')),
    // A2 terminado: su lección de when / while ya se vio. Las lecciones de B1 vuelven a salir
    seenLesson: add(b.seenLesson.filter((t) => t !== 'cause-effect' && t !== 'emergencies'), ['past-simple-continuous']) as GameState['seenLesson'],
  }
}

/**
 * Atajos de la misión B1-1 (The Accident) para el panel del profe. Parten de "B1: abrir el nodo 1".
 *  memory: entra al recuerdo · alarm: el amigo ya habló (la secuencia sigue en la alarma) · call: ya sonó la alarma (Call for Help)
 *  epilogue: ya despertaste en tu cuarto · echo: listo para el Smoke Echo (mensaje, lección y práctica hechos)
 */
export function b1Mission1(s: GameState, stage: 'memory' | 'alarm' | 'call' | 'epilogue' | 'echo'): GameState {
  const b = b1Start(s, [B1_OPENING])
  const home = { ...b, sceneId: B1_HOME.id, pos: { ...B1_HOME.start } }
  if (stage === 'memory' || stage === 'alarm' || stage === 'call') {
    const flags = stage === 'memory' ? [] : stage === 'alarm' ? [B1_01_TALKED] : [B1_01_TALKED, B1_01_ALARM]
    const m = enterMemory(home, 1, B1_01_SCHOOL.id, stage === 'memory' ? B1_01_SCHOOL.start : { x: 7, y: 2 })
    return { ...m, opened: add(m.opened, flags) }
  }
  const epi = { ...home, screen: 'explore' as const, pos: { x: 6, y: 4 }, opened: add(home.opened, [memoryFlag(1)]) }
  if (stage === 'epilogue') return epi
  return { ...epi, pos: { x: 7, y: 4 }, opened: add(epi.opened, [B1_01_MESSAGE, B1_01_PRACTICE]), seenLesson: add(epi.seenLesson, ['cause-effect']) as GameState['seenLesson'], defeated: epi.defeated.filter((d) => d !== B1_01_ECHO) }
}

/**
 * Atajos de la misión B1-2 (A New City) para el panel del profe. Parten de "B1: abrir el nodo 2".
 *  plane: empieza en el avión (la charla sale al entrar) · airport: ya aterrizó, en el aeropuerto junto a la puerta del avión
 *  trav1: lección y práctica de Leo hechas (viajero 1 junto a la cinta) · luggage: viajeros vencidos (empleado de Objetos Perdidos)
 *  jack: Lost Luggage hecho (Jack junto a las puertas de la derecha)
 *  shop: Jack vencido (frente a la tienda) · office: tienda hecha (frente a la oficina) · route: oficina hecha (frente a la calle)
 *  boss: Route Challenge hecho (Captain Delay al final de la calle) · close: jefe vencido (Leo en la calle, listo para el cierre)
 */
export function b1Mission2(s: GameState, stage: 'plane' | 'airport' | 'trav1' | 'luggage' | 'jack' | 'shop' | 'office' | 'route' | 'boss' | 'close'): GameState {
  const b = b1Start(s, [B1_OPENING, closeId(1)])
  const lumen = { ...b, screen: 'explore' as const, sceneId: B1_02_LUMEN.id, pos: { ...B1_02_LUMEN.start } }
  if (stage === 'plane') return lumen
  const air = { ...lumen, pos: { x: 6, y: 2 }, opened: add(lumen.opened, [B1_02_LANDED]) }
  if (stage === 'airport') return air
  const t1 = { ...air, pos: { x: 13, y: 5 }, opened: add(air.opened, [B1_02_PRACTICE]), seenLesson: add(air.seenLesson, ['pp-yet-already']) as GameState['seenLesson'] }
  if (stage === 'trav1') return t1
  const lug = { ...t1, pos: { x: 14, y: 6 }, defeated: add(t1.defeated, [B1_02_TRAV1, B1_02_TRAV2]) }
  if (stage === 'luggage') return lug
  const jack = { ...lug, pos: { x: 14, y: 3 }, opened: add(lug.opened, [B1_02_LUGGAGE]) }
  if (stage === 'jack') return jack
  const shop = { ...jack, pos: { x: 15, y: 1 }, defeated: add(jack.defeated, [B1_02_JACK]) }
  if (stage === 'shop') return shop
  const office = { ...shop, pos: { x: 15, y: 4 }, opened: add(shop.opened, [B1_02_SHOP]) }
  if (stage === 'office') return office
  const route = { ...office, pos: { x: 15, y: 7 }, opened: add(office.opened, [B1_02_AGENDA, B1_02_FUTURES]), seenLesson: add(office.seenLesson, ['futures-b1']) as GameState['seenLesson'] }
  if (stage === 'route') return route
  const boss = { ...route, pos: { x: 21, y: 7 }, opened: add(route.opened, [B1_02_ROUTE]) }
  if (stage === 'boss') return boss
  return { ...boss, pos: { x: 18, y: 7 }, defeated: add(boss.defeated, [B1_02_BOSS]) }
}

/**
 * Atajos de la misión B1-3 (Words on a Screen, recuerdo) para el panel del profe. Parten de "B1: abrir el nodo 3".
 *  memory: entra al recuerdo (habitación del hospital) · notebook: ya hablaste con la médica (junto al cuaderno del apartamento)
 *  texts: página 1 hecha (junto al teléfono, Text Only) · notebook2: Text Only hecho (junto al cuaderno de la página 2)
 *  unread: página 2 hecha (primer Unread Message) · static: los 3 Unread Messages vencidos (The Static) · close: jefe vencido (teléfono del cierre)
 */
export function b1Mission3(s: GameState, stage: 'memory' | 'notebook' | 'texts' | 'notebook2' | 'unread' | 'static' | 'close'): GameState {
  const b = b1Start(s, [B1_OPENING, closeId(1), closeId(2)])
  // Las lecciones del cuaderno vuelven a salir
  const present = { ...b, sceneId: B1_02_LUMEN.id, pos: { x: 18, y: 7 }, seenLesson: b.seenLesson.filter((t) => t !== 'informal-messages' && t !== 'present-perfect-cont') }
  const pos = { memory: B1_03_HOSPITAL.start, notebook: { x: 15, y: 3 }, texts: { x: 17, y: 2 }, notebook2: { x: 15, y: 3 }, unread: { x: 17, y: 3 }, static: { x: 15, y: 2 }, close: { x: 17, y: 3 } }[stage]
  const m = enterMemory(present, 3, B1_03_HOSPITAL.id, pos)
  const all = [B1_03_DOCTOR, B1_03_NOTEBOOK, B1_03_TEXTS, B1_03_NOTEBOOK2]
  const flags = { memory: [], notebook: [B1_03_DOCTOR], texts: [B1_03_DOCTOR, B1_03_NOTEBOOK], notebook2: [B1_03_DOCTOR, B1_03_NOTEBOOK, B1_03_TEXTS], unread: all, static: all, close: all }[stage]
  const beaten = { static: [B1_03_UNREAD1, B1_03_UNREAD2, B1_03_UNREAD3], close: [B1_03_UNREAD1, B1_03_UNREAD2, B1_03_UNREAD3, B1_03_STATIC] }[stage as 'static' | 'close'] ?? []
  const lessons = stage === 'texts' || stage === 'notebook2' ? ['informal-messages'] : stage === 'unread' || stage === 'static' || stage === 'close' ? ['informal-messages', 'present-perfect-cont'] : []
  return { ...m, opened: add(m.opened, flags), defeated: add(m.defeated, beaten), seenLesson: add(m.seenLesson, lessons) as GameState['seenLesson'] }
}

/**
 * Atajos de la misión B1-4 (House Rules) para el panel del profe. Parten de "B1: abrir el nodo 4".
 *  start: entra a la residencia (frente al mostrador de Marisol) · lesson: ya hablaste con Marisol (junto a Maya, la lección sale de nuevo)
 *  fineprint: lección y práctica de Maya hechas (junto a Maya, listo para The Fine Print)
 *  jeison: The Fine Print hecho (en el pasillo, junto a Jeison) · neighbours: Jeison hecho (vecino 1 en el pasillo)
 *  repair: los dos vecinos vencidos (frente a tu cuarto, listo para el Repair Shop)
 *  bank: Repair Shop hecho (en el banco, frente a Ricardo) · phrasal: ya hablaste con Ricardo (junto a Maya; la lección sale de nuevo)
 *  boss: todo lo anterior hecho (en el vestíbulo, frente a Mr. Fine Print) · maya: jefe vencido (junto a Maya, la charla sale al hablarle)
 *  close: charla con Maya hecha (frente al mostrador de Marisol, listo para el cierre)
 */
export function b1Mission4(s: GameState, stage: 'start' | 'lesson' | 'fineprint' | 'jeison' | 'neighbours' | 'repair' | 'bank' | 'phrasal' | 'boss' | 'maya' | 'close'): GameState {
  const b = b1Start(s, [B1_OPENING, closeId(1), closeId(2), closeId(3)])
  const home = { ...b, screen: 'explore' as const, sceneId: B1_04_RESIDENCE.id, pos: { ...B1_04_RESIDENCE.start }, seenLesson: b.seenLesson.filter((t) => t !== 'obligation-b1') }
  if (stage === 'start') return home
  const lesson = { ...home, pos: { x: 4, y: 5 }, opened: add(home.opened, [B1_04_WELCOME]) }
  if (stage === 'lesson') return lesson
  const fine = { ...lesson, opened: add(lesson.opened, [B1_04_RULES]), seenLesson: add(lesson.seenLesson, ['obligation-b1']) as GameState['seenLesson'] }
  if (stage === 'fineprint') return fine
  const jeison = { ...fine, pos: { x: 11, y: 3 }, opened: add(fine.opened, [B1_04_FINEPRINT]) }
  if (stage === 'jeison') return jeison
  const nb = { ...jeison, pos: { x: 11, y: 4 }, opened: add(jeison.opened, [B1_04_JEISON]), defeated: jeison.defeated.filter((d) => d !== B1_04_NEIGHBOUR1 && d !== B1_04_NEIGHBOUR2) }
  if (stage === 'neighbours') return nb
  const rep = { ...nb, pos: { x: 14, y: 3 }, defeated: add(nb.defeated, [B1_04_NEIGHBOUR1, B1_04_NEIGHBOUR2]) }
  if (stage === 'repair') return rep
  const bank = { ...rep, pos: { x: 24, y: 2 }, opened: add(rep.opened, [B1_04_REPAIR]), seenLesson: rep.seenLesson.filter((t) => t !== 'bank-phrasal') }
  if (stage === 'bank') return bank
  const phr = { ...bank, pos: { x: 25, y: 5 }, opened: add(bank.opened, ['b1-04-ricardo']) }
  if (stage === 'phrasal') return phr
  // La charla de Maya y el cierre (y su animación de fragmentos) vuelven a salir
  const boss = {
    ...phr,
    pos: { x: 6, y: 4 },
    opened: add(phr.opened, [B1_04_PHRASAL]).filter((o) => o !== B1_04_FRIEND && o !== 'b1-04-close' && o !== 'b1-04-fragments'),
    seenLesson: add(phr.seenLesson, ['bank-phrasal']) as GameState['seenLesson'],
    defeated: phr.defeated.filter((d) => d !== B1_04_BOSS),
  }
  if (stage === 'boss') return boss
  const maya = { ...boss, pos: { x: 4, y: 5 }, defeated: add(boss.defeated, [B1_04_BOSS]) }
  if (stage === 'maya') return maya
  return { ...maya, pos: { x: 5, y: 4 }, opened: add(maya.opened, [B1_04_FRIEND]) }
}

/**
 * Atajos de la misión B1-5 (Nothing Left, recuerdo) para el panel del profe. Parten de "B1: abrir el nodo 5".
 *  letter: entra al recuerdo (el apartamento de L, frente al director) · notebook: carta hecha (junto al cuaderno; la lección sale de nuevo)
 *  jobs: página 12 hecha (junto al periódico y el computador, listo para los anuncios)
 *  bank: anuncios hechos (en el banco, frente al banquero) · notebook2: banco hecho (junto al cuaderno; la página 13 sale de nuevo)
 *  chest: página 13 hecha (junto a las cajas, listo para el Memory Chest)
 *  notice: Memory Chest hecho (junto a la carta bajo la puerta) · evictions: carta leída (los 2 Eviction Notice, frente al primero)
 *  boss: los 2 avisos vencidos (frente a The Collector) · close: jefe vencido (junto a tu caja, listo para el cierre)
 */
export function b1Mission5(s: GameState, stage: 'letter' | 'notebook' | 'jobs' | 'bank' | 'notebook2' | 'chest' | 'notice' | 'evictions' | 'boss' | 'close'): GameState {
  const b = b1Start(s, [B1_OPENING, closeId(1), closeId(2), closeId(3), closeId(4)])
  const present = { ...b, sceneId: B1_04_RESIDENCE.id, pos: { ...B1_04_RESIDENCE.start }, recovered: b.recovered.filter((t) => t !== 'used-to' && t !== 'get-used-to' && t !== 'jobs-b1'), seenLesson: b.seenLesson.filter((t) => t !== 'used-to' && t !== 'get-used-to'), opened: b.opened.filter((o) => !o.startsWith('b1-05-')) }
  const pos = { letter: { x: 9, y: 2 }, notebook: { x: 5, y: 4 }, jobs: { x: 3, y: 5 }, bank: { x: 4, y: 3 }, notebook2: { x: 5, y: 4 }, chest: { x: 7, y: 5 }, notice: { x: 10, y: 3 }, evictions: { x: 8, y: 3 }, boss: { x: 9, y: 3 }, close: { x: 8, y: 4 } }[stage]
  const m = enterMemory(present, 5, stage === 'bank' ? B1_05_BANK_SCENE.id : B1_05_FLAT.id, pos)
  const a = [B1_05_LETTER, B1_05_USED_TO, B1_05_JOBS]
  const flags = { letter: [], notebook: [B1_05_LETTER], jobs: [B1_05_LETTER, B1_05_USED_TO], bank: a, notebook2: [...a, B1_05_BANK], chest: [...a, B1_05_BANK, B1_05_GET_USED_TO], notice: [...a, B1_05_BANK, B1_05_GET_USED_TO, B1_05_CHEST], evictions: [...a, B1_05_BANK, B1_05_GET_USED_TO, B1_05_CHEST, B1_05_NOTICE_LETTER], boss: [...a, B1_05_BANK, B1_05_GET_USED_TO, B1_05_CHEST, B1_05_NOTICE_LETTER], close: [...a, B1_05_BANK, B1_05_GET_USED_TO, B1_05_CHEST, B1_05_NOTICE_LETTER] }[stage]
  const lessons = stage === 'letter' || stage === 'notebook' ? [] : stage === 'chest' || stage === 'notice' || stage === 'evictions' || stage === 'boss' || stage === 'close' ? ['used-to', 'get-used-to'] : ['used-to']
  return { ...m, opened: add(m.opened, flags), defeated: add(m.defeated.filter((d) => d !== B1_05_NOTICE1 && d !== B1_05_NOTICE2 && d !== B1_05_BOSS), stage === 'boss' ? [B1_05_NOTICE1, B1_05_NOTICE2] : stage === 'close' ? [B1_05_NOTICE1, B1_05_NOTICE2, B1_05_BOSS] : []), seenLesson: add(m.seenLesson, lessons) as GameState['seenLesson'] }
}

/**
 * Atajos de la misión B1-6 (First Job, presente) para el panel del profe. Parten de "B1: abrir el nodo 6".
 *  lesson: en el refugio, frente a Ms. Haddad (la lección sale de nuevo) · board: lección hecha (junto al tablón)
 *  apply: tablón hecho (junto a la mesa de postulación) · nayi / dogs: bloque B, en las jaulas (ver abajo)
 */
export function b1Mission6(s: GameState, stage: 'lesson' | 'board' | 'apply' | 'nayi' | 'dogs' | 'experience' | 'volunteers' | 'interview' | 'boss' | 'leo' | 'close'): GameState {
  const b = b1Start(s, [B1_OPENING, closeId(1), closeId(2), closeId(3), closeId(4), closeId(5)])
  const home = { ...b, screen: 'explore' as const, sceneId: B1_06_SHELTER.id, pos: { x: 6, y: 3 }, opened: b.opened.filter((o) => !o.startsWith('b1-06-')), seenLesson: b.seenLesson.filter((t) => t !== 'work-english') }
  if (stage === 'lesson') return home
  const board = { ...home, pos: { x: 8, y: 2 }, opened: add(home.opened, [B1_06_ADVERT]), seenLesson: add(home.seenLesson, ['work-english']) as GameState['seenLesson'] }
  if (stage === 'board') return board
  const apply = { ...board, pos: { x: 8, y: 3 }, opened: add(board.opened, [B1_06_READ]) }
  if (stage === 'apply') return apply
  // Bloque B: en las jaulas. nayi: frente a Nayi (la lección sale de nuevo) · dogs: lección hecha (junto al tablero de pedidos)
  const nayi = { ...apply, sceneId: B1_06_KENNELS.id, pos: { x: 5, y: 3 }, opened: add(apply.opened, ['b1-06-apply']), seenLesson: apply.seenLesson.filter((t) => t !== 'relative-clauses') }
  if (stage === 'nayi') return nayi
  const dogs = { ...nayi, pos: { x: 9, y: 3 }, opened: add(nayi.opened, ['b1-06-nayi']), seenLesson: add(nayi.seenLesson, ['relative-clauses']) as GameState['seenLesson'] }
  if (stage === 'dogs') return dogs
  // Bloque C. experience: frente a Nayi (la lección sale de nuevo) · volunteers: frente al primer voluntario · interview: en la oficina, frente a Esteban
  const vol = [B1_06_VOLUNTEER1, B1_06_VOLUNTEER2]
  const exp = { ...dogs, pos: { x: 5, y: 3 }, opened: add(dogs.opened, ['b1-06-dogs']), defeated: dogs.defeated.filter((d) => !vol.includes(d)), seenLesson: dogs.seenLesson.filter((t) => t !== 'experience-b1') }
  if (stage === 'experience') return exp
  const volunteers = { ...exp, pos: { x: 6, y: 4 }, opened: add(exp.opened, ['b1-06-experience']), seenLesson: add(exp.seenLesson, ['experience-b1']) as GameState['seenLesson'] }
  if (stage === 'volunteers') return volunteers
  // La charla de Leo, el cierre y su animación de fragmentos vuelven a salir
  const interview = {
    ...volunteers,
    sceneId: B1_06_OFFICE.id,
    pos: { x: 3, y: 3 },
    defeated: add(volunteers.defeated, vol).filter((d) => d !== 'b1-06-boss'),
    opened: volunteers.opened.filter((o) => o !== 'b1-06-interview' && o !== 'b1-06-friend' && o !== 'b1-06-close' && o !== 'b1-06-fragments'),
  }
  if (stage === 'interview') return interview
  // Bloque D. boss: entrevista hecha (frente a The Interviewer) · leo: jefe vencido (junto a Leo) · close: charla hecha (frente a Esteban)
  const boss = { ...interview, opened: add(interview.opened, ['b1-06-interview']) }
  if (stage === 'boss') return boss
  const leo = { ...boss, pos: { x: 5, y: 3 }, defeated: add(boss.defeated, ['b1-06-boss']) }
  if (stage === 'leo') return leo
  return { ...leo, pos: { x: 3, y: 3 }, opened: add(leo.opened, ['b1-06-friend']) }
}

PRESETS.push(
  { id: 'b1-start', label: 'B1: inicio (A2 completo, sin apertura)', apply: (s) => b1Start(s, []) },
  { id: 'b1-opened', label: 'B1: después de la apertura', apply: (s) => b1Start(s, [B1_OPENING]) },
  ...Array.from({ length: 14 }, (_, k) => {
    const n = k + 1
    return {
      id: `b1-node-${n}`,
      label: `B1: abrir el nodo ${n}`,
      apply: (s: GameState) => b1Start(s, [B1_OPENING, ...Array.from({ length: n - 1 }, (_, j) => closeId(j + 1))]),
    }
  }),
)

/** B2 (ficha 0): B1 completo (los 14 cierres). Con apertura: además el lugar 1 de B2 queda abierto. Núcleo: n cierres de B2 */
const B1_ALL = [B1_OPENING, ...Array.from({ length: 14 }, (_, j) => closeId(j + 1))]
const b2Start = (s: GameState, extra: string[]) => {
  const b = b1Start(s, B1_ALL)
  return { ...b, opened: add(b.opened.filter((o) => !o.startsWith('b2-')), extra) }
}
const b2Close = (n: number) => `b2-${String(n).padStart(2, '0')}-close`
PRESETS.push(
  { id: 'b2-start', label: 'B2: inicio (B1 completo, sin apertura)', apply: (s) => b2Start(s, []) },
  { id: 'b2-opened', label: 'B2: después de la apertura', apply: (s) => b2Start(s, ['b2-00-opening']) },
  { id: 'b2-01', label: 'B2-01: el paseo del puerto (bloque 1)', apply: (s) => ({ ...b2Start(s, ['b2-00-opening']), screen: 'explore' as const, sceneId: 'b2-01-port', pos: { x: 5, y: 3 } }) },
  { id: 'b2-01-b2', label: 'B2-01: bloque 2 (reacciones, chat y jefe)', apply: (s) => ({ ...b2Start(s, ['b2-00-opening', 'b2-01-breakfast', 'b2-01-catchup', 'b2-01-marisol-talk', 'b2-01-jeison-talk', 'b2-01-nayi-talk', 'b2-01-ppcont']), screen: 'explore' as const, sceneId: 'b2-01-port', pos: { x: 5, y: 3 } }) },
  { id: 'b2-01-b3', label: 'B2-01: bloque 3 (eco vencido: amistad y cierre)', apply: (s) => { const b = b2Start(s, ['b2-00-opening', 'b2-01-breakfast', 'b2-01-catchup', 'b2-01-marisol-talk', 'b2-01-jeison-talk', 'b2-01-nayi-talk', 'b2-01-ppcont', 'b2-01-reactions', 'b2-01-chat']); return { ...b, defeated: add(b.defeated, ['b2-01-silence1', 'b2-01-silence2', 'b2-01-boss']), screen: 'explore' as const, sceneId: 'b2-01-port', pos: { x: 5, y: 3 } } } },
  { id: 'b2-02', label: 'B2-02: la redacción del Herald (bloque 1)', apply: (s) => ({ ...b2Start(s, ['b2-00-opening', b2Close(1)]), screen: 'explore' as const, sceneId: 'b2-02-herald', pos: { x: 5, y: 3 } }) },
  { id: 'b2-02-b2', label: 'B2-02: bloque 2 (entrevista, Fact Check y jefe)', apply: (s) => ({ ...b2Start(s, ['b2-00-opening', b2Close(1), 'b2-02-arrival', 'b2-02-ppc', 'b2-02-interview-prep']), screen: 'explore' as const, sceneId: 'b2-02-herald', pos: { x: 5, y: 3 } }) },
  { id: 'b2-02-b3', label: 'B2-02: bloque 3 (The Deadline vencido: Viktor y cierre)', apply: (s) => { const b = b2Start(s, ['b2-00-opening', b2Close(1), 'b2-02-arrival', 'b2-02-ppc', 'b2-02-interview-prep', 'b2-02-interview', 'b2-02-style', 'b2-02-styleguide', 'b2-02-meeting', 'b2-02-patterns', 'b2-02-factcheck']); return { ...b, defeated: add(b.defeated, ['b2-02-intern1', 'b2-02-intern2', 'b2-02-boss']), screen: 'explore' as const, sceneId: 'b2-02-herald', pos: { x: 5, y: 3 } } } },
  { id: 'b2-03', label: 'B2-03: Ventana 2061, la escuela nocturna (bloque 1)', apply: (s) => ({ ...b2Start(s, ['b2-00-opening', b2Close(1), b2Close(2)]), b2Window: { n: 3, year: 2061, returnTo: { sceneId: 'b2-02-herald', pos: { x: 5, y: 3 } }, phase: 'in' as const }, screen: 'explore' as const, sceneId: 'b2-03-school', pos: { x: 3, y: 4 } }) },
  { id: 'b2-03-b2', label: 'B2-03: bloque 2 (la alarma, Unheard y Panic)', apply: (s) => ({ ...b2Start(s, ['b2-00-opening', b2Close(1), b2Close(2), 'b2-03-hello', 'b2-03-class', 'b2-03-senses', 'b2-03-adult', 'b2-03-feelings', 'b2-03-diary']), b2Window: { n: 3, year: 2061, returnTo: { sceneId: 'b2-02-herald', pos: { x: 5, y: 3 } } }, screen: 'explore' as const, sceneId: 'b2-03-school', pos: { x: 11, y: 2 } }) },
  { id: 'b2-03-b3', label: 'B2-03: bloque 3 (Panic vencido: los bomberos y la salida)', apply: (s) => { const b = b2Start(s, ['b2-00-opening', b2Close(1), b2Close(2), 'b2-03-hello', 'b2-03-class', 'b2-03-senses', 'b2-03-adult', 'b2-03-feelings', 'b2-03-diary', 'b2-03-alarm', 'b2-03-unheard', 'b2-03-freeze', 'b2-03-injury']); return { ...b, defeated: add(b.defeated, ['b2-03-shadow1', 'b2-03-shadow2', 'b2-03-boss']), b2Window: { n: 3, year: 2061, returnTo: { sceneId: 'b2-02-herald', pos: { x: 5, y: 3 } } }, screen: 'explore' as const, sceneId: 'b2-03-school', pos: { x: 13, y: 1 } } } },
  { id: 'b2-04', label: 'B2-04: Fake Profile, la residencia y el banco (bloque 1)', apply: (s) => ({ ...b2Start(s, ['b2-00-opening', b2Close(1), b2Close(2), b2Close(3)]), screen: 'explore' as const, sceneId: 'b2-04-residence', pos: { x: 4, y: 6 } }) },
  { id: 'b2-04-b2', label: 'B2-04: bloque 2 (detective, Phishing Bots y The Catfish)', apply: (s) => ({ ...b2Start(s, ['b2-00-opening', b2Close(1), b2Close(2), b2Close(3), 'b2-04-profile', 'b2-04-security', 'b2-04-modals', 'b2-04-neednt']), screen: 'explore' as const, sceneId: 'b2-04-residence', pos: { x: 4, y: 6 } }) },
  { id: 'b2-04-b3', label: 'B2-04: bloque 3 (The Catfish vencido: Leo y el cierre)', apply: (s) => { const b = b2Start(s, ['b2-00-opening', b2Close(1), b2Close(2), b2Close(3), 'b2-04-profile', 'b2-04-security', 'b2-04-modals', 'b2-04-neednt', 'b2-04-detective', 'b2-04-jeison-talk', 'b2-04-bank', 'b2-04-echo']); return { ...b, defeated: add(b.defeated, ['b2-04-bot1', 'b2-04-bot2', 'b2-04-boss']), screen: 'explore' as const, sceneId: 'b2-04-residence', pos: { x: 4, y: 6 } } } },
  { id: 'b2-05', label: 'B2-05: Voice Blackouts, el puerto de noche (bloque 1)', apply: (s) => ({ ...b2Start(s, ['b2-00-opening', b2Close(1), b2Close(2), b2Close(3), b2Close(4)]), screen: 'explore' as const, sceneId: 'b2-05-port', pos: { x: 12, y: 3 } }) },
  { id: 'b2-05-b2', label: 'B2-05: bloque 2 (Fact Check, Rumour Gulls y The Tabloid)', apply: (s) => ({ ...b2Start(s, ['b2-00-opening', b2Close(1), b2Close(2), b2Close(3), b2Close(4), 'b2-05-arrival', 'b2-05-verbs-to', 'b2-05-tomas-talk', 'b2-05-captain-talk', 'b2-05-verbs-ing', 'b2-05-zoe-talk', 'b2-05-press']), screen: 'explore' as const, sceneId: 'b2-05-port', pos: { x: 4, y: 3 } }) },
  { id: 'b2-05-b3', label: 'B2-05: bloque 3 (The Tabloid vencido: Zoe, Tomás y el cierre)', apply: (s) => { const b = b2Start(s, ['b2-00-opening', b2Close(1), b2Close(2), b2Close(3), b2Close(4), 'b2-05-arrival', 'b2-05-verbs-to', 'b2-05-tomas-talk', 'b2-05-captain-talk', 'b2-05-verbs-ing', 'b2-05-zoe-talk', 'b2-05-press', 'b2-05-factcheck']); return { ...b, defeated: add(b.defeated, ['b2-05-gull1', 'b2-05-gull2', 'b2-05-boss']), screen: 'explore' as const, sceneId: 'b2-05-port', pos: { x: 15, y: 3 } } } },
  { id: 'b2-06', label: 'B2-06: Ventana 2062, el laboratorio de Vocalis (bloque 1)', apply: (s) => ({ ...b2Start(s, ['b2-00-opening', b2Close(1), b2Close(2), b2Close(3), b2Close(4), b2Close(5)]), b2Window: { n: 6, year: 2062, returnTo: { sceneId: 'b2-05-port', pos: { x: 12, y: 3 } }, phase: 'in' as const }, screen: 'explore' as const, sceneId: 'b2-06-lab', pos: { x: 4, y: 4 } }) },
  { id: 'b2-06-b2', label: 'B2-06: bloque 2 (gráficas, memo, prueba 7 y The Prototype)', apply: (s) => ({ ...b2Start(s, ['b2-00-opening', b2Close(1), b2Close(2), b2Close(3), b2Close(4), b2Close(5), 'b2-06-arrival', 'b2-06-words', 'b2-06-clippings', 'b2-06-unheard']), b2Window: { n: 6, year: 2062, returnTo: { sceneId: 'b2-05-port', pos: { x: 12, y: 3 } } }, screen: 'explore' as const, sceneId: 'b2-06-lab', pos: { x: 8, y: 3 } }) },
  { id: 'b2-06-b3', label: 'B2-06: bloque 3 (The Prototype vencido: la pantalla final y la salida)', apply: (s) => { const b = b2Start(s, ['b2-00-opening', b2Close(1), b2Close(2), b2Close(3), b2Close(4), b2Close(5), 'b2-06-arrival', 'b2-06-words', 'b2-06-clippings', 'b2-06-unheard', 'b2-06-trends', 'b2-06-memo', 'b2-06-finding']); return { ...b, defeated: add(b.defeated, ['b2-06-drone1', 'b2-06-drone2', 'b2-06-boss']), b2Window: { n: 6, year: 2062, returnTo: { sceneId: 'b2-05-port', pos: { x: 12, y: 3 } } }, screen: 'explore' as const, sceneId: 'b2-06-lab', pos: { x: 12, y: 9 } } } },
  { id: 'b2-07', label: 'B2-07: The Old Building, el barrio antiguo (bloque 1)', apply: (s) => ({ ...b2Start(s, ['b2-00-opening', b2Close(1), b2Close(2), b2Close(3), b2Close(4), b2Close(5), b2Close(6)]), screen: 'explore' as const, sceneId: 'b2-07-oldtown', pos: { x: 14, y: 3 } }) },
  { id: 'b2-07-b2', label: 'B2-07: bloque 2 (la reunión vecinal, Rent Raisers y The Developer)', apply: (s) => ({ ...b2Start(s, ['b2-00-opening', b2Close(1), b2Close(2), b2Close(3), b2Close(4), b2Close(5), b2Close(6), 'b2-07-arrival', 'b2-07-change', 'b2-07-rosa-talk', 'b2-07-explore', 'b2-07-poster', 'b2-07-conditions', 'b2-07-get']), screen: 'explore' as const, sceneId: 'b2-07-oldtown', pos: { x: 18, y: 3 } }) },
  { id: 'b2-07-b3', label: 'B2-07: bloque 3 (The Developer vencido: Oliver, Sam y el cierre)', apply: (s) => { const b = b2Start(s, ['b2-00-opening', b2Close(1), b2Close(2), b2Close(3), b2Close(4), b2Close(5), b2Close(6), 'b2-07-arrival', 'b2-07-change', 'b2-07-rosa-talk', 'b2-07-explore', 'b2-07-poster', 'b2-07-conditions', 'b2-07-get', 'b2-07-debate', 'b2-07-two-exits']); return { ...b, defeated: add(b.defeated, ['b2-07-raiser1', 'b2-07-raiser2', 'b2-07-boss']), screen: 'explore' as const, sceneId: 'b2-07-oldtown', pos: { x: 9, y: 2 } } } },
  { id: 'b2-08', label: 'B2-08: Ventana 2064, las oficinas de Vocalis (bloque 1)', apply: (s) => ({ ...b2Start(s, ['b2-00-opening', b2Close(1), b2Close(2), b2Close(3), b2Close(4), b2Close(5), b2Close(6), b2Close(7)]), b2Window: { n: 8, year: 2064, returnTo: { sceneId: 'b2-07-oldtown', pos: { x: 14, y: 3 } }, phase: 'in' as const }, screen: 'explore' as const, sceneId: 'b2-08-vocalis', pos: { x: 3, y: 3 } }) },
  { id: 'b2-08-b2', label: 'B2-08: bloque 2 (manual, correos, The Fine Print, lanzamiento y The Salesman)', apply: (s) => ({ ...b2Start(s, ['b2-00-opening', b2Close(1), b2Close(2), b2Close(3), b2Close(4), b2Close(5), b2Close(6), b2Close(7), 'b2-08-arrival', 'b2-08-compare', 'b2-08-survey', 'b2-08-unheard']), b2Window: { n: 8, year: 2064, returnTo: { sceneId: 'b2-07-oldtown', pos: { x: 14, y: 3 } } }, screen: 'explore' as const, sceneId: 'b2-08-vocalis', pos: { x: 8, y: 3 } }) },
  { id: 'b2-08-b3', label: 'B2-08: bloque 3 (The Salesman vencido: la nota de Mensah y la salida)', apply: (s) => { const b = b2Start(s, ['b2-00-opening', b2Close(1), b2Close(2), b2Close(3), b2Close(4), b2Close(5), b2Close(6), b2Close(7), 'b2-08-arrival', 'b2-08-compare', 'b2-08-survey', 'b2-08-unheard', 'b2-08-perks', 'b2-08-acronyms', 'b2-08-fineprint', 'b2-08-launch']); return { ...b, defeated: add(b.defeated, ['b2-08-bot1', 'b2-08-bot2', 'b2-08-boss']), b2Window: { n: 8, year: 2064, returnTo: { sceneId: 'b2-07-oldtown', pos: { x: 14, y: 3 } } }, screen: 'explore' as const, sceneId: 'b2-08-vocalis', pos: { x: 3, y: 3 } } } },
  { id: 'b2-09', label: 'B2-09: The Gallery, el museo de arte (bloque 1)', apply: (s) => ({ ...b2Start(s, ['b2-00-opening', b2Close(1), b2Close(2), b2Close(3), b2Close(4), b2Close(5), b2Close(6), b2Close(7), b2Close(8)]), screen: 'explore' as const, sceneId: 'b2-09-gallery', pos: { x: 4, y: 4 } }) },
  { id: 'b2-09-b2', label: 'B2-09: bloque 2 (arte digital, librería, Living Statues y The Curator)', apply: (s) => ({ ...b2Start(s, ['b2-00-opening', b2Close(1), b2Close(2), b2Close(3), b2Close(4), b2Close(5), b2Close(6), b2Close(7), b2Close(8), 'b2-09-arrival', 'b2-09-strong', 'b2-09-order', 'b2-09-tour', 'b2-09-relative', 'b2-09-inscriptions']), screen: 'explore' as const, sceneId: 'b2-09-gallery', pos: { x: 10, y: 3 } }) },
  { id: 'b2-09-b3', label: 'B2-09: bloque 3 (The Curator vencido: Arturo, Maya y el cierre)', apply: (s) => { const b = b2Start(s, ['b2-00-opening', b2Close(1), b2Close(2), b2Close(3), b2Close(4), b2Close(5), b2Close(6), b2Close(7), b2Close(8), 'b2-09-arrival', 'b2-09-strong', 'b2-09-order', 'b2-09-tour', 'b2-09-relative', 'b2-09-inscriptions', 'b2-09-digital', 'b2-09-review', 'b2-09-story', 'b2-09-adverbs']); return { ...b, defeated: add(b.defeated, ['b2-09-statue1', 'b2-09-statue2', 'b2-09-boss']), screen: 'explore' as const, sceneId: 'b2-09-gallery', pos: { x: 4, y: 4 } } } },
  { id: 'b2-10', label: 'B2-10: Ventana 2056, la escuela (bloque 1)', apply: (s) => ({ ...b2Start(s, ['b2-00-opening', b2Close(1), b2Close(2), b2Close(3), b2Close(4), b2Close(5), b2Close(6), b2Close(7), b2Close(8), b2Close(9)]), b2Window: { n: 10, year: 2056, returnTo: { sceneId: 'b2-09-gallery', pos: { x: 4, y: 4 } }, phase: 'in' as const }, screen: 'explore' as const, sceneId: 'b2-10-school', pos: { x: 1, y: 2 } }) },
  { id: 'b2-10-b2', label: 'B2-10: bloque 2 (la tarjeta, el regalo, Ink Blots y Second Thoughts)', apply: (s) => ({ ...b2Start(s, ['b2-00-opening', b2Close(1), b2Close(2), b2Close(3), b2Close(4), b2Close(5), b2Close(6), b2Close(7), b2Close(8), b2Close(9), 'b2-10-arrival', 'b2-10-class', 'b2-10-contrast', 'b2-10-bench', 'b2-10-ing']), b2Window: { n: 10, year: 2056, returnTo: { sceneId: 'b2-09-gallery', pos: { x: 4, y: 4 } }, phase: 'in' as const }, screen: 'explore' as const, sceneId: 'b2-10-school', pos: { x: 6, y: 4 } }) },
  { id: 'b2-10-b3', label: 'B2-10: bloque 3 (Second Thoughts vencido: G se va y la salida)', apply: (s) => { const b = b2Start(s, ['b2-00-opening', b2Close(1), b2Close(2), b2Close(3), b2Close(4), b2Close(5), b2Close(6), b2Close(7), b2Close(8), b2Close(9), 'b2-10-arrival', 'b2-10-class', 'b2-10-contrast', 'b2-10-bench', 'b2-10-ing', 'b2-10-card', 'b2-10-gift']); return { ...b, defeated: add(b.defeated, ['b2-10-blot1', 'b2-10-blot2', 'b2-10-boss']), b2Window: { n: 10, year: 2056, returnTo: { sceneId: 'b2-09-gallery', pos: { x: 4, y: 4 } }, phase: 'in' as const }, screen: 'explore' as const, sceneId: 'b2-10-school', pos: { x: 6, y: 5 } } } },
  { id: 'b2-11', label: 'B2-11: Who Is G?, el archivo y la noche de cine (bloque 1)', apply: (s) => ({ ...b2Start(s, ['b2-00-opening', b2Close(1), b2Close(2), b2Close(3), b2Close(4), b2Close(5), b2Close(6), b2Close(7), b2Close(8), b2Close(9), b2Close(10)]), screen: 'explore' as const, sceneId: 'b2-11-herald', pos: { x: 3, y: 3 } }) },
  { id: 'b2-11-b2', label: 'B2-11: bloque 2 (Leo confiesa, Plot Holes y The Spoiler)', apply: (s) => ({ ...b2Start(s, ['b2-00-opening', b2Close(1), b2Close(2), b2Close(3), b2Close(4), b2Close(5), b2Close(6), b2Close(7), b2Close(8), b2Close(9), b2Close(10), 'b2-11-arrival', 'b2-11-indirect', 'b2-11-factcheck', 'b2-11-movie', 'b2-11-film', 'b2-11-narrative', 'b2-11-board']), screen: 'explore' as const, sceneId: 'b2-11-herald', pos: { x: 20, y: 3 } }) },
  { id: 'b2-11-b3', label: 'B2-11: bloque 3 (The Spoiler vencido: amistad, pijama, reseña y cierre)', apply: (s) => { const b = b2Start(s, ['b2-00-opening', b2Close(1), b2Close(2), b2Close(3), b2Close(4), b2Close(5), b2Close(6), b2Close(7), b2Close(8), b2Close(9), b2Close(10), 'b2-11-arrival', 'b2-11-indirect', 'b2-11-factcheck', 'b2-11-movie', 'b2-11-film', 'b2-11-narrative', 'b2-11-board', 'b2-11-confess']); return { ...b, defeated: add(b.defeated, ['b2-11-hole1', 'b2-11-hole2', 'b2-11-boss']), screen: 'explore' as const, sceneId: 'b2-11-herald', pos: { x: 14, y: 3 } } } },
  { id: 'b2-12', label: 'B2-12: Ventana 2056, el cuarto de G (bloque 1)', apply: (s) => ({ ...b2Start(s, ['b2-00-opening', b2Close(1), b2Close(2), b2Close(3), b2Close(4), b2Close(5), b2Close(6), b2Close(7), b2Close(8), b2Close(9), b2Close(10), b2Close(11)]), b2Window: { n: 12, year: 2056, returnTo: { sceneId: 'b2-11-herald', pos: { x: 3, y: 3 } }, phase: 'in' as const }, screen: 'explore' as const, sceneId: 'b2-12-room', pos: { x: 10, y: 3 } }) },
  { id: 'b2-12-b2', label: 'B2-12: bloque 2 (G vuelve, su cuaderno, la línea de tiempo, Ticking Shadows y The Countdown)', apply: (s) => ({ ...b2Start(s, ['b2-00-opening', b2Close(1), b2Close(2), b2Close(3), b2Close(4), b2Close(5), b2Close(6), b2Close(7), b2Close(8), b2Close(9), b2Close(10), b2Close(11), 'b2-12-arrival', 'b2-12-plan', 'b2-12-goals', 'b2-12-unheard']), b2Window: { n: 12, year: 2056, returnTo: { sceneId: 'b2-11-herald', pos: { x: 3, y: 3 } }, phase: 'in' as const }, screen: 'explore' as const, sceneId: 'b2-12-room', pos: { x: 8, y: 3 } }) },
  { id: 'b2-12-b3', label: 'B2-12: bloque 3 (The Countdown vencido: G se va y la salida)', apply: (s) => { const b = b2Start(s, ['b2-00-opening', b2Close(1), b2Close(2), b2Close(3), b2Close(4), b2Close(5), b2Close(6), b2Close(7), b2Close(8), b2Close(9), b2Close(10), b2Close(11), 'b2-12-arrival', 'b2-12-plan', 'b2-12-goals', 'b2-12-unheard', 'b2-12-return', 'b2-12-notebook', 'b2-12-timeline']); return { ...b, defeated: add(b.defeated, ['b2-12-shadow1', 'b2-12-shadow2', 'b2-12-boss']), b2Window: { n: 12, year: 2056, returnTo: { sceneId: 'b2-11-herald', pos: { x: 3, y: 3 } }, phase: 'in' as const }, screen: 'explore' as const, sceneId: 'b2-12-room', pos: { x: 8, y: 3 } } } },
  { id: 'b2-13', label: 'B2-13: Ventana 2061, The Fire, el pasillo (bloque 1)', apply: (s) => { const b = b2Start(s, ['b2-00-opening', b2Close(1), b2Close(2), b2Close(3), b2Close(4), b2Close(5), b2Close(6), b2Close(7), b2Close(8), b2Close(9), b2Close(10), b2Close(11), b2Close(12), 'b2-13-entered']); return { ...b, b2Window: { n: 13, year: 2061, returnTo: { sceneId: 'b2-11-herald', pos: { x: 3, y: 3 } }, phase: 'in' as const }, screen: 'explore' as const, sceneId: 'b2-13-school', pos: { x: 10, y: 2 } } } },
  { id: 'b2-13-b2', label: 'B2-13: bloque 2 (la alarma, Smoke Shadows, Panic y Call for Help a dos voces)', apply: (s) => { const b = b2Start(s, ['b2-00-opening', b2Close(1), b2Close(2), b2Close(3), b2Close(4), b2Close(5), b2Close(6), b2Close(7), b2Close(8), b2Close(9), b2Close(10), b2Close(11), b2Close(12), 'b2-13-entered', 'b2-13-arrival', 'b2-13-before', 'b2-13-hadbetter', 'b2-13-time']); return { ...b, b2Window: { n: 13, year: 2061, returnTo: { sceneId: 'b2-11-herald', pos: { x: 3, y: 3 } }, phase: 'in' as const }, screen: 'explore' as const, sceneId: 'b2-13-school', pos: { x: 10, y: 2 } } } },
  { id: 'b2-13-b3', label: 'B2-13: bloque 3 (Call for Help hecho: los bomberos, el cierre y la vuelta al presente)', apply: (s) => { const b = b2Start(s, ['b2-00-opening', b2Close(1), b2Close(2), b2Close(3), b2Close(4), b2Close(5), b2Close(6), b2Close(7), b2Close(8), b2Close(9), b2Close(10), b2Close(11), b2Close(12), 'b2-13-entered', 'b2-13-arrival', 'b2-13-before', 'b2-13-hadbetter', 'b2-13-time', 'b2-13-alarm', 'b2-13-call']); return { ...b, defeated: add(b.defeated, ['b2-13-shadow1', 'b2-13-shadow2', 'b2-13-boss']), b2Window: { n: 13, year: 2061, returnTo: { sceneId: 'b2-11-herald', pos: { x: 3, y: 3 } }, phase: 'in' as const }, screen: 'explore' as const, sceneId: 'b2-13-school', pos: { x: 3, y: 2 } } } },
  { id: 'b2-14', label: 'B2-14: Use Your Voice, el puerto al atardecer (bloque 1)', apply: (s) => ({ ...b2Start(s, ['b2-00-opening', b2Close(1), b2Close(2), b2Close(3), b2Close(4), b2Close(5), b2Close(6), b2Close(7), b2Close(8), b2Close(9), b2Close(10), b2Close(11), b2Close(12), 'b2-13-entered', b2Close(13)]), screen: 'explore' as const, sceneId: 'b2-14-port', pos: { x: 1, y: 3 } }) },
  { id: 'b2-14-b2', label: 'B2-14: bloque 2 (los ecos, el jefe G y el desenlace)', apply: (s) => { const b = b2Start(s, ['b2-00-opening', b2Close(1), b2Close(2), b2Close(3), b2Close(4), b2Close(5), b2Close(6), b2Close(7), b2Close(8), b2Close(9), b2Close(10), b2Close(11), b2Close(12), 'b2-13-entered', b2Close(13), 'b2-14-arrival', 'b2-14-mixed', 'b2-14-wish', 'b2-14-reveal']); return { ...b, screen: 'explore' as const, sceneId: 'b2-14-port', pos: { x: 4, y: 3 } } } },
  { id: 'b2-14-b3', label: 'B2-14: bloque 3 (G en paz: recordar juntos, el examen de B2 y la despedida)', apply: (s) => { const b = b2Start(s, ['b2-00-opening', b2Close(1), b2Close(2), b2Close(3), b2Close(4), b2Close(5), b2Close(6), b2Close(7), b2Close(8), b2Close(9), b2Close(10), b2Close(11), b2Close(12), 'b2-13-entered', b2Close(13), 'b2-14-arrival', 'b2-14-mixed', 'b2-14-wish', 'b2-14-reveal', 'b2-14-ending']); return { ...b, defeated: add(b.defeated, ['b2-14-echo1', 'b2-14-echo2', 'b2-14-echo3', 'b2-14-boss']), screen: 'explore' as const, sceneId: 'b2-14-port', pos: { x: 4, y: 3 } } } },
  { id: 'b2-s1', label: 'B2 · Extras: Fusion Night (el restaurante de Mei)', apply: (s) => ({ ...b2Start(s, ['b2-00-opening', b2Close(1), b2Close(2), b2Close(3), b2Close(4)]), screen: 'explore' as const, sceneId: 'b2-s1-restaurant', pos: { x: 5, y: 5 } }) },
  { id: 'b2-s2', label: 'B2 · Extras: Paws Debate (Lumen Paws)', apply: (s) => ({ ...b2Start(s, ['b2-00-opening', b2Close(1), b2Close(2), b2Close(3), b2Close(4), b2Close(5), b2Close(6), b2Close(7), b2Close(8)]), screen: 'explore' as const, sceneId: 'b2-s2-shelter', pos: { x: 5, y: 4 } }) },
  { id: 'b2-s3', label: 'B2 · Extras: A Year Abroad (la oficina del intercambio)', apply: (s) => ({ ...b2Start(s, ['b2-00-opening', b2Close(1), b2Close(2), b2Close(3), b2Close(4), b2Close(5), b2Close(6), b2Close(7), b2Close(8), b2Close(9), b2Close(10), b2Close(11), b2Close(12)]), screen: 'explore' as const, sceneId: 'b2-s3-office', pos: { x: 5, y: 3 } }) },
  { id: 'b2-core', label: 'B2: núcleo a medio llenar (lugares 1 a 4 cerrados)', apply: (s) => b2Start(s, ['b2-00-opening', b2Close(1), b2Close(2), b2Close(3), b2Close(4)]) },
)

/** Marca todas las lecciones como vistas (para no repetirlas al revisar) */
export function skipLessons(s: GameState): GameState {
  return { ...s, seenLesson: add(s.seenLesson, Object.keys(LESSONS)) as GameState['seenLesson'] }
}

/**
 * Atajos de la misión B1-7 (The Underworld, recuerdo) para el panel del profe. Parten de "B1: abrir el nodo 7".
 *  news: entra al recuerdo (el cuarto alquilado de L, frente a la tele; la lección sale de nuevo)
 *  now: tele hecha (junto al cuaderno; la página 15 sale de nuevo) · past: página 15 hecha (junto al cuaderno; la página 16 sale de nuevo)
 *  informant: cuaderno hecho (en el bajo mundo, frente al informante) · detective: informante hecho (junto a la rendija)
 *  guard: Detective hecho (frente al guardia) · boss: guardia vencido (frente a The Broker)
 *  take: jefe vencido (junto a "Detrás del estante") · escape: aparato tomado (junto a la salida de emergencia)
 *  close: Escape Room hecha (en el cuarto, junto al aparato, listo para el cierre)
 */
export function b1Mission7(s: GameState, stage: 'news' | 'now' | 'past' | 'informant' | 'detective' | 'guard' | 'boss' | 'take' | 'escape' | 'close'): GameState {
  const b = b1Start(s, [B1_OPENING, closeId(1), closeId(2), closeId(3), closeId(4), closeId(5), closeId(6)])
  const mine = ['passive-news', 'deduction', 'deduction-past']
  const present = { ...b, sceneId: B1_06_SHELTER.id, pos: { ...B1_06_SHELTER.start }, recovered: b.recovered.filter((t) => !mine.includes(t)), seenLesson: b.seenLesson.filter((t) => !mine.includes(t)), opened: b.opened.filter((o) => !o.startsWith('b1-07-')) }
  const pos = { news: { x: 7, y: 2 }, now: { x: 3, y: 5 }, past: { x: 3, y: 5 }, informant: { x: 3, y: 3 }, detective: { x: 9, y: 3 }, guard: { x: 11, y: 3 }, boss: { x: 10, y: 2 }, take: { x: 10, y: 4 }, escape: { x: 12, y: 2 }, close: { x: 2, y: 4 } }[stage]
  const market = stage === 'informant' || stage === 'detective' || stage === 'guard' || stage === 'boss' || stage === 'take' || stage === 'escape'
  const m = enterMemory(present, 7, market ? 'b1-07-market' : B1_07_ROOM.id, pos)
  const book = ['b1-07-news', 'b1-07-deduce-now', 'b1-07-deduce-past']
  const flags = { news: [], now: ['b1-07-news'], past: ['b1-07-news', 'b1-07-deduce-now'], informant: book, detective: [...book, 'b1-07-informant'], guard: [...book, 'b1-07-informant', 'b1-07-detective'], boss: [...book, 'b1-07-informant', 'b1-07-detective'], take: [...book, 'b1-07-informant', 'b1-07-detective'], escape: [...book, 'b1-07-informant', 'b1-07-detective', 'b1-07-take'], close: [...book, 'b1-07-informant', 'b1-07-detective', 'b1-07-take', 'b1-07-escape'] }[stage]
  const lessons = stage === 'news' ? [] : stage === 'now' ? ['passive-news'] : stage === 'past' ? ['passive-news', 'deduction'] : mine
  const beaten = stage === 'boss' ? ['b1-07-guard'] : stage === 'take' || stage === 'escape' || stage === 'close' ? ['b1-07-guard', 'b1-07-boss'] : []
  return { ...m, opened: add(m.opened, flags), defeated: add(m.defeated.filter((d) => d !== 'b1-07-guard' && d !== 'b1-07-boss'), beaten), seenLesson: add(m.seenLesson, lessons) as GameState['seenLesson'] }
}

/**
 * Atajos de la misión B1-8 (Game Day, presente) para el panel del profe. Parten de "B1: abrir el nodo 8".
 *  invite: en el estadio, frente a la persona especial (la lección 'superlatives-b1' sale de nuevo)
 *  team: invitación hecha (frente a Julian y la entrenadora Ilva)
 */
export function b1Mission8(s: GameState, stage: 'invite' | 'team' | 'predict' | 'results' | 'emphasis' | 'tags' | 'fans' | 'boss' | 'special' | 'close'): GameState {
  const b = b1Start(s, [B1_OPENING, closeId(1), closeId(2), closeId(3), closeId(4), closeId(5), closeId(6), closeId(7)])
  const home = { ...b, screen: 'explore' as const, sceneId: B1_08_STADIUM.id, pos: { x: 4, y: 5 }, opened: b.opened.filter((o) => !o.startsWith('b1-08-')), seenLesson: b.seenLesson.filter((t) => t !== 'superlatives-b1') }
  if (stage === 'invite') return home
  const team = { ...home, pos: { x: 8, y: 4 }, opened: add(home.opened, ['b1-08-invite']), seenLesson: add(home.seenLesson, ['superlatives-b1']) as GameState['seenLesson'] }
  if (stage === 'team') return team
  // Bloque B: en las gradas. predict: junto a la pizarra · results: Predict hecho (frente a Jose Kike; la lección sale de nuevo)
  // emphasis: resultados hechos (frente a Jose Kike; la lección de what a / such / so sale de nuevo)
  const stands = { ...team, sceneId: B1_08_STANDS.id, pos: { x: 3, y: 3 }, opened: add(team.opened, ['b1-08-team']), seenLesson: team.seenLesson.filter((t) => t !== 'football-results' && t !== 'emphasis-b1') }
  if (stage === 'predict') return stands
  const results = { ...stands, pos: { x: 8, y: 3 }, opened: add(stands.opened, ['b1-08-predict']) }
  if (stage === 'results') return results
  const emphasis = { ...results, opened: add(results.opened, ['b1-08-results']), seenLesson: add(results.seenLesson, ['football-results']) as GameState['seenLesson'] }
  if (stage === 'emphasis') return emphasis
  // Bloque C: en el pasillo. tags: frente a la persona especial (la lección sale de nuevo) · fans: frente al primer hincha
  const fans = [B1_08_FAN1, B1_08_FAN2]
  const tags = { ...emphasis, sceneId: B1_08_CONCOURSE.id, pos: { x: 3, y: 3 }, opened: add(emphasis.opened, ['b1-08-emphasis']), defeated: emphasis.defeated.filter((d) => !fans.includes(d)), seenLesson: add(emphasis.seenLesson, ['emphasis-b1']).filter((t) => t !== 'question-tags') as GameState['seenLesson'] }
  if (stage === 'tags') return tags
  const fanStage = { ...tags, pos: { x: 5, y: 2 }, opened: add(tags.opened, ['b1-08-tags']), seenLesson: add(tags.seenLesson, ['question-tags']) as GameState['seenLesson'] }
  if (stage === 'fans') return fanStage
  // Bloque D. boss: hinchas vencidos (frente a The Champion) · special: jefe vencido (frente a la persona especial; la charla sale) · close: charla hecha (frente a la puerta a las gradas)
  const boss = {
    ...fanStage,
    pos: { x: 5, y: 2 },
    defeated: add(fanStage.defeated.filter((d) => d !== B1_08_BOSS), fans),
    opened: fanStage.opened.filter((o) => o !== 'b1-08-friend' && o !== 'b1-08-close' && o !== 'b1-08-fragments'),
  }
  if (stage === 'boss') return boss
  const special = { ...boss, pos: { x: 3, y: 3 }, defeated: add(boss.defeated, [B1_08_BOSS]) }
  if (stage === 'special') return special
  return { ...special, pos: { x: 1, y: 3 }, opened: add(special.opened, ['b1-08-friend']) }
}

/**
 * Atajos de la misión B1-9 (Temples of Stones and Time, recuerdo) para el panel del profe. Parten de "B1: abrir el nodo 9".
 *  journey: entra al recuerdo (el valle, junto al cuaderno; la página 31 sale de nuevo)
 *  culture: cuaderno hecho (frente a la guía; la lección sale de nuevo) · talk: lección de la guía hecha (frente a la guía; la conversación sale)
 *  boss: inscripciones del reloj hechas (frente al Keeper of Hours) · close: jefe vencido (junto al reloj, listo para el cierre)
 *  time: Stone Guardian vencido (en el Temple of Time, junto a las inscripciones del reloj; la práctica sale después de las tablillas)
 *  ins: conversación hecha (en el Temple of Stones, frente al muro) · move: muro hecho (junto a la piedra) · guardian: piedra hecha (frente al Stone Guardian)
 */
export function b1Mission9(s: GameState, stage: 'journey' | 'culture' | 'talk' | 'ins' | 'move' | 'guardian' | 'time' | 'boss' | 'close'): GameState {
  const b = b1Start(s, [B1_OPENING, closeId(1), closeId(2), closeId(3), closeId(4), closeId(5), closeId(6), closeId(7), closeId(8)])
  const mine = ['travel-b1', 'culture-talk', 'passive-all', 'passive-modals']
  const present = { ...b, sceneId: B1_08_STADIUM.id, pos: { ...B1_08_STADIUM.start }, recovered: b.recovered.filter((t) => !mine.includes(t)), seenLesson: b.seenLesson.filter((t) => !mine.includes(t)), opened: b.opened.filter((o) => !o.startsWith('b1-09-')), defeated: b.defeated.filter((d) => !d.startsWith('b1-09-')) }
  const pos = { journey: { x: 3, y: 4 }, culture: { x: 9, y: 4 }, talk: { x: 9, y: 4 }, ins: { x: 4, y: 2 }, move: { x: 6, y: 3 }, guardian: { x: 9, y: 3 }, time: { x: 2, y: 3 }, boss: { x: 3, y: 3 }, close: { x: 4, y: 2 } }[stage]
  const temple = stage === 'ins' || stage === 'move' || stage === 'guardian'
  const inTime = stage === 'time' || stage === 'boss' || stage === 'close'
  const m = enterMemory(present, 9, inTime ? B1_09_TIME.id : temple ? B1_09_STONES.id : B1_09_VALLEY.id, pos)
  const valley = ['b1-09-journey', 'b1-09-culture', 'b1-09-guide-talk']
  const flags = { journey: [], culture: ['b1-09-journey'], talk: ['b1-09-journey', 'b1-09-culture'], ins: valley, move: [...valley, 'b1-09-stones-ins'], guardian: [...valley, 'b1-09-stones-ins', 'b1-09-stones-move'], time: [...valley, 'b1-09-stones-ins', 'b1-09-stones-move'], boss: [...valley, 'b1-09-stones-ins', 'b1-09-stones-move', 'b1-09-time-ins'], close: [...valley, 'b1-09-stones-ins', 'b1-09-stones-move', 'b1-09-time-ins'] }[stage]
  const lessons = stage === 'journey' ? [] : stage === 'culture' ? ['travel-b1'] : stage === 'talk' || stage === 'ins' ? ['travel-b1', 'culture-talk'] : stage === 'boss' || stage === 'close' ? mine : ['travel-b1', 'culture-talk', 'passive-all']
  return { ...m, opened: add(m.opened, flags), defeated: inTime ? add(m.defeated, stage === 'close' ? ['b1-09-guardian', 'b1-09-boss'] : ['b1-09-guardian']) : m.defeated, seenLesson: add(m.seenLesson, lessons) as GameState['seenLesson'] }
}

/**
 * Atajos de la misión B1-10 (Festival Night, presente) para el panel del profe. Parten de "B1: abrir el nodo 10".
 *  liceth: en el festival, frente a Liceth · conditional: Liceth hecha (frente a la persona especial; la lección sale de nuevo)
 *  queue: lección del condicional hecha (frente a la fila; la lección 'verb-patterns' sale de nuevo)
 *  prefer: fila hecha, en la carpa frente a la persona especial · stream / opinions / debate: frente a Jorge, en esa tarea
 *  music: debate hecho, en el escenario frente a Liceth · spectators: canción hecha (los 2 espectadores aparecen de nuevo)
 *  boss: espectadores vencidos (frente a The Headliner) · leo: jefe vencido (frente a Leo) · close: charla hecha (frente a Rutneri)
 */
export function b1Mission10(s: GameState, stage: 'liceth' | 'conditional' | 'queue' | 'prefer' | 'stream' | 'opinions' | 'debate' | 'music' | 'spectators' | 'boss' | 'leo' | 'close'): GameState {
  const b = b1Start(s, [B1_OPENING, closeId(1), closeId(2), closeId(3), closeId(4), closeId(5), closeId(6), closeId(7), closeId(8), closeId(9)])
  const mine = ['conditional-2', 'verb-patterns', 'prefer-b1', 'gaming-b1', 'opinions-b1']
  const pos = { liceth: { x: 5, y: 4 }, conditional: { x: 4, y: 4 }, queue: { x: 5, y: 2 }, prefer: { x: 4, y: 5 }, stream: { x: 9, y: 3 }, opinions: { x: 9, y: 3 }, debate: { x: 9, y: 3 }, music: { x: 6, y: 4 }, spectators: { x: 5, y: 3 }, boss: { x: 6, y: 2 }, leo: { x: 3, y: 4 }, close: { x: 5, y: 2 } }[stage]
  const a = ['b1-10-welcome', 'b1-10-conditional', 'b1-10-queue']
  const flags = { liceth: [], conditional: ['b1-10-welcome'], queue: ['b1-10-welcome', 'b1-10-conditional'], prefer: a, stream: [...a, 'b1-10-prefer'], opinions: [...a, 'b1-10-prefer', 'b1-10-stream'], debate: [...a, 'b1-10-prefer', 'b1-10-stream', 'b1-10-opinions'], music: [...a, 'b1-10-prefer', 'b1-10-stream', 'b1-10-opinions', 'b1-10-debate'], spectators: [...a, 'b1-10-prefer', 'b1-10-stream', 'b1-10-opinions', 'b1-10-debate', 'b1-10-music'], boss: [...a, 'b1-10-prefer', 'b1-10-stream', 'b1-10-opinions', 'b1-10-debate', 'b1-10-music'], leo: [...a, 'b1-10-prefer', 'b1-10-stream', 'b1-10-opinions', 'b1-10-debate', 'b1-10-music'], close: [...a, 'b1-10-prefer', 'b1-10-stream', 'b1-10-opinions', 'b1-10-debate', 'b1-10-music', 'b1-10-friend'] }[stage]
  const lessons = { liceth: [], conditional: [], queue: ['conditional-2'], prefer: ['conditional-2', 'verb-patterns'], stream: ['conditional-2', 'verb-patterns', 'prefer-b1'], opinions: ['conditional-2', 'verb-patterns', 'prefer-b1', 'gaming-b1'], debate: mine, music: mine, spectators: mine, boss: mine, leo: mine, close: mine }[stage]
  const tent = stage === 'prefer' || stage === 'stream' || stage === 'opinions' || stage === 'debate'
  const base = { ...b, screen: 'explore' as const, sceneId: stage === 'music' || stage === 'spectators' || stage === 'boss' || stage === 'leo' || stage === 'close' ? B1_10_STAGE.id : tent ? B1_10_TENT.id : B1_10_FESTIVAL.id, pos, defeated: b.defeated.filter((d) => !d.startsWith('b1-10-')), opened: b.opened.filter((o) => !o.startsWith('b1-10-')), seenLesson: b.seenLesson.filter((t) => !mine.includes(t)) }
  const beaten = stage === 'boss' ? ['b1-10-spectator1', 'b1-10-spectator2'] : stage === 'leo' || stage === 'close' ? ['b1-10-spectator1', 'b1-10-spectator2', B1_10_BOSS_DEF.id] : []
  return { ...base, opened: add(base.opened, flags), defeated: add(base.defeated, beaten), seenLesson: add(base.seenLesson, lessons) as GameState['seenLesson'] }
}

/**
 * Atajos de la misión B1-11 (The First Journey, recuerdo) para el panel del profe. Parten de "B1: abrir el nodo 11".
 *  room: entra al recuerdo (el cuarto de L, junto al cuaderno; la página 42 sale de nuevo)
 *  wall: cuaderno hecho (frente al muro de recortes; la lección sale de nuevo) · clock: cuaderno y muro hechos (junto al reloj)
 *  fire: reloj usado (en el pasillo del incendio, junto a la página 43) · whatif: página 43 hecha (frente a la alarma)
 *  echo: What If hecho (frente a los Ash Echo) · exit: Ash Echo vencidos (junto a la escalera)
 *  boss: inscripciones del puente hechas (en la cámara, frente a The Fixed Point) · close: jefe vencido (junto a la piedra)
 *  roads: noche del incendio hecha (en el Temple of Roads, junto a la página 44) · ins: página 44 hecha (frente al muro) · bridge: inscripciones hechas (frente al puente)
 */
export function b1Mission11(s: GameState, stage: 'room' | 'wall' | 'clock' | 'fire' | 'whatif' | 'echo' | 'exit' | 'roads' | 'ins' | 'bridge' | 'boss' | 'close'): GameState {
  const b = b1Start(s, [B1_OPENING, closeId(1), closeId(2), closeId(3), closeId(4), closeId(5), closeId(6), closeId(7), closeId(8), closeId(9), closeId(10)])
  const mine = ['narrative-b1', 'conditional-3', 'pastperfect-b1', 'wish-b1', 'roads-b1']
  const b11 = ['narrative-b1', 'conditional-3', 'pastperfect-b1']
  const present = { ...b, sceneId: B1_10_FESTIVAL.id, pos: { ...B1_10_FESTIVAL.start }, recovered: b.recovered.filter((t) => !mine.includes(t)), seenLesson: b.seenLesson.filter((t) => !mine.includes(t)), opened: b.opened.filter((o) => !o.startsWith('b1-11-')), defeated: b.defeated.filter((d) => !d.startsWith('b1-11-')) }
  const pos = { room: { x: 2, y: 3 }, wall: { x: 6, y: 2 }, clock: { x: 2, y: 3 }, fire: { x: 1, y: 2 }, whatif: { x: 8, y: 1 }, echo: { x: 10, y: 1 }, exit: { x: 13, y: 1 }, roads: { x: 1, y: 3 }, ins: { x: 3, y: 2 }, bridge: { x: 4, y: 3 }, boss: { x: 4, y: 3 }, close: { x: 7, y: 2 } }[stage]
  const fire = stage === 'fire' || stage === 'whatif' || stage === 'echo' || stage === 'exit'
  const temple = stage === 'roads' || stage === 'ins' || stage === 'bridge'
  const point = stage === 'boss' || stage === 'close'
  const m = enterMemory(present, 11, point ? B1_11_POINT.id : temple ? B1_11_ROADS.id : fire ? B1_11_FIRE.id : B1_11_ROOM.id, pos)
  const a = ['b1-11-notebook', 'b1-11-wall', 'b1-11-clock']
  const bb = [...a, 'b1-11-page43', 'b1-11-whatif', 'b1-11-fire-out']
  const flags = { room: [], wall: ['b1-11-notebook'], clock: ['b1-11-notebook', 'b1-11-wall'], fire: a, whatif: [...a, 'b1-11-page43'], echo: [...a, 'b1-11-page43', 'b1-11-whatif'], exit: [...a, 'b1-11-page43', 'b1-11-whatif'], roads: bb, ins: [...bb, 'b1-11-page44'], bridge: [...bb, 'b1-11-page44', 'b1-11-roads-ins'], boss: [...bb, 'b1-11-page44', 'b1-11-roads-ins'], close: [...bb, 'b1-11-page44', 'b1-11-roads-ins'] }[stage]
  const lessons = { room: [], wall: ['narrative-b1'], clock: ['narrative-b1', 'conditional-3'], fire: ['narrative-b1', 'conditional-3'], whatif: b11, echo: b11, exit: b11, roads: b11, ins: [...b11, 'wish-b1'], bridge: mine, boss: mine, close: mine }[stage]
  return { ...m, opened: add(m.opened, flags), defeated: stage === 'exit' || temple || point ? add(m.defeated, stage === 'close' ? ['b1-11-echo1', 'b1-11-echo2', 'b1-11-boss'] : ['b1-11-echo1', 'b1-11-echo2']) : m.defeated, seenLesson: add(m.seenLesson, lessons) as GameState['seenLesson'] }
}

/**
 * Atajos de la misión B1-12 (Old Friends, presente) para el panel del profe. Parten de "B1: abrir el nodo 12".
 *  house: en la casa de los abuelos, frente a Jhoana · verbs: saludo hecho (frente a Maya; la lección sale de nuevo)
 *  album: lección hecha (frente al álbum de fotos)
 *  garden: 12-A hecho (en el jardín) · leochat / mayachat: lección de ese amigo hecha (frente a él; sale su charla)
 *  city: 12-B hecho (en la ciudad, frente a Einer) · lookout: future continuous hecho (frente a Einer en el mirador)
 *  plaza: 12-C hecho (en la plaza, frente a Leo) · boss: guion inicial hecho (frente a The Rumor) · close: jefe derrotado (frente a Jhoana)
 *  einertalk: sustantivos compuestos hechos (sale la charla con Einer)
 *  specialchat: charlas de Leo y Maya y lección de la persona especial hechas (sale su charla) · keychain: todo hecho menos el regalo
 */
export function b1Mission12(s: GameState, stage: 'house' | 'verbs' | 'album' | 'garden' | 'leochat' | 'mayachat' | 'specialchat' | 'keychain' | 'city' | 'lookout' | 'einertalk' | 'plaza' | 'boss' | 'close'): GameState {
  const b = b1Start(s, [B1_OPENING, closeId(1), closeId(2), closeId(3), closeId(4), closeId(5), closeId(6), closeId(7), closeId(8), closeId(9), closeId(10), closeId(11)])
  const mine = ['state-verbs-b1', 'memory-verbs-b1', 'relationships-b1', 'empathy-b1', 'future-continuous-b1', 'compound-nouns-b1']
  const bAll = ['state-verbs-b1', 'memory-verbs-b1', 'relationships-b1', 'empathy-b1']
  const a = ['b1-12-welcome', 'b1-12-verbs', 'b1-12-photos']
  const lm = ['b1-12-leo-lesson', 'b1-12-leo-friend', 'b1-12-maya-lesson', 'b1-12-maya-friend']
  const pos = { house: { x: 3, y: 2 }, verbs: { x: 8, y: 3 }, album: { x: 6, y: 2 }, garden: { x: 9, y: 1 }, leochat: { x: 6, y: 4 }, mayachat: { x: 8, y: 5 }, specialchat: { x: 3, y: 3 }, keychain: { x: 3, y: 3 }, city: { x: 2, y: 3 }, lookout: { x: 9, y: 4 }, einertalk: { x: 9, y: 4 }, plaza: { x: 2, y: 3 }, boss: { x: 6, y: 3 }, close: { x: 4, y: 4 } }[stage]
  const flags = { house: [], verbs: ['b1-12-welcome'], album: ['b1-12-welcome', 'b1-12-verbs'], garden: a, leochat: [...a, 'b1-12-leo-lesson'], mayachat: [...a, 'b1-12-maya-lesson'], specialchat: [...a, ...lm, 'b1-12-special-lesson'], keychain: [...a, ...lm, 'b1-12-special-lesson', 'b1-12-special-friend'], city: [...a, ...lm, 'b1-12-special-lesson', 'b1-12-special-friend', 'b1-12-keychain'], lookout: [...a, ...lm, 'b1-12-special-lesson', 'b1-12-special-friend', 'b1-12-keychain', 'b1-12-fc'], einertalk: [...a, ...lm, 'b1-12-special-lesson', 'b1-12-special-friend', 'b1-12-keychain', 'b1-12-fc', 'b1-12-cn'], plaza: [...a, ...lm, 'b1-12-special-lesson', 'b1-12-special-friend', 'b1-12-keychain', 'b1-12-fc', 'b1-12-cn', 'b1-12-einer-talk'], boss: [...a, ...lm, 'b1-12-special-lesson', 'b1-12-special-friend', 'b1-12-keychain', 'b1-12-fc', 'b1-12-cn', 'b1-12-einer-talk', 'b1-12-plaza-intro'], close: [...a, ...lm, 'b1-12-special-lesson', 'b1-12-special-friend', 'b1-12-keychain', 'b1-12-fc', 'b1-12-cn', 'b1-12-einer-talk', 'b1-12-plaza-intro'] }[stage]
  const lessons = { house: [], verbs: [], album: ['state-verbs-b1'], garden: ['state-verbs-b1'], leochat: ['state-verbs-b1', 'memory-verbs-b1'], mayachat: ['state-verbs-b1', 'relationships-b1'], specialchat: bAll, keychain: bAll, city: bAll, lookout: [...bAll, 'future-continuous-b1'], einertalk: mine, plaza: mine, boss: mine, close: mine }[stage]
  const inHouse = stage === 'house' || stage === 'verbs' || stage === 'album'
  const base = { ...b, screen: 'explore' as const, sceneId: inHouse ? B1_12_HOUSE.id : stage === 'plaza' || stage === 'boss' || stage === 'close' ? B1_12_PLAZA.id : stage === 'city' || stage === 'lookout' || stage === 'einertalk' ? B1_12_CITY.id : B1_12_GARDEN.id, pos, defeated: b.defeated.filter((d) => !d.startsWith('b1-12-')), opened: b.opened.filter((o) => !o.startsWith('b1-12-')), seenLesson: b.seenLesson.filter((t) => !mine.includes(t)) }
  return { ...base, opened: add(base.opened, flags), defeated: stage === 'close' ? add(base.defeated, ['b1-12-boss']) : base.defeated, seenLesson: add(base.seenLesson, lessons) as GameState['seenLesson'] }
}

/**
 * Atajos de la misión B1-13 (The Price, recuerdo) para el panel del profe. Parten de la misión 12 cerrada (nodo 13 abierto).
 *  start: en el Temple of Echoes, junto a la página 61 · wall: página 61 hecha (frente al muro de los ecos)
 *  hall: muro hecho (en la sala del Keeper) · riddlef: acertijo 1 y página 62 hechos (frente al Keeper)
 *  keeperout: todo hecho menos la revelación del precio (frente al Keeper)
 *  camp: Keeper hecho (fuera del templo) · journal: página 63 hecha (frente al diario) · woman: diario hecho (frente a la mujer)
 *  decision: conversación hecha (frente al reloj)
 *  window: decisión hecha (en el patio de 2056, frente a la ventana) · planner: ventana vista (junto a la banca)
 *  school: plan hecho (en la escuela, frente al estudiante nuevo)
 */
export function b1Mission13(s: GameState, stage: 'start' | 'wall' | 'hall' | 'riddlef' | 'keeperout' | 'camp' | 'journal' | 'woman' | 'decision' | 'window' | 'planner' | 'school'): GameState {
  const b = b1Start(s, [B1_OPENING, closeId(1), closeId(2), closeId(3), closeId(4), closeId(5), closeId(6), closeId(7), closeId(8), closeId(9), closeId(10), closeId(11), closeId(12), 'b1-12-fragments'])
  const mine = ['achievement-b1', 'price-b1', 'future-plans-b1', 'although-unless-b1']
  const mb = ['achievement-b1', 'price-b1', 'future-plans-b1']
  const present = { ...b, sceneId: B1_12_PLAZA.id, pos: { ...B1_12_PLAZA.start }, recovered: b.recovered.filter((t) => !mine.includes(t)), seenLesson: b.seenLesson.filter((t) => !mine.includes(t)), opened: b.opened.filter((o) => !o.startsWith('b1-13-')), defeated: b.defeated.filter((d) => !d.startsWith('b1-13-')) }
  const pos = { start: { x: 2, y: 3 }, wall: { x: 4, y: 2 }, hall: { x: 1, y: 3 }, riddlef: { x: 4, y: 3 }, keeperout: { x: 4, y: 3 }, camp: { x: 1, y: 3 }, journal: { x: 4, y: 3 }, woman: { x: 6, y: 3 }, decision: { x: 9, y: 4 }, window: { x: 5, y: 1 }, planner: { x: 6, y: 5 }, school: { x: 5, y: 3 } }[stage]
  const inHall = stage === 'hall' || stage === 'riddlef' || stage === 'keeperout'
  const inCamp = stage === 'camp' || stage === 'journal' || stage === 'woman' || stage === 'decision'
  const inWindow = stage === 'window' || stage === 'planner'
  const m = enterMemory(present, 13, stage === 'school' ? B1_13_SCHOOL.id : inWindow ? B1_13_WINDOW.id : inCamp ? B1_13_CAMP.id : inHall ? B1_13_HALL.id : B1_13_ECHOES.id, pos)
  const k = ['b1-13-notebook', 'b1-13-wall-ins', 'b1-13-keeper-intro', 'b1-13-keeper-a', 'b1-13-notebook2', 'b1-13-keeper-f', 'b1-13-keeper-done']
  const a = ['b1-13-notebook', 'b1-13-wall-ins']
  const flags = { start: [], wall: ['b1-13-notebook'], hall: a, riddlef: [...a, 'b1-13-keeper-intro', 'b1-13-keeper-a', 'b1-13-notebook2'], keeperout: [...a, 'b1-13-keeper-intro', 'b1-13-keeper-a', 'b1-13-notebook2', 'b1-13-keeper-f'], camp: k, journal: [...k, 'b1-13-page63'], woman: [...k, 'b1-13-page63', 'b1-13-journal'], decision: [...k, 'b1-13-page63', 'b1-13-journal', 'b1-13-woman-talk'], window: [...k, 'b1-13-page63', 'b1-13-journal', 'b1-13-woman-talk', 'b1-13-decision'], planner: [...k, 'b1-13-page63', 'b1-13-journal', 'b1-13-woman-talk', 'b1-13-decision', 'b1-13-window-view'], school: [...k, 'b1-13-page63', 'b1-13-journal', 'b1-13-woman-talk', 'b1-13-decision', 'b1-13-window-view', 'b1-13-planner'] }[stage]
  const lessons = { start: [], wall: ['achievement-b1'], hall: ['achievement-b1', 'price-b1'], riddlef: mb, keeperout: mb, camp: mb, journal: mine, woman: mine, decision: mine, window: mine, planner: mine, school: mine }[stage]
  return { ...m, opened: add(m.opened, flags), seenLesson: add(m.seenLesson, lessons) as GameState['seenLesson'] }
}

/**
 * Atajos de la misión B1-14 (Voices, presente) para el panel del profe. Parten de las misiones 1 a 13 cerradas.
 *  lounge: en la sala de la residencia, frente a la persona especial · reported: reunión hecha (frente a Leo; la lección sale de nuevo)
 *  saytell: primera lección hecha (frente a Leo; la segunda lección sale de nuevo)
 *  verbs: say / tell hecho (frente a Leo) · reporter: verbos hechos (frente a Maya) · news: Reporter hecho (frente a la tele)
 *  indirect: noticias vistas (frente a Leo)
 *  harbour: todo lo de la sala hecho (en el puerto, frente a Manuel) · echoes: Manuel y el llavero hechos (frente al primer eco)
 *  boss: los tres ecos vencidos (frente a The Grudge) · exam: The Grudge vencido (frente a Leo, en el puerto)
 *  close: examen hecho (frente a Leo)
 */
export function b1Mission14(s: GameState, stage: 'lounge' | 'reported' | 'saytell' | 'verbs' | 'reporter' | 'news' | 'indirect' | 'harbour' | 'echoes' | 'boss' | 'exam' | 'close'): GameState {
  const b = b1Start(s, [B1_OPENING, closeId(1), closeId(2), closeId(3), closeId(4), closeId(5), closeId(6), closeId(7), closeId(8), closeId(9), closeId(10), closeId(11), closeId(12), 'b1-12-fragments', closeId(13)])
  const mine = ['reported-speech-b1', 'say-tell-b1', 'reporting-verbs-b1', 'indirect-questions-b1']
  const leo = { x: 6, y: 3 }
  const pos = { lounge: { x: 3, y: 4 }, reported: leo, saytell: leo, verbs: leo, reporter: { x: 8, y: 5 }, news: { x: 9, y: 3 }, indirect: leo, harbour: { x: 2, y: 2 }, echoes: { x: 6, y: 2 }, boss: { x: 8, y: 2 }, exam: { x: 2, y: 3 }, close: { x: 2, y: 3 } }[stage]
  const order = ['b1-14-gather', 'b1-14-reported', 'b1-14-saytell', 'b1-14-verbs', 'b1-14-reporter', 'b1-14-news', 'b1-14-indirect', 'b1-14-manuel-talk', 'b1-14-keychain', 'b1-14-exam']
  const inHarbour = stage === 'harbour' || stage === 'echoes' || stage === 'boss' || stage === 'exam' || stage === 'close'
  const beaten = stage === 'boss' ? ['b1-14-echo1', 'b1-14-echo2', 'b1-14-echo3'] : stage === 'exam' || stage === 'close' ? ['b1-14-echo1', 'b1-14-echo2', 'b1-14-echo3', 'b1-14-boss'] : []
  const flags = order.slice(0, { lounge: 0, reported: 1, saytell: 2, verbs: 3, reporter: 4, news: 5, indirect: 6, harbour: 7, echoes: 9, boss: 9, exam: 9, close: 10 }[stage])
  const lessons = mine.slice(0, { lounge: 0, reported: 0, saytell: 1, verbs: 2, reporter: 3, news: 3, indirect: 3, harbour: 4, echoes: 4, boss: 4, exam: 4, close: 4 }[stage])
  const base = { ...b, screen: 'explore' as const, sceneId: inHarbour ? B1_14_HARBOUR.id : B1_14_LOUNGE.id, pos, defeated: [...b.defeated.filter((d) => !d.startsWith('b1-14-')), ...beaten], opened: b.opened.filter((o) => !o.startsWith('b1-14-')), recovered: b.recovered.filter((t) => !mine.includes(t)), seenLesson: b.seenLesson.filter((t) => !mine.includes(t)) }
  return { ...base, opened: add(base.opened, flags), seenLesson: add(base.seenLesson, lessons) as GameState['seenLesson'] }
}

/**
 * Atajo de los Extras de B1 para el panel del profe: entra a la escena de una misión secundaria con todo B1 cerrado
 * y sin nada hecho en esa secundaria (prefix = 'b1-s1-', 'b1-s2-'…; topics = sus temas, para que la lección salga de nuevo).
 */
export function b1Extra(s: GameState, sceneId: string, pos: { x: number; y: number }, prefix: string, topics: string[]): GameState {
  const b = b1Start(s, [B1_OPENING, ...Array.from({ length: 14 }, (_, k) => closeId(k + 1)), 'b1-12-fragments'])
  return { ...b, screen: 'explore' as const, sceneId, pos, opened: b.opened.filter((o) => !o.startsWith(prefix)), defeated: b.defeated.filter((d) => !d.startsWith(prefix)), recovered: b.recovered.filter((t) => !topics.includes(t)), seenLesson: b.seenLesson.filter((t) => !topics.includes(t)) }
}

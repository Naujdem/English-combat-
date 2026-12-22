import { useState } from 'react'
import { mixed } from '../game/mix'
import { SpriteBody } from './Sprite'
import { SpeakButton } from './SpeakButton'
import { btn, btnGhost, btnPrimary, Panel } from './ui'
import { NPCS } from '../data/npcs'
import { FRIENDS } from '../data/friends'

/**
 * Minijuego de elegir mirando un dibujo (A1). Sirve para cinco juegos:
 *  · "Whose is it?" (Mr. Brown, biblioteca): el posesivo con 's (Leo's bag) y la trampa 's = is.
 *  · "One or Many?" (Ben, patio): this + is / these + are, y el plural con -s.
 *  · "This, that, these, those" (Olivia, tienda de la ciudad): cerca o lejos, una o varias.
 *  · "Every day or right now?" (Lucy, parque del barrio): presente simple (sin -ing) o continuo (am / is / are + -ing).
 *  · "Have got or have?" (Emma, casa de Leo): tener (have got = have) frente a las actividades (solo have).
 * Primero el personaje explica la regla con una pizarra corta y después vienen las rondas.
 */

type Thing = 'bag' | 'book' | 'pencil' | 'ball' | 'window' | 'chair' | 'glasses' | 'jacket' | 'shoes' | 'dress' | 'shirt'

type Line = { text: string; es: string; board?: string[] }

type Prop = 'guitar' | 'pan' | 'book' | 'ball' | 'zzz'

/** Alguien haciendo algo, con la marca de cuándo: rutina (calendario) o ahora mismo (reloj) */
type Act = { who: string; prop: Prop; now?: boolean; when: string }

type Item = 'guitar' | 'ball' | 'bike' | 'dog' | 'cat' | 'computer' | 'breakfast' | 'shower' | 'party'

/** Algo que alguien tiene ("es suyo") o una actividad con have ("lo hace"); missing: tachado, no lo tiene */
type Have = { who: string; item: Item; action?: boolean; missing?: boolean }

type Round = {
  have?: Have
  act?: Act
  thing?: Thing
  count?: number
  /** Si se indica, la escena muestra las cosas al lado del personaje (cerca) o al fondo (lejos) */
  place?: 'near' | 'far'
  /** Etiqueta con el nombre del dueño, colgada del objeto */
  owner?: string
  /** Frase grande que se muestra en lugar del dibujo (rondas de "¿qué significa 's?") */
  card?: string
  ask: string
  askEs: string
  options: string[]
  answer: number
  tip: string
  /** Frase correcta completa, para oírla al acertar */
  say: string
}

export type PickGameId = 'whose' | 'many' | 'these' | 'ing' | 'have'

const GAMES: Record<PickGameId, { npc: string; voice: 'male' | 'female'; title: string; intro: Line[]; rounds: Round[]; outro: Line; finish: string }> = {
  whose: {
    npc: 'librarian',
    voice: 'male',
    title: 'Biblioteca · ¿De quién es?',
    intro: [
      { text: 'Look at this table! Bags, books, pencils... The students forget their things here.', es: '¡Mira esta mesa! Mochilas, libros, lápices... Los estudiantes olvidan sus cosas aquí.' },
      { text: "Every thing has a name on it. This bag is from Leo. In English we say: Leo's bag.", es: "Cada cosa tiene un nombre. Esta mochila es de Leo. En inglés se dice: Leo's bag.", board: ["dueño + 's + cosa", "Leo's bag = la mochila de Leo"] },
      { text: "First the person, then 's, then the thing. Maya's book. Ana's pencil.", es: "Primero la persona, luego 's, luego la cosa. En español es al revés: el libro de Maya.", board: ["Maya's book", "Ana's pencil", "(NO: the book of Maya)"] },
      { text: "Be careful! 's can also be IS. Leo's happy = Leo is happy. Look at the next word!", es: "¡Cuidado! 's también puede ser IS. Si después viene una cosa, es posesión. Si viene un adjetivo, es \"is\".", board: ["Leo's bag → de Leo (cosa)", "Leo's happy → Leo is (adjetivo)"] },
    ],
    rounds: [
      { thing: 'bag', owner: 'Leo', ask: 'Whose bag is this?', askEs: '¿De quién es esta mochila?', options: ["It's Leo's bag.", "It's Leo bag.", "It's bag Leo's."], answer: 0, tip: "Primero el dueño con 's y luego la cosa: Leo's bag.", say: "It's Leo's bag." },
      { thing: 'book', owner: 'Maya', ask: 'Whose book is this?', askEs: '¿De quién es este libro?', options: ["It's Mayas book.", "It's Maya's book.", "It's book of Maya."], answer: 1, tip: "Lleva apóstrofo: Maya's. Sin apóstrofo (Mayas) está mal escrito.", say: "It's Maya's book." },
      { thing: 'pencil', owner: 'Ana', ask: 'Whose pencil is this?', askEs: '¿De quién es este lápiz?', options: ["It's pencil Ana's.", "It's Ana pencil.", "It's Ana's pencil."], answer: 2, tip: "El orden es dueño + 's + cosa: Ana's pencil.", say: "It's Ana's pencil." },
      { card: "Leo's happy.", ask: "What is 's here?", askEs: "¿Qué significa 's en esta frase?", options: ['is (Leo is happy)', 'de Leo (posesión)'], answer: 0, tip: '"Happy" es un adjetivo, no una cosa. Aquí \'s es "is": Leo is happy.', say: 'Leo is happy.' },
      { card: "Maya's bag is pink.", ask: "What is 's here?", askEs: "¿Qué significa 's en esta frase?", options: ['is (Maya is bag)', 'de Maya (posesión)'], answer: 1, tip: '"Bag" es una cosa: es la mochila de Maya. El verbo "is" ya está después.', say: "Maya's bag is pink." },
      { thing: 'ball', owner: 'Ben', ask: 'Whose ball is this?', askEs: '¿De quién es esta pelota?', options: ["Its Ben ball.", "It Ben's ball.", "It's Ben's ball."], answer: 2, tip: "Aquí hay dos: It's = it is, y Ben's = de Ben.", say: "It's Ben's ball." },
      { thing: 'glasses', owner: 'Mr. Brown', ask: 'Whose glasses are these?', askEs: '¿De quién son estas gafas?', options: ["They're Mr. Brown's glasses.", "They're Mr. Brown glasses.", "They're glasses Mr. Brown's."], answer: 0, tip: "Con Mr. Brown es igual: Mr. Brown's glasses.", say: "They're Mr. Brown's glasses." },
    ],
    outro: { text: "Excellent! Those are my glasses, thank you! Now you know: Leo's bag, Maya's book, Ana's pencil.", es: "¡Excelente! Esas son mis gafas, ¡gracias! Ya lo sabes: Leo's bag, Maya's book, Ana's pencil." },
    finish: 'Devolver las cosas',
  },
  many: {
    npc: 'ben',
    voice: 'male',
    title: 'Patio · ¿Una o varias?',
    intro: [
      { text: "Hi! Let's play a game. Look at my things and tell me: one or many?", es: '¡Hola! Juguemos. Mira mis cosas y dime: ¿una o varias?' },
      { text: 'One thing: THIS ball IS white. The ball IS white.', es: 'Una sola cosa: this + cosa + is.', board: ['UNA → this ball is', 'The ball is white.'] },
      { text: 'Many things: THESE balls ARE white. The balls ARE white. Add -S to the thing!', es: 'Varias cosas: these + cosa con -s + are.', board: ['VARIAS → these balls are', 'The balls are white.'] },
      { text: 'Never mix them! "This balls is" is wrong. Everything changes together.', es: 'No se mezclan: si hay varias, cambian las tres partes (these, -s, are).', board: ['this ball is', 'these balls are', '(NO: this balls is)'] },
    ],
    rounds: [
      { thing: 'ball', count: 1, ask: 'Look! One or many?', askEs: '¡Mira! ¿Una o varias?', options: ['This ball is white.', 'These ball are white.', 'This balls is white.'], answer: 0, tip: 'Hay una sola pelota: this ball is.', say: 'This ball is white.' },
      { thing: 'ball', count: 3, ask: 'And now?', askEs: '¿Y ahora?', options: ['This balls is white.', 'These balls is white.', 'These balls are white.'], answer: 2, tip: 'Hay varias: these + balls (con -s) + are.', say: 'These balls are white.' },
      { thing: 'window', count: 1, ask: 'The window ___ big.', askEs: 'La ventana es grande.', options: ['are', 'is', 'am'], answer: 1, tip: '"The window" es una sola: va "is".', say: 'The window is big.' },
      { thing: 'window', count: 3, ask: 'The windows ___ big.', askEs: 'Las ventanas son grandes.', options: ['is', 'am', 'are'], answer: 2, tip: '"The windows" termina en -s, son varias: va "are".', say: 'The windows are big.' },
      { thing: 'chair', count: 2, ask: '___ chairs are blue.', askEs: 'Estas sillas son azules.', options: ['These', 'This', 'It'], answer: 0, tip: 'Hay dos sillas: these chairs.', say: 'These chairs are blue.' },
      { thing: 'book', count: 3, ask: 'Fix it: "This books is new!"', askEs: 'Corrígelo: hay varios libros.', options: ['This books are new.', 'These books are new.', 'These book is new.'], answer: 1, tip: 'Con varios cambia todo: these + books + are.', say: 'These books are new.' },
      { thing: 'bag', count: 1, ask: 'Fix it: "These bag are red!"', askEs: 'Corrígelo: hay una sola mochila.', options: ['This bag is red.', 'This bags is red.', 'These bag is red.'], answer: 0, tip: 'Con una sola: this + bag + is.', say: 'This bag is red.' },
    ],
    outro: { text: 'Great game! This ball is my ball. These balls are our balls. See you on the field!', es: '¡Buen juego! Esta pelota es mi pelota. Estas pelotas son nuestras pelotas. ¡Nos vemos en la cancha!' },
    finish: 'Terminar el juego',
  },
  these: {
    npc: 'olivia',
    voice: 'female',
    title: 'Tienda · This, that, these, those',
    intro: [
      { text: 'Hello! In my shop we point at things. Ask two questions: near or far? One or many?', es: '¡Hola! En mi tienda señalamos cosas. Hazte dos preguntas: ¿está cerca o lejos? ¿Es una o son varias?', board: ['1. ¿Cerca o lejos?', '2. ¿Una o varias?'] },
      { text: 'Near me, I can touch it: THIS for one, THESE for many.', es: 'Cerca, la puedo tocar: this para una, these para varias. En español: este / estos.', board: ['CERCA (aquí)', 'this jacket = 1', 'these shoes = 2 o más'] },
      { text: 'Far from me, I cannot touch it: THAT for one, THOSE for many.', es: 'Lejos, no la alcanzo: that para una, those para varias. En español: ese / esos, aquel / aquellos.', board: ['LEJOS (allá)', 'that dress = 1', 'those shirts = 2 o más'] },
      { text: 'One goes with IS. Many go with ARE, and the thing takes -S.', es: 'Una va con is. Varias van con are, y la cosa lleva -s.', board: ['this / that + is', 'these / those + -s + are'] },
    ],
    rounds: [
      { thing: 'jacket', count: 1, place: 'near', ask: '___ jacket is new.', askEs: 'La chaqueta está cerca.', options: ['This', 'These', 'Those'], answer: 0, tip: 'Cerca y una sola: this.', say: 'This jacket is new.' },
      { thing: 'shoes', count: 2, place: 'near', ask: '___ shoes are nice.', askEs: 'Los zapatos están cerca.', options: ['This', 'These', 'That'], answer: 1, tip: 'Cerca y varios: these.', say: 'These shoes are nice.' },
      { thing: 'dress', count: 1, place: 'far', ask: 'Look at ___ dress!', askEs: 'El vestido está lejos.', options: ['these', 'those', 'that'], answer: 2, tip: 'Lejos y uno solo: that.', say: 'Look at that dress!' },
      { thing: 'shirt', count: 3, place: 'far', ask: '___ shirts are cheap.', askEs: 'Las camisetas están lejos.', options: ['Those', 'These', 'That'], answer: 0, tip: 'Lejos y varias: those.', say: 'Those shirts are cheap.' },
      { thing: 'jacket', count: 1, place: 'far', ask: 'How much is ___ jacket?', askEs: 'Preguntas por una chaqueta que está lejos.', options: ['this', 'that', 'those'], answer: 1, tip: 'Está lejos y es una: that.', say: 'How much is that jacket?' },
      { thing: 'shirt', count: 2, place: 'near', ask: 'How much ___ these shirts?', askEs: '¿Cuánto cuestan estas camisetas?', options: ['is', 'am', 'are'], answer: 2, tip: 'These son varias: va "are".', say: 'How much are these shirts?' },
      { thing: 'shoes', count: 2, place: 'near', ask: 'Fix it: "This shoes is beautiful!"', askEs: 'Corrígelo: son varios zapatos y están cerca.', options: ['These shoes are beautiful!', 'This shoes are beautiful!', 'Those shoes are beautiful!'], answer: 0, tip: 'Cerca y varios: these + shoes + are.', say: 'These shoes are beautiful!' },
      { thing: 'dress', count: 2, place: 'far', ask: 'Fix it: "That dress are red!"', askEs: 'Corrígelo: son dos vestidos y están lejos.', options: ['These dresses are red!', 'Those dresses are red!', 'That dresses is red!'], answer: 1, tip: 'Lejos y varios: those + dresses + are.', say: 'Those dresses are red!' },
    ],
    outro: { text: 'Wonderful! This shop is yours, and these hangers too. Come back soon!', es: '¡Maravilloso! Esta tienda es tuya, y estos ganchos también. ¡Vuelve pronto!' },
    finish: 'Salir del juego',
  },
  ing: {
    npc: 'lucy',
    voice: 'female',
    title: 'Parque · ¿Con -ing o sin -ing?',
    intro: [
      { text: 'Hi! I play in this park every day. And look: I am playing with you now! Two different things.', es: '¡Hola! Juego en este parque todos los días. Y mira: ¡ahora estoy jugando contigo! Son dos cosas distintas.', board: ['1. ¿Pasa siempre?', '2. ¿Pasa ahora mismo?'] },
      { text: 'Every day, on Sundays, always: NO -ing. I run. My dog runs.', es: 'Rutinas (todos los días, los domingos, siempre): sin -ing. Con he, she, it el verbo lleva -s.', board: ['SIEMPRE → sin -ing', 'I run every day.', 'My dog runs every day.'] },
      { text: 'Now, right now, Look!: AM, IS or ARE + -ING. I am running. My dog is running.', es: 'Si está pasando ahora: am, is o are + verbo con -ing. Las dos partes van juntas.', board: ['AHORA → am / is / are + -ing', 'I am running now.', 'My dog is running now.'] },
      { text: 'Questions change too. Do you run every day? Are you running now?', es: 'La pregunta también cambia: para la rutina se usa do / does; para ahora, am / is / are.', board: ['Do you run every day?', 'Are you running now?'] },
      { text: 'Careful! "I love running." Here -ing comes after LOVE. It does not mean now.', es: 'Ojo: después de like, love y hate también va -ing, pero no significa "ahora". La señal de "ahora" es am, is, are.', board: ['I love running. = gusto', 'I am running. = ahora'] },
    ],
    rounds: [
      { act: { who: 'emma', prop: 'guitar', when: 'todas las tardes' }, ask: 'Emma ___ the guitar every afternoon.', askEs: 'Emma toca la guitarra todas las tardes.', options: ['plays', 'is playing', 'play'], answer: 0, tip: '"Every afternoon" es rutina: sin -ing. Con ella (she): plays.', say: 'Emma plays the guitar every afternoon.' },
      { act: { who: 'emma', prop: 'guitar', now: true, when: 'ahora mismo' }, ask: 'Listen! Emma ___ the guitar now.', askEs: '¡Escucha! Emma está tocando la guitarra ahora.', options: ['plays', 'is playing', 'playing'], answer: 1, tip: '"Now" es ahora mismo: is + playing.', say: 'Emma is playing the guitar now.' },
      { act: { who: 'rojas', prop: 'pan', when: 'los domingos' }, ask: 'Mr. Rojas ___ on Sundays.', askEs: 'El señor Rojas cocina los domingos.', options: ['is cooking', 'cook', 'cooks'], answer: 2, tip: '"On Sundays" es rutina: cooks, sin -ing y con -s.', say: 'Mr. Rojas cooks on Sundays.' },
      { act: { who: 'rojas', prop: 'pan', now: true, when: 'ahora mismo' }, ask: 'Shh! Mr. Rojas ___ right now.', askEs: '¡Shh! El señor Rojas está cocinando ahora mismo.', options: ['is cooking', 'cooks', 'cooking'], answer: 0, tip: '"Right now": is + cooking.', say: 'Mr. Rojas is cooking right now.' },
      { act: { who: 'joe', prop: 'zzz', now: true, when: 'ahora mismo' }, ask: 'Look! Grandpa Joe ___.', askEs: '¡Mira! El abuelo Joe está durmiendo.', options: ['sleeps', 'sleeping', 'is sleeping'], answer: 2, tip: '"Look!" señala algo que pasa ahora: is + sleeping.', say: 'Grandpa Joe is sleeping.' },
      { act: { who: 'leo', prop: 'book', when: 'todas las noches' }, ask: '___ you read every night?', askEs: 'Le preguntas a Leo: ¿lees todas las noches?', options: ['Are', 'Do', 'Is'], answer: 1, tip: 'Rutina: la pregunta lleva Do. Do you read...?', say: 'Do you read every night?' },
      { act: { who: 'leo', prop: 'book', now: true, when: 'ahora mismo' }, ask: 'What ___ you doing?', askEs: 'Le preguntas a Leo: ¿qué estás haciendo?', options: ['are', 'do', 'is'], answer: 0, tip: '"Doing" lleva -ing: la pregunta usa are. What are you doing?', say: 'What are you doing?' },
      { card: 'My mom works in a bank.', ask: 'What does it mean?', askEs: '¿Qué quiere decir esta frase?', options: ['Ese es su trabajo (siempre).', 'Está trabajando en este momento.'], answer: 0, tip: 'Sin -ing habla de lo de siempre: su trabajo. Puede que hoy esté en casa.', say: 'My mom works in a bank.' },
      { act: { who: 'ben', prop: 'ball', when: 'todos los sábados' }, ask: 'Fix it: "I am play football every Saturday."', askEs: 'Corrígelo: es una rutina.', options: ['I playing football every Saturday.', 'I play football every Saturday.', 'I plays football every Saturday.'], answer: 1, tip: 'Rutina: ni "am" ni -ing. Con "I" tampoco va -s: I play.', say: 'I play football every Saturday.' },
      { act: { who: 'ben', prop: 'ball', now: true, when: 'ahora mismo' }, ask: 'Fix it: "Look! Ben playing football."', askEs: 'Corrígelo: está pasando ahora.', options: ['Look! Ben plays football.', 'Look! Ben are playing football.', 'Look! Ben is playing football.'], answer: 2, tip: 'No olvides "is": Ben is playing.', say: 'Look! Ben is playing football.' },
    ],
    outro: { text: 'You did it! I play every day, and today I am playing with you. Woof! My dog is happy too.', es: '¡Lo lograste! Juego todos los días, y hoy tengo muy buena compañía. ¡Guau! Mi perro también está feliz.' },
    finish: 'Terminar el juego',
  },
  have: {
    npc: 'emma',
    voice: 'female',
    title: 'Casa de Leo · ¿Have got o have?',
    intro: [
      { text: "Hi! I'm Emma. I have got a guitar. I have a guitar. It is the same!", es: 'Para decir lo que TIENES, "have got" y "have" significan lo mismo. Con he, she, it: has got y has.', board: ['TENER', 'I have got a guitar.', '= I have a guitar.'] },
      { text: "To say no: I haven't got a dog. Or: I don't have a dog.", es: "La negación cambia según cuál uses: haven't got / hasn't got, o don't have / doesn't have. No se mezclan.", board: ["I haven't got a dog.", "I don't have a dog."] },
      { text: 'Questions: Have you got a pet? Yes, I have. Do you have a pet? Yes, I do.', es: 'La pregunta y la respuesta corta van en pareja: con got se responde con have; sin got, con do.', board: ['Have you got…? Yes, I have.', 'Do you have…? Yes, I do.'] },
      { text: 'But careful! Breakfast, a shower, fun: these are activities. Only HAVE, never have got.', es: 'Cuando "have" es una actividad (desayunar, ducharse, divertirse) no es tener: va sin got.', board: ['ACTIVIDAD → sin got', 'I have breakfast.', 'She has a shower.'] },
    ],
    rounds: [
      { have: { who: 'emma', item: 'guitar' }, ask: 'I ___ a new guitar.', askEs: 'Tengo una guitarra nueva.', options: ['have got', 'has got', 'am got'], answer: 0, tip: 'Es algo que tienes. Con "I": have got.', say: 'I have got a new guitar.' },
      { have: { who: 'leo', item: 'bike' }, ask: 'Leo ___ a red bike.', askEs: 'Leo tiene una bicicleta roja.', options: ['have got', 'has got', 'is have'], answer: 1, tip: 'Leo es "he": has got.', say: 'Leo has got a red bike.' },
      { have: { who: 'emma', item: 'breakfast', action: true }, ask: 'I ___ breakfast at seven.', askEs: 'Desayuno a las siete.', options: ['have got', 'have', 'has'], answer: 1, tip: 'Desayunar es una actividad: solo "have", sin got.', say: 'I have breakfast at seven.' },
      { have: { who: 'leo', item: 'cat', missing: true }, ask: 'Leo ___ a cat. He has got a dog.', askEs: 'Leo no tiene gato. Tiene un perro.', options: ["doesn't got", "hasn't got", "haven't got"], answer: 1, tip: "Con \"he\": hasn't got.", say: "Leo hasn't got a cat. He has got a dog." },
      { have: { who: 'emma', item: 'computer', missing: true }, ask: 'I ___ a computer.', askEs: 'No tengo computador.', options: ["don't have", "don't got", "haven't have"], answer: 0, tip: "Sin got, se niega con don't: I don't have.", say: "I don't have a computer." },
      { have: { who: 'leo', item: 'cat' }, ask: '___ you got a pet?', askEs: 'Le preguntas a Leo: ¿tienes mascota?', options: ['Do', 'Have', 'Are'], answer: 1, tip: 'La frase lleva "got": Have you got...?', say: 'Have you got a pet?' },
      { have: { who: 'leo', item: 'cat' }, ask: '___ you have a pet?', askEs: 'La misma pregunta, sin "got".', options: ['Do', 'Have', 'Are'], answer: 0, tip: 'Sin "got" la pregunta lleva Do: Do you have...?', say: 'Do you have a pet?' },
      { card: 'Have you got a ball?', ask: 'Answer: yes.', askEs: 'Responde que sí.', options: ['Yes, I do.', 'Yes, I have.', 'Yes, I have got.'], answer: 1, tip: 'La pregunta empieza con Have: Yes, I have. (sin got)', say: 'Yes, I have.' },
      { card: 'Do you have a ball?', ask: 'Answer: yes.', askEs: 'Responde que sí.', options: ['Yes, I have.', 'Yes, I does.', 'Yes, I do.'], answer: 2, tip: 'La pregunta empieza con Do: Yes, I do.', say: 'Yes, I do.' },
      { have: { who: 'leo', item: 'shower', action: true }, ask: 'Leo ___ a shower every morning.', askEs: 'Leo se ducha todas las mañanas.', options: ['has got', 'have', 'has'], answer: 2, tip: 'Ducharse es una actividad: sin got. Con "he": has.', say: 'Leo has a shower every morning.' },
      { have: { who: 'emma', item: 'party', action: true }, ask: 'Fix it: "We have got fun at parties."', askEs: 'Corrígelo: divertirse es una actividad.', options: ['We have fun at parties.', 'We has fun at parties.', 'We are have fun at parties.'], answer: 0, tip: '"Have fun" va sin got. Con "we": have.', say: 'We have fun at parties.' },
    ],
    outro: { text: 'Great! Now you have got a new rule in your head. And we have fun!', es: '¡Genial! Ahora tienes una regla nueva en la cabeza. ¡Y nos divertimos!' },
    finish: 'Terminar el juego',
  },
}

export function PickGame({ game, onClose }: { game: PickGameId; onClose: (done: boolean) => void }) {
  const g = GAMES[game]
  const npc = NPCS[g.npc]
  const [intro, setIntro] = useState(0)
  const [r, setR] = useState(0)
  const [solved, setSolved] = useState(false)
  const [tip, setTip] = useState<string | null>(null)
  const [showEs, setShowEs] = useState(false)
  const inIntro = intro < g.intro.length
  const done = r >= g.rounds.length
  const round = g.rounds[Math.min(r, g.rounds.length - 1)]
  const line: Line = inIntro ? g.intro[intro] : done ? g.outro : { text: round.ask, es: round.askEs }

  function choose(k: number) {
    if (solved) return
    if (k === round.answer) {
      setSolved(true)
      setTip(null)
    } else setTip(round.tip)
  }

  function next() {
    setSolved(false)
    setTip(null)
    setR(r + 1)
  }

  return (
    <Panel>
      <div className="mb-2 flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-wide text-gold">{g.title}</p>
        <button className={btnGhost} onClick={() => onClose(false)}>Salir</button>
      </div>

      <svg viewBox="0 0 320 130" className="w-full rounded-xl border-2 border-line" role="img" aria-label={g.title}>
        <rect width="320" height="92" fill="#e8dcc8" />
        <rect y="92" width="320" height="38" fill="#b98c5a" />
        <g transform="translate(10 22) scale(1.5)">
          <SpriteBody look={npc.look} />
        </g>
        {inIntro || done ? (
          <Board lines={line.board ?? (done ? ['Good job!'] : ['Listen...'])} />
        ) : round.card ? (
          <Board lines={[round.card]} big />
        ) : round.have ? (
          <HaveScene key={r} {...round.have} />
        ) : round.act ? (
          <ActScene key={r} {...round.act} />
        ) : round.place ? (
          <ShopScene key={r} thing={round.thing!} count={round.count ?? 1} place={round.place} />
        ) : (
          <g key={r} className="anim-fade-in">
            {Array.from({ length: round.count ?? 1 }, (_, i) => {
              const n = round.count ?? 1
              const x = 190 + (i - (n - 1) / 2) * 62
              return (
                <g key={i} transform={`translate(${x} 62)`}>
                  <Icon thing={round.thing!} />
                </g>
              )
            })}
            {round.owner && (
              <g transform="translate(232 30)">
                <line x1="-14" y1="14" x2="0" y2="8" stroke="#7a6a58" strokeWidth="1.2" />
                <rect width={Math.max(40, round.owner.length * 7.5 + 14)} height="20" rx="4" fill="#fffaf0" stroke="#c9965a" strokeWidth="1.5" />
                <text x="7" y="14" fontSize="12" fontWeight="700" fill="#3a2f25" fontFamily="Fredoka, Nunito, system-ui, sans-serif">{round.owner}</text>
              </g>
            )}
          </g>
        )}
      </svg>

      {!inIntro && !done && (
        <p className="mt-2 text-[11px] text-paper/60">Ronda {r + 1} de {g.rounds.length}</p>
      )}

      <div className="mt-3 flex items-center justify-between">
        <p className="font-display text-lg text-gold">{npc.name}</p>
        {(inIntro || done || !round.ask.includes('___')) && <SpeakButton text={line.text} size="sm" auto voice={g.voice} />}
      </div>
      <p key={`${intro}-${r}`} className="anim-fade-in text-[17px] leading-relaxed">{line.text}</p>
      {(showEs || (inIntro && !!line.board)) && <p className="mt-1 text-sm text-paper/60">{line.es}</p>}

      {!inIntro && !done && !solved && (
        <div className="mt-3 grid gap-2">
          {mixed(round.options).map(([o, k]) => (
            <button key={k} className={`${btn} text-left text-base`} onClick={() => choose(k)}>{o}</button>
          ))}
        </div>
      )}
      {tip && <p className="anim-fade-in mt-3 rounded-lg bg-danger/15 px-3 py-2 text-sm text-[#f3b0b0]">Casi. {tip}</p>}
      {solved && !done && (
        <div className="anim-fade-in mt-3 flex items-center gap-2 rounded-lg bg-hp/15 px-3 py-2">
          <p className="flex-1 text-sm text-hp">¡Bien! "{round.say}" {round.tip}</p>
          <SpeakButton text={round.say} size="sm" />
        </div>
      )}

      <div className="mt-4 flex items-center justify-between gap-2">
        <button className={btnGhost} onClick={() => setShowEs((v) => !v)}>{showEs ? 'Ocultar' : 'Traducir'}</button>
        {inIntro ? (
          <button className={btnPrimary} onClick={() => setIntro(intro + 1)} autoFocus>Siguiente</button>
        ) : done ? (
          <button className={btnPrimary} onClick={() => onClose(true)} autoFocus>{g.finish}</button>
        ) : solved ? (
          <button className={btnPrimary} onClick={next} autoFocus>Siguiente</button>
        ) : null}
      </div>
    </Panel>
  )
}

/** Alguien haciendo algo; a la derecha, calendario (rutina) o reloj (ahora mismo) */
function ActScene({ who, prop, now, when }: Act) {
  const font = 'Fredoka, Nunito, system-ui, sans-serif'
  return (
    <g className="anim-fade-in">
      <g transform="translate(98 26) scale(1.45)">
        <SpriteBody look={NPCS[who]?.look ?? FRIENDS[who].look} />
      </g>
      <g transform="translate(166 82)">
        <PropIcon prop={prop} />
      </g>
      <g transform="translate(252 48)">
        {now ? (
          <g>
            <circle r="24" fill="#fffaf0" stroke="#a3342b" strokeWidth="4" />
            <path d="M0 0 L0 -15 M0 0 L11 6" stroke="#3a2f25" strokeWidth="3" strokeLinecap="round" fill="none" />
          </g>
        ) : (
          <g>
            <rect x="-28" y="-24" width="56" height="48" rx="5" fill="#fffaf0" stroke="#2f5d50" strokeWidth="3" />
            <rect x="-28" y="-24" width="56" height="13" rx="4" fill="#2f5d50" />
            {Array.from({ length: 12 }, (_, i) => (
              <path key={i} d={`M${-21 + (i % 4) * 12} ${-2 + Math.floor(i / 4) * 9} l3 3 l5 -6`} stroke="#2f8f6b" strokeWidth="2" fill="none" />
            ))}
          </g>
        )}
      </g>
      <text x="252" y="112" textAnchor="middle" fontSize="13" fontWeight="700" fill="#3a2f25" fontFamily={font}>{when}</text>
    </g>
  )
}

function PropIcon({ prop }: { prop: Prop }) {
  switch (prop) {
    case 'guitar':
      return (
        <g transform="rotate(35)">
          <rect x="-3" y="-34" width="6" height="28" fill="#5a3a1a" />
          <circle cy="0" r="10" fill="#c9742f" />
          <circle cy="13" r="13" fill="#c9742f" />
          <circle cy="6" r="4" fill="#3a2410" />
        </g>
      )
    case 'pan':
      return (
        <g>
          <path d="M-18 0 h34 q-2 14 -17 14 q-15 0 -17 -14 z" fill="#4a4a55" />
          <rect x="14" y="0" width="18" height="5" rx="2" fill="#2b2b33" />
          <path d="M-8 -6 q-5 -7 0 -13 M4 -6 q-5 -7 0 -13" stroke="#8a8a95" strokeWidth="2" fill="none" />
        </g>
      )
    case 'zzz':
      return (
        <g fill="#2f6fd0" fontWeight="700" fontFamily="Fredoka, Nunito, system-ui, sans-serif">
          <text x="-14" y="-18" fontSize="14">z</text>
          <text x="-2" y="-30" fontSize="18">z</text>
          <text x="12" y="-44" fontSize="23">Z</text>
        </g>
      )
    case 'book':
      return <Icon thing="book" />
    case 'ball':
      return <Icon thing="ball" />
  }
}

/** Una persona y algo suyo, o algo que hace. El letrero marca la diferencia que enseña el juego */
function HaveScene({ who, item, action, missing }: Have) {
  const font = 'Fredoka, Nunito, system-ui, sans-serif'
  return (
    <g className="anim-fade-in">
      {/* Emma ya está dibujada a la izquierda: no se repite */}
      {who !== 'emma' && (
        <g transform="translate(98 26) scale(1.45)">
          <SpriteBody look={NPCS[who]?.look ?? FRIENDS[who].look} />
        </g>
      )}
      <g transform="translate(216 58)">
        <ItemIcon item={item} />
        {missing && <path d="M-30 -30 L30 30 M30 -30 L-30 30" stroke="#a3342b" strokeWidth="6" strokeLinecap="round" />}
      </g>
      <text x="216" y="114" textAnchor="middle" fontSize="13" fontWeight="700" fill="#3a2f25" fontFamily={font}>{action ? 'actividad: lo hace' : missing ? 'no lo tiene' : 'cosa: es suya'}</text>
    </g>
  )
}

function ItemIcon({ item }: { item: Item }) {
  switch (item) {
    case 'guitar':
    case 'ball':
      return <PropIcon prop={item} />
    case 'dog':
    case 'cat':
      return (
        <g fill={item === 'dog' ? '#9a6a3a' : '#7a7a85'} stroke="#3a2f25" strokeWidth="1.5">
          {item === 'cat' ? <path d="M-18 -10 L-15 -28 L-4 -18 M18 -10 L15 -28 L4 -18" /> : <path d="M-14 -16 q-16 2 -10 24 M14 -16 q16 2 10 24" strokeWidth="7" stroke="#6a4522" fill="none" />}
          <circle r="19" />
          <circle cx="-7" cy="-4" r="2.5" fill="#111" />
          <circle cx="7" cy="-4" r="2.5" fill="#111" />
          <path d="M-3 4 h6 l-3 4 z" fill="#111" />
          {item === 'cat' && <path d="M-8 8 l-18 -2 M-8 11 l-17 5 M8 8 l18 -2 M8 11 l17 5" fill="none" />}
        </g>
      )
    case 'bike':
      return (
        <g fill="none" stroke="#3a2f25" strokeWidth="3">
          <circle cx="-20" cy="12" r="14" />
          <circle cx="20" cy="12" r="14" />
          <path d="M-20 12 L-6 -8 L12 -8 L20 12 M-6 -8 L2 12 L-20 12 M2 12 L12 -8 L9 -18 L17 -18 M-6 -8 L-10 -15 h8" stroke="#d64545" />
        </g>
      )
    case 'computer':
      return (
        <g>
          <rect x="-24" y="-24" width="48" height="34" rx="3" fill="#2b2b33" />
          <rect x="-20" y="-20" width="40" height="26" fill="#9fd3f0" />
          <path d="M-6 10 h12 l3 10 h-18 z" fill="#4a4a55" />
        </g>
      )
    case 'breakfast':
      return (
        <g>
          <ellipse cy="10" rx="30" ry="11" fill="#fffaf0" stroke="#7a6a58" strokeWidth="2" />
          <ellipse cx="-8" cy="8" rx="11" ry="6" fill="#fff" stroke="#c9965a" />
          <circle cx="-8" cy="7" r="4" fill="#f2c230" />
          <rect x="6" y="0" width="16" height="14" rx="4" fill="#c9742f" />
          <path d="M-6 -6 q-5 -7 0 -13 M6 -8 q-5 -7 0 -13" stroke="#8a8a95" strokeWidth="2" fill="none" />
        </g>
      )
    case 'shower':
      return (
        <g>
          <path d="M22 28 V-22 h-22 v6" stroke="#4a4a55" strokeWidth="4" fill="none" />
          <path d="M-12 -16 h24 l-4 -6 h-16 z" fill="#4a4a55" />
          <path d="M-9 -10 l-4 30 M0 -10 v32 M9 -10 l4 30" stroke="#2f6fd0" strokeWidth="2.5" strokeDasharray="5 5" fill="none" />
        </g>
      )
    case 'party':
      return (
        <g stroke="#3a2f25" strokeWidth="1">
          <path d="M-14 4 L-6 30 M2 0 L-4 30 M16 6 L-2 30" fill="none" />
          <ellipse cx="-16" cy="-8" rx="10" ry="13" fill="#d64545" />
          <ellipse cx="2" cy="-13" rx="10" ry="13" fill="#2f6fd0" />
          <ellipse cx="18" cy="-6" rx="10" ry="13" fill="#f2c230" />
        </g>
      )
  }
}

/** Cerca: las cosas grandes junto al personaje. Lejos: pequeñas, al fondo de un camino */
function ShopScene({ thing, count, place }: { thing: Thing; count: number; place: 'near' | 'far' }) {
  const near = place === 'near'
  const gap = near ? 46 : 28
  const center = near ? 130 : 262
  const y = near ? 78 : 46
  return (
    <g className="anim-fade-in">
      {/* Piso que se aleja y mostrador del fondo */}
      <path d="M70 130 L225 62 L300 62 L320 130 Z" fill="#a87c4f" />
      <rect x="220" y="62" width="88" height="5" rx="2" fill="#8a5a32" />
      {/* Flecha desde la persona hasta las cosas */}
      <path d={near ? 'M62 60 L96 74' : 'M62 56 L222 40'} stroke="#3a2f25" strokeWidth="2" strokeDasharray="5 4" fill="none" />
      <path d={near ? 'M98 75 l-10 0 l5 -8 z' : 'M226 40 l-9 -3 l1 9 z'} fill="#3a2f25" />
      {Array.from({ length: count }, (_, i) => (
        <g key={i} transform={`translate(${center + (i - (count - 1) / 2) * gap} ${y}) scale(${near ? 1.15 : 0.68})`}>
          <Icon thing={thing} />
        </g>
      ))}
      <text x={near ? center : 150} y={near ? 122 : 24} textAnchor="middle" fontSize="13" fontWeight="700" fill="#3a2f25" fontFamily="Fredoka, Nunito, system-ui, sans-serif">{near ? 'cerca' : 'lejos'}</text>
    </g>
  )
}

/** Pizarra pequeña con la regla (o con la frase de la ronda) */
function Board({ lines, big }: { lines: string[]; big?: boolean }) {
  const h = 22
  const top = 50 - (lines.length * h) / 2
  return (
    <g>
      <rect x="92" y="10" width="218" height="80" rx="6" fill="#2f5d50" stroke="#8a5a32" strokeWidth="4" />
      {lines.map((t, i) => (
        <text key={i} x="201" y={top + i * h + 16} textAnchor="middle" fontSize={big ? 17 : 13} fontWeight="600" fill={t.startsWith('(') ? '#f3b0b0' : '#fdf8ec'} fontFamily="Fredoka, Nunito, system-ui, sans-serif">{t}</text>
      ))}
    </g>
  )
}

/** Dibujos sencillos, centrados en (0, 0) y de unos 50 de ancho */
function Icon({ thing }: { thing: Thing }) {
  switch (thing) {
    case 'bag':
      return (
        <g>
          <path d="M-10 -18 q10 -14 20 0" fill="none" stroke="#a3342b" strokeWidth="3" />
          <rect x="-18" y="-18" width="36" height="42" rx="9" fill="#d64545" />
          <rect x="-11" y="2" width="22" height="14" rx="3" fill="#a3342b" />
        </g>
      )
    case 'book':
      return (
        <g>
          <rect x="-19" y="-22" width="38" height="46" rx="3" fill="#2f6fd0" />
          <rect x="-19" y="-22" width="7" height="46" rx="2" fill="#1f4f9c" />
          <rect x="-6" y="-12" width="19" height="6" fill="#f4efe4" />
        </g>
      )
    case 'pencil':
      return (
        <g transform="rotate(-20)">
          <rect x="-24" y="-5" width="40" height="10" rx="1" fill="#f2c230" />
          <polygon points="16,-5 28,0 16,5" fill="#f1d3a3" />
          <polygon points="24,-1.6 28,0 24,1.6" fill="#3a2f25" />
          <rect x="-30" y="-5" width="6" height="10" fill="#e58aa6" />
        </g>
      )
    case 'ball':
      return (
        <g>
          <circle r="20" fill="#fdfdfd" stroke="#3a2f25" strokeWidth="2" />
          <polygon points="0,-8 8,-2 5,7 -5,7 -8,-2" fill="#3a2f25" />
        </g>
      )
    case 'window':
      return (
        <g>
          <rect x="-22" y="-26" width="44" height="50" fill="#9fd3f0" stroke="#7a6a58" strokeWidth="4" />
          <line x1="0" y1="-26" x2="0" y2="24" stroke="#7a6a58" strokeWidth="3" />
          <line x1="-22" y1="-1" x2="22" y2="-1" stroke="#7a6a58" strokeWidth="3" />
        </g>
      )
    case 'chair':
      return (
        <g>
          <rect x="-16" y="-28" width="6" height="52" fill="#1f4f9c" />
          <rect x="-16" y="-28" width="30" height="16" rx="3" fill="#2f6fd0" />
          <rect x="-16" y="-2" width="34" height="7" rx="2" fill="#2f6fd0" />
          <rect x="12" y="5" width="6" height="19" fill="#1f4f9c" />
        </g>
      )
    case 'glasses':
      return (
        <g fill="none" stroke="#3a2f25" strokeWidth="3">
          <circle cx="-13" cy="0" r="10" fill="#d8eef8" />
          <circle cx="13" cy="0" r="10" fill="#d8eef8" />
          <line x1="-3" y1="0" x2="3" y2="0" />
          <line x1="-23" y1="-2" x2="-30" y2="-8" />
          <line x1="23" y1="-2" x2="30" y2="-8" />
        </g>
      )
    case 'jacket':
      return (
        <g>
          <path d="M-12 -22 L-26 -10 L-22 12 L-16 10 L-16 24 L16 24 L16 10 L22 12 L26 -10 L12 -22 Z" fill="#2f8f6b" stroke="#1d5c45" strokeWidth="2" />
          <path d="M-12 -22 L0 -8 L12 -22 M0 -8 L0 24" fill="none" stroke="#1d5c45" strokeWidth="2" />
        </g>
      )
    case 'shirt':
      return <path d="M-10 -20 L-26 -10 L-20 2 L-14 -1 L-14 24 L14 24 L14 -1 L20 2 L26 -10 L10 -20 Q0 -10 -10 -20 Z" fill="#e07b39" stroke="#9c4f1c" strokeWidth="2" />
    case 'dress':
      return (
        <g>
          <path d="M-9 -24 L9 -24 L7 -8 L19 24 L-19 24 L-7 -8 Z" fill="#d64570" stroke="#8f2245" strokeWidth="2" />
          <line x1="-7" y1="-8" x2="7" y2="-8" stroke="#8f2245" strokeWidth="2.5" />
        </g>
      )
    case 'shoes':
      return (
        <g fill="#5a3a1a" stroke="#3a2410" strokeWidth="1.5">
          <path d="M-15 -8 L0 -8 L3 3 L13 7 Q18 10 16 18 L-15 18 Z" />
        </g>
      )
  }
}

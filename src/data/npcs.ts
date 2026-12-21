import type { SpriteLook } from '../components/Sprite'

type Line = { text: string; es: string }

/**
 * Personajes que no pelean. Los que tienen `lines` dicen una frase distinta cada vez
 * que les hablas (estudiantes de ambiente). Otros abren una actividad.
 */
/**
 * interest: el personaje es la persona especial (nombre y aspecto elegidos por el jugador).
 * after: el personaje solo aparece en el mapa cuando este id está en `opened`.
 */
export const NPCS: Record<string, { name: string; look: SpriteLook; doneLine?: Line; lines?: Line[]; interest?: boolean; after?: string; until?: string }> = {
  secretary: {
    name: 'Mrs. Lopez',
    look: { shirt: '#6a8caf', hair: '#3b2a1a', skin: '#e0ac69', gender: 'female', accessory: 'glasses' },
    doneLine: { text: 'Have a nice day at Greenfield School!', es: '¡Que tengas un buen día en la escuela Greenfield!' },
  },
  coach: {
    name: 'Coach Mike',
    // Al hablarle abre el repaso de palabras de deportes
    look: { shirt: '#c0392b', hair: '#1f1f1f', skin: '#8d5524', accessory: 'cap' },
  },
  ana: {
    name: 'Ana',
    look: { shirt: '#e0a526', hair: '#a0522d', skin: '#f6d3b3', gender: 'female' },
    lines: [
      { text: 'Shh! I am studying. The English test is tomorrow!', es: '¡Shh! Estoy estudiando. ¡El examen de inglés es mañana!' },
      { text: 'My favorite subject is English. Math is difficult for me.', es: 'Mi materia favorita es inglés. Las matemáticas son difíciles para mí.' },
      { text: 'This is my notebook. Your notebook is on the desk.', es: 'Este es mi cuaderno. Tu cuaderno está en el pupitre.' },
    ],
  },
  librarian: {
    name: 'Mr. Brown',
    look: { shirt: '#5a4a3a', hair: '#cfcfcf', skin: '#f1c27d', accessory: 'glasses' },
    lines: [
      { text: 'Welcome to the library. Books are our friends!', es: 'Te doy la bienvenida a la biblioteca. ¡Los libros son nuestros amigos!' },
      { text: 'This is my favorite book. It is about animals.', es: 'Este es mi libro favorito. Es sobre animales.' },
      { text: 'Please be quiet. The students are reading.', es: 'Por favor, silencio. Los estudiantes están leyendo.' },
    ],
  },
  driver: {
    name: 'Mr. Park',
    look: { shirt: '#2f6fd0', hair: '#1f1f1f', skin: '#f1c27d', accessory: 'cap' },
    lines: [
      { text: 'This is the city bus stop. The next bus is at five o\'clock.', es: 'Esta es la parada de autobús de la ciudad. El próximo autobús es a las cinco.' },
      { text: 'Cross the street at the crosswalk, please. Be careful!', es: 'Cruza la calle por la cebra, por favor. ¡Ten cuidado!' },
      { text: 'There is a great café next to the clothes shop.', es: 'Hay un café muy bueno al lado de la tienda de ropa.' },
    ],
  },
  rosa: {
    name: 'Officer Rosa',
    // Al hablarle abre la actividad de direcciones y da el mapa
    look: { shirt: '#1f3c88', hair: '#2b1d14', skin: '#c68642', gender: 'female', accessory: 'cap' },
    doneLine: { text: 'Do you need help? There is a map in your bag!', es: '¿Necesitas ayuda? ¡Hay un mapa en tu mochila!' },
  },
  olivia: {
    name: 'Olivia',
    // Vendedora de la tienda de ropa: abre el juego de this / that / these / those
    look: { shirt: '#6a5acd', hair: '#3b2a1a', skin: '#e0ac69', gender: 'female' },
    doneLine: { text: 'This shop is small, but those prices are good!', es: '¡Esta tienda es pequeña, pero esos precios son buenos!' },
  },
  lily: {
    name: 'Lily',
    // Cajera del café: abre la actividad de pedir
    look: { shirt: '#8b5a2b', hair: '#d9822b', skin: '#f6d3b3', gender: 'female' },
    doneLine: { text: 'Hi again! Can I get you anything?', es: '¡Hola otra vez! ¿Te traigo algo?' },
  },
  mia: {
    name: 'Mia',
    // Corre con audífonos y choca contigo: practicar disculpas y dar indicaciones
    look: { shirt: '#3b9d5d', hair: '#1f1f1f', skin: '#c68642', gender: 'female' },
    lines: [
      { text: 'Hi again! I run in the park every morning.', es: '¡Hola otra vez! Corro en el parque todas las mañanas.' },
      { text: 'Thank you for your help! The bank is next to the park, right?', es: '¡Gracias por tu ayuda! El banco está al lado del parque, ¿cierto?' },
    ],
  },
  sam: {
    name: 'Sam',
    look: { shirt: '#e0a526', hair: '#5a3a1a', skin: '#8d5524' },
    lines: [
      { text: 'Look! There are fish in the fountain! One, two, three... ten fish!', es: '¡Mira! ¡Hay peces en la fuente! Uno, dos, tres... ¡diez peces!' },
      { text: 'Is this your first time in the city? There are many shops here.', es: '¿Es tu primera vez en la ciudad? Aquí hay muchas tiendas.' },
      { text: 'Those tourists are lost. Mr. Rossi always sends them to the wrong place!', es: 'Esos turistas están perdidos. ¡El señor Rossi siempre los manda al lugar equivocado!' },
    ],
  },
  ben: {
    name: 'Ben',
    look: { shirt: '#f4efe4', hair: '#d9b46a', skin: '#f6d3b3' },
    lines: [
      { text: 'Hello! Is this your ball? No? Ha ha, it is my ball!', es: '¡Hola! ¿Es esta tu pelota? ¿No? ¡Ja, ja, es mi pelota!' },
      { text: 'Football is my favorite sport. Max is our captain.', es: 'El fútbol es mi deporte favorito. Max es nuestro capitán.' },
      { text: 'The coach is strict, but he is very nice.', es: 'El entrenador es estricto, pero es muy amable.' },
    ],
  },
  // ── Green Street (barrio) ──
  garcia: {
    name: 'Mrs. Garcia',
    // La mamá de Leo: rutinas de la familia (presente simple) y la invitación al cumpleaños
    look: { shirt: '#d4537e', hair: '#2b1d14', skin: '#e0ac69', gender: 'female' },
    doneLine: { text: 'See you at the party! It starts at four o\'clock.', es: '¡Nos vemos en la fiesta! Empieza a las cuatro.' },
  },
  emma: {
    name: 'Emma',
    look: { shirt: '#3b9d5d', hair: '#2b1d14', skin: '#e0ac69', gender: 'female' },
    lines: [
      { text: "Hi! I'm Emma, Leo's sister. I play the guitar every afternoon.", es: '¡Hola! Soy Emma, la hermana de Leo. Toco la guitarra todas las tardes.' },
      { text: 'Leo always gets up late. Mom is always angry! Ha ha.', es: 'Leo siempre se levanta tarde. ¡Mamá siempre se enoja! Ja, ja.' },
      { text: 'Our dog is called Rocky. He sleeps in the garden.', es: 'Nuestro perro se llama Rocky. Duerme en el jardín.' },
    ],
  },
  rojas: {
    name: 'Mr. Rojas',
    // El papá de Maya: gustos con like / love / hate + -ing
    look: { shirt: '#e07b39', hair: '#1f1f1f', skin: '#c68642', accessory: 'glasses' },
    doneLine: { text: 'I love cooking for Maya and her friends. Come back for dinner!', es: 'Me encanta cocinar para Maya y sus amigos. ¡Vuelve a cenar!' },
  },
  joe: {
    name: 'Grandpa Joe',
    // El abuelo de Leo: la fiesta de cumpleaños (fechas, Happy birthday) y la foto de tu familia
    look: { shirt: '#8b5a2b', hair: '#e8e8e8', skin: '#f1c27d', accessory: 'glasses' },
    doneLine: { text: 'I always take photos at parties. Smile!', es: 'Siempre tomo fotos en las fiestas. ¡Sonríe!' },
  },
  lucy: {
    name: 'Lucy',
    look: { shirt: '#e0a526', hair: '#d9822b', skin: '#f6d3b3', gender: 'female' },
    lines: [
      { text: 'Look! The dog is running after the ball!', es: '¡Mira! ¡El perro está corriendo detrás de la pelota!' },
      { text: 'I am waiting for my mom. She is buying ice cream.', es: 'Estoy esperando a mi mamá. Está comprando helado.' },
      { text: 'The sun is shining today. I love playing in the park!', es: 'Hoy brilla el sol. ¡Me encanta jugar en el parque!' },
    ],
  },
  // ── La granja ──
  rosie: {
    name: 'Rosie',
    // La nieta del granjero: juego de adivinar el animal con preguntas (Does it...?)
    look: { shirt: '#d64545', hair: '#d9822b', skin: '#f6d3b3', gender: 'female' },
    doneLine: { text: 'Do you want to play again? I love this game!', es: '¿Quieres jugar otra vez? ¡Me encanta este juego!' },
  },
  patel: {
    name: 'Dr. Patel',
    // La veterinaria: los animales a sus corrales (pistas con doesn't y plurales)
    look: { shirt: '#f4efe4', hair: '#1f1f1f', skin: '#a0662e', gender: 'female', accessory: 'glasses' },
    doneLine: { text: 'The animals are happy now. Thank you for your help!', es: 'Los animales ya están contentos. ¡Gracias por tu ayuda!' },
  },
  // ── La oficina ──
  sara: {
    name: 'Sara',
    // La recepcionista: la agenda de la directora (la hora y at / on / in)
    look: { shirt: '#3b9d5d', hair: '#e0b04a', skin: '#f6d3b3', gender: 'female' },
    doneLine: { text: 'Your appointment with Ms. Clark is today. Good luck!', es: 'Tu cita con la señora Clark es hoy. ¡Suerte!' },
  },
  grace: {
    name: 'Grace',
    // La asistente: contestar el teléfono y tomar un mensaje (pronombres de objeto, Could you...?)
    look: { shirt: '#e07b39', hair: '#2b1d14', skin: '#8d5524', gender: 'female' },
    doneLine: { text: 'Thank you for your help with the phone! Could you come back tomorrow? Ha ha!', es: '¡Gracias por ayudarme con el teléfono! ¿Podrías volver mañana? ¡Ja, ja!' },
  },
  diaz: {
    name: 'Mr. Diaz',
    look: { shirt: '#5a7a5a', hair: '#9a9a9a', skin: '#c68642', accessory: 'cap' },
    lines: [
      { text: "I'm a cleaner. I start work at six in the morning, and I finish at two.", es: 'Soy conserje. Empiezo a trabajar a las seis de la mañana y termino a las dos.' },
      { text: 'Could you put your cup in the kitchen, please? Thank you!', es: '¿Podrías poner tu taza en la cocina, por favor? ¡Gracias!' },
      { text: 'In summer the office is very hot, but in winter it is very cold!', es: 'En verano la oficina es muy calurosa, ¡pero en invierno es muy fría!' },
    ],
  },
  amy: {
    name: 'Amy',
    look: { shirt: '#9b6fd0', hair: '#d9822b', skin: '#f6d3b3', gender: 'female' },
    lines: [
      { text: "I'm a designer. I draw pictures for the company, and I love my job!", es: 'Soy diseñadora. Hago dibujos para la empresa, ¡y me encanta mi trabajo!' },
      { text: 'I usually have lunch at half past one, but today I am very busy.', es: 'Normalmente almuerzo a la una y media, pero hoy estoy muy ocupada.' },
      { text: 'Do you want coffee or tea? The coffee machine is in the kitchen.', es: '¿Quieres café o té? La máquina de café está en la cafetería.' },
    ],
  },
  // ── La escuela en 1996 ──
  higgins: {
    name: 'Mrs. Higgins',
    // La maestra de 1996: la lista de asistencia (was / were)
    look: { shirt: '#7a4fa3', hair: '#8b5a2b', skin: '#f1c27d', gender: 'female' },
    doneLine: { text: 'My attendance book was a disaster. Now it is perfect! Thank you, dear.', es: 'Mi lista de asistencia era un desastre. ¡Ahora está perfecta! Gracias, {h:querido|querida}.' },
  },
  tina: {
    name: 'Tina',
    look: { shirt: '#d64545', hair: '#e0b04a', skin: '#f6d3b3', gender: 'female' },
    lines: [
      { text: 'Yesterday was my birthday! There was a big cake, and my friends were at my house.', es: '¡Ayer fue mi cumpleaños! Había un pastel grande, y mis amigos estaban en mi casa.' },
      { text: 'Greg was very strange this morning. He was quiet, and his eyes were sad.', es: 'Greg estaba muy raro esta mañana. Estaba callado y sus ojos estaban tristes.' },
      { text: 'Look at the board! There were strange words on it this morning.', es: '¡Mira la pizarra! Esta mañana había unas palabras raras escritas.' },
    ],
  },
  // ── La ciudad en 1996 ──
  lopez: {
    name: 'Mr. Lopez',
    // El vendedor de frutas: los sacos de sonidos (/t/ /d/ /ɪd/)
    look: { shirt: '#5f9a3c', hair: '#3b2a1a', skin: '#c68642', accessory: 'cap' },
    doneLine: { text: 'My sacks are perfect now. Walked, played, wanted! You listened very well.', es: 'Mis sacos ya están perfectos. ¡Walked, played, wanted! Escuchaste muy bien.' },
  },
  nora: {
    name: 'Nora',
    // La dueña de la tienda: repaso de palabras de 1996
    look: { shirt: '#c98b4a', hair: '#8b5a2b', skin: '#f1c27d', gender: 'female' },
    doneLine: { text: 'Thank you for visiting my shop! Everything here is new... in 1996!', es: '¡Gracias por visitar mi tienda! Aquí todo es nuevo... ¡en 1996!' },
  },
  'rosa-kid': {
    name: 'Rosa',
    // La oficial Rosa de niña
    look: { shirt: '#1f3c88', hair: '#2b1d14', skin: '#c68642', gender: 'female' },
    lines: [
      { text: 'Yesterday I helped a lost dog. I walked him to his house. One day I want to be a police officer!', es: 'Ayer ayudé a un perro perdido. Lo acompañé a su casa. ¡Un día quiero ser policía!' },
      { text: 'My dad cleaned the well last week. The water is very cold!', es: 'Mi papá limpió el pozo la semana pasada. ¡El agua está muy fría!' },
      { text: 'A man in a dark coat watched the phone box all morning. He looked very sad.', es: 'Un hombre con abrigo oscuro miró la cabina de teléfono toda la mañana. Se veía muy triste.' },
    ],
  },
  // ── Green Street en 1996 ──
  'joe-young': {
    name: 'Joe',
    // El abuelo Joe de joven: construye la primera casa de Green Street y tiene el libro de verbos
    look: { shirt: '#8b5a2b', hair: '#6b4a2a', skin: '#f1c27d', accessory: 'glasses' },
    doneLine: { text: 'Keep my verb book in your head! Went, saw, ate... My son Daniel learned them all. He is a medical student now!', es: '¡Guarda mi libro de verbos en tu cabeza! Went, saw, ate... Mi hijo Daniel los aprendió todos. ¡Ahora estudia medicina!' },
  },
  pete: {
    name: 'Pete',
    look: { shirt: '#3b6fb6', hair: '#e0b04a', skin: '#f6d3b3', accessory: 'cap' },
    lines: [
      { text: 'Sam says "I goed to the shop". Ha ha! It is "I went"!', es: 'Sam dice "I goed to the shop". ¡Ja, ja! ¡Se dice "I went"!' },
      { text: 'We built three houses last month. Well... we started three houses!', es: 'El mes pasado construimos tres casas. Bueno... ¡empezamos tres casas!' },
      { text: 'Yesterday I saw a strange man in a dark coat. He was in front of Joe\'s house for a long time.', es: 'Ayer vi a un hombre raro con abrigo oscuro. Estuvo mucho rato frente a la casa de Joe.' },
    ],
  },
  // ── La granja en 1996 ──
  bill: {
    name: 'Bill',
    // El señor Brown de joven: la misma gorra y la misma camisa azul, el pelo todavía oscuro
    look: { shirt: '#3b6fb6', hair: '#4a3a2a', skin: '#e0ac69', accessory: 'cap' },
    doneLine: { text: 'The mice! Ha ha. I fixed the rope, and the windmill works again. Thank you!', es: '¡Los ratones! Ja, ja. Arreglé la cuerda y el molino funciona otra vez. ¡Gracias!' },
  },
  hank: {
    name: 'Hank',
    look: { shirt: '#c0602a', hair: '#e0b04a', skin: '#f1c27d', accessory: 'cap' },
    lines: [
      { text: "Did you see my son Tom? He didn't do his homework again!", es: '¿Viste a mi hijo Tom? ¡Otra vez no hizo su tarea!' },
      { text: "I fixed three fences yesterday. I didn't sleep very much!", es: 'Ayer arreglé tres cercas. ¡No dormí mucho!' },
      { text: "A man in a dark coat sat by the pond last night. He didn't say a word. Strange, no?", es: 'Anoche un hombre con abrigo oscuro se sentó junto al estanque. No dijo ni una palabra. Raro, ¿no?' },
    ],
  },
  // ── El viejo cine en 1996 ──
  diana: {
    name: 'Diana',
    // La señora Clark de joven, en la taquilla del cine de su papá: las mismas gafas y el mismo pelo
    look: { shirt: '#8a2830', hair: '#2b1d14', skin: '#f1c27d', gender: 'female', accessory: 'glasses' },
    doneLine: { text: 'One day I want to be a director... of a big company! Ha ha. Enjoy the film!', es: 'Un día quiero ser directora... ¡de una gran empresa! Ja, ja. ¡Disfruta la película!' },
  },
  // ── La escuela en 2056 ──
  'leo-adult': {
    name: 'Mr. Garcia',
    // Leo adulto, el profesor de inglés: la misma piel y el mismo pelo, con gafas y camisa de profesor
    look: { shirt: '#2f5d50', hair: '#2d2d3a', skin: '#e0ac69', accessory: 'glasses' },
    doneLine: { text: 'Hi, hi! On my fifteenth birthday somebody gave me a card: "Be brave. Use your voice." I never knew who. Now I say it to all my students.', es: '¡Hola, hola! En mi cumpleaños número quince alguien me dio una tarjeta: "Sé valiente. Usa tu voz". Nunca supe quién. Ahora se lo digo a todos mis estudiantes.' },
  },
  zoe: {
    name: 'Zoe',
    look: { shirt: '#e07b39', hair: '#e0b04a', skin: '#f6d3b3', gender: 'female' },
    lines: [
      { text: "Tomorrow I'm going to play football. My dad Tom is the coach!", es: 'Mañana voy a jugar fútbol. ¡Mi papá Tom es el entrenador!' },
      { text: "Mr. Garcia is the best teacher. He always says: \"Be brave. Use your voice.\"", es: 'El profesor Garcia es el mejor. Siempre dice: "Sé valiente. Usa tu voz".' },
      { text: "Look! The old bell. My grandma says it is from 1996. We are going to ring it at the party next week!", es: '¡Mira! La campana vieja. Mi abuela dice que es de 1996. ¡La vamos a tocar en la fiesta de la próxima semana!' },
    ],
  },
  // ── La ciudad en 2056 ──
  marco: {
    name: 'Marco',
    // El guía holograma: nieto de Tony Rossi, con la misma gorra
    look: { shirt: '#7fe0ff', hair: '#3b2a1a', skin: '#e0ac69', accessory: 'cap' },
    doneLine: { text: "My grandpa Tony was the best guide in town. I'm not going to be the second best! Ha ha.", es: 'Mi abuelo Tony fue el mejor guía de la ciudad. ¡No voy a ser el segundo mejor! Ja, ja.' },
  },
  'park-old': {
    name: 'Mr. Park',
    look: { shirt: '#2f6fd0', hair: '#cfcfcf', skin: '#f1c27d', accessory: 'cap' },
    lines: [
      { text: "I drove the city bus for forty years. Now the buses fly! I'm going to retire next year.", es: 'Manejé el bus de la ciudad cuarenta años. ¡Ahora los buses vuelan! Me voy a retirar el próximo año.' },
      { text: "Are you going to take the Sky Bus? Don't look down! Ha ha.", es: '¿Vas a tomar el Sky Bus? ¡No mires hacia abajo! Ja, ja.' },
      { text: 'A man in a dark coat sat at this old bus stop all day yesterday. He was not going anywhere.', es: 'Ayer un hombre con abrigo oscuro estuvo todo el día en esta parada vieja. No iba a ninguna parte.' },
    ],
  },
  'rosa-chief': {
    name: 'Chief Rosa',
    // La oficial Rosa, ahora jefa de la policía
    look: { shirt: '#1f3c88', hair: '#bdbdbd', skin: '#c68642', gender: 'female', accessory: 'cap' },
    lines: [
      { text: "I'm the chief of police now. Are you going to cross the street? Use the crosswalk, please!", es: 'Ahora soy la jefa de la policía. ¿Vas a cruzar la calle? ¡Usa la cebra, por favor!' },
      { text: "Thirty years ago I gave maps to tourists. Now they aren't going to need maps: they have holo-glasses!", es: 'Hace treinta años les daba mapas a los turistas. ¡Ahora no van a necesitar mapas: tienen gafas holográficas!' },
      { text: "When I was a little girl, I helped a lost dog in 1996. Ha ha, that's a long story.", es: 'Cuando era niña, ayudé a un perro perdido en 1996. Ja, ja, es una larga historia.' },
    ],
  },
  'lily-adult': {
    name: 'Lily',
    look: { shirt: '#8b5a2b', hair: '#d9822b', skin: '#f6d3b3', gender: 'female', accessory: 'glasses' },
    lines: [
      { text: "This is my café now! The robots are going to bring your order. I'm not going to write your name on the cup... the robot is!", es: '¡Ahora este café es mío! Los robots te van a traer el pedido. Yo no voy a escribir tu nombre en el vaso... ¡el robot sí!' },
      { text: "Are you going to have a black coffee? Mr. Rossi always had a black coffee at ten.", es: '¿Vas a tomar un café negro? El señor Rossi siempre tomaba un café negro a las diez.' },
    ],
  },
  // ── Green Street en 2056 ──
  'leo-home': {
    name: 'Mr. Garcia',
    // Leo adulto en su casa (la casa que construyó el abuelo Joe)
    look: { shirt: '#2f5d50', hair: '#2d2d3a', skin: '#e0ac69', accessory: 'glasses' },
    lines: [
      { text: 'Hi, hi again! This is my house. My grandpa Joe built it with his hands in 1996.', es: '¡Hola, hola otra vez! Esta es mi casa. Mi abuelo Joe la construyó con sus manos en 1996.' },
      { text: "What am I going to say at the party? I'm going to talk about my best friend... and about being brave.", es: '¿Qué voy a decir en la fiesta? Voy a hablar de mi {h:mejor amigo|mejor amiga}... y de ser valiente.' },
      { text: 'Every night I read a story to Joey. Tonight we are going to read a story about a magic clock!', es: 'Todas las noches le leo un cuento a Joey. ¡Esta noche vamos a leer un cuento sobre un reloj mágico!' },
    ],
  },
  'emma-adult': {
    name: 'Emma',
    // La hermana de Leo, treinta años después: organiza la fiesta de los 60 años de la calle
    look: { shirt: '#3b9d5d', hair: '#2b1d14', skin: '#e0ac69', gender: 'female', accessory: 'glasses' },
    doneLine: { text: 'The party is going to be amazing! I am going to play the guitar, like when I was a girl.', es: '¡La fiesta va a ser increíble! Voy a tocar la guitarra, como cuando era niña.' },
  },
  'maya-adult': {
    name: 'Maya',
    look: { shirt: '#d4537e', hair: '#4a2c17', skin: '#c68642', gender: 'female' },
    lines: [
      { text: "Hi! I'm Theo's mom. What am I going to cook for the party? My famous sandwiches, of course!", es: '¡Hola! Soy la mamá de Theo. ¿Qué voy a cocinar para la fiesta? ¡Mis famosos sándwiches, claro!' },
      { text: 'Leo and I are going to sit together at the party. Like at school, thirty years ago!', es: 'Leo y yo nos vamos a sentar juntos en la fiesta. ¡Como en la escuela, hace treinta años!' },
    ],
  },
  'rojas-old': {
    name: 'Mr. Rojas',
    look: { shirt: '#e07b39', hair: '#e8e8e8', skin: '#c68642', accessory: 'glasses' },
    lines: [
      { text: "I'm eighty-five, but I still love cooking. Where am I going to put the food? On the big table in the park!", es: 'Tengo ochenta y cinco años, pero todavía me encanta cocinar. ¿Dónde voy a poner la comida? ¡En la mesa grande del parque!' },
      { text: 'When is Theo going to the Moon? Next year, he says! Ha ha.', es: '¿Cuándo va a ir Theo a la Luna? ¡El próximo año, dice! Ja, ja.' },
    ],
  },
  // ── La granja en 2056 ──
  'rosie-adult': {
    name: 'Rosie',
    // Rosie, la nieta del señor Brown, ahora es la dueña de la granja
    look: { shirt: '#3b9d5d', hair: '#c0602a', skin: '#f6d3b3', gender: 'female', accessory: 'cap' },
    doneLine: { text: "Look at the sky. It's going to rain... and the windmill is going to make a lot of energy! Ha ha.", es: 'Mira el cielo. Va a llover... ¡y el molino va a hacer mucha energía! Ja, ja.' },
  },
  'patel-old': {
    name: 'Dr. Patel',
    look: { shirt: '#f4efe4', hair: '#d0d0d0', skin: '#a0662e', gender: 'female', accessory: 'glasses' },
    lines: [
      { text: "I'm eighty, but I still visit the animals every week. That sheep is going to have a baby soon!", es: 'Tengo ochenta años, pero todavía visito a los animales cada semana. ¡Esa oveja va a tener un bebé pronto!' },
      { text: 'When I was a girl, I helped Mrs. Brown with the chickens. Sixty years ago!', es: 'Cuando era niña, ayudaba a la señora Brown con las gallinas. ¡Hace sesenta años!' },
      { text: "Look at the drone! It's going to bring the sheep back to the barn.", es: '¡Mira el dron! Va a traer las ovejas de vuelta al granero.' },
    ],
  },
  // ── La torre Green Valley en 2056 ──
  'diana-old': {
    name: 'Ms. Clark',
    // Diana, la señora Clark, el día que se jubila: las mismas gafas, el pelo blanco y su color morado
    look: { shirt: '#7a4fa3', hair: '#e8e8e8', skin: '#f1c27d', gender: 'female', accessory: 'glasses' },
    doneLine: { text: 'Thank you! Now I would like to say goodbye... with a big smile.', es: '¡Gracias! Ahora me gustaría despedirme... con una gran sonrisa.' },
  },
  'grace-old': {
    name: 'Grace',
    // Grace, la de las palomitas (1996) y la asistente (presente), ya mayor
    look: { shirt: '#e07b39', hair: '#d0d0d0', skin: '#8d5524', gender: 'female' },
    lines: [
      { text: "In 1996 I sold popcorn in the old cinema. Then I answered the phones here. Now I'm retired... but I would like to stay for the party!", es: 'En 1996 vendía palomitas en el viejo cine. Después contestaba los teléfonos aquí. Ahora estoy jubilada... ¡pero me gustaría quedarme a la fiesta!' },
      { text: 'Diana and I drink coffee here every morning. Tomorrow she is going to have a lot of free time!', es: 'Diana y yo tomamos café aquí todas las mañanas. ¡Mañana va a tener mucho tiempo libre!' },
      { text: "Would you like a coffee? The robot makes it... but I bring it. Ha ha!", es: '¿Quieres un café? El robot lo prepara... pero yo lo traigo. ¡Ja, ja!' },
    ],
  },
  // ── B1 · apertura: el teléfono de tu cuarto. Quien habla es Ms. Noor Haddad, la coordinadora del intercambio ──
  'b1-phone': {
    name: 'Ms. Haddad',
    look: { shirt: '#2f6f73', hair: '#1f1f1f', skin: '#c68642', gender: 'female' },
    // Al salir del recuerdo 1, el teléfono pasa a ser Leo escribiendo (b1-01-leo-phone)
    until: 'b1-01-memory',
    doneLine: { text: '(The phone is quiet now. Your flight leaves tomorrow at nine.)', es: '(El teléfono ya está en silencio. Tu vuelo sale mañana a las nueve.)' },
  },
  // ── B1-01 · epílogo: el mismo teléfono, ahora con Leo escribiendo (retrato de Leo). Aparece con memoryFlag(1) ──
  'b1-01-leo-phone': {
    name: 'Leo',
    look: { shirt: '#3b9d5d', hair: '#2d2d3a', skin: '#e0ac69', gender: 'male' },
    after: 'b1-01-memory',
    doneLine: { text: 'Get some sleep. We have a plane to catch.', es: 'Duerme un poco. Tenemos un avión que tomar.' },
  },
  // ── B1-01 · The Accident (recuerdo 1): el amigo junto a la puerta. Cara borrosa y sin nombre (ninguna pista de quién es) ──
  'b1-01-friend': {
    name: 'Amigo',
    look: { shirt: '#5a6a7e', hair: '#2b2b33', skin: '#c9a888' },
    doneLine: { text: '...', es: '(No dice nada).' },
  },
  // ── B1-02 · A New City (data/b1NewCity.ts): la persona especial (en el avión hasta aterrizar, luego en el aeropuerto) y Leo junto a la cinta ──
  'b1-02-interest-plane': {
    name: '',
    look: { shirt: '#5d8fd4', hair: '#1f1f1f', skin: '#e0ac69' },
    interest: true,
    until: 'b1-02-landed',
  },
  'b1-02-interest': {
    name: '',
    look: { shirt: '#5d8fd4', hair: '#1f1f1f', skin: '#e0ac69' },
    interest: true,
    after: 'b1-02-landed',
  },
  // Bloque B: el empleado de Objetos Perdidos (Lost Luggage). Aparece al vencer a la viajera 2 (after admite un enemigo vencido)
  'b1-02-clerk': {
    name: 'The clerk',
    look: { shirt: '#5d8fd4', hair: '#3b2a1a', skin: '#e0ac69', gender: 'male' },
    after: 'b1-02-trav2',
    doneLine: { text: 'Welcome to Lumen Bay! Have a nice stay.', es: '¡{h:Bienvenido|Bienvenida} a Lumen Bay! Disfruta tu estadía.' },
  },
  // Bloque C (data/b1Office.ts): el empleado de la tienda, Ms. Haddad y Leo en la oficina y en la calle
  'b1-02-assistant': {
    name: 'The shop assistant',
    look: { shirt: '#3b9d5d', hair: '#2b1d12', skin: '#c68642', gender: 'male' },
    doneLine: { text: 'Here is your SIM card. Welcome to Lumen Bay!', es: 'Aquí tienes tu tarjeta SIM. ¡{h:Bienvenido|Bienvenida} a Lumen Bay!' },
  },
  'b1-02-haddad': {
    name: 'Ms. Haddad',
    look: { shirt: '#2f6f73', hair: '#1f1f1f', skin: '#c68642', gender: 'female' },
    doneLine: { text: 'Here is your agenda. Tomorrow at nine we\'re meeting here for the welcome talk.', es: 'Aquí está su agenda. Mañana a las nueve nos reunimos aquí para la charla de bienvenida.' },
  },
  'b1-02-leo-office': {
    name: 'Leo',
    look: { shirt: '#3b9d5d', hair: '#2d2d3a', skin: '#e0ac69', gender: 'male' },
    after: 'b1-02-agenda',
    // Se va a la calle al terminar la práctica de la oficina (ahí aparece b1-02-leo-street)
    until: 'b1-02-futures',
    doneLine: { text: "Great! Now let's get to the residence. Ms. Haddad gave us a map.", es: '¡Muy bien! Ahora vamos a la residencia. La Sra. Haddad nos dio un mapa.' },
  },
  'b1-02-leo-street': {
    name: 'Leo',
    look: { shirt: '#3b9d5d', hair: '#2d2d3a', skin: '#e0ac69', gender: 'male' },
    after: 'b1-02-futures',
    // Cuando ya no le quedan tareas (después del cierre de la misión 2)
    doneLine: { text: 'The announcements are normal again. What a day!', es: 'Los anuncios están normales otra vez. ¡Qué día!' },
  },
  'b1-02-leo': {
    name: 'Leo',
    look: { shirt: '#3b9d5d', hair: '#2d2d3a', skin: '#e0ac69', gender: 'male' },
    after: 'b1-02-landed',
    // Se va a la oficina cuando Ms. Haddad entrega la agenda (ahí aparece b1-02-leo-office)
    until: 'b1-02-agenda',
    doneLine: { text: "Good! Now, let's see what's going on at the baggage claim...", es: '¡Bien! Ahora veamos qué pasa en la zona de equipaje...' },
  },
  // ── B1 · DEMO de Inscriptions: una tablilla de piedra (se dibuja como tablilla en Explore) ──
  'b1-demo-tablet': {
    name: 'Stone tablet',
    look: { shirt: '#4a5568', hair: '#343c4b', skin: '#6f7a8c' },
    doneLine: { text: '(The glyphs are quiet now.)', es: '(Los glifos ya están en silencio.)' },
  },
  // ── A2-01, hospital. Nombres y apariencias provisionales (no canónicos) ──
  'a2-doctor': {
    name: 'The doctor',
    look: { shirt: '#eef3f6', hair: '#3b2a1a', skin: '#c68642', gender: 'female', accessory: 'glasses' },
    doneLine: { text: 'Rest a little, and drink some water. See you later!', es: 'Descansa un poco y toma algo de agua. ¡Hasta luego!' },
  },
  'a2-friend': {
    name: 'Your friend',
    look: { shirt: '#d4743a', hair: '#2b1d12', skin: '#e0ac69', gender: 'male', accessory: 'glasses' },
    doneLine: { text: "Take it easy, OK? I'm right here.", es: 'Tómalo con calma, ¿sí? Aquí estoy.' },
  },
  // La persona especial (nombre y aspecto del jugador). Te trajo al hospital: está contigo desde el inicio de A2-01
  'a2-interest': {
    name: '',
    look: { shirt: '#5d8fd4', hair: '#1f1f1f', skin: '#e0ac69' },
    interest: true,
    doneLine: { text: 'Rest a little, {name}. I am right here.', es: 'Descansa un poco, {name}. Aquí estoy.' },
  },
  // A2-02: Leo se quedó en el ascensor al final de A1. Llega al hospital cuando la persona especial lo llama
  'a2-leo': {
    name: 'Leo',
    // Mismo aspecto que Leo en A1 (camisa verde, sin gafas); tu amigo es el de gafas y camisa naranja
    look: { shirt: '#3b9d5d', hair: '#2d2d3a', skin: '#e0ac69', gender: 'male' },
    after: 'a2-02-pieces',
    doneLine: { text: 'You should rest a little. I have to stay with you. Doctor\'s orders!', es: 'Deberías descansar un poco. Tengo que quedarme contigo. ¡Órdenes de la médica!' },
  },
  // ── A2-03, la ciudad: Leo y tu amigo (mismo aspecto que en el hospital) ──
  'a2-03-leo': {
    name: 'Leo',
    look: { shirt: '#3b9d5d', hair: '#2d2d3a', skin: '#e0ac69', gender: 'male' },
    doneLine: { text: "I usually walk here on Sundays. Let's enjoy the day!", es: 'Normalmente camino por aquí los domingos. ¡Disfrutemos el día!' },
  },
  'a2-03-friend': {
    name: 'Your friend',
    look: { shirt: '#d4743a', hair: '#2b1d12', skin: '#e0ac69', gender: 'male', accessory: 'glasses' },
    doneLine: { text: "What a day! Let's do it again sometime.", es: '¡Qué día! Repitámoslo alguna vez.' },
  },
  // La persona especial (nombre y aspecto del jugador) te acompaña en la ciudad
  'a2-03-interest': {
    name: '',
    look: { shirt: '#5d8fd4', hair: '#1f1f1f', skin: '#e0ac69' },
    interest: true,
    doneLine: { text: "It's so nice to be outside again, {name}!", es: '¡Qué bueno estar afuera otra vez, {name}!' },
  },
  // El mesero del café: aparece al aceptar la invitación y, tras la charla, se convierte en el eco
  'a2-03-waiter': {
    name: 'The waiter',
    look: { shirt: '#2b2b2b', hair: '#3b2a1a', skin: '#e0ac69' },
    after: 'a2-03-invite',
    until: 'a2-03-pressure',
  },
  // ── A2-04, el taller del señor Hale: Leo, la persona especial y Mr. Hale (antes de corromperse) ──
  'a2-04-leo': {
    name: 'Leo',
    look: { shirt: '#3b9d5d', hair: '#2d2d3a', skin: '#e0ac69', gender: 'male' },
    doneLine: { text: 'Could you keep that little stone safe? I think it is important.', es: '¿Podrías guardar bien esa piedrita? Creo que es importante.' },
  },
  'a2-04-interest': {
    name: '',
    look: { shirt: '#5d8fd4', hair: '#1f1f1f', skin: '#e0ac69' },
    interest: true,
    doneLine: { text: 'So many tools! Could you show me the wrench, {name}?', es: '¡Cuántas herramientas! ¿Me muestras la llave inglesa, {name}?' },
  },
  // Mr. Hale trabaja en la mesa; tras arreglar la radio (Fix the Radio) se corrompe y pasa a ser el jefe
  'a2-04-hale': {
    name: 'Mr. Hale',
    look: { shirt: '#3b5a7a', hair: '#2b1d12', skin: '#e0ac69', gender: 'male' },
    until: 'a2-04-sequence',
    doneLine: { text: 'Sorry, I have to finish this radio. Could you ask Leo for my notes?', es: 'Perdón, tengo que terminar esta radio. ¿Podrías pedirle mis notas a Leo?' },
  },
  // ── A2-05, la biblioteca: Leo, la persona especial y Mrs. Okafor (la bibliotecaria) ──
  'a2-05-leo': {
    name: 'Leo',
    look: { shirt: '#3b9d5d', hair: '#2d2d3a', skin: '#e0ac69', gender: 'male' },
    doneLine: { text: 'Two little stones now... Yesterday we found one, today another. We need to keep them safe.', es: 'Ya son dos piedritas... Ayer encontramos una, hoy otra. Tenemos que guardarlas bien.' },
  },
  'a2-05-interest': {
    name: '',
    look: { shirt: '#5d8fd4', hair: '#1f1f1f', skin: '#e0ac69' },
    interest: true,
    doneLine: { text: 'I read this book last year, {name}. I loved it!', es: 'Leí este libro el año pasado, {name}. ¡Me encantó!' },
  },
  'a2-05-librarian': {
    name: 'Mrs. Okafor',
    look: { shirt: '#3a7a5a', hair: '#1a1a1a', skin: '#8d5524', gender: 'female', accessory: 'glasses' },
    doneLine: { text: 'The books are quiet again. Thank you! Come back and read with us anytime.', es: 'Los libros están tranquilos otra vez. ¡Gracias! Vuelve a leer con nosotros cuando quieras.' },
  },
  // ── A2-06, la granja de los River: Leo (solo la lección), Elena, el abuelo y el vecino joven ──
  'a2-06-leo': {
    name: 'Leo',
    look: { shirt: '#3b9d5d', hair: '#2d2d3a', skin: '#e0ac69', gender: 'male' },
    until: 'a2-06-practice',
  },
  'a2-06-elena': {
    name: 'Elena',
    look: { shirt: '#b5523b', hair: '#4a2e1a', skin: '#c68642', gender: 'female' },
    doneLine: { text: 'Maybe one day the River Race will start again. Thank you!', es: 'Quizá algún día la River Race vuelva a empezar. ¡Gracias!' },
  },
  'a2-06-grandfather': {
    name: 'Grandfather',
    look: { shirt: '#7a6a4a', hair: '#d8d8d8', skin: '#c68642', gender: 'male', accessory: 'glasses' },
    doneLine: { text: 'Every year we organized the River Race... Those were good days.', es: 'Cada año organizábamos la River Race... Eran buenos días.' },
  },
  'a2-06-neighbor': {
    name: 'The young neighbor',
    look: { shirt: '#4a7a9a', hair: '#2b1d12', skin: '#e0ac69', gender: 'male', accessory: 'cap' },
    doneLine: { text: "The horses are fine. I feed them every morning.", es: 'Los caballos están bien. Les doy de comer cada mañana.' },
  },
  // ── A2-07, el hipódromo: Leo (lección y cierre) y JoJo (testigo del accidente del carro; no combate) ──
  'a2-07-leo': {
    name: 'Leo',
    look: { shirt: '#3b9d5d', hair: '#2d2d3a', skin: '#e0ac69', gender: 'male' },
    doneLine: { text: 'The core is still empty… but we are getting closer.', es: 'El núcleo todavía está vacío… pero nos estamos acercando.' },
  },
  'a2-07-jojo': {
    name: 'JoJo',
    look: { shirt: '#e0c14a', hair: '#1a1a1a', skin: '#8d5524', gender: 'male', accessory: 'cap' },
    doneLine: { text: 'Now I can ride without fear.', es: 'Ahora puedo montar sin miedo.' },
  },
  // ── A2-08, el camino: Leo (lección, Reconstruct y cierre) y JoJo (DebateTalk junto al carro) ──
  'a2-08-leo': {
    name: 'Leo',
    look: { shirt: '#3b9d5d', hair: '#2d2d3a', skin: '#e0ac69', gender: 'male' },
    doneLine: { text: 'The purple light keeps appearing. We should keep going.', es: 'La luz morada sigue apareciendo. Debemos seguir.' },
  },
  'a2-08-jojo': {
    name: 'JoJo',
    look: { shirt: '#e0c14a', hair: '#1a1a1a', skin: '#8d5524', gender: 'male', accessory: 'cap' },
    doneLine: { text: 'It was the same purple light from the race. I am sure.', es: 'Era la misma luz morada de la carrera. Estoy seguro.' },
  },
  // ── A2-09, el molino: Leo (lección y cierre) y Mr. Bell, el molinero (charla y receta de pan) ──
  'a2-09-leo': {
    name: 'Leo',
    look: { shirt: '#3b9d5d', hair: '#2d2d3a', skin: '#e0ac69', gender: 'male' },
    doneLine: { text: 'The cart stopped by the mill. But why here?', es: 'El carro se detuvo junto al molino. Pero ¿por qué aquí?' },
  },
  'a2-09-miller': {
    name: 'Mr. Bell',
    look: { shirt: '#e8e0cc', hair: '#9a9a9a', skin: '#e0ac69', gender: 'male', accessory: 'cap' },
    doneLine: { text: 'Listen! The wheel is turning again. Thank you.', es: '¡Escucha! La rueda gira otra vez. Gracias.' },
  },
  // ── A2-10, la casa de Leo: Leo abajo (lección) y arriba en el ático (investigación y cierre), y la persona especial (reunión) ──
  'a2-10-leo': {
    name: 'Leo',
    look: { shirt: '#3b9d5d', hair: '#2d2d3a', skin: '#e0ac69', gender: 'male' },
    until: 'a2-10-practice',
  },
  'a2-10-leo-up': {
    name: 'Leo',
    look: { shirt: '#3b9d5d', hair: '#2d2d3a', skin: '#e0ac69', gender: 'male' },
    after: 'a2-10-practice',
    doneLine: { text: 'The cart is still there… in the future.', es: 'La carreta sigue allí… en el futuro.' },
  },
  'a2-10-interest': {
    name: '',
    look: { shirt: '#5d8fd4', hair: '#1f1f1f', skin: '#e0ac69' },
    interest: true,
    doneLine: { text: "We've come so far together. Let's keep going.", es: 'Hemos llegado muy lejos juntos. Sigamos.' },
  },
  // ── A2-11, la ciudad de 2056: robot de objetos perdidos, Leo (estación y museo), la persona especial y Adrián ──
  'a2-11-robot': {
    name: 'Lost & Found Bot',
    look: { shirt: '#9aa6b2', hair: '#5a6672', skin: '#c9d6e2' },
    doneLine: { text: 'Have a nice trip. Do not lose your bag again!', es: 'Buen viaje. ¡No vuelvas a perder tu mochila!' },
  },
  'a2-11-leo': {
    name: 'Leo',
    look: { shirt: '#3b9d5d', hair: '#2d2d3a', skin: '#e0ac69', gender: 'male' },
    until: 'a2-11-route',
    doneLine: { text: "Let's find the museum. The signal is very strong.", es: 'Busquemos el museo. La señal es muy fuerte.' },
  },
  'a2-11-leo-museum': {
    name: 'Leo',
    look: { shirt: '#3b9d5d', hair: '#2d2d3a', skin: '#e0ac69', gender: 'male' },
    after: 'a2-11-route',
    doneLine: { text: 'The cargo box is empty. Somebody has the fragment.', es: 'La caja de carga está vacía. Alguien tiene el fragmento.' },
  },
  'a2-11-interest': {
    name: '',
    look: { shirt: '#5d8fd4', hair: '#1f1f1f', skin: '#e0ac69' },
    interest: true,
    doneLine: { text: 'This city is beautiful… but something is wrong.', es: 'Esta ciudad es hermosa… pero algo anda mal.' },
  },
  'a2-11-adrian': {
    name: 'Adrián',
    look: { shirt: '#1f3c58', hair: '#3a2a1a', skin: '#c68642', gender: 'male' },
    after: 'a2-11-detective',
    doneLine: { text: 'Every route in my city is perfect. Every route.', es: 'Cada ruta de mi ciudad es perfecta. Cada una.' },
  },
  // ── A2-12, el centro de control de 2056: Leo (sala de boletos y pasillo), el robot de control y la persona especial ──
  'a2-12-leo': {
    name: 'Leo',
    look: { shirt: '#3b9d5d', hair: '#2d2d3a', skin: '#e0ac69', gender: 'male' },
    until: 'a2-12-practice',
    doneLine: { text: 'The announcer is blocking the door. Be careful.', es: 'El anunciador bloquea la puerta. Ten cuidado.' },
  },
  'a2-12-leo-hall': {
    name: 'Leo',
    look: { shirt: '#3b9d5d', hair: '#2d2d3a', skin: '#e0ac69', gender: 'male' },
    after: 'a2-12-practice',
    doneLine: { text: "We're going back to the present. I'm sure of it.", es: 'Vamos a volver al presente. Estoy seguro.' },
  },
  'a2-12-bot': {
    name: 'Control Bot',
    look: { shirt: '#9aa6b2', hair: '#5a6672', skin: '#c9d6e2' },
    doneLine: { text: 'System status: all routes open. Have a safe trip.', es: 'Estado del sistema: todas las rutas abiertas. Buen viaje.' },
  },
  'a2-12-interest': {
    name: '',
    look: { shirt: '#5d8fd4', hair: '#1f1f1f', skin: '#e0ac69' },
    interest: true,
    doneLine: { text: 'Everybody has a plan now. And so do we.', es: 'Ahora todos tienen un plan. Y nosotros también.' },
  },
  // ── A2-13, de vuelta al hospital: Leo (pasillo), la recepcionista sin voz, la médica y la persona especial ──
  'a2-13-leo': {
    name: 'Leo',
    look: { shirt: '#3b9d5d', hair: '#2d2d3a', skin: '#e0ac69', gender: 'male' },
    until: 'a2-13-doctor',
    doneLine: { text: '(cough) I am OK… Go to the reception. The doctor can help us.', es: '(tose) Estoy bien… Ve a la recepción. La médica nos puede ayudar.' },
  },
  'a2-13-leo-hall': {
    name: 'Leo',
    look: { shirt: '#3b9d5d', hair: '#2d2d3a', skin: '#e0ac69', gender: 'male' },
    after: 'a2-13-call',
    doneLine: { text: 'My voice is back. Thanks to you.', es: 'Mi voz volvió. Gracias a ti.' },
  },
  'a2-13-receptionist': {
    name: 'The receptionist',
    look: { shirt: '#5d8fd4', hair: '#6b4a2e', skin: '#f1c27d', gender: 'female' },
    doneLine: { text: '(She writes:) "Thank you. The doctor is in your old room."', es: '(Escribe:) "Gracias. La médica está en tu antigua habitación".' },
  },
  'a2-13-doctor': {
    name: 'The doctor',
    look: { shirt: '#eef3f6', hair: '#3b2a1a', skin: '#c68642', gender: 'female', accessory: 'glasses' },
    doneLine: { text: 'It is not an illness. It is that light. Be careful.', es: 'No es una enfermedad. Es esa luz. Ten cuidado.' },
  },
  'a2-13-interest': {
    name: '',
    look: { shirt: '#5d8fd4', hair: '#1f1f1f', skin: '#e0ac69' },
    interest: true,
    doneLine: { text: 'You were so calm on the phone. I was very scared.', es: 'Estuviste muy {h:tranquilo|tranquila} al teléfono. Yo estaba muy {i:asustado|asustada}.' },
  },
  // ── Misión secundaria Make a Wish (casa de Leo y jardín): Leo (sala y jardín), Maya, la mamá de Leo y la persona especial ──
  'a2-s3-leo': {
    name: 'Leo',
    look: { shirt: '#3b9d5d', hair: '#2d2d3a', skin: '#e0ac69', gender: 'male' },
    until: 'a2-s3-practice',
  },
  'a2-s3-leo-garden': {
    name: 'Leo',
    look: { shirt: '#3b9d5d', hair: '#2d2d3a', skin: '#e0ac69', gender: 'male' },
    after: 'a2-s3-practice',
    doneLine: { text: "If you eat more cake, you'll explode! Ha ha.", es: '¡Si comes más pastel, vas a explotar! Ja, ja.' },
  },
  'a2-s3-maya': {
    name: 'Maya',
    look: { shirt: '#d4537e', hair: '#4a2c17', skin: '#c68642', gender: 'female' },
    // Se va cuando reta al duelo (el duelo la pone en otro lugar del jardín)
    until: 'a2-s3-meet',
    doneLine: { text: 'Leo needs your help. Go!', es: 'Leo necesita tu ayuda. ¡Ve!' },
  },
  'a2-s3-garcia': {
    name: 'Mrs. Garcia',
    look: { shirt: '#d4537e', hair: '#2b1d14', skin: '#e0ac69', gender: 'female' },
    doneLine: { text: 'Would you like some more lemonade, dear?', es: '¿Quieres más limonada?' },
  },
  'a2-s3-interest': {
    name: '',
    look: { shirt: '#5d8fd4', hair: '#1f1f1f', skin: '#e0ac69' },
    interest: true,
    after: 'a2-s3-card',
    until: 'a2-s3-close',
    doneLine: { text: 'I hope we have many more days like this.', es: 'Espero que tengamos muchos más días como este.' },
  },
  // ── Misión secundaria Market Day (tienda de ropa y mercado): Leo, la persona especial y Nadia, la dependienta ──
  'a2-s4-leo': {
    name: 'Leo',
    look: { shirt: '#3b9d5d', hair: '#2d2d3a', skin: '#e0ac69', gender: 'male' },
    doneLine: { text: "I'd like a new hat... but it's too expensive. Ha ha.", es: 'Me gustaría un sombrero nuevo... pero es demasiado caro. Ja, ja.' },
  },
  'a2-s4-interest': {
    name: '',
    look: { shirt: '#5d8fd4', hair: '#1f1f1f', skin: '#e0ac69' },
    interest: true,
    doneLine: { text: 'That jacket really suits you. Good choice!', es: 'Esa chaqueta te queda muy bien. ¡Buena elección!' },
  },
  'a2-s4-nadia': {
    name: 'Nadia',
    look: { shirt: '#2e9d8f', hair: '#1f1f1f', skin: '#8d5524', gender: 'female' },
    doneLine: { text: 'Thank you for shopping with us. Have a nice day!', es: 'Gracias por comprar con nosotros. ¡Que tengas un buen día!' },
  },
  // ── Misión secundaria A Dinner to Remember (casa de Leo): Leo, la señora García, la persona especial y el abuelo Joe ──
  'a2-s5-leo': {
    name: 'Leo',
    look: { shirt: '#3b9d5d', hair: '#2d2d3a', skin: '#e0ac69', gender: 'male' },
    doneLine: { text: "I'm so full... but there's always room for dessert!", es: 'Estoy tan lleno... ¡pero siempre hay espacio para el postre!' },
  },
  'a2-s5-garcia': {
    name: 'Mrs. Garcia',
    look: { shirt: '#d4537e', hair: '#2b1d14', skin: '#e0ac69', gender: 'female' },
    doneLine: { text: 'Would you like some more soup, dear?', es: '¿Quieres un poco más de sopa?' },
  },
  'a2-s5-interest': {
    name: '',
    look: { shirt: '#5d8fd4', hair: '#1f1f1f', skin: '#e0ac69' },
    interest: true,
    doneLine: { text: 'What a dinner! I want to remember this night forever.', es: '¡Qué cena! Quiero recordar esta noche para siempre.' },
  },
  'a2-s5-joe': {
    name: 'Grandpa Joe',
    look: { shirt: '#8b5a2b', hair: '#e8e8e8', skin: '#f1c27d', accessory: 'glasses' },
    doneLine: { text: 'How often do I eat dessert? Every day, ha ha!', es: '¿Con qué frecuencia como postre? ¡Todos los días, ja, ja!' },
  },
  'a2-receptionist': {
    name: 'The receptionist',
    look: { shirt: '#5d8fd4', hair: '#6b4a2e', skin: '#f1c27d', gender: 'female' },
    doneLine: { text: 'Take care, and have a nice day!', es: '¡Cuídate y que tengas un buen día!' },
  },
  // ── B1-03 · Words on a Screen (recuerdo 3, data/b1Words.ts): la médica (cara borrosa, sin nombre propio) y el cuaderno del escritorio ──
  'b1-03-doctor': {
    name: 'The doctor',
    look: { shirt: '#eef3f6', hair: '#4a3a2a', skin: '#d7a77a', gender: 'female' },
    doneLine: { text: "Use your phone to communicate. Text, message, reply. It's not the end of the world.", es: 'Usa tu teléfono para comunicarte. Escribe, manda mensajes, responde. No es el fin del mundo.' },
  },
  // Se dibuja como un cuaderno abierto (components/LNotebook.tsx, NotebookIcon)
  'b1-03-notebook': {
    name: 'Cuaderno de L',
    look: { shirt: '#efe6d2', hair: '#3a2f5c', skin: '#efe6d2' },
    doneLine: { text: '(The messages keep coming. Something is wrong with them.)', es: '(Los mensajes siguen llegando. Algo anda mal con ellos.)' },
  },
  // B1-03 · bloque B: el teléfono del apartamento (Text Only y, al vencer a The Static, el cierre). La página 2 sale del cuaderno del escritorio
  'b1-03-phone': {
    name: 'My phone',
    look: { shirt: '#2d2d3a', hair: '#2d2d3a', skin: '#e8eef3' },
    doneLine: { text: '(Three dots appear on the screen. Then they disappear.)', es: '(Aparecen tres puntos en la pantalla. Luego desaparecen.)' },
  },
  // ── B1-05 · Nothing Left (recuerdo 5, data/b1Flat.ts): el director (cara borrosa, traje gris), el cuaderno de la mesa y el periódico con el computador ──
  'b1-05-director': {
    name: 'The director',
    look: { shirt: '#7d8189', hair: '#3a3a3a', skin: '#d7a77a' },
    doneLine: { text: 'We need a teacher who can speak.', es: 'Necesitamos un profesor que pueda hablar.' },
  },
  // Se dibuja como un cuaderno abierto (NotebookIcon)
  'b1-05-notebook': {
    name: 'Cuaderno de L',
    look: { shirt: '#efe6d2', hair: '#3a2f5c', skin: '#efe6d2' },
    doneLine: { text: 'Page 12. I used to have a different life.', es: 'Página 12. Yo solía tener otra vida.' },
  },
  // Se dibuja como una pantalla (TabletIcon)
  'b1-05-papers': {
    name: 'El periódico y el computador',
    look: { shirt: '#2d2d3a', hair: '#2d2d3a', skin: '#e8eef3' },
    doneLine: { text: "(Every ad asks for the same thing: 'excellent spoken communication'.)", es: "(Todos los anuncios piden lo mismo: 'excelente comunicación oral'.)" },
  },
  // B1-05 · bloque B: el banquero (data/b1Bank.ts) y las cajas del apartamento (aparecen al terminar la página 13)
  'b1-05-banker': {
    name: 'The banker',
    look: { shirt: '#7d8189', hair: '#5a4a3a', skin: '#e0b48c' },
    doneLine: { text: "I'm sorry. We can't give you a loan.", es: 'Lo siento. No podemos darle un préstamo.' },
  },
  'b1-05-boxes': {
    name: 'Las cajas',
    look: { shirt: '#b08a5a', hair: '#8a6a40', skin: '#c9a06a' },
    after: 'b1-05-get-used-to',
    doneLine: { text: '(The apartment is empty. Everything you used to do is in these boxes.)', es: '(El apartamento está vacío. Todo lo que solías hacer está en estas cajas.)' },
  },
  // B1-05 · bloque C: la carta bajo la puerta (aparece al terminar el Memory Chest; se dibuja como papel, NotebookIcon)
  'b1-05-envelope': {
    name: 'La carta bajo la puerta',
    look: { shirt: '#f2e6c8', hair: '#c9b48a', skin: '#e8dcc8' },
    after: 'b1-05-chest',
    doneLine: { text: "(The letter says: 'You owe three months of rent. Pay it back, or we will evict you.')", es: "(La carta dice: 'Debes tres meses de alquiler. Devuélvelo o te desalojaremos'.)" },
  },
  // B1-05 · bloque D: tu caja (aparece al vencer a The Collector; after admite un enemigo vencido). Se dibuja como caja (ToolboxIcon)
  'b1-05-box': {
    name: 'Tu caja',
    look: { shirt: '#b08a5a', hair: '#8a6a40', skin: '#c9a06a' },
    after: 'b1-05-boss',
    doneLine: { text: "(You read it three times. You don't answer.)", es: '(Lo lees tres veces. No contestas.)' },
  },
  // ── B1-07 · The Underworld (recuerdo 7, data/b1Room.ts): la tele vieja (TabletIcon) y el cuaderno del escritorio (NotebookIcon) ──
  // ── B1-09 · Temples of Stones and Time (recuerdo 9, data/b1Valley.ts): el cuaderno de L (NotebookIcon) y la guía local (cara borrosa) ──
  'b1-09-notebook': {
    name: 'El cuaderno de L',
    look: { shirt: '#efe6d2', hair: '#3a2f5c', skin: '#efe6d2' },
    doneLine: { text: 'But the valley is breathtaking.', es: 'Pero el valle es impresionante.' },
  },
  'b1-09-guide': {
    name: 'La guía local',
    look: { shirt: '#a3452c', hair: '#1b1b24', skin: '#b98c5a' },
    doneLine: { text: 'Our temple is very old.', es: 'Nuestro templo es muy antiguo.' },
  },
  // B1-09 · bloque B (el Temple of Stones, data/b1TempleStones.ts): el muro de inscripciones (TabletIcon) y la piedra (ToolboxIcon)
  'b1-09-wall': {
    name: 'El muro de inscripciones',
    look: { shirt: '#8a8f96', hair: '#55606e', skin: '#a8adb4' },
    doneLine: { text: 'The temple was built by the ancient people.', es: 'El templo fue construido por el pueblo antiguo.' },
  },
  'b1-09-stone': {
    name: 'La piedra del salón',
    look: { shirt: '#8a8f96', hair: '#55606e', skin: '#a8adb4' },
    doneLine: { text: 'The stone moves to the right. Something clicks.', es: 'La piedra se mueve a la derecha. Algo hace clic.' },
  },
  // B1-09 · bloque C (el Temple of Time, data/b1TempleTime.ts): las inscripciones del reloj (TabletIcon)
  'b1-09-time-wall': {
    name: 'Las inscripciones del reloj',
    look: { shirt: '#8a8f96', hair: '#55606e', skin: '#a8adb4' },
    doneLine: { text: 'The clock must be kept in the dark.', es: 'El reloj debe mantenerse en la oscuridad.' },
  },
  // B1-09 · bloque D: el reloj en la vitrina (al vencer al Keeper of Hours; ToolboxIcon). Su tarea es el cierre closeId(9)
  'b1-09-clock': {
    name: 'El reloj',
    look: { shirt: '#b08a5a', hair: '#8a6a40', skin: '#c9a06a' },
    after: 'b1-09-boss',
    doneLine: { text: 'With this... I can go back.', es: 'Con esto... puedo volver.' },
  },
  // ── B1-11 · The First Journey (recuerdo 11, data/b1ClockRoom.ts): el cuaderno (NotebookIcon), el muro de recortes (TabletIcon) y el reloj (ToolboxIcon) ──
  'b1-11-notebook': {
    name: 'El cuaderno de L',
    look: { shirt: '#efe6d2', hair: '#3a2f5c', skin: '#efe6d2' },
    doneLine: { text: 'But the clock was warm.', es: 'Pero el reloj estaba tibio.' },
  },
  'b1-11-wall': {
    name: 'El muro de recortes',
    look: { shirt: '#d8d2c2', hair: '#55606e', skin: '#e8e2d2' },
    doneLine: { text: 'If only I had known.', es: 'Si tan solo lo hubiera sabido.' },
  },
  'b1-11-clock': {
    name: 'El reloj',
    look: { shirt: '#b08a5a', hair: '#8a6a40', skin: '#c9a06a' },
    doneLine: { text: 'The room fades to white.', es: 'El cuarto se desvanece en blanco.' },
  },
  // ── B1-11 · bloque B (la noche del incendio, data/b1FireNight.ts): la página 43 (NotebookIcon), el amigo (cara borrosa, mismo
  // look que 'b1-01-friend' + la mochila con el llavero), la alarma (el tile 9 de la pared) y la escalera (aparece al vencer los Ash Echo)
  'b1-11-page43': {
    name: 'El cuaderno de L',
    look: { shirt: '#efe6d2', hair: '#3a2f5c', skin: '#efe6d2' },
    doneLine: { text: 'I had come too late.', es: 'Había llegado demasiado tarde.' },
  },
  'b1-11-friend': {
    name: 'Amigo',
    look: { shirt: '#5a6a7e', hair: '#2b2b33', skin: '#c9a888', charm: 'clock-keychain' },
    doneLine: { text: '...', es: '(No te ve).' },
  },
  'b1-11-alarm': {
    name: 'La alarma de incendio',
    look: { shirt: '#c0392b', hair: '#8a2a20', skin: '#d9d9d9' },
    doneLine: { text: 'Every try ends the same.', es: 'Cada intento termina igual.' },
  },
  'b1-11-exit': {
    name: 'La escalera',
    look: { shirt: '#5a5a62', hair: '#3a3a42', skin: '#8c8c92' },
    after: 'b1-11-echo2',
    doneLine: { text: 'It always starts.', es: 'Siempre empieza.' },
  },
  // ── B1-11 · bloque C (el Temple of Roads, data/b1TempleRoads.ts): la página 44 (NotebookIcon) y el muro del puente (TabletIcon) ──
  'b1-11-page44': {
    name: 'El cuaderno de L',
    look: { shirt: '#efe6d2', hair: '#3a2f5c', skin: '#efe6d2' },
    doneLine: { text: 'I wish I had known.', es: 'Ojalá lo hubiera sabido.' },
  },
  'b1-11-roads-wall': {
    name: 'El muro del puente',
    look: { shirt: '#8a8f96', hair: '#55606e', skin: '#a8adb4' },
    doneLine: { text: 'Some roads always meet.', es: 'Algunos caminos siempre se encuentran.' },
  },
  // B1-11 · bloque D: la piedra de la cámara (al vencer a The Fixed Point; ToolboxIcon). Su tarea es el cierre closeId(11)
  'b1-11-stone': {
    name: 'La piedra',
    look: { shirt: '#8a8f96', hair: '#55606e', skin: '#a8adb4' },
    after: 'b1-11-boss',
    doneLine: { text: 'Some roads always meet.', es: 'Algunos caminos siempre se encuentran.' },
  },
  'b1-07-tv': {
    name: 'La televisión',
    look: { shirt: '#2d2d3a', hair: '#2d2d3a', skin: '#e8eef3' },
    doneLine: { text: 'It was designed using ancient temple writings.', es: 'Fue diseñado usando escritos antiguos de templos.' },
  },
  'b1-07-notebook': {
    name: 'El cuaderno de L',
    look: { shirt: '#efe6d2', hair: '#3a2f5c', skin: '#efe6d2' },
    doneLine: { text: 'I know where to go.', es: 'Ya sé adónde ir.' },
  },
  // B1-07 · bloque C (el bajo mundo, data/b1Market.ts): el informante (cara borrosa) y la rendija de la trastienda (TabletIcon)
  'b1-07-informant': {
    name: 'El informante',
    look: { shirt: '#4a3a6b', hair: '#1b1b24', skin: '#c9a27e' },
    doneLine: { text: 'The man who sells old tech is in the back room.', es: 'El hombre que vende tecnología vieja está en el cuarto del fondo.' },
  },
  'b1-07-crack': {
    name: 'La rendija de la trastienda',
    look: { shirt: '#2d2d3a', hair: '#2d2d3a', skin: '#e8eef3' },
    doneLine: { text: '(It must be behind the shelf. But the guard is at the door.)', es: '(Debe de estar detrás del estante. Pero el guardia está en la puerta.)' },
  },
  // B1-07 · bloque D: el aparato detrás del estante (al vencer a The Broker; ToolboxIcon) y la salida de emergencia (al tomarlo)
  'b1-07-device': {
    name: 'Detrás del estante',
    look: { shirt: '#b08a5a', hair: '#8a6a40', skin: '#c9a06a' },
    after: 'b1-07-boss',
    doneLine: { text: '(Inside there is the device. It shines with ancient writings.)', es: '(Adentro está el aparato. Brilla con escritos antiguos.)' },
  },
  'b1-07-escape': {
    name: 'La salida de emergencia',
    look: { shirt: '#2d2d3a', hair: '#2d2d3a', skin: '#e8eef3' },
    after: 'b1-07-take',
    doneLine: { text: 'You escaped from the Underworld.', es: 'Escapaste del bajo mundo.' },
  },
  // B1-07 · bloque E: el aparato sobre la mesa del cuarto (aparece al volver de la Escape Room; ToolboxIcon). Su tarea es el cierre
  'b1-07-device-room': {
    name: 'El aparato',
    look: { shirt: '#b08a5a', hair: '#8a6a40', skin: '#c9a06a' },
    after: 'b1-07-escape',
    doneLine: { text: 'These words are older than English.', es: 'Estas palabras son más antiguas que el inglés.' },
  },
  // ── B1-04 · House Rules, bloque A (residencia de Lumen Bay, data/b1Residence.ts) ──
  'b1-04-marisol': {
    name: 'Marisol',
    look: { shirt: '#b5653a', hair: '#5a3a22', skin: '#d7a77a', gender: 'female' },
    doneLine: { text: "Go and read the rules with your friend. I'm here if you have questions.", es: 'Vayan a leer las reglas con su amiga. Estoy aquí si tienen preguntas.' },
  },
  // La gata gris de la residencia: se dibuja con AnimalSprite 'cat' (Explore.tsx). Solo examinable
  'b1-04-moscu': {
    name: 'Moscú',
    look: { shirt: '#9a9a9a', hair: '#9a9a9a', skin: '#9a9a9a' },
    doneLine: { text: 'Meow.', es: 'Miau.' },
  },
  // Maya (mismo look que FRIENDS.maya): aparece al terminar la bienvenida de Marisol
  'b1-04-maya': {
    name: 'Maya',
    look: { shirt: '#d4537e', hair: '#4a2c17', skin: '#c68642', gender: 'female' },
    after: 'b1-04-welcome',
    // Se va con el grupo al banco (allí está b1-04-maya-bank)
    until: 'b1-04-ricardo',
    doneLine: { text: "That's a long contract! OK, let's meet the neighbours.", es: '¡Qué contrato tan largo! Bueno, conozcamos a los vecinos.' },
  },
  // B1-04 · bloque B (data/b1Neighbours.ts): Jeison, el vecino amable del pasillo
  'b1-04-jeison': {
    name: 'Jeison',
    look: { shirt: '#3b9d5d', hair: '#2b2b33', skin: '#c68642', gender: 'male' },
    doneLine: { text: 'Good luck! My room is the first door, if you need anything.', es: '¡Suerte! Mi cuarto es la primera puerta, si necesitan algo.' },
  },
  // La caja de herramientas de tu cuarto: se dibuja con ToolboxIcon (components/ToolboxIcon.tsx)
  'b1-04-toolbox': {
    name: 'Toolbox',
    look: { shirt: '#c0392b', hair: '#55606e', skin: '#c0392b' },
    doneLine: { text: '(Warm, bright and online. Now you need to open a bank account.)', es: '(Cálido, iluminado y con internet. Ahora toca abrir una cuenta en el banco.)' },
  },
  // B1-04 · bloque D: Maya vuelve al vestíbulo al vencer a Mr. Fine Print (charla de amistad, quest 'b1-04-maya' en Explore.tsx)
  'b1-04-maya-lobby': {
    name: 'Maya',
    look: { shirt: '#d4537e', hair: '#4a2c17', skin: '#c68642', gender: 'female' },
    after: 'b1-04-boss',
    doneLine: { text: 'Interesting! Rules are easier when everybody is kind.', es: '¡Interesante! Las reglas son más fáciles cuando todos son amables.' },
  },
  // B1-04 · bloque C: el banco (data/b1Residence.ts). Ricardo, el empleado
  'b1-04-ricardo': {
    name: 'Ricardo',
    look: { shirt: '#f4f4f0', hair: '#2b2b33', skin: '#d7a77a', gender: 'male' },
    doneLine: { text: 'Good. Now talk to your friend. She will explain a few words we use at the bank.', es: 'Bien. Ahora hablen con su amiga. Ella les explicará unas palabras que usamos en el banco.' },
  },
  // Maya en el banco (mismo look que FRIENDS.maya): aparece al terminar con Ricardo
  'b1-04-maya-bank': {
    name: 'Maya',
    look: { shirt: '#d4537e', hair: '#4a2c17', skin: '#c68642', gender: 'female' },
    after: 'b1-04-ricardo',
    doneLine: { text: "(Your phone buzzes. A message from Marisol: 'Please come to the residence. Something strange is happening with the contracts!')", es: '(Tu teléfono vibra. Un mensaje de Marisol: «Por favor vengan a la residencia. ¡Algo extraño pasa con los contratos!»)' },
  },
  // ── B1-06 · First Job, bloque A (refugio Lumen Paws, data/b1Shelter.ts) ──
  'b1-06-haddad': {
    name: 'Ms. Noor Haddad',
    look: { shirt: '#2f7f7a', hair: '#2a1c14', skin: '#c68e6a', gender: 'female' },
    doneLine: { text: 'Read the advert on the notice board. Then you can apply at the desk.', es: 'Lee el anuncio del tablón. Después puedes postularte en la mesa.' },
  },
  // El tablón y la mesa: se dibujan con NotebookIcon (Explore.tsx)
  'b1-06-board': {
    name: 'El tablón de anuncios',
    look: { shirt: '#efe6d2', hair: '#2f7f7a', skin: '#efe6d2' },
    doneLine: { text: 'Volunteer helper wanted — Lumen Paws Shelter', es: 'Se busca ayudante voluntario — Refugio Lumen Paws' },
  },
  'b1-06-desk': {
    name: 'La mesa de postulación',
    look: { shirt: '#efe6d2', hair: '#2f7f7a', skin: '#efe6d2' },
    doneLine: { text: 'Perfect! Now come and meet Nayi and the dogs.', es: '¡Perfecto! Ahora ven a conocer a Nayi y a los perros.' },
  },
  // ── B1-06 · bloque B (las jaulas, data/b1Kennels.ts) ──
  'b1-06-nayi': {
    name: 'Nayi',
    look: { shirt: '#e0873a', hair: '#6b3a2a', skin: '#d9a37a', gender: 'female' },
    doneLine: { text: 'The order board is next to the office. Find the right dogs!', es: 'El tablero de pedidos está junto a la oficina. ¡Encuentra los perros correctos!' },
  },
  // El tablero de pedidos: se dibuja con NotebookIcon (Explore.tsx)
  'b1-06-orders': {
    name: 'El tablero de pedidos',
    look: { shirt: '#efe6d2', hair: '#e0873a', skin: '#efe6d2' },
    doneLine: { text: 'Perfect! You know all the dogs now.', es: '¡Perfecto! Ya conoces a todos los perros.' },
  },
  // ── B1-06 · bloque C (la oficina, data/b1EstebanOffice.ts) ──
  'b1-06-esteban': {
    name: 'Esteban',
    look: { shirt: '#38527a', hair: '#3a3a3a', skin: '#e1b896', gender: 'male' },
    doneLine: { text: 'Thank you. I need to think about it.', es: 'Gracias. Tengo que pensarlo.' },
    // Tras la entrevista, la luz gris lo convierte en The Interviewer (jefe, data/b1InterviewerBoss.ts)
    until: 'b1-06-interview',
  },
  // B1-06 · bloque D: Leo aparece al vencer a The Interviewer (mismo look que FRIENDS.leo; charla, quest 'b1-06-leo' en Explore.tsx)
  'b1-06-leo': {
    name: 'Leo',
    look: { shirt: '#3b9d5d', hair: '#2d2d3a', skin: '#e0ac69', gender: 'male' },
    after: 'b1-06-boss',
    doneLine: { text: 'A vet or a teacher... you have time to find the right job.', es: 'Veterinario o profesor... tienes tiempo para encontrar el trabajo adecuado.' },
  },
  // Esteban vuelve a su escritorio tras la charla con Leo: cierra la misión (tarea b1-06-close)
  'b1-06-esteban-close': {
    name: 'Esteban',
    look: { shirt: '#38527a', hair: '#3a3a3a', skin: '#e1b896', gender: 'male' },
    after: 'b1-06-friend',
    doneLine: { text: 'Welcome to Lumen Paws. You start on Monday.', es: '{h:Bienvenido|Bienvenida} a Lumen Paws. Empieza el lunes.' },
  },
  // Los 5 perros: solo examinables (se dibujan con ShelterDog, Explore.tsx)
  'b1-06-zirius': {
    name: 'Zirius',
    look: { shirt: '#2b2b33', hair: '#2b2b33', skin: '#2b2b33' },
    doneLine: { text: "Zirius is the dog that plays with the ball.", es: 'Zirius es el perro que juega con la pelota.' },
  },
  'b1-06-laica': {
    name: 'Laica',
    look: { shirt: '#d9a441', hair: '#d9a441', skin: '#d9a441' },
    doneLine: { text: "Laica is the dog that sleeps all day.", es: 'Laica es el perro que duerme todo el día.' },
  },
  'b1-06-kitay': {
    name: 'Kitay',
    look: { shirt: '#f2eee6', hair: '#f2eee6', skin: '#f2eee6' },
    doneLine: { text: "Kitay is the one whose collar is red.", es: 'Kitay es el que tiene el collar rojo.' },
  },
  'b1-06-fresas': {
    name: 'Fresas',
    look: { shirt: '#a8502e', hair: '#a8502e', skin: '#a8502e' },
    doneLine: { text: "Fresas is the dog I walked yesterday.", es: 'Fresas es el perro que paseé ayer.' },
  },
  'b1-06-lupe': {
    name: 'Lupe',
    look: { shirt: '#9a9aa2', hair: '#9a9aa2', skin: '#9a9aa2' },
    doneLine: { text: "Lupe is the dog that barks at everything.", es: 'Lupe es el perro que ladra a todo.' },
  },
  // ── B1-08 · Game Day, bloque A (la entrada del estadio, data/b1Stadium.ts) ──
  // La persona especial (nombre y aspecto del jugador): te invita a la final (lección 'superlatives-b1', tarea b1-08-invite)
  'b1-08-special': {
    name: '',
    look: { shirt: '#5d8fd4', hair: '#1f1f1f', skin: '#e0ac69' },
    interest: true,
    doneLine: { text: "It's the biggest match of the year!", es: '¡Es el partido más grande del año!' },
  },
  // Julian, capitán del equipo de Lumen Bay (tarea b1-08-team)
  'b1-08-julian': {
    name: 'Julian',
    look: { shirt: '#1f5fa8', hair: '#3a2a1a', skin: '#d9a37a', gender: 'male' },
    doneLine: { text: '(The gates are open. The match is about to begin.)', es: '(Las puertas están abiertas. El partido está por empezar.)' },
  },
  // La entrenadora Ilva, al lado de Julian (solo se examina)
  'b1-08-ilva': {
    name: 'La entrenadora Ilva',
    look: { shirt: '#c0392b', hair: '#8a5a32', skin: '#e6b894', gender: 'female' },
    doneLine: { text: 'Ilva is the coach of Lumen Bay.', es: 'Ilva es la entrenadora de Lumen Bay.' },
  },
  // ── B1-10 · Festival Night, bloque A (la entrada del festival, data/b1Festival.ts) ──
  // Liceth, la organizadora del festival (tarea b1-10-welcome)
  'b1-10-liceth': {
    name: 'Liceth',
    look: { shirt: '#d4488a', hair: '#2a1c14', skin: '#d9a37a', gender: 'female' },
    doneLine: { text: 'Liceth: But you are on the list. Go in and enjoy the night!', es: 'Liceth: Pero tú estás en la lista. ¡Entra y disfruta la noche!' },
  },
  // La persona especial (el mismo NPC/aspecto de 8-A): segundo condicional (tarea b1-10-conditional)
  'b1-10-special': {
    name: '',
    look: { shirt: '#5d8fd4', hair: '#1f1f1f', skin: '#e0ac69' },
    interest: true,
    doneLine: { text: 'Look at this festival! If I had a ticket for every show, I would see them all.', es: '¡Mira este festival! Si tuviera una entrada para cada show, los vería todos.' },
  },
  // La fila de la entrada: dos hinchas del festival conversando (la tarea b1-10-queue la tiene el primero)
  'b1-10-queue': {
    name: 'La fila de la entrada',
    look: { shirt: '#3b9d5d', hair: '#3a2a1a', skin: '#e0ac69' },
    doneLine: { text: '(The queue moves. The doors of the gaming tent are opening.)', es: '(La fila avanza. Las puertas de la carpa de videojuegos se están abriendo.)' },
  },
  'b1-10-queue-2': {
    name: 'La fila de la entrada',
    look: { shirt: '#8a5ac8', hair: '#aa6a3a', skin: '#d9a37a' },
    doneLine: { text: 'Fan 2: We decided to stay until the end.', es: 'Hincha 2: Decidimos quedarnos hasta el final.' },
  },
  // ── B1-10 · bloque B (la carpa de videojuegos, data/b1GamingTent.ts) ──
  // La persona especial (mismo NPC/aspecto): prefer / would rather (tarea b1-10-prefer)
  'b1-10-special-tent': {
    name: '',
    look: { shirt: '#5d8fd4', hair: '#1f1f1f', skin: '#e0ac69' },
    interest: true,
    doneLine: { text: 'Do you prefer watching the band or playing games?', es: '¿Prefieres ver a la banda o jugar?' },
  },
  // ── B1-10 · bloque C (el escenario principal, data/b1Stage.ts) ──
  // Liceth junto al micrófono (mismo aspecto de 10-A): Music Challenge (tarea b1-10-music)
  'b1-10-liceth-stage': {
    name: 'Liceth',
    look: { shirt: '#d4488a', hair: '#2a1c14', skin: '#d9a37a', gender: 'female' },
    doneLine: { text: '(The crowd sings with you. Then, some spectators start to shout...)', es: '(El público canta contigo. Luego, algunos espectadores empiezan a gritar...)' },
  },
  // ── B1-10 · bloque D (el escenario principal, data/b1Stage.ts) ──
  // Leo: aparece al vencer a The Headliner (charla de amistad, quest 'b1-10-leo' en Explore.tsx)
  'b1-10-leo': {
    name: 'Leo',
    look: { shirt: '#3b9d5d', hair: '#2d2d3a', skin: '#e0ac69', gender: 'male' },
    after: 'b1-10-boss',
    doneLine: { text: 'Cool! If I were you, I\'d bring a camera.', es: '¡Genial! Si yo fuera tú, llevaría una cámara.' },
  },
  // Rutneri en la cabina del DJ: aparece tras la charla con Leo; cierra la misión (tarea b1-10-close)
  'b1-10-rutneri': {
    name: 'Rutneri',
    look: { shirt: '#2b1f4a', hair: '#c73e8a', skin: '#d0a77f' },
    after: 'b1-10-friend',
    doneLine: { text: "I'd rather play for friends than for fame. Thank you!", es: 'Prefiero tocar para amigos que para la fama. ¡Gracias!' },
  },
  // Jorge, el streamer (tareas b1-10-stream → b1-10-opinions → b1-10-debate)
  'b1-10-jorge': {
    name: 'Jorge',
    look: { shirt: '#2d3a8c', hair: '#1b1b24', skin: '#d0a77f', gender: 'male' },
    doneLine: { text: 'Do video games teach us something?', es: '¿Los videojuegos nos enseñan algo?' },
  },
  // ── B1-08 · bloque B (las gradas, data/b1Stands.ts) ──
  // La pizarra de predicciones: se dibuja con NotebookIcon (Explore.tsx)
  'b1-08-predict-board': {
    name: 'La pizarra de predicciones',
    look: { shirt: '#efe6d2', hair: '#1f5fa8', skin: '#efe6d2' },
    doneLine: { text: 'The final begins!', es: '¡Comienza la final!' },
  },
  // ── B1-08 · bloque C (el pasillo del medio tiempo, data/b1Concourse.ts) ──
  // La persona especial (nombre y aspecto del jugador): lección 'question-tags' (tarea b1-08-tags)
  'b1-08-special-half': {
    name: '',
    look: { shirt: '#5d8fd4', hair: '#1f1f1f', skin: '#e0ac69' },
    interest: true,
    doneLine: { text: "It's half time!", es: '¡Es el medio tiempo!' },
    // Bloque D: al vencer a The Champion la reemplaza 'b1-08-special-chat' (la charla de amistad)
    until: 'b1-08-boss',
  },
  // ── B1-08 · bloque D (el pasillo, data/b1Concourse.ts) ──
  // La persona especial: aparece al vencer a The Champion (charla de amistad, quest 'b1-08-special' en Explore.tsx)
  'b1-08-special-chat': {
    name: '',
    look: { shirt: '#5d8fd4', hair: '#1f1f1f', skin: '#e0ac69' },
    interest: true,
    after: 'b1-08-boss',
    doneLine: { text: "In my country, football is the most popular sport.", es: 'En mi país, el fútbol es el deporte más popular.' },
  },
  // ── B1-14 · Voices, bloque A (la sala de la residencia, data/b1Lounge.ts) ──
  // La persona especial, junto al sofá (tarea b1-14-gather)
  'b1-14-special': {
    name: '',
    look: { shirt: '#5d8fd4', hair: '#1f1f1f', skin: '#e0ac69' },
    interest: true,
    doneLine: { text: "We're here. Take your time.", es: 'Aquí estamos. Tómate tu tiempo.' },
  },
  // Leo (mismo aspecto que b1-12-leo): tareas b1-14-reported y b1-14-saytell
  'b1-14-leo': {
    name: 'Leo',
    look: { shirt: '#3b9d5d', hair: '#2d2d3a', skin: '#e0ac69', gender: 'male' },
    doneLine: { text: 'Now tell us what he said.', es: 'Ahora cuéntanos qué dijo.' },
  },
  // Maya (mismo aspecto que b1-12-maya), sin tarea en este bloque: repite una línea corta
  'b1-14-maya': {
    name: 'Maya',
    look: { shirt: '#d4537e', hair: '#4a2c17', skin: '#c68642', gender: 'female' },
    doneLine: { text: "Breathe. We're listening.", es: 'Respira. Te escuchamos.' },
  },
  // La tele de la sala (B1-14, bloque B; tarea b1-14-news; se dibuja con TabletIcon, Explore.tsx)
  'b1-14-tv': {
    name: 'La televisión',
    look: { shirt: '#2d2d3a', hair: '#2d2d3a', skin: '#e8eef3' },
    doneLine: { text: 'Nobody knows where it started.', es: 'Nadie sabe dónde empezó.' },
  },
  // ── B1 · Extras, Charity Run (data/b1CharityRun.ts) ──
  // La entrenadora Ilva (mismo aspecto que b1-08-ilva): tareas b1-s1-coach y b1-s1-close
  'b1-s1-ilva': {
    name: 'La entrenadora Ilva',
    look: { shirt: '#c0392b', hair: '#8a5a32', skin: '#e6b894', gender: 'female' },
    doneLine: { text: 'You achieved your goal. Well done!', es: 'Lograste tu meta. ¡Bien hecho!' },
  },
  // Lupe, la perra del refugio (se dibuja con ShelterDog: B1_06_DOG_NPCS, data/b1Kennels.ts). Sin tarea
  'b1-s1-lupe': {
    name: 'Lupe',
    look: { shirt: '#9a9aa2', hair: '#9a9aa2', skin: '#9a9aa2' },
    doneLine: { text: 'Woof! (Lupe is ready to run.)', es: '¡Guau! (Lupe está lista para correr.)' },
  },
  // Julian (mismo aspecto que b1-08-julian), en la línea de salida: la carrera (tarea b1-s1-run)
  'b1-s1-julian': {
    name: 'Julian',
    look: { shirt: '#1f5fa8', hair: '#3a2a1a', skin: '#d9a37a', gender: 'male' },
    doneLine: { text: 'What a race!', es: '¡Qué carrera!' },
  },
  // ── B1 · Extras, Movie Night (data/b1MovieNight.ts) ──
  // Marisol, la dueña de la residencia (mismo aspecto que b1-04-marisol): tareas b1-s2-talk y b1-s2-close
  'b1-s2-marisol': {
    name: 'Marisol',
    look: { shirt: '#b5653a', hair: '#5a3a22', skin: '#d7a77a', gender: 'female' },
    doneLine: { text: 'Honestly, I loved that film.', es: 'Sinceramente, me encantó esa película.' },
  },
  // Moscú, la gata (se dibuja con AnimalSprite, Explore.tsx). Sin tarea
  'b1-s2-moscu': {
    name: 'Moscú',
    look: { shirt: '#9a9a9a', hair: '#9a9a9a', skin: '#9a9a9a' },
    doneLine: { text: 'Meow.', es: 'Miau.' },
  },
  // La tele (TabletIcon): la película (tarea b1-s2-film)
  'b1-s2-tv': {
    name: 'La televisión',
    look: { shirt: '#2d2d3a', hair: '#2d2d3a', skin: '#e8eef3' },
    doneLine: { text: 'The Last Lighthouse. The end.', es: 'El último faro. Fin.' },
  },
  // El tablero de la residencia (NotebookIcon): la reseña (tarea b1-s2-review)
  'b1-s2-board': {
    name: 'El tablero de la residencia',
    look: { shirt: '#b08a5a', hair: '#8a6a40', skin: '#c9a06a' },
    doneLine: { text: 'Your review is on the board.', es: 'Tu reseña está en el tablero.' },
  },
  // ── B1 · Extras, House Party (data/b1HouseParty.ts) ──
  // Jeison, el vecino (mismo aspecto que b1-04-jeison): tareas b1-s3-host, b1-s3-plan y b1-s3-close
  'b1-s3-jeison': {
    name: 'Jeison',
    look: { shirt: '#3b9d5d', hair: '#2b2b33', skin: '#c68642', gender: 'male' },
    doneLine: { text: "It's a great party, isn't it?", es: 'Es una gran fiesta, ¿cierto?' },
  },
  // ── B1-14 · Voices, bloque C (el puerto, data/b1Harbour.ts) ──
  // Manuel, el periodista de Lumen Bay News (tarea b1-14-manuel-talk)
  'b1-14-manuel': {
    name: 'Manuel',
    look: { shirt: '#7a2f3a', hair: '#2a1a12', skin: '#b9805c', gender: 'male' },
    doneLine: { text: 'Be careful near the water.', es: 'Ten cuidado cerca del agua.' },
  },
  // La persona especial en el puerto (tarea b1-14-keychain)
  'b1-14-harbour-special': {
    name: '',
    look: { shirt: '#5d8fd4', hair: '#1f1f1f', skin: '#e0ac69' },
    interest: true,
    doneLine: { text: "Whatever happens, I'm with you.", es: 'Pase lo que pase, estoy contigo.' },
  },
  // Leo y Maya en el puerto, sin tarea en este bloque: repiten una línea corta
  'b1-14-harbour-leo': {
    name: 'Leo',
    look: { shirt: '#3b9d5d', hair: '#2d2d3a', skin: '#e0ac69', gender: 'male' },
    doneLine: { text: 'My throat feels strange here.', es: 'Aquí siento rara la garganta.' },
  },
  'b1-14-harbour-maya': {
    name: 'Maya',
    look: { shirt: '#d4537e', hair: '#4a2c17', skin: '#c68642', gender: 'female' },
    doneLine: { text: 'Stay close to us.', es: 'Quédate cerca de nosotros.' },
  },
  // ── B1-12 · Old Friends, bloque A (la casa de los abuelos, data/b1HostHouse.ts) ──
  // La abuela Jhoana, junto al mostrador de la cocina (tarea b1-12-welcome)
  'b1-12-jhoana': {
    name: 'Jhoana',
    look: { shirt: '#b0463a', hair: '#cfcfcf', skin: '#b9805c', gender: 'female' },
    doneLine: { text: 'Jhoana: Sit down, please. Minus is asleep, but he doesn\'t mind.', es: 'Jhoana: Siéntense, por favor. Minus está dormido, pero no le importa.' },
  },
  // El abuelo Einer, junto a la mesa (sin tarea: repite una línea corta)
  'b1-12-einer': {
    name: 'Einer',
    look: { shirt: '#6b4a2f', hair: '#d8d8d8', skin: '#c98f68', gender: 'male' },
    doneLine: { text: 'Please, sit and eat!', es: '¡Por favor, siéntense y coman!' },
  },
  // Maya (mismo aspecto que b1-04-maya), de pie junto a la mesa (tarea b1-12-verbs)
  'b1-12-maya': {
    name: 'Maya',
    look: { shirt: '#d4537e', hair: '#4a2c17', skin: '#c68642', gender: 'female' },
    doneLine: { text: "I think it's great.", es: 'Pienso que es genial.' },
  },
  // El álbum de fotos sobre la repisa (tarea b1-12-photos; se dibuja con NotebookIcon, Explore.tsx)
  'b1-12-album': {
    name: 'El álbum de fotos',
    look: { shirt: '#b08a5a', hair: '#8a6a40', skin: '#c9a06a' },
    doneLine: { text: 'So many good memories.', es: 'Tantos buenos recuerdos.' },
  },
  // ── B1-12 · Old Friends, bloque B (el jardín, data/b1HostGarden.ts) ──
  // Leo, junto a la banca (tarea b1-12-leo-lesson; después su charla, quest 'b1-12-leo')
  'b1-12-leo': {
    name: 'Leo',
    look: { shirt: '#3b9d5d', hair: '#2d2d3a', skin: '#e0ac69', gender: 'male' },
    doneLine: { text: 'Remind me to say thanks.', es: 'Recuérdame dar las gracias.' },
  },
  // Maya, junto a la mesita (tarea b1-12-maya-lesson; después su charla, quest 'b1-12-maya')
  'b1-12-garden-maya': {
    name: 'Maya',
    look: { shirt: '#d4537e', hair: '#4a2c17', skin: '#c68642', gender: 'female' },
    doneLine: { text: 'We made up.', es: 'Hicimos las paces.' },
  },
  // La persona especial, bajo el árbol (tareas b1-12-special-lesson y b1-12-gift; su charla, quest 'b1-12-special')
  'b1-12-special': {
    name: '',
    look: { shirt: '#5d8fd4', hair: '#1f1f1f', skin: '#e0ac69' },
    interest: true,
    doneLine: { text: "I'm here for you.", es: 'Aquí estoy para ti.' },
  },
  // ── B1-12 · Old Friends, bloque C (el paseo por la ciudad, data/b1HostCity.ts) ──
  // Einer, cerca de la entrada (tarea b1-12-fc)
  'b1-12-city-einer': {
    name: 'Einer',
    look: { shirt: '#6b4a2f', hair: '#d8d8d8', skin: '#c98f68', gender: 'male' },
    doneLine: { text: "This time next year, I'll be here.", es: 'El año que viene a esta hora, estaré aquí.' },
  },
  // Einer en el mirador (tareas b1-12-cn y b1-12-einer-talk)
  'b1-12-lookout-einer': {
    name: 'Einer',
    look: { shirt: '#6b4a2f', hair: '#d8d8d8', skin: '#c98f68', gender: 'male' },
    doneLine: { text: 'Old friends are a treasure.', es: 'Los viejos amigos son un tesoro.' },
  },
  // ── B1-12 · Old Friends, bloque D (la plaza, data/b1HostPlaza.ts) ──
  // Leo, lejos de los demás (tarea b1-12-plaza-intro)
  'b1-12-plaza-leo': {
    name: 'Leo',
    look: { shirt: '#3b9d5d', hair: '#2d2d3a', skin: '#e0ac69', gender: 'male' },
    doneLine: { text: "What a night! I'm so glad we're friends.", es: '¡Qué noche! Me alegra tanto que seamos amigos.' },
  },
  // Maya, preocupada (sin tarea: su línea corta)
  'b1-12-plaza-maya': {
    name: 'Maya',
    look: { shirt: '#d4537e', hair: '#4a2c17', skin: '#c68642', gender: 'female' },
    doneLine: { text: 'Maya looks worried.', es: 'Maya se ve preocupada.' },
  },
  // La persona especial, triste (sin tarea: su línea corta)
  'b1-12-plaza-special': {
    name: '',
    look: { shirt: '#5d8fd4', hair: '#1f1f1f', skin: '#e0ac69' },
    interest: true,
    doneLine: { text: 'The special person looks sad.', es: 'La persona especial se ve triste.' },
  },
  // Jhoana: aparece al vencer a The Rumor y cierra la misión (tarea b1-12-close)
  'b1-12-plaza-jhoana': {
    name: 'Jhoana',
    look: { shirt: '#b0463a', hair: '#cfcfcf', skin: '#b9805c', gender: 'female' },
    after: 'b1-12-boss',
    doneLine: { text: 'You were so brave tonight.', es: 'Fuiste muy valiente esta noche.' },
  },
  // ── B1-13 · bloque A (el Temple of Echoes, data/b1TempleEchoes.ts): la página 61 (NotebookIcon) y el muro de los ecos (TabletIcon) ──
  'b1-13-notebook': {
    name: 'El cuaderno de L',
    look: { shirt: '#efe6d2', hair: '#3a2f5c', skin: '#efe6d2' },
    doneLine: { text: 'But at what cost?', es: 'Pero, ¿a qué costo?' },
  },
  'b1-13-wall': {
    name: 'El muro de los ecos',
    look: { shirt: '#8a8f96', hair: '#55606e', skin: '#a8adb4' },
    doneLine: { text: 'It takes one.', es: 'Toma una.' },
  },
  // ── B1-13 · bloque B (la sala de los ecos, data/b1EchoHall.ts): el Keeper of Echoes (sin combate, rostro liso) y la página 62 (NotebookIcon) ──
  'b1-13-keeper': {
    name: 'Keeper of Echoes',
    look: { shirt: '#5b5f6b', hair: '#9aa0ad', skin: '#aab0bc' },
    doneLine: { text: 'You must choose.', es: 'Tú debes elegir.' },
  },
  'b1-13-notebook2': {
    name: 'El cuaderno de L',
    look: { shirt: '#efe6d2', hair: '#3a2f5c', skin: '#efe6d2' },
    doneLine: { text: "Tomorrow, I'm going to leave.", es: 'Mañana voy a irme.' },
  },
  // ── B1-13 · bloque C (fuera del templo, data/b1TempleCamp.ts): la página 63 y el diario (NotebookIcon),
  // la mujer junto al fuego (sin nombre, cara borrosa) y el reloj de L (ToolboxIcon, como 'b1-09-clock') ──
  'b1-13-page63': {
    name: 'El cuaderno de L',
    look: { shirt: '#efe6d2', hair: '#3a2f5c', skin: '#efe6d2' },
    doneLine: { text: 'Unless I do something...', es: 'A menos que haga algo...' },
  },
  'b1-13-journal': {
    name: 'Un diario viejo',
    look: { shirt: '#8a7a5e', hair: '#4a3f30', skin: '#c8b896' },
    doneLine: { text: "Although {h:he|she} was my friend, {h:he|she} didn't help me.", es: 'Aunque era mi {h:amigo|amiga}, no me ayudó.' },
  },
  'b1-13-woman': {
    name: 'A woman',
    look: { shirt: '#4a6a6a', hair: '#d0d0d4', skin: '#c49a78', gender: 'female' },
    doneLine: { text: '...', es: '...' },
  },
  // ── B1-13 · bloque D: la ventana del aula (se dibuja solo el tile W), la banca con la hoja (NotebookIcon)
  // y el estudiante nuevo (se dibuja con el aspecto del jugador: screens/Explore.tsx; sin nombre propio) ──
  'b1-13-window': {
    name: 'La ventana del aula',
    look: { shirt: '#f2d98a', hair: '#55606e', skin: '#f2d98a' },
    doneLine: { text: 'Be brave. Use your voice.', es: 'Sean valientes. Usen su voz.' },
  },
  'b1-13-bench': {
    name: 'La banca',
    look: { shirt: '#efe6d2', hair: '#8a5a32', skin: '#efe6d2' },
    doneLine: { text: 'The wind takes the paper.', es: 'El viento se lleva la hoja.' },
  },
  'b1-13-student': {
    name: 'A new student',
    look: { shirt: '#4a6fa8', hair: '#3a2a1a', skin: '#c68e6a' },
    doneLine: { text: '...', es: '...' },
  },
  'b1-13-camp-clock': {
    name: 'El reloj',
    look: { shirt: '#8a8f96', hair: '#55606e', skin: '#a8adb4' },
    doneLine: { text: 'Light, and then a window.', es: 'Luz, y luego una ventana.' },
  },
  // La puerta a las gradas: aparece tras la charla; cierra la misión (tarea b1-08-close). Se dibuja con NotebookIcon (Explore.tsx)
  'b1-08-return': {
    name: 'La puerta a las gradas',
    look: { shirt: '#8a5a32', hair: '#1f5fa8', skin: '#8a5a32' },
    after: 'b1-08-friend',
    doneLine: { text: 'What a final!', es: '¡Qué final!' },
  },
  // Jose Kike, el comentarista, en su cabina (tareas b1-08-results y b1-08-emphasis)
  'b1-08-josekike': {
    name: 'Jose Kike',
    look: { shirt: '#6b3fa0', hair: '#222222', skin: '#c68e6a', gender: 'male' },
    doneLine: { text: 'This final is so exciting!', es: '¡Esta final es tan emocionante!' },
  },
  // ── B2-03 · Frozen, bloque 1 (Ventana 2061, la escuela nocturna, data/b2Frozen.ts). Nadie oye al protagonista ──
  'b2-03-student': {
    name: 'A student',
    look: { shirt: '#c25a7c', hair: '#3a2418', skin: '#d9a47e', gender: 'female' },
    doneLine: { text: 'I can hardly keep my eyes open.', es: 'Casi no puedo mantener los ojos abiertos.' },
  },
  // Leo adulto: en sombra, de espaldas, con el nombre en estática (ficha 0.3)
  'b2-03-teacher': {
    name: 'The teacher',
    look: { shirt: '#1d2430', hair: '#0e1218', skin: '#2a313c', gender: 'male' },
    doneLine: { text: '(He is cleaning the board. He does not turn around.)', es: '(Está borrando la pizarra. No se da la vuelta.)' },
  },
  'b2-03-board': {
    name: 'La pizarra',
    look: { shirt: '#24402f', hair: '#8a6a40', skin: '#24402f' },
    doneLine: { text: 'I heard someone scream. I heard someone screaming.', es: 'Oí a alguien gritar. Oí a alguien gritando.' },
  },
  // El protagonista adulto (mismo sprite, con lentes)
  'b2-03-adult': {
    name: 'Tu yo adulto',
    look: { shirt: '#4a5568', hair: '#2a1a12', skin: '#c68e6a', gender: 'male' },
    doneLine: { text: '(Your older self is looking at the floor.)', es: '(Tu yo adulto mira el suelo.)' },
  },
  'b2-03-poster': {
    name: 'El cartel de bienestar',
    look: { shirt: '#f2d98a', hair: '#3fa9ff', skin: '#f2d98a' },
    doneLine: { text: 'How are you REALLY feeling?', es: '¿Cómo te sientes DE VERDAD?' },
  },
  // Bloque 2: el panel de emergencia del pasillo (tareas b2-03-alarm y b2-03-unheard)
  'b2-03-panel': {
    name: 'El panel de emergencia',
    look: { shirt: '#c0392b', hair: '#f2d98a', skin: '#c0392b' },
    doneLine: { text: 'FIRE ALARM · EMERGENCY LIGHTS · FIRE DOOR', es: 'ALARMA DE INCENDIO · LUCES DE EMERGENCIA · PUERTA DE EMERGENCIA' },
  },
  // Bloque 3: la bombera, que sube por las escaleras al vencer a Panic (tarea b2-03-close)
  'b2-03-firefighter': {
    name: 'A firefighter',
    look: { shirt: '#b8860b', hair: '#2a1a12', skin: '#8d5a3b', gender: 'female' },
    after: 'b2-03-boss',
    doneLine: { text: 'Everyone is out. You did well.', es: 'Todos salieron. Lo hiciste bien.' },
  },
  'b2-03-notebook': {
    name: 'El cuaderno olvidado',
    look: { shirt: '#efe6d2', hair: '#8a5a32', skin: '#efe6d2' },
    doneLine: { text: 'Sometimes I feel as if I\'m always holding back.', es: 'A veces siento como si siempre me estuviera conteniendo.' },
  },
  // ── B2-04 · Fake Profile, bloque 1 (la residencia y el banco, data/b2FakeProfile.ts) ──
  // Maya (guía, mismo look que FRIENDS.maya): tareas b2-04-profile, b2-04-security, b2-04-modals y b2-04-neednt
  'b2-04-maya': {
    name: 'Maya',
    look: { shirt: '#d4537e', hair: '#4a2c17', skin: '#c68642', gender: 'female' },
    doneLine: { text: "Whoever made that profile, we'll find out.", es: 'Quien sea que hizo ese perfil, lo vamos a descubrir.' },
  },
  // Jeison, el vecino: perdió dinero con un pago falso a nombre de "G" (tarea b2-04-jeison-talk)
  'b2-04-jeison': {
    name: 'Jeison',
    look: { shirt: '#3b9d5d', hair: '#2b2b33', skin: '#c68642', gender: 'male' },
    doneLine: { text: "Thanks for coming with me. I'm still angry with myself.", es: 'Gracias por acompañarme. Todavía estoy molesto conmigo mismo.' },
  },
  // Ricardo, el empleado del banco de B1 (tarea b2-04-bank)
  'b2-04-ricardo': {
    name: 'Ricardo',
    look: { shirt: '#f4f4f0', hair: '#2b2b33', skin: '#d7a77a', gender: 'male' },
    doneLine: { text: "We're looking into it. Be careful online.", es: 'Lo estamos revisando. Tengan cuidado en internet.' },
  },
  // Leo (bloque 3): aparece en el vestíbulo al vencer a The Catfish; charla de amistad (B2_04_LEO_CHAT, Explore.tsx)
  'b2-04-leo': {
    name: 'Leo',
    look: { shirt: '#3b9d5d', hair: '#2d2d3a', skin: '#e0ac69', gender: 'male' },
    after: 'b2-04-boss',
    doneLine: { text: "Go and talk to Maya. She's been worried all day.", es: 'Ve a hablar con Maya. Ha estado preocupada todo el día.' },
  },
  // Priya con el Herald impreso: aparece al terminar en el banco (tarea b2-04-echo)
  'b2-04-priya': {
    name: 'Priya',
    look: { shirt: '#2f8f8a', hair: '#1a1a1a', skin: '#a8714f', gender: 'female' },
    after: 'b2-04-bank',
    doneLine: { text: "I'll keep digging. Something about this market feels wrong.", es: 'Voy a seguir investigando. Algo de ese mercado no me cuadra.' },
  },
  // ── B2 · Extras: Fusion Night (el restaurante de Mei, data/b2FusionNight.ts) ──
  // ── B2 · Extras: A Year Abroad (la oficina del intercambio, data/b2YearAbroad.ts) ──
  'b2-s3-haddad': {
    name: 'Ms. Haddad',
    look: { shirt: '#2f6f73', hair: '#1f1f1f', skin: '#c68642', gender: 'female' },
    doneLine: { text: 'Galway will still be there when you are ready.', es: 'Galway va a seguir ahí cuando estén listos.' },
  },
  // El portátil: Ciarán, un estudiante de Galway, en videollamada ('friend' del guion b2-s3-call)
  'b2-s3-laptop': { name: 'Ciarán (videollamada)', look: { shirt: '#3a7d44', hair: '#c0532b', skin: '#f1d3bd', gender: 'male' }, after: 'b2-s3-offer', doneLine: { text: "Grand! See you in Galway!", es: '¡Genial! ¡Nos vemos en Galway!' } },
  'b2-s3-bill-paper': { name: 'La factura', look: { shirt: '#f6f0e1', hair: '#2f6fb0', skin: '#f6f0e1' }, after: 'b2-s3-words', doneLine: { text: 'Meter reading fee: 8 euros per visit.', es: 'Cobro por leer el contador: 8 euros por visita.' } },
  'b2-s3-phone': { name: 'Tu teléfono', look: { shirt: '#1d2430', hair: '#3fa9ff', skin: '#1d2430' }, after: 'b2-s3-bill', doneLine: { text: 'Student Plan: confirmed.', es: 'Plan de estudiante: confirmado.' } },
  // ── B2 · Extras: Paws Debate (Lumen Paws, data/b2PawsDebate.ts). Nayi, la pantalla, el tablero, los perros y los gatos ──
  'b2-s2-nayi': {
    name: 'Nayi',
    look: { shirt: '#e0873a', hair: '#6b3a2a', skin: '#d9a37a', gender: 'female' },
    doneLine: { text: 'Both sides have reasons. Listen first.', es: 'Los dos lados tienen razones. Escucha primero.' },
  },
  'b2-s2-tv': { name: 'La pantalla', look: { shirt: '#1d2430', hair: '#3fa9ff', skin: '#1d2430' }, doneLine: { text: 'Whereas some people…, others…', es: 'Mientras que algunos…, otros…' } },
  'b2-s2-board': { name: 'El tablero de pedidos', look: { shirt: '#8a6a40', hair: '#f2d98a', skin: '#8a6a40' }, after: 'b2-s2-words', doneLine: { text: 'All the orders are done.', es: 'Todos los pedidos están hechos.' } },
  'b2-s2-zirius': { name: 'Zirius', look: { shirt: '#8a6a40', hair: '#8a6a40', skin: '#8a6a40' }, doneLine: { text: 'Woof! (He drops the ball at your feet.)', es: '¡Guau! (Te deja la pelota a los pies.)' } },
  'b2-s2-laica': { name: 'Laica', look: { shirt: '#d9c29a', hair: '#d9c29a', skin: '#d9c29a' }, doneLine: { text: '(She is sleeping. Of course.)', es: '(Está durmiendo. Claro.)' } },
  'b2-s2-kitay': { name: 'Kitay', look: { shirt: '#2b2b2b', hair: '#2b2b2b', skin: '#2b2b2b' }, doneLine: { text: '(He runs around you three times.)', es: '(Corre tres veces a tu alrededor.)' } },
  'b2-s2-fresas': { name: 'Fresas', look: { shirt: '#c98a5a', hair: '#c98a5a', skin: '#c98a5a' }, doneLine: { text: '(She hides behind the plant.)', es: '(Se esconde detrás de la planta.)' } },
  'b2-s2-lupe': { name: 'Lupe', look: { shirt: '#a0a0a0', hair: '#a0a0a0', skin: '#a0a0a0' }, doneLine: { text: 'Woof! Woof! WOOF!', es: '¡Guau! ¡Guau! ¡GUAU!' } },
  'b2-s2-moscu': { name: 'Moscú', look: { shirt: '#9a9a9a', hair: '#9a9a9a', skin: '#9a9a9a' }, doneLine: { text: 'Meow.', es: 'Miau.' } },
  'b2-s2-minus': { name: 'Minus', look: { shirt: '#2b2b2b', hair: '#2b2b2b', skin: '#2b2b2b' }, doneLine: { text: 'Mrrr…', es: 'Mrrr…' } },
  // Mei Lin, la chef: tareas b2-s1-post, b2-s1-words, b2-s1-menu y b2-s1-close
  'b2-s1-mei': {
    name: 'Mei Lin',
    look: { shirt: '#f4efe4', hair: '#1a1a1a', skin: '#e8c29a', gender: 'female' },
    doneLine: { text: 'Come back any time. The dumplings are always fresh.', es: 'Vuelve cuando quieras. Los dumplings siempre están frescos.' },
  },
  // Jhoana (mismo look que en B1-12): la charla del mejor y el peor plato (tarea b2-s1-jhoana)
  'b2-s1-jhoana-npc': {
    name: 'Jhoana',
    look: { shirt: '#b0463a', hair: '#cfcfcf', skin: '#b9805c', gender: 'female' },
    doneLine: { text: 'Mei cooks almost as well as me. Almost!', es: 'Mei cocina casi tan bien como yo. ¡Casi!' },
  },
  // Einer (mismo look que en B1-12), sin tarea
  'b2-s1-einer': {
    name: 'Einer',
    look: { shirt: '#6b4a2f', hair: '#d8d8d8', skin: '#c98f68', gender: 'male' },
    doneLine: { text: 'Guests of honour! At my age! Ha!', es: '¡Invitados de honor! ¡A mi edad! ¡Ja!' },
  },
  // ── B2-08 · Pitch, bloque 1 (Ventana 2064, las oficinas de marketing de Vocalis, data/b2Pitch.ts). Nadie oye al protagonista ──
  'b2-08-slogan': {
    name: 'Las pantallas de Vocalis',
    look: { shirt: '#dfe6ee', hair: '#3fa9ff', skin: '#dfe6ee' },
    doneLine: { text: 'Get your voice back. Far easier than you think.', es: 'Recupera tu voz. Mucho más fácil de lo que crees.' },
  },
  'b2-08-proposal': {
    name: 'La propuesta de campaña',
    look: { shirt: '#f4f7fa', hair: '#3fa9ff', skin: '#f4f7fa' },
    doneLine: { text: 'Restore works twice as fast as therapy.', es: 'Restore funciona el doble de rápido que la terapia.' },
  },
  'b2-08-survey-npc': {
    name: 'La encuesta de mercado',
    look: { shirt: '#dfe6ee', hair: '#9aa5b4', skin: '#dfe6ee' },
    doneLine: { text: 'Feedback: very positive. More research is needed.', es: 'Opiniones: muy positivas. Se necesita más investigación.' },
  },
  'b2-08-desk': {
    name: 'El escritorio de Chloe',
    look: { shirt: '#3fa9ff', hair: '#1f5d8c', skin: '#3fa9ff' },
    doneLine: { text: 'Read the small print aloud.', es: 'Lee la letra pequeña en voz alta.' },
  },
  // B2-08 · bloque 2: la sala de reuniones y el salón del lanzamiento (aquí la gente sí tiene cara)
  'b2-08-manual': {
    name: 'El manual del empleado',
    look: { shirt: '#f4f7fa', hair: '#1f5d8c', skin: '#f4f7fa' },
    doneLine: { text: 'Our perks: health insurance, flexible hours, a bonus.', es: 'Nuestros beneficios: seguro médico, horario flexible, bonificación.' },
  },
  'b2-08-laptop': {
    name: 'La portátil de Chloe',
    look: { shirt: '#1c232c', hair: '#3fa9ff', skin: '#1c232c' },
    doneLine: { text: 'FYI, the donor issue is TBC. Keep it off the ads. Launch ASAP.', es: 'Para que sepan, el tema del donante está por confirmar. Que no salga en los anuncios. Lanzamiento lo antes posible.' },
  },
  'b2-08-contract': {
    name: 'El contrato de Restore',
    look: { shirt: '#f6f0e1', hair: '#2b2620', skin: '#f6f0e1' },
    doneLine: { text: 'A compatible donor voice is required.', es: 'Se requiere una voz donante compatible.' },
  },
  'b2-08-chloe': {
    name: 'Chloe Martin',
    look: { shirt: '#c0392b', hair: '#e0b25a', skin: '#f0cfb0', gender: 'female' },
    doneLine: { text: 'Our feedback is far better than we expected! Launch ASAP!', es: '¡Las opiniones son mucho mejores de lo que esperábamos! ¡Lanzamiento lo antes posible!' },
  },
  'b2-08-mensah': {
    name: 'Dr. Kwame Mensah',
    look: { shirt: '#2f4a6b', hair: '#1a1a1a', skin: '#6b4226', gender: 'male' },
    until: 'b2-08-boss',
    doneLine: { text: 'Far easier than you think… Easier for whom?', es: 'Mucho más fácil de lo que crees… ¿Más fácil para quién?' },
  },
  // B2-08 · bloque 3: Mensah vuelve a su escritorio al vencer a The Salesman (el cierre, tarea b2-08-close)
  'b2-08-mensah-desk': {
    name: 'Dr. Kwame Mensah',
    look: { shirt: '#2f4a6b', hair: '#1a1a1a', skin: '#6b4226', gender: 'male' },
    after: 'b2-08-boss',
    doneLine: { text: "I'm handing in my notice.", es: 'Presento mi renuncia.' },
  },
  'b2-08-podium': {
    name: 'El escenario del lanzamiento',
    look: { shirt: '#1f3a5f', hair: '#3fa9ff', skin: '#1f3a5f' },
    doneLine: { text: 'Vocalis Restore. Get your voice back.', es: 'Vocalis Restore. Recupera tu voz.' },
  },
  // ── B2-06 · The Lab, bloque 1 (Ventana 2062, la recepción y el archivo de Vocalis, data/b2Lab.ts). Nadie oye al protagonista ──
  'b2-06-motto': {
    name: 'El lema de la pared',
    look: { shirt: '#dfe6ee', hair: '#9aa5b4', skin: '#dfe6ee' },
    doneLine: { text: 'Restoring human abilities. Wellbeing for everyone.', es: 'Devolvemos las capacidades humanas. Bienestar para todos.' },
  },
  'b2-06-brochures': {
    name: 'Los folletos de Vocalis',
    look: { shirt: '#f4f7fa', hair: '#3fa9ff', skin: '#f4f7fa' },
    doneLine: { text: 'Restoration. Ability. Wellbeing.', es: 'Restauración. Capacidad. Bienestar.' },
  },
  'b2-06-clippings': {
    name: 'Los recortes de prensa',
    look: { shirt: '#efe6d2', hair: '#3a2e1e', skin: '#efe6d2' },
    doneLine: { text: 'The device is supposed to restore lost voices.', es: 'Se supone que el aparato devuelve las voces perdidas.' },
  },
  'b2-06-archive': {
    name: 'El archivo',
    look: { shirt: '#9aa3ad', hair: '#4a525e', skin: '#9aa3ad' },
    doneLine: { text: 'Trial 7 — results: restricted.', es: 'Prueba 7 — resultados: restringidos.' },
  },
  // B2-06 · bloque 2: la sala de datos y la sala de pruebas (aquí los científicos sí tienen cara)
  'b2-06-charts': {
    name: 'Las gráficas de las pruebas',
    look: { shirt: '#0e2a44', hair: '#3fa9ff', skin: '#0e2a44' },
    doneLine: { text: 'The success rate rose sharply from 12% to 40%, then levelled off.', es: 'La tasa de éxito subió bruscamente del 12 % al 40 %, y luego se estabilizó.' },
  },
  'b2-06-memo-npc': {
    name: 'El memo interno',
    look: { shirt: '#f4f7fa', hair: '#c0392b', skin: '#f4f7fa' },
    doneLine: { text: 'Last year we had our files stolen.', es: 'El año pasado nos robaron los archivos.' },
  },
  'b2-06-mensah': {
    name: 'Dr. Kwame Mensah',
    look: { shirt: '#f4f7fa', hair: '#1a1a1a', skin: '#6b4226', gender: 'male' },
    doneLine: { text: "We're supposed to help people…", es: 'Se supone que ayudamos a la gente…' },
  },
  'b2-06-sato': {
    name: 'Dr. Hana Sato',
    look: { shirt: '#f4f7fa', hair: '#1c1c24', skin: '#e8c4a0', gender: 'female' },
    doneLine: { text: 'The results are too good to stop now.', es: 'Los resultados son demasiado buenos para parar ahora.' },
  },
  // B2-06 · bloque 3: la pantalla final de la sala de pruebas, que se enciende al vencer a The Prototype (tarea b2-06-close)
  'b2-06-screen': {
    name: 'La pantalla final',
    look: { shirt: '#0e2a44', hair: '#e35d5d', skin: '#0e2a44' },
    after: 'b2-06-boss',
    doneLine: { text: 'Project Voice — Sources: Stones · Time · Echoes', es: 'Proyecto Voz — Fuentes: Stones · Time · Echoes' },
  },
  // ── B2-10 · The Card, bloque 1 (Ventana 2056, la escuela, data/b2Card.ts). Nadie oye al protagonista ──
  // G, muy viejo y con capucha: en la ventana hasta la pizarra; después en la banca del patio
  'b2-10-g-window': {
    name: 'El hombre de la capucha',
    look: { shirt: '#23252d', hair: '#9b9ea6', skin: '#363b46', gender: 'male' },
    until: 'b2-10-contrast',
    doneLine: { text: '(He keeps looking at the classroom. He doesn\'t hear you.)', es: '(Sigue mirando el salón. No te oye.)' },
  },
  'b2-10-window': {
    name: 'La ventana del salón',
    look: { shirt: '#9fd3f0', hair: '#e8e8e8', skin: '#9fd3f0' },
    doneLine: { text: 'Should we always speak up?', es: '¿Siempre deberíamos alzar la voz?' },
  },
  'b2-10-board': {
    name: 'La pizarra del salón',
    look: { shirt: '#24402f', hair: '#8a6a40', skin: '#24402f' },
    doneLine: { text: 'Despite being scared, she spoke.', es: 'A pesar de tener miedo, ella habló.' },
  },
  'b2-10-g-bench': {
    name: 'G',
    look: { shirt: '#23252d', hair: '#9b9ea6', skin: '#363b46', gender: 'male' },
    after: 'b2-10-contrast',
    until: 'b2-10-boss',
    doneLine: { text: '(He is writing slowly. He doesn\'t look up.)', es: '(Escribe despacio. No levanta la mirada.)' },
  },
  // B2-10 · bloque 3: G con el regalo, al vencer a Second Thoughts (el cierre, tarea b2-10-close)
  'b2-10-g-leaving': {
    name: 'G',
    look: { shirt: '#23252d', hair: '#9b9ea6', skin: '#363b46', gender: 'male' },
    after: 'b2-10-boss',
    doneLine: { text: '(He walks towards the old port.)', es: '(Camina hacia el puerto viejo.)' },
  },
  'b2-10-notebook': {
    name: 'El cuaderno de G',
    look: { shirt: '#3a2f25', hair: '#1d1d1d', skin: '#3a2f25' },
    after: 'b2-10-contrast',
    doneLine: { text: "It's worth trying one last time.", es: 'Vale la pena intentarlo una última vez.' },
  },
  // ── B2-14 · Use Your Voice, bloque 1 (el puerto al atardecer, data/b2UseYourVoice.ts). Guía: Leo ──
  'b2-14-leo': {
    name: 'Leo',
    look: { shirt: '#3b9d5d', hair: '#2d2d3a', skin: '#e0ac69', gender: 'male' },
    doneLine: { text: "I don't understand… but I'm not going anywhere.", es: 'No entiendo… pero no me voy a ningún lado.' },
  },
  'b2-14-maya': {
    name: 'Maya',
    look: { shirt: '#d4537e', hair: '#4a2c17', skin: '#c68642', gender: 'female' },
    doneLine: { text: "We're all here. Together.", es: 'Estamos todos aquí. Juntos.' },
  },
  'b2-14-special': {
    name: '',
    look: { shirt: '#5d8fd4', hair: '#1f1f1f', skin: '#e0ac69' },
    interest: true,
    doneLine: { text: "Whatever happens, I'm with you.", es: 'Pase lo que pase, estoy contigo.' },
  },
  // La figura con capucha (transparente, Explore.tsx); se convierte en G al caer la capucha
  'b2-14-figure': {
    name: 'A hooded figure',
    look: { shirt: '#23252d', hair: '#23252d', skin: '#363b46', gender: 'male' },
    until: 'b2-14-reveal',
    doneLine: { text: 'That night was mine.', es: 'Esa noche era mía.' },
  },
  'b2-14-g': {
    name: 'G (García)',
    look: { shirt: '#23252d', hair: '#c9ccd2', skin: '#d7a77a', gender: 'male' },
    after: 'b2-14-reveal',
    until: 'b2-14-echo3',
    doneLine: { text: "But tonight… you didn't stay silent.", es: 'Pero esta noche… no te quedaste en silencio.' },
  },
  // B2-14 · bloque 2: G en paz, al vencerlo (tarea b2-14-ending)
  'b2-14-g-peace': {
    name: 'G (García)',
    look: { shirt: '#23252d', hair: '#c9ccd2', skin: '#d7a77a', gender: 'male' },
    after: 'b2-14-boss',
    until: 'b2-14-ending',
    doneLine: { text: 'Be brave. Use your voice.', es: 'Sean valientes. Usen su voz.' },
  },
  // ── B2-13 · The Fire, bloque 1 (Ventana 2061, el pasillo del tercer piso, data/b2Fire.ts). Aquí sí te oyen ──
  'b2-13-student': {
    name: 'A student',
    look: { shirt: '#2e8b8b', hair: '#1d1d1d', skin: '#8d5a3b', gender: 'female' },
    until: 'b2-13-alarm',
    doneLine: { text: 'The class next door is about to finish.', es: 'La clase de al lado está a punto de terminar.' },
  },
  // Leo adulto: en sombra, de espaldas, con el nombre en estática (ficha 0.3)
  'b2-13-teacher': {
    name: 'The teacher',
    look: { shirt: '#1d2430', hair: '#0e1218', skin: '#2a313c', gender: 'male' },
    until: 'b2-13-boss',
    doneLine: { text: "(He is putting his books away. He doesn't turn around.)", es: '(Guarda sus libros. No se da la vuelta.)' },
  },
  // Bloque 3: la bombera sube por las escaleras traseras al terminar Call for Help (tarea b2-13-close)
  'b2-13-firefighter': {
    name: 'A firefighter',
    look: { shirt: '#b8860b', hair: '#1d1d1d', skin: '#c68e6a', gender: 'male' },
    after: 'b2-13-call',
    doneLine: { text: 'Everyone got out. Good job.', es: 'Todos salieron. Buen trabajo.' },
  },
  // Bloque 2: Leo adulto sale al pasillo al vencer a Panic (tarea b2-13-call). Sigue en sombra y con el nombre en estática
  'b2-13-leo': {
    name: 'The teacher',
    look: { shirt: '#1d2430', hair: '#0e1218', skin: '#2a313c', gender: 'male' },
    after: 'b2-13-boss',
    doneLine: { text: 'Is anybody there? Get out now!', es: '¿Hay alguien ahí? ¡Salgan ya!' },
  },
  // El protagonista adulto (mismo sprite, con lentes)
  'b2-13-adult': {
    name: 'Tu yo adulto',
    look: { shirt: '#4a5568', hair: '#2a1a12', skin: '#c68e6a', gender: 'male' },
    after: 'b2-13-arrival',
    doneLine: { text: '(Your older self is looking at the floor.)', es: '(Tu yo adulto mira el suelo.)' },
  },
  'b2-13-sign': {
    name: 'El cartel de evacuación',
    look: { shirt: '#c0392b', hair: '#f4f4f0', skin: '#c0392b' },
    after: 'b2-13-before',
    doneLine: { text: "In case of fire, you'd better use the back stairs.", es: 'En caso de incendio, más vale usar las escaleras traseras.' },
  },
  'b2-13-reflection': {
    name: 'Tu reflejo',
    look: { shirt: '#14263d', hair: '#3fa9ff', skin: '#14263d' },
    after: 'b2-13-hadbetter',
    doneLine: { text: "It's time you spoke up.", es: 'Ya es hora de que alces la voz.' },
  },
  // ── B2-12 · Countdown, bloque 1 (Ventana 2056, el cuarto de G, data/b2Countdown.ts). Nadie oye al protagonista. G no está ──
  'b2-12-wall': {
    name: 'La pared del plan',
    look: { shirt: '#f3ead2', hair: '#c0392b', skin: '#f3ead2' },
    doneLine: { text: 'By tomorrow morning, I will have arrived at his school.', es: 'Para mañana por la mañana, habré llegado a su escuela.' },
  },
  'b2-12-list': {
    name: 'La lista vieja de metas',
    look: { shirt: '#e9d48a', hair: '#1d1d1d', skin: '#e9d48a' },
    after: 'b2-12-plan',
    doneLine: { text: "By the time I'm 30, I will have become a teacher.", es: 'Para cuando tenga 30, me habré vuelto profesor.' },
  },
  'b2-12-desk': {
    name: 'El escritorio de G',
    look: { shirt: '#7a4e2a', hair: '#3fa9ff', skin: '#7a4e2a' },
    after: 'b2-12-goals',
    doneLine: { text: "Don't do it.", es: 'No lo hagas.' },
  },
  // B2-12 · bloque 2: G vuelve al terminar Unheard; su cuaderno queda abierto en el piso después de que habla solo
  'b2-12-g': {
    name: 'G',
    look: { shirt: '#23252d', hair: '#9b9ea6', skin: '#363b46', gender: 'male' },
    after: 'b2-12-unheard',
    until: 'b2-12-boss',
    doneLine: { text: '(He is sitting on the mattress, looking at the clock.)', es: '(Está sentado en el colchón, mirando el reloj.)' },
  },
  'b2-12-g-notebook': {
    name: 'El cuaderno de G',
    look: { shirt: '#3a2f25', hair: '#1d1d1d', skin: '#3a2f25' },
    after: 'b2-12-return',
    doneLine: { text: "Tomorrow I'll have my voice back. And he'll have lost his.", es: 'Mañana tendré mi voz de vuelta. Y él habrá perdido la suya.' },
  },
  // B2-12 · bloque 3: G guarda el reloj y la tarjeta, al vencer a The Countdown (el cierre, tarea b2-12-close)
  'b2-12-g-leaving': {
    name: 'G',
    look: { shirt: '#23252d', hair: '#9b9ea6', skin: '#363b46', gender: 'male' },
    after: 'b2-12-boss',
    doneLine: { text: '(The room is empty. Only the smell of coffee is left.)', es: '(El cuarto está vacío. Solo queda el olor a café.)' },
  },
  // ── B2-11 · Who Is G?, bloque 1 (el archivo del Herald y la sala común, data/b2WhoIsG.ts) ──
  // Manuel en el archivo (mismo look que en B2-02 y B2-05): tareas b2-11-arrival, b2-11-indirect y b2-11-factcheck
  'b2-11-manuel': {
    name: 'Manuel',
    look: { shirt: '#7a2f3a', hair: '#2a1a12', skin: '#b9805c', gender: 'male' },
    doneLine: { text: 'Do you know who G is? Not yet. But we will.', es: '¿Sabes quién es G? Todavía no. Pero lo sabremos.' },
  },
  // Marisol en la sala común: la noche de cine (tarea b2-11-movie)
  'b2-11-marisol': {
    name: 'Marisol',
    look: { shirt: '#b5653a', hair: '#5a3a22', skin: '#d7a77a', gender: 'female' },
    doneLine: { text: "More popcorn? It's well worth it.", es: '¿Más palomitas? Valen mucho la pena.' },
  },
  // Maya: lección de películas y series (tarea b2-11-film)
  'b2-11-maya': {
    name: 'Maya',
    look: { shirt: '#d4537e', hair: '#4a2c17', skin: '#c68642', gender: 'female' },
    doneLine: { text: "Don't give away the ending!", es: '¡No cuentes el final!' },
  },
  // La persona especial: lección de tiempos narrativos y el tablero de pistas (tareas b2-11-narrative y b2-11-board)
  'b2-11-special': {
    name: '',
    look: { shirt: '#5d8fd4', hair: '#1f1f1f', skin: '#e0ac69' },
    interest: true,
    doneLine: { text: "Let's piece it together.", es: 'Armémoslo pieza por pieza.' },
  },
  // Leo, callado frente a la pantalla (su confesión llega en el bloque 2)
  'b2-11-leo': {
    name: 'Leo',
    look: { shirt: '#3b9d5d', hair: '#2d2d3a', skin: '#e0ac69', gender: 'male' },
    doneLine: { text: "…I'm fine. Really.", es: '…Estoy bien. De verdad.' },
  },
  // Marisol después de vencer a The Spoiler: el pijama de cine y la reseña opcional (b2-11-pyjamas, b2-11-review) usan 'b2-11-marisol'
  // ── B2-09 · The Gallery, bloque 1 (el museo de arte, data/b2Gallery.ts) ──
  // La persona especial (guía): tareas b2-09-arrival, b2-09-strong, b2-09-order y b2-09-relative
  'b2-09-special': {
    name: '',
    until: 'b2-09-inscriptions',
    look: { shirt: '#5d8fd4', hair: '#1f1f1f', skin: '#e0ac69' },
    interest: true,
    doneLine: { text: "It's not very amazing. It's absolutely amazing!", es: 'No es muy increíble. ¡Es absolutamente increíble!' },
  },
  // Leo frente a las tablillas. Al leer la última (b2-09-inscriptions) se va a otra sala
  'b2-09-leo': {
    name: 'Leo',
    look: { shirt: '#3b9d5d', hair: '#2d2d3a', skin: '#e0ac69', gender: 'male' },
    until: 'b2-09-inscriptions',
    doneLine: { text: '…Sorry. I was miles away.', es: '…Perdón. Estaba en otro mundo.' },
  },
  // Arturo Silva, el curador: tareas b2-09-tour y b2-09-inscriptions
  'b2-09-arturo': {
    name: 'Arturo Silva',
    // Al terminar la librería se convierte en The Curator (enemigo b2-09-boss)
    until: 'b2-09-adverbs',
    look: { shirt: '#7a4fa3', hair: '#6b6b6b', skin: '#c68e63', gender: 'male' },
    doneLine: { text: 'The last tablet, which is the oldest, finally speaks.', es: 'La última tablilla, que es la más antigua, por fin habla.' },
  },
  // B2-09 · bloque 2: la persona especial en la sala de arte digital (b2-09-digital y b2-09-review)
  'b2-09-special-digital': {
    name: '',
    until: 'b2-09-boss',
    look: { shirt: '#5d8fd4', hair: '#1f1f1f', skin: '#e0ac69' },
    interest: true,
    after: 'b2-09-inscriptions',
    doneLine: { text: 'What I liked most was the ending. It really stood out.', es: 'Lo que más me gustó fue el final. De verdad se destacó.' },
  },
  // Ingrid Larsen, la librera del museo: b2-09-story y b2-09-adverbs
  'b2-09-ingrid': {
    name: 'Ingrid Larsen',
    look: { shirt: '#c0504d', hair: '#e8d27a', skin: '#f1d3bd', gender: 'female' },
    doneLine: { text: 'At long last, someone who reads to the end!', es: '¡Por fin, alguien que lee hasta el final!' },
  },
  // B2-09 · bloque 3 (al vencer a The Curator): Arturo otra vez él mismo (b2-09-arturo-sorry, b2-09-beret)
  'b2-09-arturo-back': {
    name: 'Arturo Silva',
    look: { shirt: '#7a4fa3', hair: '#6b6b6b', skin: '#c68e63', gender: 'male' },
    after: 'b2-09-boss',
    doneLine: { text: 'Art, which belongs to everyone, should be free.', es: 'El arte, que nos pertenece a todos, debería ser libre.' },
  },
  // Maya llega al museo: la charla de amistad (Explore.tsx, B2_09_FRIEND)
  'b2-09-maya': {
    name: 'Maya',
    look: { shirt: '#d4537e', hair: '#4a2c17', skin: '#c68642', gender: 'female' },
    after: 'b2-09-boss',
    doneLine: { text: 'I always look up to the quiet characters. They surprise you at the end.', es: 'Siempre admiro a los personajes callados. Te sorprenden al final.' },
  },
  // La persona especial en la exposición: el cierre (b2-09-close)
  'b2-09-special-close': {
    name: '',
    look: { shirt: '#5d8fd4', hair: '#1f1f1f', skin: '#e0ac69' },
    interest: true,
    after: 'b2-09-boss',
    doneLine: { text: 'Two voices together… We\'ll find out what it means.', es: 'Dos voces juntas… Ya descubriremos qué significa.' },
  },
  // ── B2-07 · The Old Building, bloque 1 (el barrio antiguo y el edificio, data/b2OldBuilding.ts) ──
  // Leo en la calle: tareas b2-07-arrival y b2-07-change. Entra al edificio cuando Sam lo abre
  'b2-07-leo': {
    name: 'Leo',
    look: { shirt: '#3b9d5d', hair: '#2d2d3a', skin: '#e0ac69', gender: 'male' },
    until: 'b2-07-explore',
    doneLine: { text: 'The area has changed so much. Talk to Rosa, she knows everyone.', es: 'El barrio ha cambiado muchísimo. Habla con Rosa, ella conoce a todo el mundo.' },
  },
  // Leo dentro del edificio, junto al cartel viejo: tareas b2-07-poster, b2-07-conditions y b2-07-get
  'b2-07-leo-in': {
    name: 'Leo',
    look: { shirt: '#3b9d5d', hair: '#2d2d3a', skin: '#e0ac69', gender: 'male' },
    after: 'b2-07-explore',
    until: 'b2-07-get',
    doneLine: { text: 'A night school… Unless we do something, it will be luxury flats.', es: 'Una escuela nocturna… Si no hacemos algo, serán apartamentos de lujo.' },
  },
  // B2-07 · bloque 2: Leo en el salón del ayuntamiento
  'b2-07-leo-hall': {
    name: 'Leo',
    look: { shirt: '#3b9d5d', hair: '#2d2d3a', skin: '#e0ac69', gender: 'male' },
    after: 'b2-07-get',
    until: 'b2-07-boss',
    doneLine: { text: "Councillor Petrova is chairing the meeting. Go on, it's your turn to speak.", es: 'La concejala Petrova preside la reunión. Anda, te toca hablar.' },
  },
  // Councillor Ana Petrova, concejala que preside la reunión vecinal (tarea b2-07-debate)
  'b2-07-chair': {
    name: 'Councillor Petrova',
    look: { shirt: '#2f4b7a', hair: '#8a5a2b', skin: '#f1d3bd', gender: 'female' },
    doneLine: { text: 'Two fire exits. It\'s in the minutes now.', es: 'Dos salidas de emergencia. Ya quedó en el acta.' },
  },
  // Oliver Grant, el constructor: en la reunión hasta que termina el debate; después se corrompe (The Developer)
  'b2-07-oliver': {
    name: 'Oliver Grant',
    look: { shirt: '#e0a92b', hair: '#3a3a3a', skin: '#e8b896', gender: 'male' },
    until: 'b2-07-debate',
    doneLine: { text: 'Luxury flats. That\'s the future of this street.', es: 'Apartamentos de lujo. Ese es el futuro de esta calle.' },
  },
  // B2-07 · bloque 3: Oliver Grant, otra vez él mismo, al vencer a The Developer (tarea b2-07-oliver-sorry)
  'b2-07-oliver-back': {
    name: 'Oliver Grant',
    look: { shirt: '#e0a92b', hair: '#3a3a3a', skin: '#e8b896', gender: 'male' },
    after: 'b2-07-boss',
    doneLine: { text: 'Front stairs and back stairs. I promise.', es: 'Escalera principal y escalera trasera. Lo prometo.' },
  },
  // Leo frente al edificio: el cierre de la misión (tarea b2-07-close)
  'b2-07-leo-close': {
    name: 'Leo',
    look: { shirt: '#3b9d5d', hair: '#2d2d3a', skin: '#e0ac69', gender: 'male' },
    after: 'b2-07-boss',
    doneLine: { text: 'Maybe I\'ll teach here one day…', es: 'Quizá algún día enseñe aquí…' },
  },
  // Rosa Benítez, vecina de toda la vida (tarea b2-07-rosa-talk)
  'b2-07-rosa': {
    name: 'Rosa Benítez',
    look: { shirt: '#b5523b', hair: '#d8d8d8', skin: '#c68e63', gender: 'female' },
    doneLine: { text: 'Sixty years on this street. And now I need a map to get around it!', es: 'Sesenta años en esta calle. ¡Y ahora necesito un mapa para moverme por ella!' },
  },
  // Sam Achebe, explorador urbano con permiso del ayuntamiento (tarea b2-07-explore)
  'b2-07-sam': {
    name: 'Sam Achebe',
    look: { shirt: '#e0892b', hair: '#1a1a1a', skin: '#6b4329', gender: 'male' },
    doneLine: { text: "Watch your step. The old stairs are weak.", es: 'Cuidado al pisar. La escalera vieja está débil.' },
  },
  // ── B2-05 · Voice Blackouts, bloque 1 (el puerto de noche y el Herald, data/b2VoiceBlackouts.ts) ──
  // Manuel en el puerto (mismo look que b2-02-manuel): tareas b2-05-arrival y b2-05-verbs-to, b2-05-verbs-ing
  'b2-05-manuel': {
    name: 'Manuel',
    look: { shirt: '#7a2f3a', hair: '#2a1a12', skin: '#b9805c', gender: 'male' },
    until: 'b2-05-verbs-ing',
    doneLine: { text: 'Write down exactly what they did with their words.', es: 'Anota exactamente qué hicieron con sus palabras.' },
  },
  // Manuel en su escritorio del Herald, después de la segunda lección (tarea b2-05-press)
  'b2-05-manuel-desk': {
    name: 'Manuel',
    look: { shirt: '#7a2f3a', hair: '#2a1a12', skin: '#b9805c', gender: 'male' },
    after: 'b2-05-verbs-ing',
    doneLine: { text: 'Facts first. Always.', es: 'Primero los hechos. Siempre.' },
  },
  // Tomás Quispe, pescador: perdió la voz diez minutos (tarea b2-05-tomas-talk)
  'b2-05-tomas': {
    name: 'Tomás Quispe',
    look: { shirt: '#2f5d8a', hair: '#9a9a9a', skin: '#a8714f', gender: 'male' },
    until: 'b2-05-apology',
    doneLine: { text: "I didn't make it up. You believe me, right?", es: 'No me lo inventé. Tú me crees, ¿verdad?' },
  },
  // Captain Ingrid Halvorsen, capitana del ferry nocturno (tarea b2-05-captain-talk)
  'b2-05-captain': {
    name: 'Captain Halvorsen',
    look: { shirt: '#1f2f4f', hair: '#e8d9a0', skin: '#f1d3bd', gender: 'female' },
    doneLine: { text: 'Keep away from the north pier. I mean it.', es: 'Manténganse lejos del muelle norte. Lo digo en serio.' },
  },
  // Zoe Park, bloguera de chismes: aparece en el paseo tras la segunda lección (tarea b2-05-zoe-talk)
  'b2-05-zoe': {
    name: 'Zoe Park',
    look: { shirt: '#e05fa0', hair: '#1a1a1a', skin: '#f0c8a0', gender: 'female' },
    after: 'b2-05-verbs-ing',
    // Bloque 2: al terminar Fact Check, Zoe se va y su blog se convierte en The Tabloid
    until: 'b2-05-factcheck',
    doneLine: { text: 'Like and subscribe! The ghost is real!', es: '¡Dale like y suscríbete! ¡El fantasma es real!' },
  },
  // B2-05 · bloque 3: Zoe, otra vez ella misma, al vencer a The Tabloid (tarea b2-05-apology)
  'b2-05-zoe-back': {
    name: 'Zoe Park',
    look: { shirt: '#e05fa0', hair: '#1a1a1a', skin: '#f0c8a0', gender: 'female' },
    after: 'b2-05-boss',
    doneLine: { text: "No more ghosts. Only facts. Well… mostly facts.", es: 'Se acabaron los fantasmas. Solo hechos. Bueno… casi siempre hechos.' },
  },
  // Tomás, en el paseo al vencer a The Tabloid: regala la chaqueta de pescador (tarea b2-05-jacket)
  'b2-05-tomas-back': {
    name: 'Tomás Quispe',
    look: { shirt: '#2f5d8a', hair: '#9a9a9a', skin: '#a8714f', gender: 'male' },
    after: 'b2-05-apology',
    doneLine: { text: 'The jacket looks good on you. Keep it dry!', es: 'La chaqueta te queda bien. ¡Mantenla seca!' },
  },
  // Manuel junto al muelle norte: el cierre de la misión (tarea b2-05-close)
  'b2-05-manuel-pier': {
    name: 'Manuel',
    look: { shirt: '#7a2f3a', hair: '#2a1a12', skin: '#b9805c', gender: 'male' },
    after: 'b2-05-boss',
    doneLine: { text: 'Find out who Vocalis is.', es: 'Averigua quién es Vocalis.' },
  },
  // ── B2-02 · The Herald, bloque 1 (la redacción, data/b2Herald.ts) ──
  // Manuel (guía): tareas b2-02-arrival, b2-02-ppc, b2-02-interview-prep, b2-02-meeting y b2-02-patterns
  'b2-02-manuel': {
    name: 'Manuel',
    look: { shirt: '#7a2f3a', hair: '#2a1a12', skin: '#b9805c', gender: 'male' },
    doneLine: { text: 'Deadlines are at six. Always.', es: 'El cierre es a las seis. Siempre.' },
  },
  // Amara Okafor, la editora jefe (la entrevista llega en el bloque 2)
  'b2-02-amara': {
    name: 'Amara Okafor',
    look: { shirt: '#c9a227', hair: '#151515', skin: '#6b4226', gender: 'female' },
    doneLine: { text: 'Welcome to the team. Make me proud.', es: '{h:Bienvenido|Bienvenida} al equipo. Hazme sentir orgullosa.' },
  },
  // Viktor Novak, el editor de mesa (tarea b2-02-factcheck). Al terminar Fact Check se corrompe: desaparece y sale The Deadline
  'b2-02-viktor': {
    name: 'Viktor Novak',
    until: 'b2-02-factcheck',
    look: { shirt: '#4a5568', hair: '#8a8a8a', skin: '#e8c4a0', gender: 'male' },
    doneLine: { text: "Not now. I've been fighting with this page all morning.", es: 'Ahora no. Llevo toda la mañana peleando con esta página.' },
  },
  // Viktor, ya normal (bloque 3): aparece al vencer a The Deadline (tarea b2-02-viktor-back)
  'b2-02-viktor-back': {
    name: 'Viktor Novak',
    look: { shirt: '#4a5568', hair: '#8a8a8a', skin: '#e8c4a0', gender: 'male' },
    after: 'b2-02-boss',
    doneLine: { text: "I've stopped working at night. Promise.", es: 'Dejé de trabajar de noche. Lo prometo.' },
  },
  // Priya Raman, la otra practicante (tarea b2-02-style)
  'b2-02-priya': {
    name: 'Priya',
    look: { shirt: '#2f8f8a', hair: '#1a1a1a', skin: '#a8714f', gender: 'female' },
    doneLine: { text: 'Style guide first, coffee second.', es: 'Primero la guía de estilo, después el café.' },
  },
  // ── B2-01 · Catching Up, bloque 1 (el paseo del puerto, data/b2CatchingUp.ts) ──
  // La persona especial (guía): tareas b2-01-breakfast, b2-01-catchup y b2-01-ppcont
  'b2-01-special': {
    name: '',
    look: { shirt: '#5d8fd4', hair: '#1f1f1f', skin: '#e0ac69' },
    interest: true,
    doneLine: { text: "See? Catching up isn't so hard.", es: '¿Ves? Ponerse al día no es tan difícil.' },
  },
  // Leo y Maya (mismo aspecto que en B1), en la mesa del café. Sin tarea en este bloque
  'b2-01-leo': {
    name: 'Leo',
    look: { shirt: '#3b9d5d', hair: '#2d2d3a', skin: '#e0ac69', gender: 'male' },
    doneLine: { text: "I'm fine, really. It's just the coffee.", es: 'Estoy bien, de verdad. Es solo el café.' },
  },
  'b2-01-maya': {
    name: 'Maya',
    look: { shirt: '#d4537e', hair: '#4a2c17', skin: '#c68642', gender: 'female' },
    doneLine: { text: "Your hot chocolate is getting cold!", es: '¡Tu chocolate se está enfriando!' },
  },
  // Marisol, Jeison y Nayi (mismo aspecto que en B1): charlas para ponerse al día
  'b2-01-marisol': {
    name: 'Marisol',
    look: { shirt: '#b5653a', hair: '#5a3a22', skin: '#d7a77a', gender: 'female' },
    doneLine: { text: "Come and see the garden when it's finished!", es: '¡Ven a ver el jardín cuando esté terminado!' },
  },
  'b2-01-moscu': {
    name: 'Moscú',
    look: { shirt: '#9a9a9a', hair: '#9a9a9a', skin: '#9a9a9a' },
    doneLine: { text: 'Meow.', es: 'Miau.' },
  },
  'b2-01-jeison': {
    name: 'Jeison',
    look: { shirt: '#3b9d5d', hair: '#2b2b33', skin: '#c68642', gender: 'male' },
    doneLine: { text: 'One more exam. Wish me luck!', es: 'Un examen más. ¡Deséame suerte!' },
  },
  'b2-01-nayi': {
    name: 'Nayi',
    look: { shirt: '#e0873a', hair: '#6b3a2a', skin: '#d9a37a', gender: 'female' },
    doneLine: { text: 'Lupe wants to keep running!', es: '¡Lupe quiere seguir corriendo!' },
  },
}

/** Datos inventados del papel de traslado: así no se pide información real del jugador */
export const TRANSFER = {
  address: '25 Park Street',
  phone: '555-0147',
  phoneWrong: '555-0174',
  phoneSpoken: 'five, five, five, oh, one, seven, four',
}

export function schoolEmail(name: string) {
  const user = name
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z]/g, '')
  return `${user || 'student'}@greenfield.edu`
}

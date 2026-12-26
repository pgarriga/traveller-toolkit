// Las 39 habilidades del manual (Core Rulebook, pp. 64-72), resumidas.
//
// Cada texto lleva sus tres idiomas juntos y no en translations.ts: es contenido,
// no interfaz, y así una habilidad se lee —y se corrige— entera en un sitio.
//
// Los resúmenes son propios, no citas. Los atributos sí son los del manual: los
// que usa en los ejemplos de cada habilidad y en "Chequeos de habilidad" (p. 59).
// Donde no da ninguno, `uses` va vacío y la vista dice que decide el Árbitro: no
// se inventa uno.

import type { Characteristic, Localized, Skill, SkillSpeciality, SkillUse } from "../types/skills";

const l = (es: string, en: string, ca: string): Localized => ({ es, en, ca });

const spec = (name: Localized, summary: Localized, ...chars: Characteristic[]): SkillSpeciality =>
  chars.length > 0 ? { name, summary, chars } : { name, summary };

const use = (chars: Characteristic[], es: string, en: string, ca: string): SkillUse =>
  ({ chars, text: l(es, en, ca) });

export const SKILLS: readonly Skill[] = [
  {
    id: "admin",
    name: l("Administración", "Admin", "Administració"),
    summary: l(
      "Papeleo y burocracia: inventarios, documentación de la nave y trato con funcionarios.",
      "Paperwork and bureaucracy: inventories, ship's documents and dealing with officials.",
      "Paperassa i burocràcia: inventaris, documentació de la nau i tracte amb funcionaris.",
    ),
    specialities: [],
    uses: [
      use(["EDU", "SOC"], "Evitar que revisen a fondo tus papeles o quitarte de encima a la policía", "Avoid close scrutiny of your papers or get the police off your back", "Evitar que et revisin a fons els papers o treure't la policia de sobre"),
    ],
  },
  {
    id: "animals",
    name: l("Animales", "Animals", "Animals"),
    summary: l("Cuidado, doma y monta de animales. Poco común en mundos industrializados.", "Caring for, taming and riding animals. Rare on industrialised worlds.", "Cura, doma i munta d'animals. Poc comuna en mons industrialitzats."),
    specialities: [
      spec(l("Entrenar", "Training", "Entrenar"), l("Domar y adiestrar animales.", "Taming and training animals.", "Domar i ensinistrar animals."), "INT"),
      spec(l("Montar", "Handling", "Muntar"), l("Tratar y montar animales adiestrados.", "Handling and riding trained animals.", "Tractar i muntar animals ensinistrats."), "DEX"),
      spec(l("Veterinaria", "Veterinary", "Veterinària"), l("Medicina para animales; se tira como Medicina.", "Medicine for animals; checked like Medic.", "Medicina per a animals; es tira com Medicina."), "EDU"),
    ],
    uses: [
      use(["INT"], "Domar una criatura", "Tame a creature", "Domar una criatura"),
      use(["DEX"], "Controlar la montura en plena batalla", "Control a mount in battle", "Controlar la muntura en plena batalla"),
      use(["EDU"], "Tratar a un animal herido o enfermo", "Treat a hurt or sick animal", "Tractar un animal ferit o malalt"),
    ],
  },
  {
    id: "gambler",
    name: l("Apostar", "Gambler", "Apostar"),
    summary: l("Juegos de azar, apuestas, estadística y probabilidad.", "Games of chance, betting, statistics and probability.", "Jocs d'atzar, apostes, estadística i probabilitat."),
    specialities: [],
    uses: [use(["INT"], "Jugar una partida de póquer o elegir a qué caballo apostar", "Play a hand of poker or pick the right horse", "Jugar una partida de pòquer o triar a quin cavall apostar")],
    note: l("Con nivel 1 o más da MD+1 a las tiradas de dinero de los Beneficios.", "At level 1 or more it gives DM+1 to cash Benefit rolls.", "Amb nivell 1 o més dona MD+1 a les tirades de diners dels Beneficis."),
  },
  {
    id: "gunCombat",
    name: l("Armas de fuego", "Gun Combat", "Armes de foc"),
    summary: l("Uso de armas a distancia personales.", "Using personal ranged weapons.", "Ús d'armes a distància personals."),
    specialities: [
      spec(l("Arcaica", "Archaic", "Arcaica"), l("Armas primitivas que no se arrojan: arcos, cerbatanas.", "Primitive weapons that are not thrown: bows, blowpipes.", "Armes primitives que no es llancen: arcs, sarbatanes."), "DEX"),
      spec(l("Energía", "Energy", "Energia"), l("Láseres, plasma y otras armas de energía.", "Lasers, plasma and other energy weapons.", "Làsers, plasma i altres armes d'energia."), "DEX"),
      spec(l("Balas", "Slug", "Bales"), l("Armas de proyectil sólido, del rifle al gauss.", "Solid projectile weapons, from rifles to gauss.", "Armes de projectil sòlid, del rifle al gauss."), "DEX"),
    ],
    uses: [
      use(["DEX"], "Disparar", "Shoot", "Disparar"),
      use(["EDU"], "Reparar un arma dañada", "Repair a damaged weapon", "Reparar una arma malmesa"),
      use(["INT"], "Deducir qué arma causó una herida", "Work out which weapon caused a wound", "Deduir quina arma va causar una ferida"),
    ],
  },
  {
    id: "heavyWeapons",
    name: l("Armas pesadas", "Heavy Weapons", "Armes pesants"),
    summary: l("Armas grandes y muy destructivas: lanzacohetes, artillería, plasma pesado.", "Big, highly destructive weapons: rocket launchers, artillery, heavy plasma.", "Armes grans i molt destructives: llançacoets, artilleria, plasma pesant."),
    specialities: [
      spec(l("Artillería", "Artillery", "Artilleria"), l("Cañones fijos, morteros y fuego indirecto.", "Fixed guns, mortars and indirect fire.", "Canons fixos, morters i foc indirecte."), "DEX", "INT"),
      spec(l("Personal", "Portable", "Personal"), l("Lanzamisiles, lanzallamas y cañones portátiles.", "Missile launchers, flamethrowers and portable cannon.", "Llançamíssils, llançaflames i canons portàtils.")),
      spec(l("Vehículos", "Vehicle", "Vehicles"), l("Armas montadas en vehículos o afustes.", "Weapons mounted on vehicles or carriages.", "Armes muntades en vehicles o afusts.")),
    ],
    uses: [
      use(["DEX"], "Disparar a un objetivo a la vista", "Fire at a visible target", "Disparar a un objectiu a la vista"),
      use(["INT"], "Disparar con fuego indirecto", "Fire indirectly", "Disparar amb foc indirecte"),
    ],
  },
  {
    id: "art",
    name: l("Arte", "Art", "Art"),
    summary: l("Creación artística y actuación en público.", "Creating art and performing in public.", "Creació artística i actuació en públic."),
    specialities: [
      spec(l("Escritura", "Write", "Escriptura"), l("Textos que interesan o inspiran.", "Writing that interests or inspires.", "Textos que interessen o inspiren."), "INT", "EDU"),
      spec(l("Holografía", "Holography", "Holografia"), l("Grabar y producir hologramas.", "Recording and producing holograms.", "Enregistrar i produir hologrames."), "DEX"),
      spec(l("Instrumento", "Instrument", "Instrument"), l("Tocar un instrumento concreto.", "Playing one particular instrument.", "Tocar un instrument concret."), "EDU"),
      spec(l("Interpretación", "Performer", "Interpretació"), l("Actuar, bailar o cantar.", "Acting, dancing or singing.", "Actuar, ballar o cantar."), "EDU", "INT"),
      spec(l("Medios visuales", "Visual Media", "Mitjans visuals"), l("Pintura y escultura.", "Painting and sculpture.", "Pintura i escultura."), "INT"),
    ],
    uses: [
      use(["EDU"], "Dar un concierto o actuar en una obra", "Give a concert or act in a play", "Fer un concert o actuar en una obra"),
      use(["INT"], "Esculpir a alguien o hacerte pasar por otra persona", "Sculpt someone or pass yourself off as someone else", "Esculpir algú o fer-te passar per una altra persona"),
      use(["INT", "EDU"], "Escribir un texto que movilice a la gente", "Write something that stirs people up", "Escriure un text que mobilitzi la gent"),
      use(["DEX"], "Grabar sin que nadie se dé cuenta", "Record without anyone noticing", "Enregistrar sense que ningú se n'adoni"),
    ],
  },
  {
    id: "gunner",
    name: l("Artillería", "Gunner", "Artilleria"),
    summary: l("Armas y pantallas de una nave en combate espacial.", "A ship's weapons and screens in space combat.", "Armes i pantalles d'una nau en combat espacial."),
    specialities: [
      spec(l("Capital", "Capital", "Capital"), l("Bahías de armas y monturas espinales.", "Weapon bays and spinal mounts.", "Badies d'armes i muntures espinals."), "INT"),
      spec(l("Ortillería", "Ortillery", "Ortilleria"), l("Bombardeo planetario y de blancos estacionarios.", "Bombarding planets and stationary targets.", "Bombardeig planetari i de blancs estacionaris."), "INT"),
      spec(l("Pantallas", "Screen", "Pantalles"), l("Pantallas de energía defensivas.", "Defensive energy screens.", "Pantalles d'energia defensives."), "DEX"),
      spec(l("Torreta", "Turret", "Torreta"), l("Armas montadas en torretas.", "Turret-mounted weapons.", "Armes muntades en torretes."), "DEX"),
    ],
    uses: [
      use(["DEX"], "Disparar una torreta o interceptar fuego con una pantalla", "Fire a turret or intercept fire with a screen", "Disparar una torreta o interceptar foc amb una pantalla"),
      use(["INT"], "Disparar un arma espinal o bombardear desde órbita", "Fire a spinal weapon or bombard from orbit", "Disparar una arma espinal o bombardejar des d'òrbita"),
    ],
  },
  {
    id: "astrogation",
    name: l("Astronavegación", "Astrogation", "Astronavegació"),
    summary: l("Trazar rumbos en el espacio y calcular saltos.", "Plotting courses in space and calculating jumps.", "Traçar rumbs a l'espai i calcular salts."),
    specialities: [],
    uses: [use(["EDU"], "Trazar un salto o un rumbo con efecto honda", "Plot a jump or a slingshot course", "Traçar un salt o un rumb amb efecte fona")],
    note: l("El chequeo de salto lleva un MD negativo igual a la distancia del salto.", "The jump check takes a negative DM equal to the jump distance.", "La tirada de salt porta un MD negatiu igual a la distància del salt."),
  },
  {
    id: "athletics",
    name: l("Atletismo", "Athletics", "Atletisme"),
    summary: l("Forma física. También es la habilidad para moverse con gravedad baja, nula o alta.", "Physical fitness. Also the skill for moving in low, zero or high gravity.", "Forma física. També és l'habilitat per moure's amb gravetat baixa, nul·la o alta."),
    specialities: [
      spec(l("Destreza", "Dexterity", "Destresa"), l("Escalar, saltar, esprintar, lanzar; volar si la especie tiene alas.", "Climbing, jumping, sprinting, throwing; flying for winged species.", "Escalar, saltar, esprintar, llançar; volar si l'espècie té ales."), "DEX"),
      spec(l("Resistencia", "Endurance", "Resistència"), l("Esfuerzos largos: correr o nadar grandes distancias.", "Sustained effort: long-distance running or swimming.", "Esforços llargs: córrer o nedar grans distàncies."), "END"),
      spec(l("Fuerza", "Strength", "Força"), l("Levantar pesos y proezas de fuerza.", "Lifting weights and feats of strength.", "Aixecar pesos i proeses de força."), "STR"),
    ],
    uses: [
      use(["DEX"], "Escalar, saltar o enderezarse si falla la gravedad", "Climb, jump or right yourself when gravity fails", "Escalar, saltar o redreçar-te si falla la gravetat"),
      use(["END"], "Correr o nadar una gran distancia", "Run or swim a long way", "Córrer o nedar una gran distància"),
      use(["STR"], "Echar un pulso o trabajar en alta gravedad", "Arm-wrestle or work in high gravity", "Fer un pols o treballar en alta gravetat"),
    ],
  },
  {
    id: "steward",
    name: l("Auxiliar", "Steward", "Auxiliar"),
    summary: l("Atender a nobles y pasajeros: protocolo, cocina, ropa y gestión básica.", "Looking after nobles and passengers: etiquette, cooking, clothing and basic management.", "Atendre nobles i passatgers: protocol, cuina, roba i gestió bàsica."),
    specialities: [],
    uses: [
      use(["EDU"], "Cocinar una buena comida", "Cook a fine meal", "Cuinar un bon àpat"),
      use(["SOC"], "Calmar a un pasajero importante", "Calm an important passenger", "Calmar un passatger important"),
    ],
    note: l("Imprescindible a bordo para vender pasajes de primera clase.", "Required on board to sell high passage.", "Imprescindible a bord per vendre passatges de primera classe."),
  },
  {
    id: "broker",
    name: l("Bróker", "Broker", "Bróker"),
    summary: l("Negociar compraventas y cerrar tratos justos.", "Negotiating trades and arranging fair deals.", "Negociar compravendes i tancar tractes justos."),
    specialities: [],
    uses: [
      use(["INT"], "Cerrar un trato", "Close a deal", "Tancar un tracte"),
      use(["SOC"], "Encontrar un comprador", "Find a buyer", "Trobar un comprador"),
    ],
  },
  {
    id: "streetwise",
    name: l("Callejear", "Streetwise", "Vida al carrer"),
    summary: l("Desenvolverse en la ciudad y sus bajos fondos: contactos, intermediarios y quién manda.", "Getting by in the city and its underworld: contacts, fixers and who is in charge.", "Moure's per la ciutat i els seus baixos fons: contactes, intermediaris i qui mana."),
    specialities: [],
    uses: [use(["INT"], "Encontrar mercancía ilegal o esquivar una búsqueda policial", "Find illegal goods or evade a police search", "Trobar mercaderia il·legal o esquivar una recerca policial")],
  },
  {
    id: "science",
    name: l("Ciencia", "Science", "Ciència"),
    summary: l("Conocimiento científico y su aplicación práctica.", "Scientific knowledge and its practical application.", "Coneixement científic i la seva aplicació pràctica."),
    specialities: [
      spec(l("Arqueología", "Archaeology", "Arqueologia"), l("Civilizaciones antiguas y excavación.", "Ancient civilisations and excavation.", "Civilitzacions antigues i excavació.")),
      spec(l("Astronomía", "Astronomy", "Astronomia"), l("Estrellas y fenómenos celestes.", "Stars and celestial phenomena.", "Estrelles i fenòmens celestes.")),
      spec(l("Biología", "Biology", "Biologia"), l("Organismos vivos.", "Living organisms.", "Organismes vius.")),
      spec(l("Cibernética", "Cybernetics", "Cibernètica"), l("Unión de vida natural y sintética.", "Blending natural and synthetic life.", "Unió de vida natural i sintètica.")),
      spec(l("Cosmología", "Cosmology", "Cosmologia"), l("El universo y su origen.", "The universe and its origin.", "L'univers i el seu origen.")),
      spec(l("Economía", "Economics", "Economia"), l("Comercio y mercados.", "Trade and markets.", "Comerç i mercats.")),
      spec(l("Filosofía", "Philosophy", "Filosofia"), l("Creencias y religiones.", "Beliefs and religions.", "Creences i religions.")),
      spec(l("Física", "Physics", "Física"), l("Fuerzas fundamentales.", "Fundamental forces.", "Forces fonamentals.")),
      spec(l("Genética", "Genetics", "Genètica"), l("Código e ingeniería genética.", "Genetic codes and engineering.", "Codi i enginyeria genètica.")),
      spec(l("Historia", "History", "Història"), l("El pasado, a través de documentos.", "The past, through its records.", "El passat, a través de documents.")),
      spec(l("Lingüística", "Linguistics", "Lingüística"), l("Los idiomas.", "Languages.", "Els idiomes.")),
      spec(l("Planetología", "Planetology", "Planetologia"), l("Formación y evolución de los planetas.", "How planets form and evolve.", "Formació i evolució dels planetes.")),
      spec(l("Psicología", "Psychology", "Psicologia"), l("Pensamiento y sociedad.", "Thought and society.", "Pensament i societat.")),
      spec(l("Psiónica", "Psionicology", "Psiònica"), l("Poderes y fenómenos psiónicos.", "Psionic powers and phenomena.", "Poders i fenòmens psiònics.")),
      spec(l("Química", "Chemistry", "Química"), l("La materia, del átomo a la macromolécula.", "Matter, from atoms to macromolecules.", "La matèria, de l'àtom a la macromolècula.")),
      spec(l("Robótica", "Robotics", "Robòtica"), l("Construcción y uso de robots.", "Building and using robots.", "Construcció i ús de robots.")),
      spec(l("Sofontología", "Sophontology", "Sofontologia"), l("Seres vivos inteligentes.", "Intelligent living creatures.", "Éssers vius intel·ligents.")),
      spec(l("Xenología", "Xenology", "Xenologia"), l("Formas de vida alienígenas.", "Alien life forms.", "Formes de vida alienígenes.")),
    ],
    uses: [
      use(["EDU"], "Recordar un dato conocido", "Recall a known fact", "Recordar una dada coneguda"),
      use(["INT"], "Investigar un problema", "Research a problem", "Investigar un problema"),
    ],
  },
  {
    id: "melee",
    name: l("Combate CaC", "Melee", "Combat cos a cos"),
    summary: l("Atacar cuerpo a cuerpo, con armas o sin ellas.", "Attacking hand to hand, armed or not.", "Atacar cos a cos, amb armes o sense."),
    specialities: [
      spec(l("Desarmado", "Unarmed", "Desarmat"), l("Golpes, lucha y armas improvisadas.", "Blows, wrestling and improvised weapons.", "Cops, lluita i armes improvisades.")),
      spec(l("Filo", "Blade", "Tall"), l("Espadas, cuchillos y otras hojas.", "Swords, knives and other blades.", "Espases, ganivets i altres fulles."), "STR", "DEX"),
      spec(l("Contundentes", "Bludgeon", "Contundents"), l("Mazas, garrotes y bastones.", "Maces, clubs and staves.", "Maces, garrots i bastons.")),
      spec(l("Naturales", "Natural", "Naturals"), l("Garras, dientes y otras armas del propio cuerpo.", "Claws, teeth and other weapons of the body itself.", "Urpes, dents i altres armes del propi cos.")),
    ],
    uses: [use(["STR", "DEX"], "Atacar con una espada", "Attack with a sword", "Atacar amb una espasa")],
  },
  {
    id: "drive",
    name: l("Conducir", "Drive", "Conduir"),
    summary: l("Manejar vehículos terrestres.", "Handling ground vehicles.", "Portar vehicles terrestres."),
    specialities: [
      spec(l("Aerodeslizador", "Hovercraft", "Aerolliscador"), l("Vehículos sobre colchón de aire.", "Vehicles riding on an air cushion.", "Vehicles sobre coixí d'aire."), "DEX"),
      spec(l("Andador", "Walker", "Caminador"), l("Vehículos con dos o más piernas.", "Vehicles with two or more legs.", "Vehicles amb dues cames o més."), "DEX"),
      spec(l("Oruga", "Track", "Eruga"), l("Tanques y vehículos de cadenas.", "Tanks and tracked vehicles.", "Tancs i vehicles de cadenes."), "DEX"),
      spec(l("Ruedas", "Wheel", "Rodes"), l("Coches y similares.", "Cars and the like.", "Cotxes i similars."), "DEX", "END"),
      spec(l("Topo", "Mole", "Talp"), l("Vehículos que perforan el terreno.", "Vehicles that burrow through the ground.", "Vehicles que perforen el terreny."), "DEX", "END"),
    ],
    uses: [
      use(["DEX"], "Maniobrar, esquivar un obstáculo o ganar una carrera corta", "Manoeuvre, dodge an obstacle or win a short race", "Maniobrar, esquivar un obstacle o guanyar una cursa curta"),
      use(["END"], "Aguantar una carrera larga o volver a la superficie con un topo", "Last through a long race or bring a mole back to the surface", "Aguantar una cursa llarga o tornar a la superfície amb un talp"),
    ],
  },
  {
    id: "diplomat",
    name: l("Diplomacia", "Diplomat", "Diplomàcia"),
    summary: l("Negociar acuerdos y tratar con la alta sociedad. Más formal que Persuadir.", "Negotiating agreements and dealing with high society. More formal than Persuade.", "Negociar acords i tractar amb l'alta societat. Més formal que Persuadir."),
    specialities: [],
    uses: [
      use(["SOC"], "Saludar a un alto noble como es debido", "Greet a high noble properly", "Saludar un alt noble com cal"),
      use(["EDU"], "Negociar un tratado", "Negotiate a treaty", "Negociar un tractat"),
      use(["INT"], "Comunicar una rendición formal", "Deliver a formal surrender", "Comunicar una rendició formal"),
    ],
  },
  {
    id: "electronics",
    name: l("Electrónica", "Electronics", "Electrònica"),
    summary: l("Operar ordenadores y sistemas de a bordo; con más nivel, repararlos y fabricarlos.", "Operating computers and shipboard systems; at higher levels, repairing and building them.", "Operar ordinadors i sistemes de bord; amb més nivell, reparar-los i fabricar-los."),
    specialities: [
      spec(l("Computadoras", "Computers", "Computadores"), l("Sistemas informáticos, búsquedas y hackeo.", "Computer systems, searches and hacking.", "Sistemes informàtics, cerques i hacking."), "INT", "EDU"),
      spec(l("Comunicaciones", "Comms", "Comunicacions"), l("Canales, señales, interferencias y protocolos.", "Channels, signals, jamming and protocols.", "Canals, senyals, interferències i protocols."), "EDU", "INT"),
      spec(l("Operaciones remotas", "Remote Ops", "Operacions remotes"), l("Drones, misiles y robots a distancia.", "Drones, missiles and robots by remote control.", "Drons, míssils i robots a distància."), "DEX"),
      spec(l("Sensores", "Sensors", "Sensors"), l("Usar sensores e interpretar sus datos.", "Using sensors and reading their data.", "Fer servir sensors i interpretar-ne les dades."), "INT", "EDU"),
    ],
    uses: [
      use(["INT", "EDU"], "Consultar datos públicos, activar un programa o hacer un barrido de sensores", "Look up public data, run a program or make a sensor sweep", "Consultar dades públiques, activar un programa o fer una escombrada de sensors"),
      use(["INT"], "Hackear, interferir una señal o analizar lecturas", "Hack, jam a signal or analyse readings", "Hackejar, interferir un senyal o analitzar lectures"),
      use(["EDU"], "Pedir permiso de aterrizaje", "Request landing permission", "Demanar permís d'aterratge"),
      use(["DEX"], "Manejar un dron", "Fly a drone", "Manejar un dron"),
    ],
  },
  {
    id: "explosives",
    name: l("Explosivos", "Explosives", "Explosius"),
    summary: l("Colocar cargas y montar o desactivar bombas.", "Setting charges and assembling or disarming bombs.", "Col·locar càrregues i muntar o desactivar bombes."),
    specialities: [],
    uses: [
      use(["EDU"], "Colocar una carga", "Place a charge", "Col·locar una càrrega"),
      use(["DEX"], "Desactivar una bomba", "Disarm a bomb", "Desactivar una bomba"),
    ],
    note: l("Fallar con Efecto −4 o peor puede hacer que el explosivo estalle antes de tiempo.", "Failing with Effect −4 or worse may set the explosive off early.", "Fallar amb Efecte −4 o pitjor pot fer que l'explosiu esclati abans d'hora."),
  },
  {
    id: "language",
    name: l("Idioma", "Language", "Idioma"),
    summary: l("Hablar, leer y escribir otros idiomas. El nativo no necesita la habilidad.", "Speaking, reading and writing other languages. Your native one needs no skill.", "Parlar, llegir i escriure altres idiomes. El natiu no necessita l'habilitat."),
    specialities: [
      spec(l("Galánglico", "Galanglic", "Galànglic"), l("Lengua comercial del Tercer Imperio.", "Trade language of the Third Imperium.", "Llengua comercial del Tercer Imperi.")),
      spec(l("Gvegh", "Gvegh", "Gvegh"), l("La de los vargr.", "Spoken by the Vargr.", "La dels vargr.")),
      spec(l("Oynprith", "Oynprith", "Oynprith"), l("Lengua ritual droyne.", "Droyne ritual language.", "Llengua ritual droyne.")),
      spec(l("Trokh", "Trokh", "Trokh"), l("La de los aslan.", "Spoken by the Aslan.", "La dels aslan.")),
      spec(l("Vilani", "Vilani", "Vilani"), l("La del Primer Imperio.", "Language of the First Imperium.", "La del Primer Imperi.")),
      spec(l("Zdetl", "Zdetl", "Zdetl"), l("La de los zhodani.", "Spoken by the Zhodani.", "La dels zhodani.")),
    ],
    uses: [use(["EDU"], "Pedir direcciones, conversar o entender un informe técnico", "Ask for directions, hold a conversation or follow a technical report", "Demanar indicacions, conversar o entendre un informe tècnic")],
    note: l("Las especialidades son ejemplos: hay una por cada idioma.", "The specialities are examples: there is one per language.", "Les especialitats són exemples: n'hi ha una per idioma."),
  },
  {
    id: "engineer",
    name: l("Ingeniería", "Engineer", "Enginyeria"),
    summary: l("Operar, mantener y reparar naves y vehículos avanzados.", "Operating, maintaining and repairing ships and advanced vehicles.", "Operar, mantenir i reparar naus i vehicles avançats."),
    specialities: [
      spec(l("Energía", "Power", "Energia"), l("La planta de energía.", "The power plant.", "La planta d'energia."), "INT"),
      spec(l("Motor-M", "M-drive", "Motor-M"), l("El motor de maniobra y la gravedad artificial.", "The manoeuvre drive and artificial gravity.", "El motor de maniobra i la gravetat artificial."), "INT"),
      spec(l("Motor-S", "J-drive", "Motor-S"), l("El motor de salto.", "The jump drive.", "El motor de salt."), "EDU"),
      spec(l("Soporte vital", "Life Support", "Suport vital"), l("Oxígeno, calefacción e iluminación.", "Oxygen, heating and lighting.", "Oxigen, calefacció i il·luminació."), "EDU"),
    ],
    uses: [
      use(["EDU"], "Saltar, reducir el soporte vital o reparar según el manual", "Jump, reduce life support or repair by the book", "Saltar, reduir el suport vital o reparar segons el manual"),
      use(["INT"], "Sobrecargar un motor, evaluar otra nave o improvisar un arreglo", "Overload a drive, assess another ship or improvise a repair", "Sobrecarregar un motor, avaluar una altra nau o improvisar una reparació"),
    ],
  },
  {
    id: "investigate",
    name: l("Investigación", "Investigate", "Investigació"),
    summary: l("Observación aguda, análisis detallado y examen forense.", "Keen observation, detailed analysis and forensics.", "Observació aguda, anàlisi detallada i examen forense."),
    specialities: [],
    uses: [use(["INT"], "Buscar pistas o localizar a alguien en las cámaras", "Search for clues or spot someone on the monitors", "Buscar pistes o localitzar algú a les càmeres")],
  },
  {
    id: "advocate",
    name: l("Legislación", "Advocate", "Legislació"),
    summary: l("Leyes, sobre todo interestelares, y también oratoria y debate.", "Law, above all interstellar law, plus oratory and debate.", "Lleis, sobretot interestel·lars, i també oratòria i debat."),
    specialities: [],
    uses: [
      use(["EDU", "SOC"], "Defender un caso ante un tribunal", "Argue a case in court", "Defensar un cas davant d'un tribunal"),
      use(["INT"], "Rebatir un argumento", "Counter an argument", "Rebatre un argument"),
    ],
  },
  {
    id: "leadership",
    name: l("Liderazgo", "Leadership", "Lideratge"),
    summary: l("Dirigir e inspirar a aliados; en combate permite una acción propia.", "Directing and inspiring allies; in combat it allows an action of its own.", "Dirigir i inspirar aliats; en combat permet una acció pròpia."),
    specialities: [],
    uses: [use(["SOC"], "Dar una orden o reagrupar tropas desmoralizadas", "Shout an order or rally shaken troops", "Donar una ordre o reagrupar tropes desmoralitzades")],
  },
  {
    id: "mechanic",
    name: l("Mecánica", "Mechanic", "Mecànica"),
    summary: l("Mantener y reparar casi cualquier equipo; no sirve para construirlo ni modificarlo.", "Maintaining and repairing most equipment; not for building or altering it.", "Mantenir i reparar gairebé qualsevol equip; no serveix per construir-lo ni modificar-lo."),
    specialities: [],
    uses: [use(["INT", "EDU"], "Reparar un sistema dañado en plena acción", "Repair a damaged system in the thick of the action", "Reparar un sistema malmès en plena acció")],
  },
  {
    id: "medic",
    name: l("Medicina", "Medic", "Medicina"),
    summary: l("Primeros auxilios, diagnóstico, cirugía y cuidados prolongados.", "First aid, diagnosis, surgery and long-term care.", "Primers auxilis, diagnòstic, cirurgia i cures prolongades."),
    specialities: [],
    uses: [use(["EDU"], "Dar primeros auxilios o tratar una enfermedad o un veneno", "Give first aid or treat a disease or poison", "Fer primers auxilis o tractar una malaltia o un verí")],
    note: l("Los primeros auxilios devuelven tantos puntos de atributo como el Efecto.", "First aid restores as many characteristic points as the Effect.", "Els primers auxilis retornen tants punts d'atribut com l'Efecte."),
  },
  {
    id: "seafarer",
    name: l("Navegar", "Seafarer", "Navegar"),
    summary: l("Embarcaciones y viajes por mar.", "Watercraft and sea travel.", "Embarcacions i viatges per mar."),
    specialities: [
      spec(l("Barcos", "Ocean Ships", "Vaixells"), l("Embarcaciones a motor.", "Motorised craft.", "Embarcacions a motor.")),
      spec(l("Personal", "Personal", "Personal"), l("Canoas y botes de remos.", "Canoes and rowing boats.", "Canoes i bots de rems."), "END"),
      spec(l("Submarino", "Submarine", "Submarí"), l("Vehículos bajo el agua.", "Underwater vehicles.", "Vehicles sota l'aigua.")),
      spec(l("Vela", "Sail", "Vela"), l("Embarcaciones movidas por el viento.", "Wind-driven craft.", "Embarcacions mogudes pel vent.")),
    ],
    uses: [use(["END"], "Dominar una canoa en plena tormenta", "Keep a canoe under control in a storm", "Dominar una canoa en plena tempesta")],
  },
  {
    id: "navigation",
    name: l("Orientación", "Navigation", "Orientació"),
    summary: l("Trazar rutas y encontrar el camino en la superficie de un planeta.", "Plotting routes and finding your way on a planet's surface.", "Traçar rutes i trobar el camí a la superfície d'un planeta."),
    specialities: [],
    uses: [
      use(["INT", "EDU"], "Trazar una ruta con ayuda de un satélite", "Plot a route with a satellite's help", "Traçar una ruta amb l'ajuda d'un satèl·lit"),
      use(["INT"], "No perderse en la jungla", "Avoid getting lost in the jungle", "No perdre's a la jungla"),
    ],
  },
  {
    id: "persuade",
    name: l("Persuadir", "Persuade", "Persuadir"),
    summary: l("Labia, regateo, halagos y faroles; también soborno e intimidación.", "Fast talk, haggling, flattery and bluff; also bribery and intimidation.", "Labia, regateig, afalacs i catxes; també suborn i intimidació."),
    specialities: [],
    uses: [
      use(["INT", "SOC"], "Regatear o convencer a un guardia", "Haggle or talk your way past a guard", "Regatejar o convèncer un guàrdia"),
      use(["STR", "SOC"], "Intimidar a alguien", "Intimidate someone", "Intimidar algú"),
      use(["SOC"], "Pedir la mano de alguien muy por encima de ti", "Propose to someone far above your station", "Demanar la mà d'algú molt per sobre teu"),
    ],
  },
  {
    id: "pilot",
    name: l("Pilotar", "Pilot", "Pilotar"),
    summary: l("Pilotar naves espaciales.", "Flying spacecraft.", "Pilotar naus espacials."),
    specialities: [
      spec(l("Astronave", "Spacecraft", "Astronau"), l("Naves de 100 a 5000 toneladas.", "Ships of 100 to 5,000 tons.", "Naus de 100 a 5000 tones.")),
      spec(l("Lanzadera", "Small Craft", "Llançadora"), l("Naves de menos de 100 toneladas.", "Craft under 100 tons.", "Naus de menys de 100 tones.")),
      spec(l("Naves capitales", "Capital Ships", "Naus capitals"), l("Naves de más de 5000 toneladas.", "Ships over 5,000 tons.", "Naus de més de 5000 tones.")),
    ],
    uses: [],
  },
  {
    id: "jackOfAllTrades",
    name: l("Polivalencia", "Jack-of-all-Trades", "Polivalència"),
    summary: l("No se tira: reduce en 1 por nivel el MD−3 de usar una habilidad que no tienes.", "Never rolled: each level takes 1 off the DM−3 for using a skill you lack.", "No es tira: redueix en 1 per nivell el MD−3 de fer servir una habilitat que no tens."),
    specialities: [],
    uses: [],
    note: l("Con nivel 3 se anula la penalización. Los niveles 0 y 4 o más no aportan nada.", "Level 3 cancels the penalty. Levels 0 and 4 or more add nothing.", "Amb nivell 3 s'anul·la la penalització. Els nivells 0 i 4 o més no aporten res."),
  },
  {
    id: "profession",
    name: l("Profesión", "Profession", "Professió"),
    summary: l("Un oficio con el que producir bienes o servicios y ganarse la vida.", "A trade that produces goods or services and earns a living.", "Un ofici amb què produir béns o serveis i guanyar-se la vida."),
    specialities: [
      spec(l("Construcción", "Construction", "Construcció"), l("Hábitats orbitales y megaestructuras.", "Orbital habitats and megastructures.", "Hàbitats orbitals i megaestructures.")),
      spec(l("Hidroponía", "Hydroponics", "Hidroponia"), l("Cultivo en entornos hostiles.", "Growing crops in hostile environments.", "Cultiu en entorns hostils.")),
      spec(l("Ingeniería civil", "Civil Engineering", "Enginyeria civil"), l("Diseño de estructuras y edificios.", "Designing structures and buildings.", "Disseny d'estructures i edificis.")),
      spec(l("Minería de asteroides", "Belter", "Mineria d'asteroides"), l("Extraer minerales de asteroides.", "Mining asteroids for minerals.", "Extreure minerals d'asteroides.")),
      spec(l("Polímeros", "Polymers", "Polímers"), l("Diseño y uso de polímeros.", "Designing and using polymers.", "Disseny i ús de polímers.")),
      spec(l("Productos biológicos", "Biologicals", "Productes biològics"), l("Organismos artificiales.", "Artificial organisms.", "Organismes artificials.")),
    ],
    uses: [],
    note: l(
      "Trabajar da Cr 250 × Efecto al mes. Cada especialidad se aprende por separado: tener una no da las demás a nivel 0. La lista son ejemplos.",
      "Working earns Cr 250 × Effect per month. Each speciality is learned separately: having one does not give the rest at level 0. The list is examples.",
      "Treballar dona Cr 250 × Efecte al mes. Cada especialitat s'aprèn per separat: tenir-ne una no dona les altres a nivell 0. La llista són exemples.",
    ),
  },
  {
    id: "recon",
    name: l("Reconocimiento", "Recon", "Reconeixement"),
    summary: l("Detectar peligros, objetos extraños y gente fuera de lugar.", "Spotting threats, odd objects and people out of place.", "Detectar perills, objectes estranys i gent fora de lloc."),
    specialities: [],
    uses: [use(["INT"], "Aprenderse la rutina de los guardias o ver al francotirador a tiempo", "Learn the guards' routine or spot the sniper in time", "Aprendre's la rutina dels guàrdies o veure el franctirador a temps")],
  },
  {
    id: "stealth",
    name: l("Sigilo", "Stealth", "Sigil"),
    summary: l("Pasar sin que te vean ni te oigan. Suele oponerse a Reconocimiento (INT).", "Going unseen and unheard. Usually opposed by Recon (INT).", "Passar sense que et vegin ni et sentin. Sol oposar-se a Reconeixement (INT)."),
    specialities: [],
    uses: [
      use(["DEX"], "Colarse tras un guardia o evitar una patrulla", "Sneak behind a guard or avoid a patrol", "Esmunyir-se darrere d'un guàrdia o evitar una patrulla"),
      use(["END"], "Quedarse inmóvil mucho rato", "Stay still for a long time", "Quedar-se immòbil molta estona"),
    ],
  },
  {
    id: "carouse",
    name: l("Socializar", "Carouse", "Socialitzar"),
    summary: l("Alternar, divertirse y hacer que los demás lo pasen bien.", "Mixing with people, having fun and making sure others do too.", "Fer vida social, divertir-se i fer que els altres s'ho passin bé."),
    specialities: [],
    uses: [
      use(["SOC"], "Recoger rumores en una fiesta o menospreciar a alguien", "Pick up rumours at a party or snub someone", "Recollir rumors en una festa o menysprear algú"),
      use(["END"], "Aguantar bebiendo más que otro", "Out-drink someone", "Aguantar bevent més que un altre"),
      use(["INT"], "Notar quién está fuera de lugar", "Notice who is out of place", "Notar qui és fora de lloc"),
    ],
    note: l("Para moverse por una fiesta sin más, el manual la tira sola, sin atributo.", "Simply mingling at a party is checked with the skill alone, no characteristic.", "Per moure's per una festa sense més, el manual la tira sola, sense atribut."),
  },
  {
    id: "deception",
    name: l("Subterfugio", "Deception", "Subterfugi"),
    summary: l("Mentir, disfrazarse, estafar y hacer trucos de manos.", "Lying, disguise, cons and sleight of hand.", "Mentir, disfressar-se, estafar i fer trucs de mans."),
    specialities: [],
    uses: [
      use(["INT"], "Colar una mentira o hacerte pasar por otro", "Sell a lie or pass as someone else", "Colar una mentida o fer-te passar per un altre"),
      use(["DEX"], "Escamotear un objeto pequeño", "Palm a small object", "Escamotejar un objecte petit"),
    ],
  },
  {
    id: "survival",
    name: l("Supervivencia", "Survival", "Supervivència"),
    summary: l("Vivir en la naturaleza: refugio, caza y plantas y animales conocidos.", "Living in the wild: shelter, hunting and familiar plants and animals.", "Viure a la natura: refugi, caça i plantes i animals coneguts."),
    specialities: [],
    uses: [
      use(["EDU"], "Reunir provisiones para una semana", "Gather supplies for a week", "Reunir provisions per a una setmana"),
      use(["INT", "EDU"], "Reconocer una planta venenosa", "Recognise a poisonous plant", "Reconèixer una planta verinosa"),
    ],
  },
  {
    id: "tactics",
    name: l("Táctica", "Tactics", "Tàctica"),
    summary: l("Planificar y decidir, del tablero de juego a la batalla de flotas.", "Planning and decision-making, from board games to fleet battles.", "Planificar i decidir, del tauler de joc a la batalla de flotes."),
    specialities: [
      spec(l("Militar", "Military", "Militar"), l("Infantería y vehículos terrestres.", "Infantry and ground vehicles.", "Infanteria i vehicles terrestres."), "INT"),
      spec(l("Naval", "Naval", "Naval"), l("Naves y flotas espaciales.", "Spaceships and fleets.", "Naus i flotes espacials.")),
    ],
    uses: [use(["INT"], "Preparar el ataque a una base", "Plan an attack on a base", "Preparar l'atac a una base")],
  },
  {
    id: "vaccSuit",
    name: l("Trajes", "Vacc Suit", "Vestits"),
    summary: l("Usar trajes espaciales, ambientales y armaduras de batalla. Casi nunca hace falta tirar.", "Using space suits, environmental suits and battle dress. Checks are rarely needed.", "Fer servir vestits espacials, ambientals i armadures de batalla. Gairebé mai cal tirar."),
    specialities: [],
    uses: [use(["EDU"], "Comprobar los sistemas de una armadura de batalla", "Run a systems check on battle dress", "Comprovar els sistemes d'una armadura de batalla")],
    note: l("Por cada nivel que te falte para el traje que llevas, MD−1 a todos los chequeos de habilidad.", "For every level you lack for the suit you wear, DM−1 to all skill checks.", "Per cada nivell que et falti per al vestit que portes, MD−1 a totes les tirades d'habilitat."),
  },
  {
    id: "flyer",
    name: l("Volar", "Flyer", "Volar"),
    summary: l("Vehículos que vuelan dentro de la atmósfera; si llegan a órbita, es Pilotar.", "Vehicles that fly within an atmosphere; if they reach orbit, it is Pilot.", "Vehicles que volen dins l'atmosfera; si arriben a òrbita, és Pilotar."),
    specialities: [
      spec(l("Alas", "Wing", "Ales"), l("Reactores y aeroplanos.", "Jets and aeroplanes.", "Reactors i aeroplans.")),
      spec(l("Dirigible", "Airship", "Dirigible"), l("Vehículos más ligeros que el aire.", "Lighter-than-air craft.", "Vehicles més lleugers que l'aire.")),
      spec(l("Gravitacional", "Grav", "Gravitacional"), l("Repulsores y cinturones de gravedad.", "Air/rafts and grav belts.", "Repulsors i cinturons de gravetat.")),
      spec(l("Ornitóptero", "Ornithopter", "Ornitòpter"), l("Vehículos que baten las alas.", "Craft with flapping wings.", "Vehicles que baten les ales.")),
      spec(l("Rotor", "Rotor", "Rotor"), l("Helicópteros, convertiplanos y aerodinos.", "Helicopters, tilt-rotors and aerodynes.", "Helicòpters, convertiplans i aerodines.")),
    ],
    uses: [use(["DEX"], "Aterrizar a salvo o ganar una carrera", "Land safely or win a race", "Aterrar sa i estalvi o guanyar una cursa")],
  },
];

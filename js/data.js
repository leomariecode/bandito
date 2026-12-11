/* Données : vocabulaire de base, verbes, rappels de conjugaison.
   Pour ajouter une fiche photo : ajouter des entrées dans VOCAB avec un nouvel id et un nom de liste.
   cat = nature du mot (verb, noun, adj, other, expr) : sert à proposer des QCM de même nature. */

const VOCAB = [
  // ---- Espagnol 1 (fiche recto) ----
  { id: 'e1-01', cat: 'expr', list: 'Espagnol 1', es: 'vale', fr: "d'accord", frAlt: 'ok / ça marche' },
  { id: 'e1-02', cat: 'verb', list: 'Espagnol 1', es: 'entender', fr: 'comprendre', esAlt: 'comprender', note: 'Verbe à diphtongue : entiendo, entiendes…' },
  { id: 'e1-03', cat: 'other', list: 'Espagnol 1', es: 'porque', fr: 'parce que', frAlt: 'car', note: 'En un mot. « ¿Por qué? » (deux mots, accent) = pourquoi ?' },
  { id: 'e1-04', cat: 'verb', list: 'Espagnol 1', es: 'recordar', fr: 'se souvenir', frAlt: 'se rappeler / rappeler / souvenir', esAlt: 'acordarse', note: 'Verbe à diphtongue : recuerdo, recuerdas…' },
  { id: 'e1-05', cat: 'expr', list: 'Espagnol 1', es: '¿Qué significa?', fr: 'Que veut dire… ?', frAlt: "qu'est-ce que ça veut dire / que veut dire / que signifie / ça veut dire quoi / qu'est-ce que ça signifie", esAlt: 'qué quiere decir' },
  { id: 'e1-06', cat: 'adj', list: 'Espagnol 1', es: 'desarrollado/a', fr: 'développé(e)', note: 'Participe passé de « desarrollar » (développer).' },
  { id: 'e1-07', cat: 'verb', list: 'Espagnol 1', es: 'desarrollar', fr: 'développer' },
  { id: 'e1-08', cat: 'noun', list: 'Espagnol 1', es: 'el pueblo', fr: 'le peuple / le village' },
  { id: 'e1-09', cat: 'adj', list: 'Espagnol 1', es: 'abierto/a', fr: 'ouvert(e)', note: 'Participe passé irrégulier de « abrir ».' },
  { id: 'e1-10', cat: 'verb', list: 'Espagnol 1', es: 'abrir', fr: 'ouvrir' },
  { id: 'e1-11', cat: 'noun', list: 'Espagnol 1', es: 'los isleños', fr: "les habitants de l'île / les insulaires", frAlt: "habitant de l'île / insulaire / habitants de l'ile / habitant de l'ile", esAlt: 'isleño', note: 'De « la isla » (l\'île).' },
  { id: 'e1-12', cat: 'noun', list: 'Espagnol 1', es: 'la gente', fr: 'les gens', note: 'Toujours au singulier en espagnol : la gente es simpática.' },
  { id: 'e1-13', cat: 'other', list: 'Espagnol 1', es: 'donde', fr: 'où', note: 'Avec accent dans une question : ¿Dónde estás?' },
  { id: 'e1-14', cat: 'noun', list: 'Espagnol 1', es: 'la fe', fr: 'la foi' },
  { id: 'e1-15', cat: 'other', list: 'Espagnol 1', es: 'aquí', fr: 'ici' },
  { id: 'e1-16', cat: 'verb', list: 'Espagnol 1', es: 'querer', fr: 'vouloir / aimer', note: 'Te quiero = je t\'aime. Quiero un café = je veux un café.' },
  { id: 'e1-17', cat: 'noun', list: 'Espagnol 1', es: 'la bandera', fr: 'le drapeau' },
  { id: 'e1-18', cat: 'adj', list: 'Espagnol 1', es: 'rojo/a', fr: 'rouge' },
  { id: 'e1-19', cat: 'adj', list: 'Espagnol 1', es: 'azul', fr: 'bleu' },
  { id: 'e1-20', cat: 'adj', list: 'Espagnol 1', es: 'blanco/a', fr: 'blanc', frAlt: 'blanche' },
  { id: 'e1-21', cat: 'noun', list: 'Espagnol 1', es: 'el faro', fr: 'le phare' },
  { id: 'e1-22', cat: 'noun', list: 'Espagnol 1', es: 'la cruz', fr: 'la croix' },
  { id: 'e1-23', cat: 'expr', list: 'Espagnol 1', es: 'debido a', fr: 'en raison de', frAlt: 'à cause de / dû à', esAlt: 'debido' },
  { id: 'e1-24', cat: 'noun', list: 'Espagnol 1', es: 'el abuelo', fr: 'le grand-père', frAlt: 'grand père / papi / papy' },
  { id: 'e1-25', cat: 'noun', list: 'Espagnol 1', es: 'la abuela', fr: 'la grand-mère', frAlt: 'grand mère / mamie / mamy' },
  { id: 'e1-26', cat: 'other', list: 'Espagnol 1', es: 'todos', fr: 'tous', frAlt: 'tout le monde' },
  { id: 'e1-27', cat: 'other', list: 'Espagnol 1', es: 'hoy', fr: "aujourd'hui" },
  { id: 'e1-28', cat: 'expr', list: 'Espagnol 1', es: 'no sé', fr: 'je ne sais pas', frAlt: 'je sais pas', note: '« sé » vient de « saber » (savoir).' },
  { id: 'e1-29', cat: 'noun', list: 'Espagnol 1', es: 'las flores', fr: 'les fleurs', esAlt: 'flor', frAlt: 'fleur', note: 'Singulier : la flor.' },
  // ---- Espagnol 1 (fiche verso) ----
  { id: 'e1-30', cat: 'noun', list: 'Espagnol 1', es: 'el globo', fr: 'le ballon', note: 'Ballon de baudruche / montgolfière. Aussi : le globe.' },
  { id: 'e1-31', cat: 'adj', list: 'Espagnol 1', es: 'amarillo/a', fr: 'jaune' },
  { id: 'e1-32', cat: 'noun', list: 'Espagnol 1', es: 'un coche', fr: 'une voiture', note: 'Masculin en espagnol.' },
  { id: 'e1-33', cat: 'noun', list: 'Espagnol 1', es: 'un zapato', fr: 'une chaussure', note: 'Masculin en espagnol.' },
  { id: 'e1-34', cat: 'noun', list: 'Espagnol 1', es: 'un cuaderno', fr: 'un cahier' },
  { id: 'e1-35', cat: 'noun', list: 'Espagnol 1', es: 'una hoja', fr: 'une feuille' },
  { id: 'e1-36', cat: 'noun', list: 'Espagnol 1', es: 'un pez', fr: 'un poisson', note: 'Le poisson vivant. Dans l\'assiette : el pescado.' },
  { id: 'e1-37', cat: 'noun', list: 'Espagnol 1', es: 'un calcetín', fr: 'une chaussette', note: 'Masculin en espagnol.' },
  { id: 'e1-38', cat: 'noun', list: 'Espagnol 1', es: 'una chaqueta', fr: 'une veste' },
  { id: 'e1-39', cat: 'other', list: 'Espagnol 1', es: 'ninguno/a', fr: 'aucun', frAlt: 'aucune' },
  { id: 'e1-40', cat: 'adj', list: 'Espagnol 1', es: 'caro/a', fr: 'cher', frAlt: 'chère' },
  { id: 'e1-41', cat: 'adj', list: 'Espagnol 1', es: 'cómodo/a', fr: 'confortable' },
  { id: 'e1-42', cat: 'adj', list: 'Espagnol 1', es: 'barato/a', fr: 'bon marché / pas cher', frAlt: 'moins cher' },
];

const PERSONS = ['yo', 'tú', 'él / ella / usted', 'nosotros/as', 'vosotros/as', 'ellos / ellas / ustedes'];
const PERSONS_FR = ['je', 'tu', 'il / elle / vous (poli)', 'nous', 'vous (pluriel)', 'ils / elles / vous (poli, pluriel)'];

const TENSES = {
  presente: { key: 'presente', name: 'Présent', es: 'presente de indicativo', ico: '●' },
  indefinido: { key: 'indefinido', name: 'Passé simple', es: 'pretérito indefinido', ico: '◀' },
  imperfecto: { key: 'imperfecto', name: 'Imparfait', es: 'pretérito imperfecto', ico: '◁' },
  perfecto: { key: 'perfecto', name: 'Passé composé', es: 'pretérito perfecto', ico: '↶' },
  futuro: { key: 'futuro', name: 'Futur simple', es: 'futuro simple', ico: '▶' },
  condicional: { key: 'condicional', name: 'Conditionnel', es: 'condicional simple', ico: '▷' },
  subjuntivo: { key: 'subjuntivo', name: 'Subjonctif présent', es: 'presente de subjuntivo', ico: '◇' },
};

const ENDINGS = {
  presente: {
    ar: ['o', 'as', 'a', 'amos', 'áis', 'an'],
    er: ['o', 'es', 'e', 'emos', 'éis', 'en'],
    ir: ['o', 'es', 'e', 'imos', 'ís', 'en'],
  },
  indefinido: {
    ar: ['é', 'aste', 'ó', 'amos', 'asteis', 'aron'],
    er: ['í', 'iste', 'ió', 'imos', 'isteis', 'ieron'],
    ir: ['í', 'iste', 'ió', 'imos', 'isteis', 'ieron'],
  },
  imperfecto: {
    ar: ['aba', 'abas', 'aba', 'ábamos', 'abais', 'aban'],
    er: ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'],
    ir: ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'],
  },
  subjuntivo: {
    ar: ['e', 'es', 'e', 'emos', 'éis', 'en'],
    er: ['a', 'as', 'a', 'amos', 'áis', 'an'],
    ir: ['a', 'as', 'a', 'amos', 'áis', 'an'],
  },
  futuro: ['é', 'ás', 'á', 'emos', 'éis', 'án'], // ajoutées à l'infinitif entier
  condicional: ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'], // même radical que le futur
};
const HABER = ['he', 'has', 'ha', 'hemos', 'habéis', 'han']; // auxiliaire du passé composé

/* Verbes. Pour chaque temps, une forme explicite (tableau de 6) = irrégulier dans ce temps.
   futuro : radical irrégulier (chaîne), utilisé aussi par le conditionnel : 'tendr' -> tendré, tendría.
   pp : participe passé irrégulier (passé composé). Un verbe irrégulier au présent doit avoir son subjuntivo.
   Les verbes en -car / -gar / -zar changent d'orthographe devant e (busqué, llegue, empiece) : c'est calculé. */
const VERBS = [
  // Réguliers -ar
  { inf: 'hablar', fr: 'parler' },
  { inf: 'trabajar', fr: 'travailler' },
  { inf: 'estudiar', fr: 'étudier' },
  { inf: 'comprar', fr: 'acheter' },
  { inf: 'escuchar', fr: 'écouter' },
  { inf: 'mirar', fr: 'regarder' },
  { inf: 'cantar', fr: 'chanter' },
  { inf: 'viajar', fr: 'voyager' },
  { inf: 'desarrollar', fr: 'développer' },
  { inf: 'tomar', fr: 'prendre' },
  { inf: 'llamar', fr: 'appeler' },
  { inf: 'necesitar', fr: 'avoir besoin de' },
  { inf: 'esperar', fr: 'attendre / espérer' },
  { inf: 'llevar', fr: 'porter / emmener' },
  { inf: 'ayudar', fr: 'aider' },
  { inf: 'buscar', fr: 'chercher' },
  { inf: 'llegar', fr: 'arriver' },
  { inf: 'pagar', fr: 'payer' },
  // Réguliers -er
  { inf: 'comer', fr: 'manger' },
  { inf: 'beber', fr: 'boire' },
  { inf: 'aprender', fr: 'apprendre' },
  { inf: 'comprender', fr: 'comprendre' },
  { inf: 'correr', fr: 'courir' },
  { inf: 'vender', fr: 'vendre' },
  { inf: 'romper', fr: 'casser', pp: 'roto' },
  // Réguliers -ir
  { inf: 'vivir', fr: 'vivre / habiter' },
  { inf: 'escribir', fr: 'écrire', pp: 'escrito' },
  { inf: 'abrir', fr: 'ouvrir', pp: 'abierto' },
  { inf: 'recibir', fr: 'recevoir' },
  { inf: 'subir', fr: 'monter' },
  { inf: 'decidir', fr: 'décider' },
  { inf: 'descubrir', fr: 'découvrir', pp: 'descubierto' },
  // Irréguliers courants
  { inf: 'ser', fr: 'être (identité, caractéristique)',
    presente: ['soy', 'eres', 'es', 'somos', 'sois', 'son'],
    indefinido: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'],
    imperfecto: ['era', 'eras', 'era', 'éramos', 'erais', 'eran'],
    subjuntivo: ['sea', 'seas', 'sea', 'seamos', 'seáis', 'sean'] },
  { inf: 'estar', fr: 'être (lieu, état)',
    presente: ['estoy', 'estás', 'está', 'estamos', 'estáis', 'están'],
    indefinido: ['estuve', 'estuviste', 'estuvo', 'estuvimos', 'estuvisteis', 'estuvieron'],
    subjuntivo: ['esté', 'estés', 'esté', 'estemos', 'estéis', 'estén'] },
  { inf: 'tener', fr: 'avoir (posséder)',
    presente: ['tengo', 'tienes', 'tiene', 'tenemos', 'tenéis', 'tienen'],
    indefinido: ['tuve', 'tuviste', 'tuvo', 'tuvimos', 'tuvisteis', 'tuvieron'],
    subjuntivo: ['tenga', 'tengas', 'tenga', 'tengamos', 'tengáis', 'tengan'],
    futuro: 'tendr' },
  { inf: 'ir', fr: 'aller',
    presente: ['voy', 'vas', 'va', 'vamos', 'vais', 'van'],
    indefinido: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'],
    imperfecto: ['iba', 'ibas', 'iba', 'íbamos', 'ibais', 'iban'],
    subjuntivo: ['vaya', 'vayas', 'vaya', 'vayamos', 'vayáis', 'vayan'] },
  { inf: 'hacer', fr: 'faire',
    presente: ['hago', 'haces', 'hace', 'hacemos', 'hacéis', 'hacen'],
    indefinido: ['hice', 'hiciste', 'hizo', 'hicimos', 'hicisteis', 'hicieron'],
    subjuntivo: ['haga', 'hagas', 'haga', 'hagamos', 'hagáis', 'hagan'],
    futuro: 'har', pp: 'hecho' },
  { inf: 'poder', fr: 'pouvoir',
    presente: ['puedo', 'puedes', 'puede', 'podemos', 'podéis', 'pueden'],
    indefinido: ['pude', 'pudiste', 'pudo', 'pudimos', 'pudisteis', 'pudieron'],
    subjuntivo: ['pueda', 'puedas', 'pueda', 'podamos', 'podáis', 'puedan'],
    futuro: 'podr' },
  { inf: 'querer', fr: 'vouloir / aimer',
    presente: ['quiero', 'quieres', 'quiere', 'queremos', 'queréis', 'quieren'],
    indefinido: ['quise', 'quisiste', 'quiso', 'quisimos', 'quisisteis', 'quisieron'],
    subjuntivo: ['quiera', 'quieras', 'quiera', 'queramos', 'queráis', 'quieran'],
    futuro: 'querr' },
  { inf: 'decir', fr: 'dire',
    presente: ['digo', 'dices', 'dice', 'decimos', 'decís', 'dicen'],
    indefinido: ['dije', 'dijiste', 'dijo', 'dijimos', 'dijisteis', 'dijeron'],
    subjuntivo: ['diga', 'digas', 'diga', 'digamos', 'digáis', 'digan'],
    futuro: 'dir', pp: 'dicho' },
  { inf: 'venir', fr: 'venir',
    presente: ['vengo', 'vienes', 'viene', 'venimos', 'venís', 'vienen'],
    indefinido: ['vine', 'viniste', 'vino', 'vinimos', 'vinisteis', 'vinieron'],
    subjuntivo: ['venga', 'vengas', 'venga', 'vengamos', 'vengáis', 'vengan'],
    futuro: 'vendr' },
  { inf: 'saber', fr: 'savoir',
    presente: ['sé', 'sabes', 'sabe', 'sabemos', 'sabéis', 'saben'],
    indefinido: ['supe', 'supiste', 'supo', 'supimos', 'supisteis', 'supieron'],
    subjuntivo: ['sepa', 'sepas', 'sepa', 'sepamos', 'sepáis', 'sepan'],
    futuro: 'sabr' },
  { inf: 'dar', fr: 'donner',
    presente: ['doy', 'das', 'da', 'damos', 'dais', 'dan'],
    indefinido: ['di', 'diste', 'dio', 'dimos', 'disteis', 'dieron'],
    subjuntivo: ['dé', 'des', 'dé', 'demos', 'deis', 'den'] },
  { inf: 'ver', fr: 'voir',
    presente: ['veo', 'ves', 've', 'vemos', 'veis', 'ven'],
    indefinido: ['vi', 'viste', 'vio', 'vimos', 'visteis', 'vieron'],
    imperfecto: ['veía', 'veías', 'veía', 'veíamos', 'veíais', 'veían'],
    subjuntivo: ['vea', 'veas', 'vea', 'veamos', 'veáis', 'vean'],
    pp: 'visto' },
  { inf: 'poner', fr: 'mettre / poser',
    presente: ['pongo', 'pones', 'pone', 'ponemos', 'ponéis', 'ponen'],
    indefinido: ['puse', 'pusiste', 'puso', 'pusimos', 'pusisteis', 'pusieron'],
    subjuntivo: ['ponga', 'pongas', 'ponga', 'pongamos', 'pongáis', 'pongan'],
    futuro: 'pondr', pp: 'puesto' },
  { inf: 'salir', fr: 'sortir / partir',
    presente: ['salgo', 'sales', 'sale', 'salimos', 'salís', 'salen'],
    subjuntivo: ['salga', 'salgas', 'salga', 'salgamos', 'salgáis', 'salgan'],
    futuro: 'saldr' },
  { inf: 'conocer', fr: 'connaître',
    presente: ['conozco', 'conoces', 'conoce', 'conocemos', 'conocéis', 'conocen'],
    subjuntivo: ['conozca', 'conozcas', 'conozca', 'conozcamos', 'conozcáis', 'conozcan'] },
  { inf: 'traer', fr: 'apporter',
    presente: ['traigo', 'traes', 'trae', 'traemos', 'traéis', 'traen'],
    indefinido: ['traje', 'trajiste', 'trajo', 'trajimos', 'trajisteis', 'trajeron'],
    subjuntivo: ['traiga', 'traigas', 'traiga', 'traigamos', 'traigáis', 'traigan'],
    pp: 'traído' },
  { inf: 'oír', fr: 'entendre',
    presente: ['oigo', 'oyes', 'oye', 'oímos', 'oís', 'oyen'],
    indefinido: ['oí', 'oíste', 'oyó', 'oímos', 'oísteis', 'oyeron'],
    subjuntivo: ['oiga', 'oigas', 'oiga', 'oigamos', 'oigáis', 'oigan'],
    futuro: 'oir', pp: 'oído' },
  { inf: 'leer', fr: 'lire',
    indefinido: ['leí', 'leíste', 'leyó', 'leímos', 'leísteis', 'leyeron'],
    pp: 'leído' },
  // Verbes à diphtongue (e → ie, o → ue, u → ue) : tout sauf nosotros et vosotros
  { inf: 'entender', fr: 'comprendre', group: 'diph',
    presente: ['entiendo', 'entiendes', 'entiende', 'entendemos', 'entendéis', 'entienden'],
    subjuntivo: ['entienda', 'entiendas', 'entienda', 'entendamos', 'entendáis', 'entiendan'] },
  { inf: 'pensar', fr: 'penser', group: 'diph',
    presente: ['pienso', 'piensas', 'piensa', 'pensamos', 'pensáis', 'piensan'],
    subjuntivo: ['piense', 'pienses', 'piense', 'pensemos', 'penséis', 'piensen'] },
  { inf: 'empezar', fr: 'commencer', group: 'diph',
    presente: ['empiezo', 'empiezas', 'empieza', 'empezamos', 'empezáis', 'empiezan'],
    subjuntivo: ['empiece', 'empieces', 'empiece', 'empecemos', 'empecéis', 'empiecen'] },
  { inf: 'cerrar', fr: 'fermer', group: 'diph',
    presente: ['cierro', 'cierras', 'cierra', 'cerramos', 'cerráis', 'cierran'],
    subjuntivo: ['cierre', 'cierres', 'cierre', 'cerremos', 'cerréis', 'cierren'] },
  { inf: 'preferir', fr: 'préférer', group: 'diph',
    presente: ['prefiero', 'prefieres', 'prefiere', 'preferimos', 'preferís', 'prefieren'],
    indefinido: ['preferí', 'preferiste', 'prefirió', 'preferimos', 'preferisteis', 'prefirieron'],
    subjuntivo: ['prefiera', 'prefieras', 'prefiera', 'prefiramos', 'prefiráis', 'prefieran'] },
  { inf: 'recordar', fr: 'se souvenir / rappeler', group: 'diph',
    presente: ['recuerdo', 'recuerdas', 'recuerda', 'recordamos', 'recordáis', 'recuerdan'],
    subjuntivo: ['recuerde', 'recuerdes', 'recuerde', 'recordemos', 'recordéis', 'recuerden'] },
  { inf: 'encontrar', fr: 'trouver', group: 'diph',
    presente: ['encuentro', 'encuentras', 'encuentra', 'encontramos', 'encontráis', 'encuentran'],
    subjuntivo: ['encuentre', 'encuentres', 'encuentre', 'encontremos', 'encontréis', 'encuentren'] },
  { inf: 'volver', fr: 'revenir / rentrer', group: 'diph',
    presente: ['vuelvo', 'vuelves', 'vuelve', 'volvemos', 'volvéis', 'vuelven'],
    subjuntivo: ['vuelva', 'vuelvas', 'vuelva', 'volvamos', 'volváis', 'vuelvan'],
    pp: 'vuelto' },
  { inf: 'dormir', fr: 'dormir', group: 'diph',
    presente: ['duermo', 'duermes', 'duerme', 'dormimos', 'dormís', 'duermen'],
    indefinido: ['dormí', 'dormiste', 'durmió', 'dormimos', 'dormisteis', 'durmieron'],
    subjuntivo: ['duerma', 'duermas', 'duerma', 'durmamos', 'durmáis', 'duerman'] },
  { inf: 'morir', fr: 'mourir', group: 'diph',
    presente: ['muero', 'mueres', 'muere', 'morimos', 'morís', 'mueren'],
    indefinido: ['morí', 'moriste', 'murió', 'morimos', 'moristeis', 'murieron'],
    subjuntivo: ['muera', 'mueras', 'muera', 'muramos', 'muráis', 'mueran'],
    pp: 'muerto' },
  { inf: 'jugar', fr: 'jouer', group: 'diph',
    presente: ['juego', 'juegas', 'juega', 'jugamos', 'jugáis', 'juegan'],
    subjuntivo: ['juegue', 'juegues', 'juegue', 'juguemos', 'juguéis', 'jueguen'] },
  // Verbes en e → i (seulement en -ir)
  { inf: 'pedir', fr: 'demander / commander', group: 'ei',
    presente: ['pido', 'pides', 'pide', 'pedimos', 'pedís', 'piden'],
    indefinido: ['pedí', 'pediste', 'pidió', 'pedimos', 'pedisteis', 'pidieron'],
    subjuntivo: ['pida', 'pidas', 'pida', 'pidamos', 'pidáis', 'pidan'] },
  { inf: 'seguir', fr: 'suivre / continuer', group: 'ei',
    presente: ['sigo', 'sigues', 'sigue', 'seguimos', 'seguís', 'siguen'],
    indefinido: ['seguí', 'seguiste', 'siguió', 'seguimos', 'seguisteis', 'siguieron'],
    subjuntivo: ['siga', 'sigas', 'siga', 'sigamos', 'sigáis', 'sigan'] },
  { inf: 'sentir', fr: 'ressentir / regretter', group: 'diph',
    presente: ['siento', 'sientes', 'siente', 'sentimos', 'sentís', 'sienten'],
    indefinido: ['sentí', 'sentiste', 'sintió', 'sentimos', 'sentisteis', 'sintieron'],
    subjuntivo: ['sienta', 'sientas', 'sienta', 'sintamos', 'sintáis', 'sientan'] },
];

/* Rappels de cours. Les jetons {{table:verbe}} et {{irr:verbe,verbe}} sont remplacés
   par des tableaux générés par le moteur de conjugaison (donc toujours cohérents avec les exercices). */
const LESSONS = {
  presente: `
<section class="card">
  <h2>À quoi sert le présent ?</h2>
  <p>Comme en français, il sert à parler de ce qui se passe <strong>maintenant</strong>, d'une <strong>habitude</strong> ou d'une <strong>vérité générale</strong>.</p>
  <ul class="examples">
    <li><span class="es">Hablo español.</span><span class="fr">Je parle espagnol.</span></li>
    <li><span class="es">Comemos a las dos.</span><span class="fr">Nous mangeons à deux heures.</span></li>
    <li><span class="es">Vivo en Francia.</span><span class="fr">J'habite en France.</span></li>
  </ul>
</section>

<section class="card">
  <h2>Les pronoms sujets</h2>
  {{persons}}
  <p class="tip"><strong>Important :</strong> en espagnol on n'écrit presque jamais le pronom, car la terminaison du verbe suffit à dire qui parle. « Hablo » veut déjà dire « je parle ». C'est pour ça que les terminaisons sont si importantes.</p>
</section>

<section class="card">
  <h2>Les verbes réguliers</h2>
  <p>Il y a trois groupes, selon la fin de l'infinitif : <strong>-ar</strong>, <strong>-er</strong>, <strong>-ir</strong>. La méthode est toujours la même :</p>
  <ol>
    <li>On enlève la terminaison de l'infinitif : <span class="es">habl<del>ar</del></span> → <span class="es">habl-</span></li>
    <li>On ajoute la terminaison de la personne.</li>
  </ol>
  {{table:hablar,comer,vivir}}
  <p class="tip"><strong>Pour retenir :</strong></p>
  <ul>
    <li><span class="es">yo</span> finit toujours par <strong>-o</strong>, dans les trois groupes.</li>
    <li>Les verbes en <strong>-ar</strong> ont un <strong>a</strong> partout ailleurs ; ceux en <strong>-er</strong> ont un <strong>e</strong>.</li>
    <li>Les verbes en <strong>-ir</strong> se conjuguent comme ceux en -er, <strong>sauf</strong> à nosotros (<strong>-imos</strong>) et vosotros (<strong>-ís</strong>).</li>
    <li>Le seul accent écrit est à <span class="es">vosotros</span> : -áis, -éis, -ís.</li>
  </ul>
</section>

<section class="card">
  <h2>Les irréguliers indispensables</h2>
  <p>Ce sont les verbes les plus utilisés de la langue : il faut les connaître par cœur.</p>
  {{table:ser,estar,tener,ir}}
  <p class="tip"><strong>Ser ou estar ?</strong> Les deux veulent dire « être ». <span class="es">Ser</span> = ce qu'on est (identité, nationalité, métier, caractère) : <span class="es">Soy francés.</span> <span class="es">Estar</span> = où on est et comment on va (lieu, état passager) : <span class="es">Estoy en casa. Estoy cansado.</span></p>
  <h3>Irréguliers seulement à « yo »</h3>
  <p>Ces verbes sont réguliers partout sauf à la première personne :</p>
  {{yo:hacer,poner,salir,traer,conocer,saber,dar,ver}}
  <h3>Verbes à diphtongue</h3>
  <p>La voyelle du radical se transforme (<strong>e → ie</strong>, <strong>o → ue</strong>) à toutes les personnes <strong>sauf nosotros et vosotros</strong>. Les terminaisons, elles, restent régulières.</p>
  {{table:querer,poder,entender,recordar}}
  {{table:pensar,volver,dormir,jugar}}
  <p class="tip"><span class="es">jugar</span> est le seul verbe en <strong>u → ue</strong> : <span class="es">juego, juegas…</span></p>
  <h3>Verbes en e → i</h3>
  <p>Quelques verbes en -ir changent <strong>e → i</strong>, toujours sauf à nosotros et vosotros.</p>
  {{table:pedir,seguir}}
  <h3>Les autres</h3>
  {{table:decir,venir,oír}}
  <p class="tip">Les verbes en <strong>-cer</strong> font <strong>-zco</strong> à yo : <span class="es">conozco</span> (je connais), <span class="es">conduzco</span>, <span class="es">ofrezco</span>.</p>
</section>`,

  indefinido: `
<section class="card">
  <h2>À quoi sert le passé simple ?</h2>
  <p>Le <em>pretérito indefinido</em> raconte une action <strong>terminée</strong>, à un moment <strong>précis</strong> du passé. Contrairement au passé simple français, il s'emploie tout le temps, y compris à l'oral : il correspond le plus souvent à notre <strong>passé composé</strong>.</p>
  <ul class="examples">
    <li><span class="es">Ayer comí paella.</span><span class="fr">Hier j'ai mangé de la paella.</span></li>
    <li><span class="es">El año pasado viajamos a México.</span><span class="fr">L'année dernière nous avons voyagé au Mexique.</span></li>
    <li><span class="es">Nació en 1990.</span><span class="fr">Il est né en 1990.</span></li>
  </ul>
  <p class="tip"><strong>Mots qui l'annoncent :</strong> <span class="es">ayer</span> (hier), <span class="es">anoche</span> (hier soir), <span class="es">la semana pasada</span> (la semaine dernière), <span class="es">el año pasado</span> (l'année dernière), <span class="es">hace dos días</span> (il y a deux jours), <span class="es">en 2020</span>.</p>
</section>

<section class="card">
  <h2>Les verbes réguliers</h2>
  <p>On enlève -ar / -er / -ir et on ajoute les terminaisons. Bonne nouvelle : les verbes en <strong>-er et -ir ont exactement les mêmes terminaisons</strong>, il n'y a donc que deux séries à apprendre.</p>
  {{table:hablar,comer,vivir}}
  <p class="tip"><strong>Pour retenir :</strong></p>
  <ul>
    <li>Il y a un <strong>accent écrit à yo et à él</strong> : <span class="es">hablé, habló</span> — <span class="es">comí, comió</span>.</li>
    <li>Cet accent change le sens : <span class="es">hablo</span> = je parle (présent), <span class="es">habló</span> = il a parlé (passé).</li>
    <li>À <span class="es">nosotros</span>, les verbes en -ar et -ir ont la même forme qu'au présent : <span class="es">hablamos, vivimos</span>. C'est le contexte qui fait la différence.</li>
    <li><span class="es">tú</span> finit par <strong>-ste</strong>, sans « s » final : <span class="es">hablaste</span>, jamais « hablastes ».</li>
  </ul>
</section>

<section class="card">
  <h2>Les irréguliers indispensables</h2>
  <h3>Ser et ir : la même conjugaison</h3>
  <p><span class="es">Fui</span> veut dire « je fus / j'ai été » ou « j'allai / je suis allé » : c'est le contexte qui tranche. <span class="es">Fui a Madrid</span> = je suis allé à Madrid.</p>
  {{table:ser,ir}}
  <h3>Les radicaux irréguliers</h3>
  <p>Beaucoup de verbes courants changent de radical et prennent une série de terminaisons spéciale, <strong>sans aucun accent</strong> : <strong>-e, -iste, -o, -imos, -isteis, -ieron</strong>.</p>
  {{table:tener,estar,poder,poner}}
  {{table:saber,querer,venir,hacer}}
  <p class="tip"><strong>Attention :</strong> <span class="es">hacer</span> → <span class="es">hi<strong>z</strong>o</span> à él (avec un z, pour garder le son). <span class="es">decir</span> → <span class="es">dijeron</span> (pas de « i » après le j).</p>
  {{table:decir,dar,ver}}
  <p class="tip"><span class="es">Dar</span> et <span class="es">ver</span> prennent les terminaisons des verbes en -er/-ir, mais <strong>sans accent</strong> : <span class="es">di, dio — vi, vio</span>.</p>
  <h3>Les verbes en -ir qui changent à la 3ᵉ personne</h3>
  <p>Les verbes à changement de voyelle en <strong>-ir</strong> changent seulement à <span class="es">él</span> et <span class="es">ellos</span> : e → i, o → u.</p>
  {{table:pedir,sentir,dormir}}
  <h3>Orthographe : -car, -gar, -zar</h3>
  <p>À <span class="es">yo</span>, pour garder le son, <strong>c → qu</strong>, <strong>g → gu</strong>, <strong>z → c</strong> : <span class="es">busqué, llegué, empecé, jugué, pagué</span>. Les autres personnes sont normales.</p>
  <p class="tip"><span class="es">leer, oír, creer</span> : le i devient <strong>y</strong> entre deux voyelles : <span class="es">leyó, oyeron</span>.</p>
</section>`,

  imperfecto: `
<section class="card">
  <h2>À quoi sert l'imparfait ?</h2>
  <p>Comme l'imparfait français, il sert à <strong>décrire</strong> le passé : le décor, les habitudes, ce qui était en train de se passer. Il ne dit pas quand l'action commence ni quand elle finit.</p>
  <ul class="examples">
    <li><span class="es">Cuando era niño, vivía en Sevilla.</span><span class="fr">Quand j'étais enfant, j'habitais à Séville.</span></li>
    <li><span class="es">Todos los veranos íbamos a la playa.</span><span class="fr">Tous les étés nous allions à la plage.</span></li>
    <li><span class="es">Hacía sol y los niños jugaban.</span><span class="fr">Il faisait beau et les enfants jouaient.</span></li>
  </ul>
  <p class="tip"><strong>Mots qui l'annoncent :</strong> <span class="es">antes</span> (avant, autrefois), <span class="es">siempre</span> (toujours), <span class="es">todos los días</span> (tous les jours), <span class="es">a menudo</span> (souvent), <span class="es">de niño</span> (enfant), <span class="es">mientras</span> (pendant que).</p>
</section>

<section class="card">
  <h2>Les verbes réguliers</h2>
  <p>Deux séries seulement. Les verbes en <strong>-ar</strong> prennent <strong>-aba</strong> ; ceux en <strong>-er et -ir</strong> prennent <strong>-ía</strong>.</p>
  {{table:hablar,comer,vivir}}
  <p class="tip"><strong>Pour retenir :</strong></p>
  <ul>
    <li><span class="es">yo</span> et <span class="es">él</span> ont la même forme : <span class="es">hablaba</span> = je parlais / il parlait. Ajoute le pronom si on risque de confondre.</li>
    <li>En -ar, un seul accent : <span class="es">hablábamos</span>. En -er/-ir, l'accent est sur le <strong>í</strong> partout.</li>
    <li>Les verbes à diphtongue ne changent pas : <span class="es">quería, podía, dormía</span>.</li>
  </ul>
</section>

<section class="card">
  <h2>Seulement trois irréguliers</h2>
  <p>C'est le temps le plus régulier de l'espagnol : seuls <span class="es">ser</span>, <span class="es">ir</span> et <span class="es">ver</span> sont irréguliers.</p>
  {{table:ser,ir,ver}}
</section>

<section class="card">
  <h2>Imparfait ou passé simple ?</h2>
  <p>Le <strong>passé simple</strong> (<span class="es">indefinido</span>) fait avancer l'histoire : une action terminée, ponctuelle. L'<strong>imparfait</strong> plante le décor ou décrit une habitude.</p>
  <ul class="examples">
    <li><span class="es">Leía cuando sonó el teléfono.</span><span class="fr">Je lisais (décor) quand le téléphone a sonné (événement).</span></li>
    <li><span class="es">Antes fumaba, pero lo dejé en 2020.</span><span class="fr">Avant je fumais (habitude), mais j'ai arrêté en 2020 (moment précis).</span></li>
  </ul>
  <p class="tip">Tu peux t'entraîner là-dessus dans <a href="#/gram/indef-imperf">Grammaire › Imparfait ou passé simple</a>.</p>
</section>`,

  perfecto: `
<section class="card">
  <h2>À quoi sert le passé composé ?</h2>
  <p>Le <em>pretérito perfecto</em> parle d'un passé <strong>encore relié au présent</strong> : ce qu'on a fait aujourd'hui, cette semaine, cette année, ou dans sa vie. En Espagne, on l'emploie pour tout ce qui s'est passé <strong>aujourd'hui</strong>.</p>
  <ul class="examples">
    <li><span class="es">Hoy he comido paella.</span><span class="fr">Aujourd'hui j'ai mangé de la paella.</span></li>
    <li><span class="es">Este año hemos viajado mucho.</span><span class="fr">Cette année nous avons beaucoup voyagé.</span></li>
    <li><span class="es">¿Has estado en México?</span><span class="fr">Tu es déjà allé au Mexique ?</span></li>
  </ul>
  <p class="tip"><strong>Mots qui l'annoncent :</strong> <span class="es">hoy</span>, <span class="es">esta mañana</span>, <span class="es">esta semana</span>, <span class="es">este año</span>, <span class="es">ya</span> (déjà), <span class="es">todavía no</span> (pas encore), <span class="es">nunca</span> (jamais), <span class="es">alguna vez</span> (déjà, une fois).</p>
  <p class="tip"><strong>Comparé au passé simple :</strong> <span class="es">Hoy he trabajado</span> (aujourd'hui, période pas finie) mais <span class="es">Ayer trabajé</span> (hier, période terminée).</p>
</section>

<section class="card">
  <h2>La formation</h2>
  <p>Auxiliaire <span class="es">haber</span> au présent + <strong>participe passé</strong>. Contrairement au français, l'auxiliaire est <strong>toujours haber</strong> (jamais « être »), et le participe <strong>ne s'accorde jamais</strong>.</p>
  <ul class="examples">
    <li><span class="es">Ella ha llegado.</span><span class="fr">Elle est arrivée.</span></li>
    <li><span class="es">Nos hemos ido.</span><span class="fr">Nous sommes partis.</span></li>
  </ul>
  <p>Le participe : <strong>-ar → -ado</strong>, <strong>-er / -ir → -ido</strong>.</p>
  {{table:hablar,comer,vivir}}
  <p class="tip">On ne sépare jamais <span class="es">haber</span> du participe : <span class="es">Ya lo he hecho</span> (je l'ai déjà fait), et pas « he ya hecho ».</p>
</section>

<section class="card">
  <h2>Les participes irréguliers</h2>
  <p>Peu nombreux mais très fréquents. Beaucoup ressemblent au français : <em>écrit → escrito</em>, <em>ouvert → abierto</em>, <em>mort → muerto</em>.</p>
  {{pp:hacer,decir,ver,poner,escribir,abrir,volver,romper,descubrir,morir}}
  <p class="tip">Les verbes en <strong>-aer, -eer, -oír</strong> prennent un accent : <span class="es">traído, leído, oído</span>.</p>
</section>`,


  futuro: `
<section class="card">
  <h2>À quoi sert le futur simple ?</h2>
  <p>Il sert à parler de ce qui <strong>se passera</strong> : projets, prévisions, promesses.</p>
  <ul class="examples">
    <li><span class="es">Mañana trabajaré en casa.</span><span class="fr">Demain je travaillerai à la maison.</span></li>
    <li><span class="es">Viviremos en España.</span><span class="fr">Nous vivrons en Espagne.</span></li>
    <li><span class="es">¿Vendrás a la fiesta?</span><span class="fr">Tu viendras à la fête ?</span></li>
  </ul>
  <p class="tip"><strong>Mots qui l'annoncent :</strong> <span class="es">mañana</span> (demain), <span class="es">luego</span> (plus tard), <span class="es">la semana que viene</span> (la semaine prochaine), <span class="es">el año próximo</span> (l'année prochaine).</p>
  <p class="tip"><strong>Le futur proche</strong> existe aussi, comme en français : <span class="es">ir a + infinitif</span>. <span class="es">Voy a comer</span> = je vais manger. Il est très courant à l'oral.</p>
</section>

<section class="card">
  <h2>Les verbes réguliers</h2>
  <p>C'est le temps le plus simple : on garde <strong>l'infinitif en entier</strong> et on ajoute les mêmes terminaisons pour les trois groupes : <strong>-é, -ás, -á, -emos, -éis, -án</strong>.</p>
  <p>C'est le même principe qu'en français : <em>parler</em> + <em>ai</em> → je parlerai ; <span class="es">hablar + é → hablaré</span>.</p>
  {{table:hablar,comer,vivir}}
  <p class="tip"><strong>Pour retenir :</strong></p>
  <ul>
    <li><strong>Accent écrit partout sauf à nosotros</strong> : <span class="es">hablaré, hablarás, hablará, hablaremos, hablaréis, hablarán</span>.</li>
    <li>La voix appuie toujours sur la terminaison, jamais sur le radical.</li>
    <li><span class="es">Ser, estar, ir, dar, ver</span> sont <strong>réguliers</strong> au futur : <span class="es">seré, estaré, iré, daré, veré</span>.</li>
  </ul>
</section>

<section class="card">
  <h2>Les irréguliers indispensables</h2>
  <p>Seul le <strong>radical</strong> change ; les terminaisons restent les mêmes. Il suffit donc de retenir le radical. Beaucoup ressemblent au français (<em>tiendr-</em>, <em>viendr-</em>, <em>pourr-</em>…).</p>
  {{stems:tener,poner,salir,venir,poder,saber,querer,hacer,decir}}
  {{table:tener,hacer,decir,poder}}
</section>`,

  condicional: `
<section class="card">
  <h2>À quoi sert le conditionnel ?</h2>
  <p>Comme en français : <strong>souhaits</strong>, <strong>politesse</strong>, <strong>conseils</strong> et <strong>hypothèses</strong>.</p>
  <ul class="examples">
    <li><span class="es">Me gustaría viajar a Perú.</span><span class="fr">J'aimerais voyager au Pérou.</span></li>
    <li><span class="es">¿Podrías ayudarme?</span><span class="fr">Pourrais-tu m'aider ?</span></li>
    <li><span class="es">Yo que tú, estudiaría más.</span><span class="fr">À ta place, j'étudierais plus.</span></li>
    <li><span class="es">Dijo que vendría.</span><span class="fr">Il a dit qu'il viendrait.</span></li>
  </ul>
</section>

<section class="card">
  <h2>La formation</h2>
  <p>Exactement comme le futur : on garde <strong>l'infinitif entier</strong> et on ajoute <strong>-ía, -ías, -ía, -íamos, -íais, -ían</strong> (les terminaisons de l'imparfait des verbes en -er). Les trois groupes ont les mêmes terminaisons.</p>
  {{table:hablar,comer,vivir}}
  <p class="tip">Accent sur le <strong>í</strong> à toutes les personnes. <span class="es">yo</span> et <span class="es">él</span> ont la même forme : <span class="es">hablaría</span>.</p>
</section>

<section class="card">
  <h2>Les irréguliers</h2>
  <p>Bonne nouvelle : ce sont <strong>les mêmes radicaux qu'au futur</strong>. Si tu connais <span class="es">tendré</span>, tu connais <span class="es">tendría</span>.</p>
  {{stems:tener,poner,salir,venir,poder,saber,querer,hacer,decir}}
  {{table:tener,hacer,poder,decir}}
</section>`,

  subjuntivo: `
<section class="card">
  <h2>À quoi sert le subjonctif ?</h2>
  <p>Il exprime ce qui n'est <strong>pas un fait</strong> : un souhait, un ordre, une émotion, un doute, un but. Il est beaucoup plus utilisé qu'en français, surtout après <strong>que</strong>.</p>
  <ul class="examples">
    <li><span class="es">Quiero que vengas.</span><span class="fr">Je veux que tu viennes.</span></li>
    <li><span class="es">Ojalá haga buen tiempo.</span><span class="fr">Pourvu qu'il fasse beau.</span></li>
    <li><span class="es">Te lo explico para que lo entiendas.</span><span class="fr">Je te l'explique pour que tu le comprennes.</span></li>
    <li><span class="es">Cuando llegues, llámame.</span><span class="fr">Quand tu arriveras, appelle-moi.</span></li>
  </ul>
  <p class="tip"><strong>Piège :</strong> après <span class="es">cuando</span> qui parle du futur, l'espagnol met le <strong>subjonctif présent</strong>, jamais le futur : <span class="es">cuando sea mayor</span> = quand je serai grand.</p>
</section>

<section class="card">
  <h2>La formation : on inverse les voyelles</h2>
  <p>On part du <strong>yo du présent</strong>, on enlève le -o, et on prend la voyelle « de l'autre groupe » : les verbes en <strong>-ar prennent un e</strong>, ceux en <strong>-er/-ir prennent un a</strong>.</p>
  {{table:hablar,comer,vivir}}
  <p class="tip">Comme on part du <span class="es">yo</span>, les irrégularités du présent se retrouvent partout : <span class="es">tengo → tenga</span>, <span class="es">hago → haga</span>, <span class="es">conozco → conozca</span>.</p>
  {{table:tener,hacer,decir,conocer}}
  <p class="tip"><strong>Orthographe :</strong> -car → <span class="es">que</span>, -gar → <span class="es">gue</span>, -zar → <span class="es">ce</span> : <span class="es">busque, llegue, empiece</span>.</p>
</section>

<section class="card">
  <h2>Diphtongues et irréguliers</h2>
  <p>Les verbes à diphtongue gardent la règle du présent : pas de diphtongue à nosotros/vosotros. Les verbes en <strong>-ir</strong> (dormir, sentir, pedir) changent quand même un peu à nosotros : <span class="es">durmamos, sintamos, pidamos</span>.</p>
  {{table:querer,poder,dormir,pedir}}
  <h3>Les six à connaître par cœur</h3>
  <p>Leur <span class="es">yo</span> du présent ne finit pas par -o, donc ils ont leur propre radical.</p>
  {{table:ser,estar,ir}}
  {{table:saber,dar,ver}}
</section>`,
};

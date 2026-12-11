/* Grammaire espagnole : fiches courtes + QCM expliqués, phrases à conjuguer en contexte,
   et « reconnaître le temps ». Utilise runQuiz (app.js) et la sauvegarde S (core.js).
   Pour ajouter une fiche : un objet dans GRAMMAR. Dans chaque question, la PREMIÈRE
   proposition de c est la bonne (elles sont mélangées à l'affichage) ; why = l'explication. */

const GRAMMAR = [
  {
    id: 'ser-estar', name: 'Ser ou estar', ico: '≈',
    sum: 'Les deux veulent dire « être ». Lequel choisir ?',
    lesson: `
<section class="card">
  <h2>La règle de base</h2>
  <p><span class="es">Ser</span> dit <strong>ce qu'est</strong> quelqu'un ou quelque chose : son identité, ses caractéristiques durables. <span class="es">Estar</span> dit <strong>où</strong> il est et <strong>comment</strong> il est en ce moment.</p>
  <div class="table-scroll"><table>
    <thead><tr><th>SER : l'essence</th><th>ESTAR : la situation</th></tr></thead>
    <tbody>
      <tr><td>identité, nom : <span class="es">Soy Léo.</span></td><td>lieu : <span class="es">Estoy en Madrid.</span></td></tr>
      <tr><td>origine, nationalité : <span class="es">Es francés.</span></td><td>état passager : <span class="es">Está cansado.</span></td></tr>
      <tr><td>métier : <span class="es">Somos estudiantes.</span></td><td>humeur : <span class="es">Estoy contento.</span></td></tr>
      <tr><td>caractère, aspect : <span class="es">Es alta y simpática.</span></td><td>résultat d'un changement : <span class="es">La puerta está abierta.</span></td></tr>
      <tr><td>heure, date : <span class="es">Son las tres. Es lunes.</span></td><td>action en cours : <span class="es">Estoy estudiando.</span></td></tr>
      <tr><td>matière, possession : <span class="es">Es de madera. Es mío.</span></td><td>goût d'un plat : <span class="es">¡La sopa está buenísima!</span></td></tr>
      <tr><td>lieu d'un <strong>événement</strong> : <span class="es">La fiesta es en mi casa.</span></td><td></td></tr>
    </tbody>
  </table></div>
  <h3>Les adjectifs qui changent de sens</h3>
  <ul class="examples">
    <li><span class="es">Es aburrido. / Está aburrido.</span><span class="fr">Il est ennuyeux. / Il s'ennuie.</span></li>
    <li><span class="es">Es listo. / Está listo.</span><span class="fr">Il est intelligent. / Il est prêt.</span></li>
    <li><span class="es">Es rico. / Está rico.</span><span class="fr">Il est riche. / C'est délicieux.</span></li>
    <li><span class="es">Es malo. / Está malo.</span><span class="fr">Il est méchant. / Il est malade.</span></li>
  </ul>
</section>`,
    qs: [
      { q: 'Mi hermana ___ médica.', c: ['es', 'está'], why: 'Un métier : ser.' },
      { q: 'Madrid ___ en el centro de España.', c: ['está', 'es'], why: 'La situation géographique d\'un lieu : estar.' },
      { q: 'Hoy ___ muy cansado, no he dormido.', c: ['estoy', 'soy'], why: 'Un état passager : estar.' },
      { q: '¿Qué hora ___? — ___ las cinco.', c: ['es / Son', 'está / Están', 'es / Están', 'está / Son'], why: 'L\'heure se dit toujours avec ser : es la una, son las cinco.' },
      { q: 'Nosotros ___ de Francia.', c: ['somos', 'estamos'], why: 'L\'origine (ser de) : ser.' },
      { q: 'La ventana ___ abierta.', c: ['está', 'es'], why: 'Le résultat d\'une action (quelqu\'un l\'a ouverte) : estar.' },
      { q: 'La fiesta ___ en casa de Marta.', c: ['es', 'está'], why: 'Piège : le lieu d\'un ÉVÉNEMENT se dit avec ser (= avoir lieu).' },
      { q: 'Este niño ___ muy listo, saca buenas notas.', c: ['es', 'está'], why: 'Ser listo = être intelligent (caractère). Estar listo = être prêt.' },
      { q: 'Espera, ya casi ___ listos para salir.', c: ['estamos', 'somos'], why: 'Estar listo = être prêt.' },
      { q: '¡Esta paella ___ riquísima!', c: ['está', 'es'], why: 'Le goût d\'un plat qu\'on mange : estar rico = être délicieux.' },
      { q: 'Ahora mismo ___ estudiando para el examen.', c: ['estoy', 'soy'], why: 'Action en cours (estar + gérondif).' },
      { q: 'Mi abuelo ___ muy simpático.', c: ['es', 'está'], why: 'Le caractère d\'une personne : ser.' },
      { q: 'Hoy ___ lunes.', c: ['es', 'está'], why: 'Les jours et les dates : ser.' },
      { q: '¿Dónde ___ las llaves?', c: ['están', 'son'], why: 'Où se trouve un objet : estar.' },
    ],
  },
  {
    id: 'por-para', name: 'Por ou para', ico: '⇄',
    sum: 'Deux façons de dire « pour » (et « par »).',
    lesson: `
<section class="card">
  <h2>L'idée</h2>
  <p><span class="es">Para</span> regarde <strong>vers l'avant</strong> : le but, la destination, le destinataire, une échéance. <span class="es">Por</span> regarde <strong>en arrière</strong> ou <strong>à travers</strong> : la cause, le moyen, le passage, l'échange.</p>
  <div class="table-scroll"><table>
    <thead><tr><th>PARA : le but</th><th>POR : la cause, le moyen</th></tr></thead>
    <tbody>
      <tr><td>but + infinitif : <span class="es">Estudio para aprobar.</span></td><td>cause : <span class="es">Gracias por tu ayuda.</span></td></tr>
      <tr><td>destinataire : <span class="es">Es para ti.</span></td><td>échange, prix : <span class="es">Lo compré por diez euros.</span></td></tr>
      <tr><td>destination : <span class="es">Salgo para Madrid.</span></td><td>passage : <span class="es">Paseo por el parque.</span></td></tr>
      <tr><td>échéance : <span class="es">Para el lunes.</span></td><td>moyen : <span class="es">Hablamos por teléfono.</span></td></tr>
      <tr><td>opinion : <span class="es">Para mí, es fácil.</span></td><td>moment vague : <span class="es">por la mañana, por la tarde</span></td></tr>
      <tr><td></td><td>complément d'agent : <span class="es">escrito por Cervantes</span></td></tr>
    </tbody>
  </table></div>
  <p class="tip"><strong>Astuce :</strong> si tu peux dire « afin de » ou « à destination de », c'est <span class="es">para</span>. Si tu peux dire « à cause de », « en échange de » ou « à travers », c'est <span class="es">por</span>.</p>
</section>`,
    qs: [
      { q: 'Este regalo es ___ ti.', c: ['para', 'por'], why: 'Le destinataire : para.' },
      { q: 'Gracias ___ todo.', c: ['por', 'para'], why: 'On remercie à cause de quelque chose : por.' },
      { q: 'Estudio mucho ___ aprobar el examen.', c: ['para', 'por'], why: 'Le but (afin de) : para + infinitif.' },
      { q: 'Compré este libro ___ quince euros.', c: ['por', 'para'], why: 'Un échange, un prix : por.' },
      { q: 'Me gusta pasear ___ la playa.', c: ['por', 'para'], why: 'Le passage, le mouvement à travers un lieu : por.' },
      { q: 'El tren sale ___ Barcelona a las ocho.', c: ['para', 'por'], why: 'La destination : para.' },
      { q: 'Tenemos que terminar el trabajo ___ el viernes.', c: ['para', 'por'], why: 'Une échéance : para.' },
      { q: 'Siempre estudio ___ la noche.', c: ['por', 'para'], why: 'Un moment de la journée : por la mañana, por la tarde, por la noche.' },
      { q: 'Te llamo ___ teléfono mañana.', c: ['por', 'para'], why: 'Le moyen : por teléfono, por correo.' },
      { q: '___ mí, el español es más fácil que el inglés.', c: ['Para', 'Por'], why: 'Exprimer une opinion : para mí = selon moi.' },
      { q: 'No salimos ___ la lluvia.', c: ['por', 'para'], why: 'La cause (à cause de la pluie) : por.' },
      { q: 'El Quijote fue escrito ___ Cervantes.', c: ['por', 'para'], why: 'Le complément d\'agent du passif (par) : por.' },
    ],
  },
  {
    id: 'gustar', name: 'Gustar et ses amis', ico: '♡',
    sum: 'Me gusta, me gustan, me encanta, me duele…',
    lesson: `
<section class="card">
  <h2>« Ça me plaît »</h2>
  <p><span class="es">Gustar</span> ne se construit pas comme « aimer » mais comme <strong>« plaire »</strong> : la chose aimée est le <strong>sujet</strong>, la personne est le complément.</p>
  <ul class="examples">
    <li><span class="es">Me gusta el chocolate.</span><span class="fr">J'aime le chocolat (le chocolat me plaît).</span></li>
    <li><span class="es">Me gustan los gatos.</span><span class="fr">J'aime les chats (les chats me plaisent).</span></li>
    <li><span class="es">Nos gusta viajar.</span><span class="fr">Nous aimons voyager.</span></li>
  </ul>
  <p class="tip">Le verbe s'accorde avec <strong>la chose aimée</strong> : <span class="es">gusta</span> + singulier ou infinitif, <span class="es">gustan</span> + pluriel.</p>
  <div class="table-scroll"><table>
    <thead><tr><th>Pronom</th><th>Pour insister</th><th>Exemple</th></tr></thead>
    <tbody>
      <tr><td class="es">me</td><td class="es">a mí</td><td class="es">A mí me gusta.</td></tr>
      <tr><td class="es">te</td><td class="es">a ti</td><td class="es">¿Te gusta?</td></tr>
      <tr><td class="es">le</td><td class="es">a él / a ella / a usted</td><td class="es">A Ana le gusta bailar.</td></tr>
      <tr><td class="es">nos</td><td class="es">a nosotros</td><td class="es">Nos gustan las películas.</td></tr>
      <tr><td class="es">os</td><td class="es">a vosotros</td><td class="es">¿Os gusta Madrid?</td></tr>
      <tr><td class="es">les</td><td class="es">a ellos / a ellas / a ustedes</td><td class="es">A mis padres les gusta el mar.</td></tr>
    </tbody>
  </table></div>
  <h3>Les verbes qui marchent pareil</h3>
  <p><span class="es">encantar</span> (adorer), <span class="es">interesar</span> (intéresser), <span class="es">doler</span> (faire mal), <span class="es">molestar</span> (déranger), <span class="es">faltar</span> (manquer), <span class="es">parecer</span> (sembler).</p>
  <ul class="examples">
    <li><span class="es">Me duelen los pies.</span><span class="fr">J'ai mal aux pieds.</span></li>
    <li><span class="es">Me encanta esta canción.</span><span class="fr">J'adore cette chanson.</span></li>
  </ul>
  <p class="tip"><strong>Piège :</strong> on ne dit jamais « yo gusto » pour « j'aime ». « Yo gusto » voudrait dire « je plais ».</p>
</section>`,
    qs: [
      { q: 'Me ___ mucho el chocolate.', c: ['gusta', 'gustan', 'gusto'], why: 'Le chocolat (singulier) est le sujet : gusta.' },
      { q: 'Me ___ los perros.', c: ['gustan', 'gusta', 'gusto'], why: 'Los perros (pluriel) est le sujet : gustan.' },
      { q: 'A mi madre ___ gusta leer.', c: ['le', 'la', 'se', 'lo'], why: 'Le pronom de la 3ᵉ personne avec gustar est toujours le (les au pluriel).' },
      { q: '¿___ gusta el cine? (à toi)', c: ['Te', 'Tú', 'Ti', 'Se'], why: 'À toi = te. « A ti » peut s\'ajouter pour insister : A ti te gusta.' },
      { q: 'A nosotros ___ encanta viajar.', c: ['nos', 'os', 'les', 'nosotros'], why: 'À nous = nos.' },
      { q: 'Me ___ la cabeza.', c: ['duele', 'duelen', 'dolo', 'duelo'], why: 'Doler fonctionne comme gustar : la tête (singulier) fait mal → duele.' },
      { q: 'A mis padres ___ gusta la montaña.', c: ['les', 'le', 'se', 'los'], why: 'À eux = les.' },
      { q: 'Nos ___ bailar y cantar.', c: ['gusta', 'gustan', 'gustamos'], why: 'Avec un ou plusieurs infinitifs, toujours au singulier : gusta.' },
      { q: '¿Qué te parece? — Me ___ genial.', c: ['parece', 'parezco', 'parecen'], why: 'Parecer comme gustar : ça me semble génial → me parece.' },
      { q: 'Me ___ dos euros para comprar el billete.', c: ['faltan', 'falta', 'falto'], why: 'Faltar (manquer) : deux euros (pluriel) me manquent → faltan.' },
    ],
  },
  {
    id: 'indef-imperf', name: 'Imparfait ou passé simple', ico: '⇠',
    sum: 'Raconter au passé : décor ou événement ?',
    lesson: `
<section class="card">
  <h2>Le décor et l'action</h2>
  <p>Imagine un film. L'<strong>imparfait</strong> (<span class="es">imperfecto</span>) filme le <strong>décor</strong> : ce qui durait, se répétait, la description. Le <strong>passé simple</strong> (<span class="es">indefinido</span>) filme les <strong>événements</strong> : ce qui a eu lieu une fois, a commencé ou s'est terminé.</p>
  <div class="table-scroll"><table>
    <thead><tr><th>IMPERFECTO</th><th>INDEFINIDO</th></tr></thead>
    <tbody>
      <tr><td>description : <span class="es">Hacía frío, era de noche.</span></td><td>action terminée : <span class="es">Llegué a las diez.</span></td></tr>
      <tr><td>habitude : <span class="es">Cada verano íbamos a Cádiz.</span></td><td>une fois : <span class="es">En 2019 fuimos a Cádiz.</span></td></tr>
      <tr><td>action en cours, interrompue : <span class="es">Dormía…</span></td><td>…l'action qui interrompt : <span class="es">…cuando sonó el teléfono.</span></td></tr>
      <tr><td>âge, heure : <span class="es">Tenía diez años. Eran las tres.</span></td><td>durée fermée : <span class="es">Viví dos años en Lima.</span></td></tr>
    </tbody>
  </table></div>
  <p class="tip"><strong>Indices :</strong> <span class="es">siempre, cada día, antes, de niño, mientras</span> → imperfecto. <span class="es">ayer, un día, de repente, en 2010, durante dos años</span> → indefinido.</p>
</section>`,
    qs: [
      { q: 'Cuando ___ niño, vivía en un pueblo. (ser)', c: ['era', 'fui', 'he sido'], why: 'Description d\'une époque : imperfecto.' },
      { q: 'Ayer ___ al cine con Ana. (ir, yo)', c: ['fui', 'iba', 'he ido'], why: 'Ayer = moment précis et terminé : indefinido.' },
      { q: 'Todos los domingos ___ con mis abuelos. (comer, nosotros)', c: ['comíamos', 'comimos', 'comeremos'], why: 'Habitude (todos los domingos) : imperfecto.' },
      { q: 'Leía un libro cuando ___ el teléfono. (sonar)', c: ['sonó', 'sonaba', 'suena'], why: 'L\'action qui interrompt le décor : indefinido.' },
      { q: '___ las once de la noche cuando llegamos. (ser)', c: ['Eran', 'Fueron', 'Son'], why: 'L\'heure dans un récit au passé : imperfecto.' },
      { q: 'De repente, ___ a llover. (empezar)', c: ['empezó', 'empezaba', 'empieza'], why: 'De repente = un événement soudain : indefinido.' },
      { q: 'Mi abuela ___ muy alta y simpática. (ser)', c: ['era', 'fue', 'es'], why: 'Description physique et de caractère dans le passé : imperfecto.' },
      { q: 'En 2015 ___ dos meses en México. (vivir, yo)', c: ['viví', 'vivía', 'vivo'], why: 'Une durée fermée et datée (deux mois, en 2015) : indefinido.' },
      { q: 'Mientras yo cocinaba, mi hermano ___ la tele. (ver)', c: ['veía', 'vio', 've'], why: 'Deux actions qui durent en même temps (mientras) : imperfecto.' },
      { q: 'Cuando ___ diez años, me regalaron una bici. (tener, yo)', c: ['tenía', 'tuve', 'tengo'], why: 'L\'âge dans le passé : imperfecto.' },
      { q: 'El año pasado ___ mucho para los exámenes. (estudiar, yo)', c: ['estudié', 'estudiaba', 'estudio'], why: 'El año pasado = période terminée, vue comme un bloc : indefinido.' },
      { q: 'Antes ___ mucho, pero ahora no. (fumar, él)', c: ['fumaba', 'fumó', 'fuma'], why: 'Antes = habitude ancienne : imperfecto.' },
    ],
  },
  {
    id: 'subj', name: 'Quand mettre le subjonctif', ico: '◇',
    sum: 'Quiero que, para que, cuando, ojalá…',
    lesson: `
<section class="card">
  <h2>Les déclencheurs</h2>
  <p>Le subjonctif apparaît dans une proposition qui commence par <span class="es">que</span> (ou un mot de liaison) quand ce qui suit n'est <strong>pas présenté comme un fait</strong>.</p>
  <ul>
    <li><strong>Volonté, demande :</strong> <span class="es">quiero que, necesito que, te pido que</span> + subjonctif.</li>
    <li><strong>Émotion :</strong> <span class="es">me alegra que, me molesta que, espero que</span>.</li>
    <li><strong>But :</strong> <span class="es">para que</span> (pour que).</li>
    <li><strong>Futur après cuando :</strong> <span class="es">cuando llegues</span> (quand tu arriveras).</li>
    <li><strong>Souhait :</strong> <span class="es">ojalá</span> (pourvu que).</li>
    <li><strong>Jugement :</strong> <span class="es">es importante que, es posible que, es mejor que</span>.</li>
    <li><strong>Doute, négation d'opinion :</strong> <span class="es">no creo que, dudo que</span>.</li>
  </ul>
  <h3>Mais l'indicatif pour les faits</h3>
  <ul class="examples">
    <li><span class="es">Creo que tiene razón.</span><span class="fr">Je crois qu'il a raison. (opinion affirmée → indicatif)</span></li>
    <li><span class="es">No creo que tenga razón.</span><span class="fr">Je ne crois pas qu'il ait raison. (doute → subjonctif)</span></li>
    <li><span class="es">Cuando llego a casa, ceno.</span><span class="fr">Quand j'arrive à la maison, je dîne. (habitude → indicatif)</span></li>
  </ul>
  <p class="tip">Même sujet dans les deux parties ? Pas de « que » : <span class="es">Quiero ir</span> (je veux y aller) mais <span class="es">Quiero que vayas</span> (je veux que tu y ailles).</p>
</section>`,
    qs: [
      { q: 'Quiero que ___ a mi fiesta. (venir, tú)', c: ['vengas', 'vienes', 'vendrás'], why: 'Quiero que + subjonctif (volonté sur quelqu\'un d\'autre).' },
      { q: 'Cuando ___ a Madrid, te llamaré. (llegar, yo)', c: ['llegue', 'llegaré', 'llego'], why: 'Cuando + futur → subjonctif présent en espagnol.' },
      { q: 'Ojalá ___ buen tiempo mañana. (hacer)', c: ['haga', 'hace', 'hará'], why: 'Ojalá (pourvu que) + subjonctif.' },
      { q: 'Te lo explico para que lo ___. (entender, tú)', c: ['entiendas', 'entiendes', 'entender'], why: 'Para que (pour que) + subjonctif.' },
      { q: 'Creo que ___ razón. (tener, él)', c: ['tiene', 'tenga', 'tendría'], why: 'Creo que affirme une opinion : indicatif.' },
      { q: 'No creo que ___ razón. (tener, él)', c: ['tenga', 'tiene', 'tendrá'], why: 'No creo que exprime un doute : subjonctif.' },
      { q: 'Es importante que ___ cada día. (estudiar, vosotros)', c: ['estudiéis', 'estudiáis', 'estudiar'], why: 'Es importante que + subjonctif.' },
      { q: 'Cuando ___ a casa, siempre ceno. (llegar, yo)', c: ['llego', 'llegue', 'llegaré'], why: 'Ici cuando décrit une habitude, pas le futur : indicatif.' },
      { q: 'Espero que ___ bien. (estar, tú)', c: ['estés', 'estás', 'estarás'], why: 'Esperar que (souhait) + subjonctif.' },
      { q: 'Quiero ___ al cine esta noche. (ir, yo)', c: ['ir', 'vaya', 'voy'], why: 'Même sujet (je veux, moi j\'irai) : infinitif, sans que.' },
      { q: 'Me alegra que ___ aquí. (estar, vosotros)', c: ['estéis', 'estáis', 'estar'], why: 'Me alegra que (émotion) + subjonctif.' },
    ],
  },
  {
    id: 'articles', name: 'Genre & articles', ico: '⚥',
    sum: 'El o la ? Les pièges du genre.',
    lesson: `
<section class="card">
  <h2>Les articles</h2>
  <div class="table-scroll"><table>
    <thead><tr><th></th><th>Masculin</th><th>Féminin</th></tr></thead>
    <tbody>
      <tr><td>défini singulier</td><td class="es">el</td><td class="es">la</td></tr>
      <tr><td>défini pluriel</td><td class="es">los</td><td class="es">las</td></tr>
      <tr><td>indéfini singulier</td><td class="es">un</td><td class="es">una</td></tr>
      <tr><td>indéfini pluriel</td><td class="es">unos</td><td class="es">unas</td></tr>
    </tbody>
  </table></div>
  <p class="tip"><span class="es">a + el = al</span> et <span class="es">de + el = del</span> : <span class="es">Voy al cine. Vengo del trabajo.</span></p>
  <h2>Trouver le genre</h2>
  <ul>
    <li>En général : <strong>-o → masculin</strong>, <strong>-a → féminin</strong>.</li>
    <li><strong>-ción, -sión, -dad, -tad, -tud</strong> → féminin : <span class="es">la canción, la ciudad, la libertad</span>.</li>
    <li>Mots grecs en <strong>-ma</strong> → masculin : <span class="es">el problema, el tema, el sistema, el idioma, el clima</span>.</li>
    <li>Exceptions à connaître : <span class="es">la mano, la radio, la foto, la moto</span> (féminins) ; <span class="es">el día, el mapa, el planeta, el sofá</span> (masculins).</li>
    <li>Féminins qui commencent par un <strong>a tonique</strong> prennent <span class="es">el</span> au singulier : <span class="es">el agua fría, el águila, el hambre</span>, mais <span class="es">las aguas</span>.</li>
  </ul>
  <h3>Genres différents du français</h3>
  <p><span class="es">el coche</span> (la voiture), <span class="es">el árbol</span>, <span class="es">la leche</span> (le lait), <span class="es">la sal</span>, <span class="es">la nariz</span> (le nez), <span class="es">el color</span>, <span class="es">el dolor</span>, <span class="es">la flor</span>, <span class="es">el mar</span>, <span class="es">el puente</span>, <span class="es">la sangre</span>, <span class="es">el equipo</span>.</p>
</section>`,
    qs: [
      { q: '___ problema es difícil.', c: ['El', 'La'], why: 'Problema vient du grec : masculin malgré le -a.' },
      { q: '___ mano derecha.', c: ['La', 'El'], why: 'Mano est féminin malgré le -o.' },
      { q: '___ agua está fría.', c: ['El', 'La', 'Lo'], why: 'Agua est féminin (fría), mais prend el car il commence par un a tonique.' },
      { q: '___ canción es preciosa.', c: ['La', 'El'], why: 'Les mots en -ción sont féminins.' },
      { q: 'Voy ___ cine esta tarde.', c: ['al', 'a el', 'del', 'a la'], why: 'a + el = al (obligatoire).' },
      { q: '___ día está soleado.', c: ['El', 'La'], why: 'Día est masculin malgré le -a.' },
      { q: '___ ciudad es muy bonita.', c: ['La', 'El'], why: 'Les mots en -dad sont féminins.' },
      { q: 'Me gusta ___ leche.', c: ['la', 'el', 'lo'], why: 'Leche est féminin en espagnol (le lait).' },
      { q: 'Vengo ___ supermercado.', c: ['del', 'de el', 'al', 'de la'], why: 'de + el = del.' },
      { q: '___ coche de mi padre es rojo.', c: ['El', 'La'], why: 'Coche est masculin (la voiture en français).' },
    ],
  },
  {
    id: 'pronoms', name: 'Pronoms compléments', ico: '↺',
    sum: 'Lo, la, le, se lo… et où les placer.',
    lesson: `
<section class="card">
  <h2>COD et COI</h2>
  <div class="table-scroll"><table>
    <thead><tr><th>Personne</th><th>COD (le, la)</th><th>COI (lui, leur)</th></tr></thead>
    <tbody>
      <tr><td>yo</td><td class="es">me</td><td class="es">me</td></tr>
      <tr><td>tú</td><td class="es">te</td><td class="es">te</td></tr>
      <tr><td>él / ella / usted</td><td class="es">lo / la</td><td class="es">le</td></tr>
      <tr><td>nosotros</td><td class="es">nos</td><td class="es">nos</td></tr>
      <tr><td>vosotros</td><td class="es">os</td><td class="es">os</td></tr>
      <tr><td>ellos / ellas / ustedes</td><td class="es">los / las</td><td class="es">les</td></tr>
    </tbody>
  </table></div>
  <h3>Où les placer ?</h3>
  <ul>
    <li><strong>Avant</strong> un verbe conjugué : <span class="es">Lo veo.</span> (je le vois)</li>
    <li><strong>Collé à la fin</strong> d'un infinitif, d'un gérondif ou d'un impératif affirmatif : <span class="es">Quiero verlo. Estoy haciéndolo. ¡Dímelo!</span></li>
    <li>Avec infinitif ou gérondif, les deux places sont possibles : <span class="es">Lo quiero ver = Quiero verlo.</span></li>
  </ul>
  <h3>Les deux ensemble : COI avant COD</h3>
  <p><span class="es">Me lo das.</span> (Tu me le donnes.) Et <strong>le / les devient se</strong> devant lo, la, los, las : <span class="es">Se lo doy</span> (je le lui donne), jamais « le lo ».</p>
</section>`,
    qs: [
      { q: '¿Ves a María? — Sí, ___ veo.', c: ['la', 'le', 'lo', 'se'], why: 'COD féminin (María) : la.' },
      { q: '¿Tienes el libro? — Sí, ___ tengo.', c: ['lo', 'le', 'la', 'se'], why: 'COD masculin (el libro) : lo.' },
      { q: 'Escribo a mi abuela: ___ escribo una carta.', c: ['le', 'la', 'lo', 'se'], why: 'COI (à ma grand-mère) : le, au masculin comme au féminin.' },
      { q: 'Le doy el regalo a Juan → ___ doy.', c: ['Se lo', 'Le lo', 'Lo le', 'Se le'], why: 'Le + lo devient se lo.' },
      { q: 'Quiero ___ (comprar + lo).', c: ['comprarlo', 'lo comprar', 'comprar lo', 'comprarle'], why: 'Le pronom se colle à la fin de l\'infinitif.' },
      { q: '¡___! (dar + me + lo, tú)', c: ['Dámelo', 'Me lo da', 'Dalome', 'Lo dame'], why: 'Impératif affirmatif : pronoms collés à la fin, COI (me) avant COD (lo). Accent pour garder l\'accent tonique.' },
      { q: '¿Las llaves? Ya ___ he encontrado.', c: ['las', 'les', 'los', 'la'], why: 'COD féminin pluriel (las llaves) : las.' },
      { q: 'A mis padres ___ llamo cada domingo.', c: ['los', 'les', 'las', 'lo'], why: 'Llamar a alguien : COD → los (en Espagne on entend aussi « les », mais los est la norme).' },
      { q: 'Estoy ___ (haciendo + lo).', c: ['haciéndolo', 'lo haciendo', 'haciendolo', 'haciendo lo'], why: 'Collé au gérondif, avec un accent écrit : haciéndolo.' },
      { q: 'Te ___ explico mañana (la lección).', c: ['la', 'le', 'se', 'lo'], why: 'Te (COI) + la (COD, la lección).' },
    ],
  },
  {
    id: 'accents', name: 'Accents & petits mots', ico: '´',
    sum: 'Tú/tu, sí/si, qué/que, porque/por qué…',
    lesson: `
<section class="card">
  <h2>L'accent qui change le sens</h2>
  <p>Certains petits mots s'écrivent avec ou sans accent selon leur rôle. Ça s'entend pareil, mais ça ne veut pas dire la même chose.</p>
  <div class="table-scroll"><table>
    <thead><tr><th>Avec accent</th><th>Sans accent</th></tr></thead>
    <tbody>
      <tr><td><span class="es">tú</span> = toi, tu (pronom)</td><td><span class="es">tu</span> = ton, ta (possessif)</td></tr>
      <tr><td><span class="es">él</span> = lui, il</td><td><span class="es">el</span> = le (article)</td></tr>
      <tr><td><span class="es">sí</span> = oui</td><td><span class="es">si</span> = si (condition)</td></tr>
      <tr><td><span class="es">mí</span> = moi (après préposition)</td><td><span class="es">mi</span> = mon, ma</td></tr>
      <tr><td><span class="es">sé</span> = je sais</td><td><span class="es">se</span> = se (pronom)</td></tr>
      <tr><td><span class="es">más</span> = plus</td><td><span class="es">mas</span> = mais (littéraire)</td></tr>
      <tr><td><span class="es">té</span> = le thé</td><td><span class="es">te</span> = te (pronom)</td></tr>
    </tbody>
  </table></div>
  <h3>Les mots interrogatifs</h3>
  <p>Dans une question (directe ou indirecte), <span class="es">qué, quién, cómo, cuándo, dónde, cuánto, cuál</span> prennent un accent. Et la question s'ouvre avec <strong>¿</strong>, l'exclamation avec <strong>¡</strong>.</p>
  <ul class="examples">
    <li><span class="es">¿Por qué estudias? — Porque me gusta.</span><span class="fr">Pourquoi tu étudies ? — Parce que ça me plaît.</span></li>
    <li><span class="es">No sé dónde vive.</span><span class="fr">Je ne sais pas où il habite.</span></li>
    <li><span class="es">La casa donde vivo.</span><span class="fr">La maison où j'habite. (pas une question → pas d'accent)</span></li>
  </ul>
</section>`,
    qs: [
      { q: '¿___ quieres un café? (Toi)', c: ['Tú', 'Tu'], why: 'Pronom sujet (toi) : tú avec accent.' },
      { q: '___ hermano es muy alto. (Ton)', c: ['Tu', 'Tú'], why: 'Possessif (ton) : tu sans accent.' },
      { q: '¿Vienes? — ___, claro.', c: ['Sí', 'Si'], why: 'Oui : sí avec accent.' },
      { q: '___ llueve, no salimos.', c: ['Si', 'Sí'], why: 'Condition (si) : sans accent.' },
      { q: '¿___ no vienes? — ___ estoy enfermo.', c: ['Por qué / Porque', 'Porque / Por qué', 'Por que / Porqué', 'Porqué / Porque'], why: 'Pourquoi = por qué (deux mots, accent). Parce que = porque (un mot).' },
      { q: 'Este regalo es para ___. (moi)', c: ['mí', 'mi', 'me', 'yo'], why: 'Après une préposition : mí avec accent.' },
      { q: 'No ___ dónde está. (je sais)', c: ['sé', 'se'], why: 'Je sais = sé (verbe saber), avec accent.' },
      { q: '¿___ hora es?', c: ['Qué', 'Que'], why: 'Mot interrogatif : qué avec accent.' },
      { q: 'Creo ___ tienes razón.', c: ['que', 'qué'], why: 'Conjonction (que) : pas d\'accent, ce n\'est pas une question.' },
      { q: '___ es mi amigo Pablo. (Lui)', c: ['Él', 'El'], why: 'Pronom (il, lui) : él avec accent.' },
    ],
  },
  {
    id: 'muy-mucho', name: 'Muy, mucho, hay, tener que', ico: '+',
    sum: 'Les petits mots qu\'on confond tout le temps.',
    lesson: `
<section class="card">
  <h2>Muy ou mucho ?</h2>
  <ul>
    <li><span class="es">muy</span> + <strong>adjectif ou adverbe</strong> : <span class="es">muy bonito, muy bien, muy tarde</span>.</li>
    <li><span class="es">mucho</span> après un <strong>verbe</strong> : <span class="es">Trabajo mucho.</span> (invariable)</li>
    <li><span class="es">mucho/a/os/as</span> devant un <strong>nom</strong>, accordé : <span class="es">mucha gente, muchos libros</span>.</li>
  </ul>
  <h2>Hay ou está ?</h2>
  <ul>
    <li><span class="es">hay</span> = il y a ; pour <strong>présenter</strong> quelque chose d'indéfini : <span class="es">Hay un banco en la plaza.</span></li>
    <li><span class="es">está / están</span> = se trouve ; pour situer quelque chose de <strong>connu</strong> : <span class="es">El banco está en la plaza.</span></li>
  </ul>
  <p class="tip"><span class="es">Hay</span> ne change jamais : <span class="es">hay un libro, hay dos libros</span>.</p>
  <h2>Devoir : tener que, hay que, deber</h2>
  <ul>
    <li><span class="es">tener que</span> + infinitif = devoir (obligation personnelle) : <span class="es">Tengo que estudiar.</span></li>
    <li><span class="es">hay que</span> + infinitif = il faut (général) : <span class="es">Hay que beber agua.</span></li>
    <li><span class="es">deber</span> + infinitif = devoir (moral, conseil) : <span class="es">Debes descansar.</span></li>
  </ul>
</section>`,
    qs: [
      { q: 'Esta película es ___ interesante.', c: ['muy', 'mucho', 'mucha'], why: 'Devant un adjectif : muy.' },
      { q: 'Mi padre trabaja ___.', c: ['mucho', 'muy', 'muchos'], why: 'Après un verbe : mucho (invariable).' },
      { q: 'Hay ___ gente en la calle.', c: ['mucha', 'muy', 'mucho', 'muchas'], why: 'Devant un nom, mucho s\'accorde : gente est féminin singulier → mucha.' },
      { q: '___ un supermercado cerca de mi casa.', c: ['Hay', 'Está', 'Es', 'Tiene'], why: 'On présente quelque chose d\'indéfini (un supermercado) : hay.' },
      { q: 'El supermercado ___ cerca de mi casa.', c: ['está', 'hay', 'es'], why: 'On situe quelque chose de connu (el supermercado) : estar.' },
      { q: 'Mañana ___ que levantarme temprano.', c: ['tengo', 'hay', 'debo'], why: 'Obligation personnelle avec que : tener que.' },
      { q: 'Para aprender un idioma ___ practicar cada día.', c: ['hay que', 'tengo', 'hay', 'está que'], why: 'Obligation générale, impersonnelle : hay que.' },
      { q: 'En la mesa ___ tres libros.', c: ['hay', 'han', 'están', 'hayan'], why: 'Hay est invariable, même au pluriel.' },
      { q: 'Hablas español ___ bien.', c: ['muy', 'mucho', 'mucha'], why: 'Devant un adverbe (bien) : muy.' },
      { q: 'Tengo ___ amigos en Madrid.', c: ['muchos', 'muy', 'mucho', 'muchas'], why: 'Devant un nom masculin pluriel : muchos.' },
    ],
  },
];

/* Phrases à conjuguer en contexte. t = temps, v = verbe, p = personne, a = réponse.
   Plusieurs réponses acceptées : séparées par « / ». */
const CONTEXT = [
  // Présent
  { t: 'presente', s: 'Todos los días ___ el autobús a las ocho.', v: 'tomar', p: 'yo', a: 'tomo', fr: 'Tous les jours je prends le bus à huit heures.' },
  { t: 'presente', s: '¿Dónde ___ tus padres?', v: 'vivir', p: 'ellos', a: 'viven', fr: 'Où habitent tes parents ?' },
  { t: 'presente', s: 'No ___ nada, ¿puedes repetir?', v: 'entender', p: 'yo', a: 'entiendo', fr: 'Je ne comprends rien, tu peux répéter ?' },
  { t: 'presente', s: 'Mi hermana ___ que el examen es fácil.', v: 'pensar', p: 'ella', a: 'piensa', fr: 'Ma sœur pense que l\'examen est facile.' },
  { t: 'presente', s: 'Esta noche ___ con mis amigos.', v: 'salir', p: 'yo', a: 'salgo', fr: 'Ce soir je sors avec mes amis.' },
  { t: 'presente', s: '¿A qué hora ___ la clase?', v: 'empezar', p: 'ella', a: 'empieza', fr: 'À quelle heure commence le cours ?' },
  { t: 'presente', s: 'Nosotros ___ al fútbol los sábados.', v: 'jugar', p: 'nosotros', a: 'jugamos', fr: 'Nous jouons au foot le samedi.' },
  { t: 'presente', s: '¿___ a mi profesor de español?', v: 'conocer', p: 'tú', a: 'conoces', fr: 'Tu connais mon prof d\'espagnol ?' },
  { t: 'presente', s: 'Yo siempre ___ la verdad.', v: 'decir', p: 'yo', a: 'digo', fr: 'Je dis toujours la vérité.' },
  { t: 'presente', s: 'En el restaurante, ellos ___ una paella.', v: 'pedir', p: 'ellos', a: 'piden', fr: 'Au restaurant, ils commandent une paella.' },
  // Passé simple
  { t: 'indefinido', s: 'Ayer ___ una paella enorme.', v: 'comer', p: 'yo', a: 'comí', fr: 'Hier j\'ai mangé une énorme paella.' },
  { t: 'indefinido', s: 'El verano pasado ___ a Perú.', v: 'ir', p: 'nosotros', a: 'fuimos', fr: 'L\'été dernier nous sommes allés au Pérou.' },
  { t: 'indefinido', s: '¿Qué ___ el fin de semana pasado?', v: 'hacer', p: 'tú', a: 'hiciste', fr: 'Qu\'as-tu fait le week-end dernier ?' },
  { t: 'indefinido', s: 'Anoche no ___ salir, estaba enfermo.', v: 'poder', p: 'yo', a: 'pude', fr: 'Hier soir je n\'ai pas pu sortir, j\'étais malade.' },
  { t: 'indefinido', s: 'Cervantes ___ en 1547.', v: 'nacer', p: 'él', a: 'nació', fr: 'Cervantes est né en 1547.' },
  { t: 'indefinido', s: 'Mis amigos ___ a mi casa el domingo.', v: 'venir', p: 'ellos', a: 'vinieron', fr: 'Mes amis sont venus chez moi dimanche.' },
  { t: 'indefinido', s: 'Ayer ___ a casa muy tarde.', v: 'llegar', p: 'yo', a: 'llegué', fr: 'Hier je suis rentré très tard.' },
  { t: 'indefinido', s: 'Ella me ___ la verdad.', v: 'decir', p: 'ella', a: 'dijo', fr: 'Elle m\'a dit la vérité.' },
  { t: 'indefinido', s: 'El niño ___ diez horas seguidas.', v: 'dormir', p: 'él', a: 'durmió', fr: 'L\'enfant a dormi dix heures d\'affilée.' },
  { t: 'indefinido', s: 'Hace dos años ___ un coche nuevo.', v: 'tener', p: 'nosotros', a: 'tuvimos', fr: 'Il y a deux ans nous avons eu une nouvelle voiture.' },
  // Imparfait
  { t: 'imperfecto', s: 'Cuando era pequeño, ___ en un pueblo.', v: 'vivir', p: 'yo', a: 'vivía', fr: 'Quand j\'étais petit, j\'habitais dans un village.' },
  { t: 'imperfecto', s: 'Antes mi padre ___ en un banco.', v: 'trabajar', p: 'él', a: 'trabajaba', fr: 'Avant, mon père travaillait dans une banque.' },
  { t: 'imperfecto', s: 'Todos los veranos ___ a la playa.', v: 'ir', p: 'nosotros', a: 'íbamos', fr: 'Tous les étés nous allions à la plage.' },
  { t: 'imperfecto', s: 'La casa ___ grande y tenía un jardín.', v: 'ser', p: 'ella', a: 'era', fr: 'La maison était grande et avait un jardin.' },
  { t: 'imperfecto', s: 'De niños, ___ dibujos animados cada tarde.', v: 'ver', p: 'nosotros', a: 'veíamos', fr: 'Enfants, nous regardions des dessins animés chaque après-midi.' },
  { t: 'imperfecto', s: 'Mientras tú ___, yo cocinaba.', v: 'estudiar', p: 'tú', a: 'estudiabas', fr: 'Pendant que tu étudiais, je cuisinais.' },
  { t: 'imperfecto', s: 'En aquella época, mis abuelos no ___ coche.', v: 'tener', p: 'ellos', a: 'tenían', fr: 'À cette époque, mes grands-parents n\'avaient pas de voiture.' },
  { t: 'imperfecto', s: 'Hacía frío y ___ mucho.', v: 'llover', p: 'él', a: 'llovía', fr: 'Il faisait froid et il pleuvait beaucoup.' },
  // Passé composé
  { t: 'perfecto', s: 'Hoy ___ mucho en la oficina.', v: 'trabajar', p: 'yo', a: 'he trabajado', fr: 'Aujourd\'hui j\'ai beaucoup travaillé au bureau.' },
  { t: 'perfecto', s: '¿___ alguna vez en México?', v: 'estar', p: 'tú', a: 'has estado', fr: 'Es-tu déjà allé au Mexique ?' },
  { t: 'perfecto', s: 'Todavía no ___ los deberes.', v: 'hacer', p: 'nosotros', a: 'hemos hecho', fr: 'Nous n\'avons pas encore fait les devoirs.' },
  { t: 'perfecto', s: 'Esta mañana Ana me ___ un mensaje.', v: 'escribir', p: 'ella', a: 'ha escrito', fr: 'Ce matin Ana m\'a écrit un message.' },
  { t: 'perfecto', s: '¿Quién ___ la ventana?', v: 'abrir', p: 'él', a: 'ha abierto', fr: 'Qui a ouvert la fenêtre ?' },
  { t: 'perfecto', s: 'Este año mis padres ___ dos veces a España.', v: 'volver', p: 'ellos', a: 'han vuelto', fr: 'Cette année mes parents sont retournés deux fois en Espagne.' },
  { t: 'perfecto', s: 'Nunca ___ una película tan mala.', v: 'ver', p: 'yo', a: 'he visto', fr: 'Je n\'ai jamais vu un film aussi mauvais.' },
  { t: 'perfecto', s: '¿Ya ___ la mesa? (vosotros)', v: 'poner', p: 'vosotros', a: 'habéis puesto', fr: 'Vous avez déjà mis la table ?' },
  // Futur
  { t: 'futuro', s: 'Mañana ___ en casa todo el día.', v: 'estar', p: 'yo', a: 'estaré', fr: 'Demain je serai à la maison toute la journée.' },
  { t: 'futuro', s: 'El año que viene ___ en Madrid.', v: 'vivir', p: 'nosotros', a: 'viviremos', fr: 'L\'année prochaine nous vivrons à Madrid.' },
  { t: 'futuro', s: '¿___ a mi fiesta el sábado?', v: 'venir', p: 'tú', a: 'vendrás', fr: 'Tu viendras à ma fête samedi ?' },
  { t: 'futuro', s: 'Te lo ___ todo mañana.', v: 'decir', p: 'yo', a: 'diré', fr: 'Je te dirai tout demain.' },
  { t: 'futuro', s: 'Con este trabajo, ___ más dinero.', v: 'tener', p: 'ellos', a: 'tendrán', fr: 'Avec ce travail, ils auront plus d\'argent.' },
  { t: 'futuro', s: 'No sé si ___ terminar a tiempo.', v: 'poder', p: 'yo', a: 'podré', fr: 'Je ne sais pas si je pourrai finir à temps.' },
  { t: 'futuro', s: 'Mañana ___ sol en todo el país.', v: 'hacer', p: 'él', a: 'hará', fr: 'Demain il fera soleil dans tout le pays.' },
  { t: 'futuro', s: 'Pronto ___ los resultados del examen.', v: 'saber', p: 'nosotros', a: 'sabremos', fr: 'Bientôt nous connaîtrons les résultats de l\'examen.' },
  // Conditionnel
  { t: 'condicional', s: 'Me ___ viajar a Argentina.', v: 'gustar', p: 'me gusta → ?', a: 'gustaría', fr: 'J\'aimerais voyager en Argentine.' },
  { t: 'condicional', s: '¿___ ayudarme con los deberes?', v: 'poder', p: 'tú', a: 'podrías', fr: 'Pourrais-tu m\'aider pour les devoirs ?' },
  { t: 'condicional', s: 'Yo que tú, ___ más.', v: 'estudiar', p: 'yo', a: 'estudiaría', fr: 'À ta place, j\'étudierais plus.' },
  { t: 'condicional', s: 'Con más dinero, ___ una casa en la playa.', v: 'tener', p: 'nosotros', a: 'tendríamos', fr: 'Avec plus d\'argent, nous aurions une maison à la plage.' },
  { t: 'condicional', s: 'Dijo que ___ a las nueve.', v: 'venir', p: 'él', a: 'vendría', fr: 'Il a dit qu\'il viendrait à neuf heures.' },
  { t: 'condicional', s: '¿Qué ___ vosotros en mi lugar?', v: 'hacer', p: 'vosotros', a: 'haríais', fr: 'Que feriez-vous à ma place ?' },
  { t: 'condicional', s: 'Yo no ___ eso a nadie.', v: 'decir', p: 'yo', a: 'diría', fr: 'Je ne dirais ça à personne.' },
  { t: 'condicional', s: 'Mis padres ___ vivir en el campo.', v: 'preferir', p: 'ellos', a: 'preferirían', fr: 'Mes parents préféreraient vivre à la campagne.' },
  // Subjonctif
  { t: 'subjuntivo', s: 'Quiero que ___ conmigo.', v: 'venir', p: 'tú', a: 'vengas', fr: 'Je veux que tu viennes avec moi.' },
  { t: 'subjuntivo', s: 'Ojalá ___ buen tiempo el sábado.', v: 'hacer', p: 'él', a: 'haga', fr: 'Pourvu qu\'il fasse beau samedi.' },
  { t: 'subjuntivo', s: 'Cuando ___ a casa, llámame.', v: 'llegar', p: 'tú', a: 'llegues', fr: 'Quand tu arriveras à la maison, appelle-moi.' },
  { t: 'subjuntivo', s: 'Es importante que ___ la verdad.', v: 'saber', p: 'ellos', a: 'sepan', fr: 'Il est important qu\'ils sachent la vérité.' },
  { t: 'subjuntivo', s: 'Te lo explico para que lo ___.', v: 'entender', p: 'tú', a: 'entiendas', fr: 'Je te l\'explique pour que tu le comprennes.' },
  { t: 'subjuntivo', s: 'No creo que ___ en casa ahora.', v: 'estar', p: 'ella', a: 'esté', fr: 'Je ne crois pas qu\'elle soit à la maison maintenant.' },
  { t: 'subjuntivo', s: 'Espero que te ___ bien en el examen.', v: 'ir', p: 'él', a: 'vaya', fr: 'J\'espère que ton examen se passera bien.' },
  { t: 'subjuntivo', s: 'Mis padres quieren que ___ medicina.', v: 'estudiar', p: 'yo', a: 'estudie', fr: 'Mes parents veulent que j\'étudie la médecine.' },
  { t: 'subjuntivo', s: 'Es mejor que ___ temprano.', v: 'salir', p: 'nosotros', a: 'salgamos', fr: 'Il vaut mieux que nous partions tôt.' },
  { t: 'subjuntivo', s: 'Cuando ___ mayor, seré médico.', v: 'ser', p: 'yo', a: 'sea', fr: 'Quand je serai grand, je serai médecin.' },
];
function contextFor(tense) { return CONTEXT.filter(c => c.t === tense); }

// ---------- Scores ----------
function gramStats(id) {
  if (!S.gram) S.gram = {};
  return S.gram[id] || (S.gram[id] = { ok: 0, ko: 0, best: null });
}
function gradeGram(id, ok) {
  const g = gramStats(id);
  if (ok) g.ok++; else g.ko++;
  logDay(ok);
  saveState();
}

// ---------- Vues ----------
function grammarTiles(limit) {
  const list = limit ? GRAMMAR.slice(0, limit) : GRAMMAR;
  return list.map(g => {
    const st = gramStats(g.id);
    return `<a class="tile gtile" href="#/gram/${g.id}"><div class="name"><span class="gico">${g.ico}</span>${esc(g.name)}</div>
      <div class="lbl">${esc(g.sum)}</div>
      <div class="lbl">${st.best != null ? `Meilleur score : <strong>${st.best} %</strong>` : 'Pas encore fait'}</div></a>`;
  }).join('');
}
function viewGrammar(id) {
  const g = GRAMMAR.find(x => x.id === id);
  if (g) return viewGrammarTopic(g);
  app.innerHTML = `
    <h1>Grammaire<small>gramática</small></h1>
    <p class="lead">Une fiche courte, puis un QCM où chaque réponse est expliquée.</p>
    <div class="tiles gtiles">${grammarTiles()}</div>
    <h2>Entraînements mélangés</h2>
    <section class="card"><div class="row between"><div class="grow"><h2>Reconnaître le temps</h2>
      <p class="muted">Une forme conjuguée s'affiche : à quel temps est-elle ? Idéal pour ne plus confondre <span class="es">comía</span> et <span class="es">comería</span>.</p></div>
      <button class="btn primary" data-act="recognize">Commencer →</button></div></section>
    <section class="card"><div class="row between"><div class="grow"><h2>Phrases en contexte, tous temps</h2>
      <p class="muted">${CONTEXT.length} phrases à compléter, tous les temps mélangés. Le temps est indiqué à chaque question.</p></div>
      <button class="btn primary" data-act="context">Commencer →</button></div></section>`;
  app.onclick = e => {
    const act = e.target.closest('[data-act]');
    if (!act) return;
    if (act.dataset.act === 'recognize') startRecognize();
    if (act.dataset.act === 'context') startContext(Object.keys(TENSES), 15);
  };
}
function viewGrammarTopic(g) {
  const st = gramStats(g.id);
  app.innerHTML = `
    <p><a href="#/gram">← Grammaire</a></p>
    <h1>${esc(g.name)}</h1>
    <p class="lead">${esc(g.sum)}</p>
    ${g.lesson}
    <section class="card hero"><div class="row between"><div class="grow"><h2>Je m'entraîne</h2>
      <p>${g.qs.length} questions, chacune avec son explication.${st.best != null ? ` Meilleur score : <strong>${st.best} %</strong>.` : ''}</p></div>
      <button class="btn primary" data-act="quiz">Commencer →</button></div></section>`;
  app.onclick = e => { if (e.target.closest('[data-act="quiz"]')) startGrammarQuiz(g); };
}
function startGrammarQuiz(g) {
  let firstOk = 0;
  const qs = shuffle(g.qs).map(item => {
    const correct = item.c[0];
    return {
      type: 'qcm', choices: shuffle(item.c), correct, lang: 'es', small: true,
      label: g.name + ' — complète la phrase',
      prompt: item.q, answer: item.q.replace('___', correct.split(' / ')[0]).replace('___', correct.split(' / ')[1] || ''),
      say: item.q.replace('___', correct.split(' / ')[0]).replace('___', correct.split(' / ')[1] || '').replace(/\(.*?\)/g, ''),
      note: item.why,
      recap: item.q, recapAnswer: correct,
      grade: ok => { gradeGram(g.id, ok); if (ok) firstOk++; },
    };
  });
  runQuiz({
    title: g.name, questions: qs, again: () => startGrammarQuiz(g),
    onFinish: () => {
      const st = gramStats(g.id), score = Math.round(100 * firstOk / qs.length);
      st.best = Math.max(st.best || 0, score);
      saveState();
    },
  });
}
// Phrases en contexte : on tape la forme conjuguée.
function startContext(tenses, n) {
  let items = shuffle(CONTEXT.filter(c => tenses.includes(c.t)));
  if (n) items = items.slice(0, n);
  runQuiz({
    title: tenses.length === 1 ? 'Phrases en contexte — ' + TENSES[tenses[0]].name : 'Phrases en contexte',
    again: () => startContext(tenses, n),
    questions: items.map(c => ({
      type: 'input', lang: 'es', small: true,
      label: TENSES[c.t].name + ' — complète la phrase',
      prompt: c.s, sub: c.fr, person: `${c.v} → ${c.p}`,
      answer: c.a, say: c.s.replace('___', c.a.split(' / ')[0]).replace(/\(.*?\)/g, ''),
      note: `${c.s.replace('___', c.a.split(' / ')[0])}`,
      recap: c.s, recapAnswer: c.a,
      check: input => checkAnswer(input, [c.a], { stripPronoun: true }),
      grade: ok => { if (verbByInf(c.v)) gradeConj(c.t, c.v, ok); else { logDay(ok); saveState(); } },
    })),
  });
}
// Reconnaître le temps d'une forme : seules les formes qui n'existent qu'à un seul temps sont proposées.
function startRecognize(n) {
  n = n || 15;
  const keys = Object.keys(TENSES), qs = [], seen = new Set();
  let guard = 0;
  while (qs.length < n && guard++ < 1000) {
    const v = pick(VERBS), t = pick(keys), p = Math.floor(Math.random() * 6);
    const form = conjugate(v, t).forms[p];
    if (seen.has(form)) continue;
    const tensesWith = keys.filter(k => conjugate(v, k).forms.includes(form));
    if (tensesWith.length !== 1) continue;
    seen.add(form);
    // Les temps qui se ressemblent en premier dans les fausses réponses.
    const near = { imperfecto: ['condicional', 'indefinido'], condicional: ['imperfecto', 'futuro'], futuro: ['condicional', 'presente'],
      presente: ['subjuntivo', 'indefinido'], subjuntivo: ['presente', 'imperfecto'], indefinido: ['imperfecto', 'perfecto'], perfecto: ['indefinido', 'imperfecto'] }[t];
    const wrong = near.concat(shuffle(keys.filter(k => k !== t && !near.includes(k)))).slice(0, 3);
    const persons = conjugate(v, t).forms.map((f, i) => f === form ? PERSONS[i] : null).filter(Boolean).join(' ou ');
    qs.push({
      type: 'qcm', lang: 'fr', choices: shuffle([t, ...wrong].map(k => TENSES[k].name)), correct: TENSES[t].name,
      label: 'À quel temps est cette forme ?', prompt: form, sub: `${v.inf} — ${v.fr}`, sayPrompt: true,
      answer: TENSES[t].name,
      note: `${form} : ${v.inf}, ${TENSES[t].name.toLowerCase()} (${TENSES[t].es}), ${persons}.`,
      recap: form, recapAnswer: TENSES[t].name,
      grade: ok => gradeGram('reconnaitre', ok),
    });
  }
  runQuiz({ title: 'Reconnaître le temps', questions: qs, again: () => startRecognize(n) });
}

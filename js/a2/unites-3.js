/* Parcours A2 — unités 9 à 12. */

A2_UNITS.push({
  id: 'viajes', titre: 'Vacaciones y viajes', fr: 'Raconter un voyage au passé simple', ico: '✈️',
  objectifs: ['Raconter des vacances passées', 'Le pretérito indefinido (réguliers et irréguliers)', 'Les marqueurs : ayer, el año pasado, hace dos años, en 2023', 'Indefinido ou perfecto ?'],
  liens: [['#/conj/indefinido', 'Passé simple'], ['#/conj/perfecto', 'Passé composé']],
  fiche: `
<section class="card">
  <h2>Le pretérito indefinido</h2>
  <div class="table-scroll"><table>
    <thead><tr><th></th><th>viajar</th><th>comer / salir</th><th>ir / ser</th><th>estar</th><th>hacer</th><th>tener</th></tr></thead>
    <tbody>
      <tr><td>yo</td><td class="es">viajé</td><td class="es">comí</td><td class="es">fui</td><td class="es">estuve</td><td class="es">hice</td><td class="es">tuve</td></tr>
      <tr><td>tú</td><td class="es">viajaste</td><td class="es">comiste</td><td class="es">fuiste</td><td class="es">estuviste</td><td class="es">hiciste</td><td class="es">tuviste</td></tr>
      <tr><td>él/ella</td><td class="es">viajó</td><td class="es">comió</td><td class="es">fue</td><td class="es">estuvo</td><td class="es">hizo</td><td class="es">tuvo</td></tr>
      <tr><td>nosotros</td><td class="es">viajamos</td><td class="es">comimos</td><td class="es">fuimos</td><td class="es">estuvimos</td><td class="es">hicimos</td><td class="es">tuvimos</td></tr>
      <tr><td>vosotros</td><td class="es">viajasteis</td><td class="es">comisteis</td><td class="es">fuisteis</td><td class="es">estuvisteis</td><td class="es">hicisteis</td><td class="es">tuvisteis</td></tr>
      <tr><td>ellos</td><td class="es">viajaron</td><td class="es">comieron</td><td class="es">fueron</td><td class="es">estuvieron</td><td class="es">hicieron</td><td class="es">tuvieron</td></tr>
    </tbody>
  </table></div>
  <p>Les irréguliers forts n'ont <strong>pas d'accent</strong> : <span class="es">estuve, hizo, pude, puse, quise, vine, dije, traje</span>.</p>
  <h3>Indefinido ou perfecto ?</h3>
  <div class="table-scroll"><table>
    <thead><tr><th>Indefinido : période terminée</th><th>Perfecto : période pas terminée</th></tr></thead>
    <tbody>
      <tr><td class="es">Ayer fui al cine.</td><td class="es">Hoy he ido al cine.</td></tr>
      <tr><td class="es">El verano pasado estuve en Perú.</td><td class="es">Este verano he estado en Perú.</td></tr>
      <tr><td class="es">Hace dos años viví en Roma.</td><td class="es">Nunca he vivido en Roma.</td></tr>
    </tbody>
  </table></div>
  <p>Marqueurs de l'indefinido : <span class="es">ayer, anoche, anteayer, el lunes pasado, la semana pasada, el año pasado, hace tres días, en 2022, en julio, un día</span>.</p>
</section>`,
  vocab: [
    ['el viaje', 'le voyage'], ['el vuelo', 'le vol'], ['la maleta', 'la valise'], ['hacer la maleta', 'faire sa valise'],
    ['el alojamiento', 'le logement'], ['el albergue', 'l\'auberge de jeunesse'], ['la playa', 'la plage'], ['la montaña', 'la montagne'],
    ['hacer senderismo', 'faire de la randonnée'], ['bañarse', 'se baigner'], ['tomar el sol', 'bronzer'], ['el paisaje', 'le paysage'],
    ['anoche', 'hier soir'], ['hace dos años', 'il y a deux ans'], ['el verano pasado', 'l\'été dernier'], ['pasarlo bien', 's\'amuser'],
    ['el recuerdo', 'le souvenir'], ['perder el tren', 'rater le train'],
  ],
  lecture: {
    titre: 'Una semana en el norte de España', genre: 'Postal',
    texte: `Querida abuela:

Te escribo desde Santander, en el último día de nuestro viaje por el norte. ¡Lo hemos pasado genial!

Llegamos a Bilbao el sábado pasado en tren. Ese mismo día visitamos el museo Guggenheim: a Lucas no le gustó mucho el arte moderno, pero el edificio nos encantó a los dos. Por la noche fuimos de pinchos por el Casco Viejo y probamos unos pimientos rellenos buenísimos.

El lunes alquilamos un coche y fuimos a San Sebastián. Hizo muy buen tiempo y nos bañamos en la playa de la Concha. Al día siguiente, en cambio, llovió todo el día, así que nos quedamos en el hotel jugando a las cartas.

El jueves fuimos a los Picos de Europa. Hicimos una ruta de senderismo de seis horas y vimos un paisaje increíble. Lucas se cayó en el camino, pero no le pasó nada grave: solo se hizo una herida en la rodilla.

Mañana volvemos a Lyon. Te llevo un recuerdo: ¡un queso de Cabrales!

Muchos besos,
Léa`,
    qcm: [
      ['¿Cómo llegaron Léa y Lucas a Bilbao?', ['En tren.', 'En coche.', 'En avión.'], 'Llegamos a Bilbao el sábado pasado en tren.'],
      ['¿Qué pensó Lucas del Guggenheim?', ['Le gustó el edificio, pero no tanto el arte.', 'No le gustó nada.', 'Le encantó el arte moderno.'], 'A Lucas no le gustó mucho el arte moderno, pero el edificio nos encantó a los dos.'],
      ['¿Qué hicieron el día que llovió?', ['Se quedaron en el hotel.', 'Fueron a un museo.', 'Se bañaron en la playa.'], 'Nos quedamos en el hotel jugando a las cartas.'],
      ['¿Qué le pasó a Lucas en los Picos de Europa?', ['Se hizo daño en la rodilla.', 'Se perdió.', 'Se rompió una pierna.'], 'Se hizo una herida en la rodilla.'],
      ['¿Qué le lleva Léa a su abuela?', ['Un queso.', 'Unos pimientos.', 'Una postal de Bilbao.'], 'Un queso de Cabrales.'],
    ],
    vf: [
      ['Léa escribe la postal al principio del viaje.', false, 'Desde Santander, en el último día.'],
      ['En San Sebastián hizo sol.', true, 'Hizo muy buen tiempo y nos bañamos.'],
      ['La ruta de senderismo duró todo el día.', true, 'Una ruta de seis horas (casi todo el día).'],
      ['Léa y Lucas viven en Bilbao.', false, 'Mañana volvemos a Lyon.'],
    ],
    glossaire: [['ir de pinchos', 'faire la tournée des bars à tapas'], ['alquilar', 'louer'], ['caerse', 'tomber'], ['la herida', 'la blessure']],
  },
  trous: {
    titre: 'El viaje a México', consigne: 'Conjugue au pretérito indefinido.',
    texte: `El verano pasado mi hermano y yo [[viajamos;viajar, nosotros]] a México. [[Fuimos;ir, nosotros]] en avión desde París: el vuelo [[duró|duro;durar]] doce horas. En Ciudad de México [[estuvimos;estar, nosotros]] cuatro días. Yo [[visité|visite;visitar, yo]] el Museo de Antropología y mi hermano [[hizo;hacer, él]] un curso de cocina. Después [[cogimos;coger, nosotros]] un autobús a Oaxaca. Allí [[conocimos;conocer, nosotros]] a una familia muy simpática que nos [[invitó|invito;invitar, ellos → la familia (sg.)]] a una boda. ¡[[Bailamos;bailar, nosotros]] hasta las cuatro de la mañana! El último día [[tuve;tener, yo]] un problema: [[perdí|perdi;perder, yo]] mi pasaporte. Por suerte, lo [[encontró|encontro;encontrar, la policía]] la policía dos horas después.`,
    pourquoi: {
      'Fuimos': 'ir → fuimos (comme ser).',
      'estuvimos': 'estar → estuv- (irrégulier fort).',
      'hizo': 'hacer → él hizo (avec z).',
      'tuve': 'tener → tuv- : yo tuve.',
      'invitó': 'La familia est un singulier : invitó.',
    },
  },
  ordre: [
    ['El año pasado fuimos de vacaciones a Italia.', 'L\'année dernière nous sommes allés en vacances en Italie.'],
    ['Ayer hizo mucho calor en la playa.', 'Hier il a fait très chaud à la plage.'],
    ['Hace dos años estuve en Buenos Aires.', 'Il y a deux ans j\'étais à Buenos Aires.'],
    ['¿Qué hiciste el fin de semana pasado?', 'Qu\'as-tu fait le week-end dernier ?'],
    ['Perdimos el tren y llegamos tarde.', 'Nous avons raté le train et nous sommes arrivés en retard.'],
    ['Lo pasamos muy bien en la montaña.', 'Nous nous sommes bien amusés à la montagne.'],
  ],
  expression: {
    genre: 'Texto a partir de recuerdos (tarea 2 del DELE A2)',
    consigne: 'Cuenta un viaje o unas vacaciones que recuerdas bien: adónde fuiste, cuándo y con quién, cómo viajaste, qué hiciste (dos o tres actividades), qué tiempo hizo y qué fue lo mejor o lo peor.',
    fr: 'Raconte des vacances passées au pretérito indefinido : où, quand, avec qui, activités, météo, le meilleur ou le pire moment.',
    min: 70, max: 80,
    points: [
      ['Un marcador del pasado (el verano pasado, hace…, en 2023…)', '\\b(pasad[oa]|hace \\w+ (anos|meses|semanas)|en (19|20)\\d\\d|ayer|anoche|en (enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre))\\b'],
      ['Ir en indefinido (fui, fuimos…)', '\\b(fui|fuiste|fue|fuimos|fueron)\\b'],
      ['Otro irregular (estuve, hice, tuve, hizo…)', '\\b(estuve|estuvimos|estuvo|hice|hicimos|hizo|hicieron|tuve|tuvimos|tuvo|vine|pude|quise|dije|vimos|vi)\\b'],
      ['Un regular en indefinido (visité, comí, viajaron…)', '(?<!\\p{L})\\p{L}+(é|ó|aste|iste|aron|ieron)(?!\\p{L})', 'raw'],
      ['El tiempo (hizo sol, llovió…)', '\\b(hizo (mucho |muy )?(sol|calor|frio|buen|mal|viento)|llovio|nevo|hacia)\\b'],
      ['Una valoración (lo mejor, lo pasé bien…)', '\\b(lo mejor|lo peor|lo pase|lo pasamos|me encanto|me gusto|fue (genial|increible|horrible|precioso))\\b'],
    ],
    utiles: ['El verano pasado fui a… con…', 'Viajamos en…', 'El primer día visitamos…', 'Hizo un tiempo…', 'Lo mejor fue…', 'Lo pasamos genial.'],
    modele: `El verano pasado fui a Portugal con dos amigos. Viajamos en coche desde Lyon: tardamos dos días en llegar. Primero estuvimos en Oporto, donde visitamos las bodegas y comimos bacalao. Después fuimos al sur, al Algarve. Hizo mucho calor y nos bañamos todos los días. Una noche vimos un concierto de fado en la calle. Lo peor fue el viaje de vuelta: el coche se rompió. Pero lo pasamos genial.`,
  },
});

A2_UNITS.push({
  id: 'infancia', titre: 'Cuando era pequeño', fr: 'L\'imparfait, décrire le passé, les souvenirs', ico: '🧸',
  objectifs: ['Décrire son enfance et les habitudes passées', 'Le pretérito imperfecto', 'Contraster imparfait (décor) et indefinido (action)', 'Antes… ahora…'],
  liens: [['#/conj/imperfecto', 'Imparfait'], ['#/conj/indefinido', 'Passé simple']],
  fiche: `
<section class="card">
  <h2>Le pretérito imperfecto</h2>
  <p>Très régulier : <span class="es">-aba</span> pour -ar (<span class="es">jugaba, jugabas, jugaba, jugábamos, jugabais, jugaban</span>), <span class="es">-ía</span> pour -er/-ir (<span class="es">vivía, tenía</span>). Seulement trois irréguliers : <span class="es">ser → era</span>, <span class="es">ir → iba</span>, <span class="es">ver → veía</span>.</p>
  <h3>À quoi il sert</h3>
  <ul class="examples">
    <li><span class="es">De pequeño vivía en un pueblo.</span><span class="fr">Petit, je vivais dans un village. (situation)</span></li>
    <li><span class="es">Todos los veranos íbamos a la playa.</span><span class="fr">Tous les étés on allait à la plage. (habitude)</span></li>
    <li><span class="es">Mi abuelo era alto y tenía bigote.</span><span class="fr">Mon grand-père était grand et avait une moustache. (description)</span></li>
  </ul>
  <h3>Imperfecto + indefinido</h3>
  <p>L'imparfait plante le décor, l'indefinido fait avancer l'histoire : <span class="es">Llovía y hacía frío cuando, de repente, alguien llamó a la puerta.</span></p>
  <p>Marqueurs : <span class="es">de pequeño/a, cuando era niño/a, antes, siempre, todos los días, a menudo, normalmente</span> → imparfait. <span class="es">Un día, de repente, ese día, una vez</span> → indefinido.</p>
  <h3>Comparer avant / maintenant</h3>
  <p><span class="es">Antes no me gustaba la verdura; ahora me encanta.</span> · <span class="es">Ya no</span> = ne… plus : <span class="es">Ya no juego al fútbol.</span></p>
</section>`,
  vocab: [
    ['de pequeño/a', 'petit, enfant'], ['la infancia', 'l\'enfance'], ['el colegio', 'l\'école'], ['el recreo', 'la récréation'],
    ['jugar al escondite', 'jouer à cache-cache'], ['los dibujos animados', 'les dessins animés'], ['el juguete', 'le jouet'], ['travieso/a', 'espiègle, turbulent'],
    ['obediente', 'obéissant'], ['antes', 'avant, autrefois'], ['ya no', 'ne… plus'], ['soler + infinitif', 'avoir l\'habitude de'],
    ['el pueblo', 'le village'], ['el vecino', 'le voisin'], ['de repente', 'soudain'], ['acordarse de', 'se souvenir de'],
    ['echar de menos', 'regretter, manquer (quelqu\'un)'], ['la bici', 'le vélo'],
  ],
  lecture: {
    titre: 'Los veranos en el pueblo', genre: 'Relato personal',
    texte: `Cuando era pequeña, pasaba todos los veranos en el pueblo de mis abuelos, en Extremadura. Era un pueblo muy pequeño: solo tenía una plaza, una iglesia, una tienda y un bar. No había internet y el teléfono móvil casi no funcionaba, pero yo no lo necesitaba.

Por las mañanas ayudaba a mi abuelo en el huerto: recogíamos tomates, pimientos y melones. Mi abuela hacía la comida y, después, toda la familia dormía la siesta, porque hacía muchísimo calor. Por las tardes, los niños del pueblo nos reuníamos en la plaza. Jugábamos al escondite, montábamos en bici o íbamos a bañarnos al río. Por la noche, los mayores sacaban las sillas a la calle y hablaban hasta muy tarde.

Un verano, cuando tenía diez años, pasó algo que no voy a olvidar nunca. Estábamos en el río y, de repente, mi primo Dani desapareció. Lo buscamos durante una hora, muy asustados. Al final lo encontramos dormido debajo de un árbol.

Ahora vivo en Madrid y trabajo mucho. Ya no voy al pueblo todos los veranos, pero echo de menos esa vida tan tranquila.

— Rocío, 34 años`,
    qcm: [
      ['¿Cómo era el pueblo de los abuelos?', ['Muy pequeño.', 'Muy moderno.', 'Muy turístico.'], 'Era un pueblo muy pequeño.'],
      ['¿Qué hacía Rocío por las mañanas?', ['Trabajaba en el huerto con su abuelo.', 'Iba al río con sus primos.', 'Dormía la siesta.'], 'Por las mañanas ayudaba a mi abuelo en el huerto.'],
      ['¿Por qué dormían la siesta?', ['Por el calor.', 'Porque se levantaban muy pronto.', 'Porque no había nada que hacer.'], 'Porque hacía muchísimo calor.'],
      ['¿Qué pasó el verano de sus diez años?', ['Su primo desapareció un rato.', 'Su primo se cayó al río.', 'Se perdió en el pueblo.'], 'De repente, mi primo Dani desapareció.'],
      ['¿Qué siente Rocío hoy?', ['Echa de menos la vida del pueblo.', 'Está contenta de vivir lejos.', 'Quiere volver a vivir en Extremadura.'], 'Echo de menos esa vida tan tranquila.'],
    ],
    vf: [
      ['En el pueblo había muchas tiendas.', false, 'Solo tenía… una tienda.'],
      ['Por la noche, los adultos hablaban en la calle.', true, 'Los mayores sacaban las sillas a la calle y hablaban.'],
      ['Encontraron a Dani dormido.', true, 'Lo encontramos dormido debajo de un árbol.'],
      ['Rocío todavía va al pueblo todos los veranos.', false, 'Ya no voy al pueblo todos los veranos.'],
    ],
    glossaire: [['el huerto', 'le potager'], ['reunirse', 'se retrouver'], ['los mayores', 'les adultes, les anciens'], ['asustado', 'effrayé']],
  },
  trous: {
    titre: 'Un recuerdo del colegio', consigne: 'Imparfait (description, habitude) ou indefinido (action ponctuelle) ? Conjugue.',
    texte: `Cuando [[tenía|tenia;tener, yo]] ocho años, [[iba;ir, yo]] a un colegio cerca de casa. Mi maestra [[se llamaba;llamarse, ella]] Pilar y [[era;ser, ella]] muy cariñosa. Todos los días, en el recreo, mis amigos y yo [[jugábamos|jugabamos;jugar, nosotros]] al fútbol. Un día, mientras [[jugábamos|jugabamos;jugar, nosotros]], [[rompí|rompi;romper, yo]] una ventana con el balón. ¡Qué miedo! La directora me [[llamó|llamo;llamar, ella]] a su despacho. Yo [[estaba;estar, yo]] muy nervioso, pero ella solo me [[dijo;decir, ella]]: «Ten más cuidado». Ahora soy profesor y, cuando un alumno rompe algo, me [[acuerdo;acordarse, yo, présent]] de ese día.`,
    pourquoi: {
      'tenía': 'L\'âge dans le passé = description : imparfait.',
      'jugábamos': 'Habitude (todos los días) ou action en cours (mientras) : imparfait.',
      'rompí': 'Action ponctuelle (un día) : indefinido.',
      'estaba': 'État, sentiment à ce moment : imparfait.',
      'dijo': 'decir → dijo (indefinido irrégulier).',
    },
  },
  ordre: [
    ['De pequeño vivía en un pueblo de montaña.', 'Petit, je vivais dans un village de montagne.'],
    ['Todos los domingos íbamos a casa de mi abuela.', 'Tous les dimanches nous allions chez ma grand-mère.'],
    ['Antes no me gustaba nada leer.', 'Avant je n\'aimais pas du tout lire.'],
    ['Mi hermano era muy travieso.', 'Mon frère était très turbulent.'],
    ['Estaba en casa cuando sonó el teléfono.', 'J\'étais à la maison quand le téléphone a sonné.'],
    ['Ya no veo los dibujos animados.', 'Je ne regarde plus les dessins animés.'],
  ],
  expression: {
    genre: 'Texto para una revista',
    consigne: 'Una revista pide a sus lectores un texto con el título «Cuando yo era niño/a». Describe cómo eras, dónde vivías, qué hacías normalmente (colegio, juegos, vacaciones) y cuenta una anécdota concreta. Termina comparando con tu vida de ahora.',
    fr: 'Décris ton enfance (imparfait), raconte une anecdote (indefinido) et compare avec aujourd\'hui.',
    min: 70, max: 80,
    points: [
      ['Imperfecto (-aba, -ía, era, iba)', '\\b(\\w+aba|\\w+abamos|\\w+ia|\\w+iamos|era|eramos|iba|ibamos)\\b'],
      ['Un marcador de costumbre (siempre, todos los…, normalmente)', '\\b(siempre|todos los|todas las|normalmente|a menudo|cada)\\b'],
      ['Una anécdota (un día, una vez, de repente…)', '\\b(un dia|una vez|de repente|ese dia|aquel dia|un verano)\\b'],
      ['Un indefinido en la anécdota (fui, pasó, encontré…)', '(?<!\\p{L})\\p{L}+(é|ó|aste|iste|asteis|isteis|aron|ieron)(?!\\p{L})|(?<!\\p{L})(fui|fue|fuimos|fueron|estuve|estuvo|tuve|tuvo|hice|hizo|vi|vio|dije|dijo|pude|pudo|vine|vino)(?!\\p{L})', 'raw'],
      ['Comparar con ahora (ahora, ya no…)', '\\b(ahora|ya no|hoy en dia|actualmente)\\b'],
    ],
    utiles: ['Cuando era niño/a, vivía en…', 'Era un niño/a bastante…', 'Todos los veranos íbamos a…', 'Un día, cuando tenía… años,…', 'Ahora ya no…, pero…'],
    modele: `Cuando era niño, vivía en Grenoble con mis padres. Era un niño bastante tímido, pero muy curioso. Todos los días iba al colegio en bici y, por las tardes, jugaba al fútbol con mis vecinos. En verano íbamos a la montaña. Un día, cuando tenía nueve años, me perdí en el bosque durante dos horas. Mi padre me encontró al final, ¡qué miedo pasé! Ahora vivo en Lyon y ya no soy tan tímido.`,
  },
});

A2_UNITS.push({
  id: 'planes', titre: 'Planes y futuro', fr: 'Projets, invitations, la météo', ico: '🗓️',
  objectifs: ['Parler de ses projets (ir a + infinitif, pensar + infinitif)', 'Le futur simple (prévisions)', 'Inviter, accepter, refuser', 'La météo'],
  liens: [['#/conj/futuro', 'Futur simple'], ['#/conj/condicional', 'Conditionnel']],
  fiche: `
<section class="card">
  <h2>Parler du futur</h2>
  <div class="table-scroll"><table>
    <thead><tr><th>Structure</th><th>Usage</th><th>Exemple</th></tr></thead>
    <tbody>
      <tr><td class="es">ir a + infinitif</td><td>projet décidé, futur proche</td><td class="es">Este verano voy a trabajar en un hotel.</td></tr>
      <tr><td class="es">pensar + infinitif</td><td>intention</td><td class="es">Pienso estudiar en Madrid.</td></tr>
      <tr><td class="es">querer + infinitif</td><td>désir</td><td class="es">Quiero aprender a bucear.</td></tr>
      <tr><td class="es">futur simple</td><td>prévision, futur plus lointain</td><td class="es">Mañana lloverá en el norte.</td></tr>
      <tr><td class="es">présent</td><td>rendez-vous fixé</td><td class="es">El tren sale a las ocho.</td></tr>
    </tbody>
  </table></div>
  <p>Futur : infinitif + <span class="es">é, ás, á, emos, éis, án</span>. Radicaux irréguliers : <span class="es">tendr-, saldr-, podr-, har-, dir-, vendr-, pondr-, querr-, sabr-, habr-</span>.</p>
  <h3>Inviter et répondre</h3>
  <ul class="examples">
    <li><span class="es">¿Te apetece venir al concierto el viernes?</span><span class="fr">Ça te dirait de venir au concert vendredi ?</span></li>
    <li><span class="es">¡Vale, me apunto! / ¡Genial, gracias!</span><span class="fr">D'accord, j'en suis ! / Super, merci !</span></li>
    <li><span class="es">Lo siento, no puedo porque tengo que trabajar. ¿Qué tal el sábado?</span><span class="fr">Désolé, je ne peux pas, je dois travailler. Et samedi ?</span></li>
  </ul>
  <h3>La météo</h3>
  <p><span class="es">Hace</span> sol / calor / frío / viento / buen tiempo · <span class="es">Está</span> nublado · <span class="es">Llueve / nieva</span> · <span class="es">Hay</span> tormenta / niebla.</p>
</section>`,
  vocab: [
    ['el próximo año', 'l\'année prochaine'], ['la semana que viene', 'la semaine prochaine'], ['pasado mañana', 'après-demain'], ['dentro de un mes', 'dans un mois'],
    ['apetecer', 'avoir envie (me apetece)'], ['apuntarse', 's\'inscrire, être de la partie'], ['quedar con', 'avoir rendez-vous avec'], ['la previsión', 'la prévision'],
    ['está nublado', 'le temps est nuageux'], ['la tormenta', 'l\'orage'], ['la niebla', 'le brouillard'], ['llover', 'pleuvoir'],
    ['nevar', 'neiger'], ['las temperaturas', 'les températures'], ['el plan', 'le projet, le programme'], ['ahorrar', 'économiser'],
    ['buscar trabajo', 'chercher du travail'], ['seguro que', 'c\'est sûr que'],
  ],
  lecture: {
    titre: 'El tiempo para el fin de semana', genre: 'Previsión meteorológica',
    texte: `Llega el fin de semana y, con él, un cambio de tiempo en casi toda la península.

El viernes todavía hará buen tiempo en el centro y en el sur, con temperaturas de hasta 22 grados en Sevilla y Córdoba. Pero por la tarde llegarán nubes al norte, y en Galicia empezará a llover.

El sábado será el día más complicado. Las lluvias se extenderán por todo el norte y el centro, y habrá tormentas fuertes en Madrid y en Zaragoza por la tarde. Las temperaturas bajarán entre cinco y ocho grados. Si piensan salir de excursión, mejor esperen al domingo. En los Pirineos nevará a partir de 1.500 metros.

El domingo el tiempo mejorará poco a poco. Por la mañana todavía habrá niebla en las ciudades del interior, pero a mediodía saldrá el sol en casi todo el país. Solo en la costa cantábrica seguirá lloviendo un poco.

En las Islas Canarias, como siempre, sol y calor: unos 25 grados durante todo el fin de semana. ¡Qué envidia!`,
    qcm: [
      ['¿Dónde empezará a llover el viernes?', ['En Galicia.', 'En Sevilla.', 'En Madrid.'], 'En Galicia empezará a llover.'],
      ['¿Qué día será el peor?', ['El sábado.', 'El viernes.', 'El domingo.'], 'El sábado será el día más complicado.'],
      ['¿Qué pasará en Madrid el sábado por la tarde?', ['Habrá tormentas.', 'Nevará.', 'Hará mucho calor.'], 'Habrá tormentas fuertes en Madrid.'],
      ['¿Qué consejo da el texto?', ['Salir de excursión el domingo.', 'Ir a la montaña el sábado.', 'Quedarse en casa todo el fin de semana.'], 'Mejor esperen al domingo.'],
      ['¿Dónde hará buen tiempo los tres días?', ['En las Islas Canarias.', 'En la costa cantábrica.', 'En los Pirineos.'], 'En las Islas Canarias… sol y calor durante todo el fin de semana.'],
    ],
    vf: [
      ['El viernes hará calor en el sur.', true, 'Hasta 22 grados en Sevilla y Córdoba.'],
      ['El sábado las temperaturas subirán.', false, 'Las temperaturas bajarán.'],
      ['El domingo por la mañana habrá niebla en el interior.', true, 'Por la mañana todavía habrá niebla en las ciudades del interior.'],
      ['El domingo dejará de llover en toda España.', false, 'En la costa cantábrica seguirá lloviendo.'],
    ],
    glossaire: [['la península', 'la péninsule (l\'Espagne continentale)'], ['extenderse', 's\'étendre'], ['poco a poco', 'peu à peu'], ['¡Qué envidia!', 'Quelle chance ! (jalousie)']],
  },
  trous: {
    titre: 'Planes para el puente', consigne: 'Complète avec ir a + infinitif, le futur ou le bon mot.',
    texte: `— Oye, ¿qué [[vas a hacer;ir a + hacer, tú]] este puente?
— Pues mis amigos y yo [[vamos a ir;ir a + ir, nosotros]] a la sierra. Queremos hacer una ruta.
— ¡Qué bien! Pero mira la previsión: dicen que el sábado [[lloverá|llovera;llover, futur]].
— ¿En serio? Bueno, el domingo seguro que [[hará|hara;hacer, futur]] mejor tiempo. ¿Te [[apetece;avoir envie, à toi]] venir?
— Me encantaría, pero no [[puedo;poder, yo]]: [[tengo;tener, yo]] que estudiar para el examen del lunes.
— ¡Qué pena! Bueno, el mes que viene [[haremos;hacer, futur, nosotros]] otra excursión.
— Vale, ¡me [[apunto;apuntarse, yo]]! Y después del examen [[saldremos;salir, futur, nosotros]] a celebrarlo.`,
    pourquoi: {
      'vas a hacer': 'Projet : ir a + infinitif (tú vas a…).',
      'lloverá': 'Prévision météo : futur (lloverá).',
      'hará': 'hacer → har- au futur.',
      'saldremos': 'salir → saldr- au futur.',
      'apetece': 'Apetecer fonctionne comme gustar : ¿te apetece?',
    },
  },
  ordre: [
    ['El año que viene voy a estudiar en Madrid.', 'L\'année prochaine je vais étudier à Madrid.'],
    ['¿Te apetece ir al cine esta noche?', 'Ça te dit d\'aller au cinéma ce soir ?'],
    ['Mañana hará mucho frío en el norte.', 'Demain il fera très froid dans le nord.'],
    ['Lo siento, no puedo porque tengo que trabajar.', 'Désolé, je ne peux pas parce que je dois travailler.'],
    ['Pienso buscar trabajo en verano.', 'Je pense chercher du travail cet été.'],
    ['¿Quedamos el sábado a las ocho?', 'On se retrouve samedi à huit heures ?'],
  ],
  expression: {
    genre: 'Respuesta a una invitación (tarea 1 del DELE A2)',
    consigne: 'Tu amiga Paula te escribe: «¡Hola! El sábado 20 hago una fiesta para celebrar que termino la carrera. ¿Vienes? Dime algo». Respóndele: dale las gracias, di si puedes ir o no (y por qué), habla de tus planes para las próximas semanas y propón otro plan juntos.',
    fr: 'Réponds à l\'invitation de Paula : remercie, accepte ou refuse avec une raison, parle de tes projets, propose autre chose.',
    min: 60, max: 70,
    points: [
      ['Dar las gracias', '\\b(gracias|muchas gracias)\\b'],
      ['Aceptar o rechazar', '\\b(puedo|no puedo|me encantaria|claro que si|lo siento|por supuesto|alli estare)\\b'],
      ['Una razón (porque, es que…)', '\\b(porque|es que|como)\\b'],
      ['Ir a + infinitivo', '\\b(voy|vas|va|vamos|vais|van) a \\w+r\\b'],
      ['Un futuro (haré, iré, tendré…)', '(?<!\\p{L})\\p{L}+(ré|rás|rá|réis|rán)(?!\\p{L})', 'raw'],
      ['Proponer un plan (¿Quedamos…? ¿Te apetece…?)', '\\b(quedamos|te apetece|que tal si|por que no|podemos|vamos a)\\b'],
    ],
    utiles: ['¡Muchas gracias por la invitación!', 'Me encantaría ir, pero…', 'Es que ese fin de semana voy a…', 'El mes que viene tendré más tiempo.', '¿Qué tal si quedamos el…?', '¡Enhorabuena por terminar la carrera!'],
    modele: `¡Hola, Paula!
¡Enhorabuena y muchas gracias por la invitación! Lo siento mucho, pero no puedo ir: es que ese fin de semana voy a visitar a mis abuelos en Marsella. Además, el mes que viene tengo exámenes y voy a estudiar mucho. Pero en enero tendré más tiempo. ¿Qué tal si quedamos para cenar el 10 de enero? ¡Invito yo!
Un beso,
Léo`,
  },
});

A2_UNITS.push({
  id: 'trabajo', titre: 'Estudios y trabajo', fr: 'Parcours, biographie, petites annonces d\'emploi', ico: '💼',
  objectifs: ['Raconter un parcours (biographie)', 'Desde / desde hace / hace … que', 'Les périphrases : acabar de, volver a, empezar a, seguir + gérondif', 'Comprendre une offre d\'emploi, écrire une candidature courte'],
  liens: [['#/conj/indefinido', 'Passé simple'], ['#/conj/presente', 'Présent']],
  fiche: `
<section class="card">
  <h2>Parler de la durée</h2>
  <ul class="examples">
    <li><span class="es">Estudio español desde 2023.</span><span class="fr">J'étudie l'espagnol depuis 2023. (point de départ)</span></li>
    <li><span class="es">Estudio español desde hace dos años.</span><span class="fr">… depuis deux ans. (durée)</span></li>
    <li><span class="es">Hace dos años que estudio español.</span><span class="fr">Ça fait deux ans que j'étudie l'espagnol.</span></li>
    <li><span class="es">Terminé la carrera hace dos años.</span><span class="fr">J'ai fini mes études il y a deux ans. (moment passé)</span></li>
  </ul>
  <h3>Les périphrases utiles</h3>
  <div class="table-scroll"><table>
    <thead><tr><th>Périphrase</th><th>Sens</th><th>Exemple</th></tr></thead>
    <tbody>
      <tr><td class="es">acabar de + inf.</td><td>venir de</td><td class="es">Acabo de terminar las prácticas.</td></tr>
      <tr><td class="es">volver a + inf.</td><td>refaire, re-</td><td class="es">He vuelto a suspender el examen.</td></tr>
      <tr><td class="es">empezar a + inf.</td><td>commencer à</td><td class="es">Empecé a trabajar a los veinte años.</td></tr>
      <tr><td class="es">dejar de + inf.</td><td>arrêter de</td><td class="es">Dejé de fumar el año pasado.</td></tr>
      <tr><td class="es">seguir + gérondif</td><td>continuer à</td><td class="es">Sigo viviendo con mis padres.</td></tr>
      <tr><td class="es">estar + gérondif</td><td>être en train de</td><td class="es">Estoy buscando trabajo.</td></tr>
    </tbody>
  </table></div>
  <p>Gérondif : <span class="es">-ando</span> (-ar), <span class="es">-iendo</span> (-er, -ir). Irréguliers : <span class="es">leyendo, durmiendo, pidiendo, diciendo, yendo</span>.</p>
</section>`,
  vocab: [
    ['la carrera', 'les études (universitaires)'], ['el máster', 'le master'], ['las prácticas', 'le stage'], ['el currículum', 'le CV'],
    ['la oferta de empleo', 'l\'offre d\'emploi'], ['el puesto', 'le poste'], ['el sueldo', 'le salaire'], ['la jornada completa', 'le temps plein'],
    ['a media jornada', 'à mi-temps'], ['la entrevista', 'l\'entretien'], ['el / la jefe/a', 'le / la chef'], ['el compañero de trabajo', 'le collègue'],
    ['aprobar', 'réussir (un examen)'], ['suspender', 'échouer, rater (un examen)'], ['licenciarse / graduarse', 'obtenir son diplôme'], ['la experiencia', 'l\'expérience'],
    ['el idioma', 'la langue'], ['jubilarse', 'prendre sa retraite'],
  ],
  lecture: {
    titre: 'Se busca: monitor/a de campamento de verano', genre: 'Oferta de empleo',
    texte: `CAMPAMENTO «LOS PINOS» — Sierra de Gredos (Ávila)

Buscamos monitores y monitoras para nuestro campamento de verano con niños de 8 a 14 años.

Fechas: del 1 al 31 de julio. Es posible trabajar solo una quincena (del 1 al 15 o del 16 al 31).

Funciones: organizar juegos y actividades al aire libre (senderismo, piragüismo, talleres de teatro), acompañar a los niños en las comidas y cuidar de un grupo de diez niños por la noche.

Requisitos:
– Tener 18 años o más.
– Tener el título de monitor de tiempo libre (o estar estudiándolo).
– Nivel alto de inglés: el 30 % de los niños son extranjeros. Otros idiomas, como el francés, son un plus.
– Ser una persona responsable, paciente y con mucha energía.

Ofrecemos: 900 € al mes, alojamiento y comida gratis en el campamento, un día libre a la semana y formación en primeros auxilios antes de empezar.

¿Te interesa? Envía tu currículum y una carta breve antes del 15 de mayo a empleo@lospinos.example. Haremos las entrevistas por videollamada en la segunda quincena de mayo.`,
    qcm: [
      ['¿Cuánto tiempo se puede trabajar como mínimo?', ['Quince días.', 'Un mes.', 'Una semana.'], 'Es posible trabajar solo una quincena.'],
      ['¿Qué tienen que hacer los monitores por la noche?', ['Cuidar de un grupo de niños.', 'Organizar talleres de teatro.', 'Preparar la comida.'], 'Cuidar de un grupo de diez niños por la noche.'],
      ['¿Por qué es importante hablar inglés?', ['Porque hay niños extranjeros.', 'Porque los jefes son ingleses.', 'Porque el campamento está en Inglaterra.'], 'El 30 % de los niños son extranjeros.'],
      ['¿Qué ofrece el campamento además del sueldo?', ['Alojamiento y comida.', 'Un coche.', 'Dos días libres por semana.'], 'Alojamiento y comida gratis en el campamento.'],
      ['¿Cómo serán las entrevistas?', ['Por videollamada.', 'En el campamento.', 'Por teléfono.'], 'Haremos las entrevistas por videollamada.'],
    ],
    vf: [
      ['Se puede presentar una persona de 17 años.', false, 'Tener 18 años o más.'],
      ['Hay que tener ya el título de monitor, sin excepción.', false, 'O estar estudiándolo.'],
      ['Hablar francés es una ventaja.', true, 'Otros idiomas, como el francés, son un plus.'],
      ['Antes de empezar, los monitores reciben una formación.', true, 'Formación en primeros auxilios antes de empezar.'],
    ],
    glossaire: [['la quincena', 'la quinzaine'], ['el piragüismo', 'le canoë-kayak'], ['los requisitos', 'les conditions requises'], ['los primeros auxilios', 'les premiers secours']],
  },
  trous: {
    titre: 'La vida de Sara', consigne: 'Complète : desde, hace, desde hace ou une périphrase (acabar de, volver a, seguir + gérondif, estar + gérondif).',
    texte: `Sara nació en Málaga en 1996. Empezó a estudiar Biología en Granada y se licenció [[hace;il y a]] seis años. Después vivió dos años en Londres, donde trabajó en un laboratorio. Vive en Barcelona [[desde;depuis (date)]] 2021 y trabaja en un hospital [[desde hace;depuis (durée)]] tres años. Le gusta mucho su trabajo, pero ahora [[está buscando;estar + gérondif de buscar]] un puesto con un horario más flexible. Hace un año dejó de fumar y nunca ha [[vuelto a;volver a (re-)]] fumar. Sus padres [[siguen viviendo;seguir + gérondif de vivir, ellos]] en Málaga y Sara los visita a menudo. ¿La última noticia? ¡[[Acaba de;acabar de, elle vient de]] comprarse un piso!`,
    pourquoi: {
      'hace': 'Moment passé : hace + durée (« il y a »).',
      'desde': 'Avec une date : desde.',
      'desde hace': 'Avec une durée qui continue : desde hace.',
      'siguen viviendo': 'seguir + gérondif = continuer à.',
      'Acaba de': 'acabar de + infinitif = venir de.',
    },
  },
  ordre: [
    ['Trabajo en esta empresa desde hace dos años.', 'Je travaille dans cette entreprise depuis deux ans.'],
    ['Acabo de terminar mis prácticas.', 'Je viens de terminer mon stage.'],
    ['Estoy buscando un trabajo a media jornada.', 'Je cherche un travail à mi-temps.'],
    ['Empecé a estudiar español hace un año.', 'J\'ai commencé à étudier l\'espagnol il y a un an.'],
    ['Sigo viviendo con mis padres.', 'Je vis toujours chez mes parents.'],
    ['Me gustaría trabajar en un país hispanohablante.', 'J\'aimerais travailler dans un pays hispanophone.'],
  ],
  expression: {
    genre: 'Carta de presentación breve',
    consigne: 'Respondes a la oferta del campamento «Los Pinos». Escribe un correo breve: preséntate (edad, estudios), explica tu experiencia con niños o en otros trabajos, qué idiomas hablas y por qué te interesa el puesto.',
    fr: 'Candidature courte : présentation, études, expérience, langues, motivation. Registre poli.',
    min: 70, max: 80,
    points: [
      ['Un saludo formal', '\\b(estimad[oa]s?|buenos dias|buenas tardes|a quien corresponda)\\b'],
      ['Tus estudios', '\\b(estudio|estudie|carrera|master|universidad|grado|licenciad[oa]|graduad[oa])\\b'],
      ['Desde / hace (duración)', '\\b(desde|hace)\\b'],
      ['Tu experiencia (he trabajado, trabajé…)', '\\b(he trabajado|trabaje|experiencia|cuide|he cuidado|fui monitor|prácticas|practicas)\\b'],
      ['Los idiomas', '\\b(ingles|frances|aleman|italiano|idiomas?|hablo)\\b'],
      ['La motivación (me interesa, me gustaría…)', '\\b(me interesa|me gustaria|me encantaria|me encanta|quiero)\\b'],
      ['Una despedida formal', '\\b(atentamente|un saludo|saludos cordiales|quedo a su disposicion|espero su respuesta)\\b'],
    ],
    utiles: ['Me llamo… y tengo… años.', 'Estoy estudiando un máster en…', 'Desde hace dos años trabajo como…', 'Hablo francés (lengua materna), inglés y español.', 'Me interesa mucho este puesto porque…', 'Quedo a su disposición para una entrevista. Atentamente,'],
    modele: `Estimados señores:
Me llamo Léo Martin, tengo veintidós años y soy francés. Estoy estudiando un máster en Economía en Lyon. Desde hace tres años trabajo en verano como monitor en un club de vela para niños, y el año pasado hice prácticas en una asociación. Hablo francés, inglés (nivel avanzado) y español. Me interesa mucho el puesto porque me encanta la naturaleza y trabajar con niños.
Quedo a su disposición para una entrevista.
Atentamente,
Léo Martin`,
  },
});

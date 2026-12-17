/* Parcours A2 — unités 1 à 4. Format décrit en tête de js/a2.js. Textes originaux écrits pour Bandito. */

A2_UNITS.push({
  id: 'gente', titre: 'Yo y mi gente', fr: 'Se présenter, la famille, décrire quelqu\'un', ico: '👪',
  objectifs: ['Parler de soi et de sa famille', 'Décrire le physique et le caractère', 'Ser, tener et llevar pour décrire', 'Les possessifs (mi, tu, su, nuestro…)'],
  liens: [['#/gram/ser-estar', 'Ser ou estar'], ['#/conj/presente', 'Présent']],
  fiche: `
<section class="card">
  <h2>Décrire quelqu'un : trois verbes</h2>
  <div class="table-scroll"><table>
    <thead><tr><th>Verbe</th><th>Pour dire…</th><th>Exemple</th></tr></thead>
    <tbody>
      <tr><td class="es">ser</td><td>le caractère, l'aspect général, la nationalité, le métier</td><td class="es">Es alta, rubia y muy simpática.</td></tr>
      <tr><td class="es">tener</td><td>l'âge, les yeux, les cheveux, la barbe</td><td class="es">Tiene 23 años, el pelo rizado y los ojos verdes.</td></tr>
      <tr><td class="es">llevar</td><td>ce qu'on porte : lunettes, vêtements, coiffure</td><td class="es">Lleva gafas y el pelo corto.</td></tr>
    </tbody>
  </table></div>
  <h3>Les possessifs</h3>
  <p><span class="es">mi / mis</span> (mon, mes), <span class="es">tu / tus</span>, <span class="es">su / sus</span> (son, leur, votre), <span class="es">nuestro/a/os/as</span>, <span class="es">vuestro/a/os/as</span>. Ils s'accordent avec la chose possédée : <span class="es">nuestra casa, nuestros primos</span>.</p>
  <h3>La famille</h3>
  <p><span class="es">los padres</span> = les parents (le père et la mère), <span class="es">los parientes</span> = la famille éloignée. <span class="es">Los hermanos</span> peut vouloir dire « frères et sœurs ».</p>
  <ul class="examples">
    <li><span class="es">Me llamo Léo y tengo veintidós años.</span><span class="fr">Je m'appelle Léo et j'ai vingt-deux ans.</span></li>
    <li><span class="es">Mi prima se parece mucho a su madre.</span><span class="fr">Ma cousine ressemble beaucoup à sa mère.</span></li>
    <li><span class="es">Me llevo muy bien con mi hermano mayor.</span><span class="fr">Je m'entends très bien avec mon grand frère.</span></li>
  </ul>
</section>`,
  vocab: [
    ['el hermano mayor', 'le grand frère'], ['la hermana menor', 'la petite sœur'], ['el primo / la prima', 'le cousin / la cousine'],
    ['los abuelos', 'les grands-parents'], ['el sobrino', 'le neveu'], ['el marido', 'le mari'], ['la pareja', 'le couple, le/la partenaire'],
    ['soltero/a', 'célibataire'], ['el pelo rizado', 'les cheveux bouclés'], ['rubio/a', 'blond'], ['moreno/a', 'brun'],
    ['las gafas', 'les lunettes'], ['simpático/a', 'sympathique'], ['tímido/a', 'timide'], ['trabajador/a', 'travailleur'],
    ['parecerse a', 'ressembler à'], ['llevarse bien con', 's\'entendre bien avec'], ['divertido/a', 'drôle, amusant'],
  ],
  lecture: {
    titre: 'Te presento a mi familia', genre: 'Correo electrónico',
    texte: `¡Hola, Camille!

Gracias por tu correo y por las fotos de tu familia. Ahora te presento a la mía. Vivo en Sevilla con mis padres y con mi hermano pequeño, Pablo. Mi padre se llama Antonio, tiene cincuenta y dos años y es profesor de matemáticas en un instituto. Es alto, tiene barba y lleva gafas. Es un poco serio, pero en realidad es muy divertido. Mi madre, Lucía, es enfermera y trabaja muchas noches en el hospital. Es morena, tiene los ojos verdes y es la persona más paciente del mundo.

Pablo tiene catorce años y solo piensa en el fútbol. Es simpático, pero un poco desordenado: ¡su habitación es un desastre! Me llevo bien con él, aunque a veces discutimos por el ordenador.

También tengo una hermana mayor, Marta. Tiene veintisiete años y vive en Valencia con su pareja, Javier. Están casados desde el año pasado. Marta es arquitecta y se parece mucho a mi madre.

Los domingos comemos todos juntos en casa de mis abuelos. Mi abuela cocina un arroz buenísimo.

¿Y tú? ¿Te llevas bien con tus hermanos?

Un abrazo,
Elena`,
    qcm: [
      ['¿Qué hace el padre de Elena?', ['Es profesor.', 'Es enfermero.', 'Es arquitecto.'], 'Mi padre… es profesor de matemáticas en un instituto.'],
      ['¿Cómo es la madre de Elena, según el texto?', ['Muy paciente.', 'Muy seria.', 'Muy desordenada.'], 'Es la persona más paciente del mundo.'],
      ['¿Por qué discuten a veces Elena y Pablo?', ['Por el ordenador.', 'Por el fútbol.', 'Por la habitación.'], 'A veces discutimos por el ordenador.'],
      ['¿Dónde vive Marta?', ['En Valencia.', 'En Sevilla.', 'En casa de sus abuelos.'], 'Vive en Valencia con su pareja, Javier.'],
      ['¿Qué hace la familia los domingos?', ['Comen en casa de los abuelos.', 'Van al partido de fútbol.', 'Visitan a Marta en Valencia.'], 'Los domingos comemos todos juntos en casa de mis abuelos.'],
    ],
    vf: [
      ['El padre de Elena parece serio, pero es divertido.', true, 'Es un poco serio, pero en realidad es muy divertido.'],
      ['La madre de Elena trabaja solo por la mañana.', false, 'Trabaja muchas noches en el hospital.'],
      ['Marta es más joven que Elena.', false, 'Marta es su hermana mayor.'],
      ['Marta y Javier se casaron hace aproximadamente un año.', true, 'Están casados desde el año pasado.'],
    ],
    glossaire: [['la enfermera', 'l\'infirmière'], ['desordenado', 'désordonné'], ['discutir', 'se disputer'], ['juntos', 'ensemble']],
  },
  trous: {
    titre: 'Mi mejor amigo', consigne: 'Complète avec la bonne forme. L\'indice entre parenthèses t\'aide.',
    texte: `Mi mejor amigo [[se llama;llamarse]] Hugo. [[Tiene;tener]] veinticuatro años y [[es;ser]] de Lyon, pero ahora vive en Madrid. Hugo es alto y delgado, tiene el pelo [[rizado;bouclé]] y [[lleva;llevar, porter]] gafas. Es muy [[simpático|simpatico;sympathique]] y un poco [[tímido|timido;timide]] con la gente que no conoce. Su novia, Carla, es [[italiana;nationalité : d'Italie]]. [[Sus;possessif : ses]] padres viven en Lyon y [[su;possessif : sa]] hermana estudia en Barcelona. Hugo y yo nos [[llevamos;llevarse bien, nosotros]] muy bien: nos conocemos [[desde;depuis]] el colegio. Ahora [[estamos;estar, nosotros]] un poco lejos, pero hablamos por teléfono todas las semanas.`,
    pourquoi: {
      'Tiene': 'L\'âge se dit avec tener : tener … años.',
      'lleva': 'Les lunettes se « portent » : llevar gafas.',
      'Sus': 'Ses parents : plusieurs possédés → sus.',
      'desde': 'Depuis un moment précis : desde.',
      'estamos': 'Une situation (être loin) : estar.',
    },
  },
  ordre: [
    ['Mi hermana mayor se parece mucho a mi madre.', 'Ma grande sœur ressemble beaucoup à ma mère.'],
    ['Tengo el pelo corto y los ojos marrones.', 'J\'ai les cheveux courts et les yeux marron.'],
    ['¿Te llevas bien con tus primos?', 'Tu t\'entends bien avec tes cousins ?'],
    ['Nuestros abuelos viven en un pueblo pequeño.', 'Nos grands-parents vivent dans un petit village.'],
    ['Mi padre es alto y lleva barba.', 'Mon père est grand et porte la barbe.'],
    ['Es simpático pero un poco tímido.', 'Il est sympathique mais un peu timide.'],
  ],
  expression: {
    genre: 'Correo electrónico',
    consigne: 'Tu nuevo compañero de intercambio, Diego, te escribe para conocerte. Respóndele y cuéntale: cómo eres (físico y carácter), cómo es tu familia y con quién te llevas mejor. Despídete y hazle una pregunta.',
    fr: 'Réponds au mail de Diego : décris-toi, présente ta famille, dis avec qui tu t\'entends le mieux, puis pose-lui une question.',
    min: 60, max: 80,
    points: [
      ['Un saludo (Hola, Querido Diego…)', '\\b(hola|querid[oa]|buenas|estimad[oa])\\b'],
      ['Tu aspecto físico (alto, pelo, ojos…)', '\\b(alt[oa]|baj[oa]|pelo|ojos|delgad[oa]|rubi[oa]|moren[oa]|gafas|barba)\\b'],
      ['Tu carácter (simpático, tímido…)', '\\b(simpatic[oa]|timid[oa]|divertid[oa]|trabajador[a]?|seri[oa]|amable|tranquil[oa]|abiert[oa]|paciente)\\b'],
      ['Tu familia (padre, madre, hermanos…)', '\\b(padres?|madre|herman[oa]s?|abuel[oa]s?|famili[a])\\b'],
      ['Con quién te llevas bien', '\\b(me llevo|nos llevamos|llevarme)\\b'],
      ['Una pregunta para Diego (¿…?)', '¿[^?]+\\?'],
      ['Una despedida (Un abrazo, Besos, Hasta pronto…)', '\\b(un abrazo|besos|un beso|hasta pronto|saludos|un saludo|chao|nos vemos)\\b'],
    ],
    utiles: ['Me llamo… y tengo… años.', 'Soy bastante… pero un poco…', 'Tengo el pelo… y los ojos…', 'En mi familia somos…', 'Me llevo muy bien con…', '¿Y tú? ¿Cómo es tu familia?', 'Escríbeme pronto. Un abrazo,'],
    modele: `¡Hola, Diego!
Gracias por tu correo. Me llamo Léo, tengo veintidós años y soy de Lyon. Soy alto y delgado, tengo el pelo castaño y llevo gafas. Soy bastante tranquilo, pero muy hablador con mis amigos. Vivo con mi madre y mi hermana pequeña, Inès, que tiene quince años. Me llevo muy bien con ella: vemos series juntos todas las noches. ¿Y tú? ¿Tienes hermanos?
Un abrazo,
Léo`,
  },
});

A2_UNITS.push({
  id: 'rutina', titre: 'Mi día a día', fr: 'La routine, l\'heure, la fréquence', ico: '⏰',
  objectifs: ['Raconter sa journée', 'Les verbes pronominaux (levantarse, ducharse…)', 'Dire l\'heure', 'Exprimer la fréquence (siempre, a menudo, nunca…)'],
  liens: [['#/conj/presente', 'Présent (irréguliers e→ie, o→ue)']],
  fiche: `
<section class="card">
  <h2>Les verbes pronominaux</h2>
  <p>Le pronom se place <strong>avant</strong> le verbe conjugué : <span class="es">me levanto, te duchas, se viste, nos acostamos, os despertáis, se van</span>. Avec un infinitif, il se colle à la fin : <span class="es">Tengo que levantarme pronto.</span></p>
  <h3>Les irréguliers de la routine</h3>
  <p><span class="es">despertarse → me despierto</span> (e→ie), <span class="es">acostarse → me acuesto</span> (o→ue), <span class="es">vestirse → me visto</span> (e→i), <span class="es">volver → vuelvo</span>, <span class="es">empezar → empiezo</span>, <span class="es">hacer → hago</span>, <span class="es">salir → salgo</span>.</p>
  <h3>L'heure</h3>
  <ul class="examples">
    <li><span class="es">¿Qué hora es? — Es la una y cuarto.</span><span class="fr">Quelle heure est-il ? — Une heure et quart.</span></li>
    <li><span class="es">Son las ocho menos diez.</span><span class="fr">Il est huit heures moins dix.</span></li>
    <li><span class="es">Me levanto a las siete y media.</span><span class="fr">Je me lève à sept heures et demie.</span></li>
  </ul>
  <h3>La fréquence</h3>
  <p><span class="es">siempre</span> (toujours) › <span class="es">casi siempre</span> › <span class="es">normalmente</span> › <span class="es">a menudo</span> (souvent) › <span class="es">a veces</span> (parfois) › <span class="es">casi nunca</span> › <span class="es">nunca</span> (jamais). <span class="es">Una vez a la semana, dos veces al mes, todos los días.</span></p>
</section>`,
  vocab: [
    ['despertarse', 'se réveiller'], ['levantarse', 'se lever'], ['ducharse', 'se doucher'], ['vestirse', 's\'habiller'],
    ['desayunar', 'prendre le petit-déjeuner'], ['almorzar / comer', 'déjeuner'], ['cenar', 'dîner'], ['acostarse', 'se coucher'],
    ['la siesta', 'la sieste'], ['a menudo', 'souvent'], ['a veces', 'parfois'], ['casi nunca', 'presque jamais'],
    ['por la mañana', 'le matin'], ['por la tarde', 'l\'après-midi'], ['por la noche', 'le soir, la nuit'], ['temprano / pronto', 'tôt'],
    ['tarde', 'tard'], ['el fin de semana', 'le week-end'],
  ],
  lecture: {
    titre: 'Un día en la vida de Nuria, panadera', genre: 'Artículo de revista',
    texte: `Nuria Gómez tiene treinta y cinco años y es panadera en un barrio de Zaragoza. Su día empieza cuando la mayoría de la gente duerme: se despierta a las tres de la mañana, se ducha rápidamente y sale de casa a las tres y media. «No desayuno en casa, siempre tomo un café con el primer pan del día», explica.

De cuatro a ocho prepara el pan y los cruasanes con su compañero, Rubén. A las ocho abre la tienda y empiezan a llegar los clientes. «Conozco a casi todos: el señor que compra una barra todas las mañanas, las madres que pasan antes del colegio…». A las dos cierra la panadería y vuelve a casa en bicicleta.

Por la tarde, Nuria come con su hijo, que tiene nueve años, y después duerme una siesta de una hora. «Sin siesta, no puedo vivir», dice riendo. Luego lo ayuda con los deberes o van juntos al parque.

Cena muy pronto, a las siete y media, y se acuesta a las nueve. Los fines de semana son diferentes: la panadería abre el sábado, pero el domingo está cerrada. «El domingo me levanto a las diez. ¡Para mí es como dormir hasta mediodía!».`,
    qcm: [
      ['¿A qué hora se levanta Nuria entre semana?', ['A las tres.', 'A las tres y media.', 'A las cuatro.'], 'Se despierta a las tres de la mañana.'],
      ['¿Dónde desayuna Nuria?', ['En la panadería.', 'En casa.', 'En un bar del barrio.'], 'No desayuno en casa, siempre tomo un café con el primer pan del día.'],
      ['¿Cómo vuelve Nuria a casa?', ['En bicicleta.', 'Andando.', 'En autobús.'], 'Vuelve a casa en bicicleta.'],
      ['¿Qué hace después de comer?', ['Duerme una siesta.', 'Vuelve a la panadería.', 'Va al gimnasio.'], 'Después duerme una siesta de una hora.'],
      ['¿Qué día no trabaja Nuria?', ['El domingo.', 'El sábado.', 'El lunes.'], 'El domingo está cerrada.'],
    ],
    vf: [
      ['Nuria trabaja sola por la mañana.', false, 'Prepara el pan con su compañero, Rubén.'],
      ['Nuria conoce a muchos de sus clientes.', true, 'Conozco a casi todos.'],
      ['El hijo de Nuria tiene nueve años.', true, 'Su hijo tiene nueve años.'],
      ['Nuria se acuesta muy tarde.', false, 'Se acuesta a las nueve.'],
    ],
    glossaire: [['el panadero / la panadera', 'le boulanger / la boulangère'], ['la barra (de pan)', 'la baguette'], ['los deberes', 'les devoirs'], ['riendo', 'en riant']],
  },
  trous: {
    titre: 'Un lunes normal', consigne: 'Conjugue le verbe au présent (attention aux pronominaux et aux irréguliers).',
    texte: `Los lunes [[me despierto;despertarse, yo]] a las siete, pero no [[me levanto;levantarse, yo]] hasta las siete y cuarto. Primero [[me ducho;ducharse, yo]] y luego [[desayuno;desayunar]] un café con tostadas. Mi compañera de piso, Inés, [[se acuesta;acostarse, ella]] muy tarde y nunca desayuna conmigo. Las clases [[empiezan;empezar, ellas]] a las nueve. A mediodía [[como;comer]] en la cafetería de la universidad con mis amigos. Por la tarde [[vuelvo;volver, yo]] a casa y [[hago;hacer]] los deberes. A veces [[salgo;salir]] a correr. Inés y yo [[cenamos;cenar, nosotras]] juntas a las nueve y después vemos una serie. ¿Y vosotros? ¿A qué hora [[os acostáis|os acostais;acostarse, vosotros]]?`,
    pourquoi: {
      'me despierto': 'despertarse : e → ie au présent.',
      'se acuesta': 'acostarse : o → ue au présent.',
      'empiezan': 'empezar : e → ie.',
      'vuelvo': 'volver : o → ue.',
      'hago': 'hacer : yo hago.',
      'salgo': 'salir : yo salgo.',
    },
  },
  ordre: [
    ['Me levanto a las siete y media.', 'Je me lève à sept heures et demie.'],
    ['Casi nunca desayuno en casa.', 'Je ne prends presque jamais le petit-déjeuner à la maison.'],
    ['Los sábados me acuesto muy tarde.', 'Le samedi, je me couche très tard.'],
    ['Tengo que ducharme antes de salir.', 'Je dois me doucher avant de sortir.'],
    ['¿A qué hora empiezan tus clases?', 'À quelle heure commencent tes cours ?'],
    ['Voy al gimnasio dos veces a la semana.', 'Je vais à la salle de sport deux fois par semaine.'],
  ],
  expression: {
    genre: 'Mensaje en un foro',
    consigne: 'En un foro para estudiantes de idiomas preguntan: «¿Cómo es un día normal en tu vida?». Escribe tu mensaje: a qué hora te levantas, qué haces por la mañana, por la tarde y por la noche, y qué haces diferente el fin de semana.',
    fr: 'Décris une journée normale (heures, activités) et ce qui change le week-end.',
    min: 60, max: 80,
    points: [
      ['Una hora (a las…)', '\\ba las? (una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|\\d+)'],
      ['Un verbo pronominal (me levanto, me ducho…)', '\\bme (levanto|ducho|despierto|acuesto|visto|lavo|peino|quedo|voy)\\b'],
      ['Las partes del día (por la mañana, por la tarde…)', '\\bpor la (manana|tarde|noche)\\b'],
      ['Una expresión de frecuencia', '\\b(siempre|a menudo|a veces|nunca|normalmente|casi|todos los dias|veces a la semana|cada)\\b'],
      ['El fin de semana', '\\b(fin(es)? de semana|sabados?|domingos?)\\b'],
      ['Conectores (primero, luego, después…)', '\\b(primero|luego|despues|mas tarde|al final|finalmente|entonces)\\b'],
    ],
    utiles: ['Normalmente me levanto a las…', 'Primero… luego… después…', 'Por la tarde suelo…', 'Una vez a la semana…', 'Los fines de semana, en cambio,…'],
    modele: `Normalmente me despierto a las siete, pero me levanto a las siete y cuarto. Primero me ducho y después desayuno un café con tostadas. Por la mañana tengo clase en la universidad y como en la cafetería con mis amigos. Por la tarde estudio en la biblioteca y dos veces a la semana voy al gimnasio. Ceno a las nueve y me acuesto a medianoche. Los fines de semana, en cambio, me levanto tarde y salgo con mis amigos.`,
  },
});

A2_UNITS.push({
  id: 'casa', titre: 'Mi casa y mi barrio', fr: 'Le logement, le quartier, situer les choses', ico: '🏠',
  objectifs: ['Décrire un logement et un quartier', 'Hay / está(n) : présence et localisation', 'Les prépositions de lieu', 'Comprendre une petite annonce'],
  liens: [['#/gram/ser-estar', 'Ser ou estar']],
  fiche: `
<section class="card">
  <h2>Hay ou está ?</h2>
  <div class="table-scroll"><table>
    <thead><tr><th>HAY : il y a (on découvre)</th><th>ESTÁ / ESTÁN : se trouve(nt) (on situe)</th></tr></thead>
    <tbody>
      <tr><td class="es">En mi barrio hay un parque.</td><td class="es">El parque está detrás del mercado.</td></tr>
      <tr><td class="es">Hay dos dormitorios.</td><td class="es">Los dormitorios están al fondo.</td></tr>
      <tr><td>+ un, una, unos, dos, mucho… ou rien</td><td>+ el, la, los, mi, tu… (chose connue)</td></tr>
    </tbody>
  </table></div>
  <h3>Situer</h3>
  <p><span class="es">al lado de</span> (à côté de), <span class="es">enfrente de</span> (en face de), <span class="es">delante de</span> (devant), <span class="es">detrás de</span> (derrière), <span class="es">encima de / debajo de</span> (sur / sous), <span class="es">entre … y …</span>, <span class="es">cerca de / lejos de</span>, <span class="es">a la derecha / a la izquierda de</span>, <span class="es">en el centro de</span>.</p>
  <p>Attention : <span class="es">de + el = del</span> → <span class="es">al lado del cine</span>, <span class="es">a + el = al</span>.</p>
  <h3>Les étages</h3>
  <p><span class="es">Vivo en el tercer piso / en la tercera planta.</span> <span class="es">el ático</span> = le dernier étage, <span class="es">la planta baja</span> = le rez-de-chaussée.</p>
</section>`,
  vocab: [
    ['el piso', 'l\'appartement ; l\'étage'], ['el dormitorio', 'la chambre'], ['el salón', 'le salon'], ['el cuarto de baño', 'la salle de bains'],
    ['la terraza', 'la terrasse, le balcon'], ['el ascensor', 'l\'ascenseur'], ['amueblado/a', 'meublé'], ['luminoso/a', 'lumineux'],
    ['el alquiler', 'le loyer, la location'], ['alquilar', 'louer'], ['el compañero de piso', 'le colocataire'], ['el barrio', 'le quartier'],
    ['ruidoso/a', 'bruyant'], ['tranquilo/a', 'calme'], ['al lado de', 'à côté de'], ['enfrente de', 'en face de'],
    ['la parada de metro', 'la station de métro'], ['los gastos incluidos', 'charges comprises'],
  ],
  lecture: {
    titre: 'Anuncios de pisos en Salamanca', genre: 'Anuncios',
    texte: `A) Habitación en piso compartido. Barrio del Oeste, a 10 minutos andando de la universidad. Piso de cuatro dormitorios con dos baños, cocina grande y salón con terraza. Buscamos una chica o un chico tranquilo y limpio. No se permiten animales. 280 € al mes, gastos incluidos.

B) Estudio en el centro, al lado de la Plaza Mayor. 35 m², completamente amueblado, con aire acondicionado y calefacción. Cuarto piso sin ascensor, pero con vistas preciosas. Ideal para una persona. 450 € al mes + gastos.

C) Piso familiar en Garrido, cerca del parque y de dos colegios. Tres dormitorios, salón, cocina independiente y garaje. Primera planta con ascensor. Barrio tranquilo con muchas tiendas. 650 € al mes. Se aceptan mascotas.

D) Habitación grande en casa con jardín, a 15 minutos en autobús del centro. Vives con una pareja jubilada muy simpática. Desayuno incluido. Ambiente muy tranquilo, perfecto para estudiar. Solo para estudiantes. 300 € al mes.`,
    qcm: [
      ['Marcos tiene un perro y busca un piso para su familia. ¿Qué anuncio le interesa?', ['C', 'A', 'D'], 'C : piso familiar, se aceptan mascotas.'],
      ['Sofía quiere vivir sola en el centro. ¿Qué anuncio le interesa?', ['B', 'A', 'C'], 'B : estudio en el centro, ideal para una persona.'],
      ['¿En qué anuncio el precio incluye una comida?', ['D', 'A', 'B'], 'D : desayuno incluido.'],
      ['¿Qué tiene de malo el estudio del anuncio B?', ['No tiene ascensor.', 'No tiene calefacción.', 'Está lejos del centro.'], 'Cuarto piso sin ascensor.'],
      ['¿Cuál es la opción más barata?', ['La habitación del anuncio A.', 'La habitación del anuncio D.', 'El estudio del anuncio B.'], 'A : 280 € con gastos incluidos.'],
    ],
    vf: [
      ['En el piso del anuncio A se puede vivir con un gato.', false, 'No se permiten animales.'],
      ['El piso del anuncio C tiene garaje.', true, 'Cocina independiente y garaje.'],
      ['En la casa del anuncio D viven dos personas mayores.', true, 'Una pareja jubilada.'],
      ['Desde la casa del anuncio D se va al centro andando en cinco minutos.', false, 'A 15 minutos en autobús del centro.'],
    ],
    glossaire: [['compartido', 'partagé'], ['la calefacción', 'le chauffage'], ['las mascotas', 'les animaux de compagnie'], ['jubilado/a', 'retraité']],
  },
  trous: {
    titre: 'Mi nuevo barrio', consigne: 'Complète avec hay, está, están ou la bonne préposition / contraction (del, al).',
    texte: `Mi nuevo piso [[está;se trouve]] en el barrio de Gràcia, en Barcelona. Es pequeño pero muy luminoso. En el barrio [[hay;il y a]] muchas plazas y terrazas. Enfrente [[del;de + el]] edificio [[hay;il y a]] una panadería buenísima, y [[al;a + el]] lado de la panadería hay una farmacia. Las paradas de metro [[están;se trouvent]] a cinco minutos andando. Mi habitación está [[entre;entre … et …]] la cocina y el baño, y tiene un balcón. [[Encima;sur]] de mi cama hay una estantería con libros. Lo malo es que no [[hay;il n'y a pas]] ascensor y vivo en el cuarto piso. Lo bueno: el mercado está muy [[cerca;près]] de casa.`,
    pourquoi: {
      'está': 'On situe un lieu connu (mi piso) : estar.',
      'del': 'de + el = del.',
      'al': 'a + el = al (al lado de).',
      'están': 'Les stations (pluriel, connues) : están.',
    },
  },
  ordre: [
    ['Hay una farmacia al lado del supermercado.', 'Il y a une pharmacie à côté du supermarché.'],
    ['Mi habitación está al fondo del pasillo.', 'Ma chambre se trouve au fond du couloir.'],
    ['El alquiler cuesta quinientos euros al mes.', 'Le loyer coûte cinq cents euros par mois.'],
    ['Vivo en un barrio tranquilo cerca del centro.', 'J\'habite dans un quartier calme près du centre.'],
    ['¿Dónde está la parada de autobús?', 'Où se trouve l\'arrêt de bus ?'],
    ['No hay ascensor en mi edificio.', 'Il n\'y a pas d\'ascenseur dans mon immeuble.'],
  ],
  expression: {
    genre: 'Correo electrónico',
    consigne: 'Un amigo español va a pasar una semana en tu casa mientras tú estás de viaje. Escríbele un correo: describe tu piso (habitaciones, dónde están las cosas importantes) y tu barrio (qué hay cerca, dónde está el metro o el autobús).',
    fr: 'Décris ton logement et ton quartier à un ami qui va y loger : pièces, où sont les choses, ce qu\'il y a autour.',
    min: 60, max: 80,
    points: [
      ['Un saludo', '\\b(hola|querid[oa]|buenas)\\b'],
      ['Usar «hay»', '\\bhay\\b'],
      ['Usar «está / están» para situar', '\\b(esta|estan)\\b'],
      ['Una preposición de lugar', '\\b(al lado|enfrente|delante|detras|encima|debajo|entre|cerca|lejos|a la derecha|a la izquierda)\\b'],
      ['Partes de la casa', '\\b(cocina|salon|dormitorio|habitacion|bano|terraza|balcon)\\b'],
      ['Una despedida', '\\b(un abrazo|besos|un beso|hasta pronto|saludos|disfruta)\\b'],
    ],
    utiles: ['Mi piso está en…', 'Tiene dos dormitorios, un salón…', 'Las llaves están en…', 'Enfrente de casa hay…', 'La parada de metro está a cinco minutos.', '¡Disfruta de la ciudad!'],
    modele: `¡Hola, Pablo!
Mi piso está en la calle Victor Hugo, en el tercer piso. Tiene un salón grande, una cocina y dos dormitorios: tú duermes en el mío, al lado del baño. Las toallas están en el armario de la entrada. Enfrente de casa hay una panadería muy buena y el supermercado está en la esquina. La parada de metro está a cinco minutos andando.
¡Disfruta de Lyon!
Un abrazo,
Léo`,
  },
});

A2_UNITS.push({
  id: 'ciudad', titre: 'Por la ciudad', fr: 'S\'orienter, les transports, donner des instructions', ico: '🗺️',
  objectifs: ['Demander et indiquer un chemin', 'L\'impératif affirmatif (tú et usted)', 'Les transports', 'Les ordinaux (primera, segunda…)'],
  liens: [['#/conj/subjuntivo', 'Subjonctif (base de l\'impératif « usted »)']],
  fiche: `
<section class="card">
  <h2>L'impératif affirmatif</h2>
  <div class="table-scroll"><table>
    <thead><tr><th></th><th>-ar (girar)</th><th>-er (coger)</th><th>-ir (seguir)</th></tr></thead>
    <tbody>
      <tr><td>tú</td><td class="es">gira</td><td class="es">coge</td><td class="es">sigue</td></tr>
      <tr><td>usted</td><td class="es">gire</td><td class="es">coja</td><td class="es">siga</td></tr>
      <tr><td>vosotros</td><td class="es">girad</td><td class="es">coged</td><td class="es">seguid</td></tr>
    </tbody>
  </table></div>
  <p>Tú = la 3ᵉ personne du présent (<span class="es">él gira → ¡gira!</span>). Usted = la forme du subjonctif (<span class="es">gire, coja, siga</span>).</p>
  <p>Irréguliers à « tú » : <span class="es">ven</span> (venir), <span class="es">ve</span> (ir), <span class="es">haz</span> (hacer), <span class="es">di</span> (decir), <span class="es">pon</span> (poner), <span class="es">sal</span> (salir), <span class="es">ten</span> (tener), <span class="es">sé</span> (ser).</p>
  <h3>Pour indiquer le chemin</h3>
  <ul class="examples">
    <li><span class="es">Sigue todo recto hasta la plaza.</span><span class="fr">Continue tout droit jusqu'à la place.</span></li>
    <li><span class="es">Gira a la derecha en la segunda calle.</span><span class="fr">Tourne à droite à la deuxième rue.</span></li>
    <li><span class="es">Cruza el puente y coge la línea 3 del metro.</span><span class="fr">Traverse le pont et prends la ligne 3 du métro.</span></li>
    <li><span class="es">Perdone, ¿para ir a la estación?</span><span class="fr">Excusez-moi, pour aller à la gare ?</span></li>
  </ul>
  <p>Transport : <span class="es">ir en</span> metro / autobús / tren / coche / bici, mais <span class="es">ir a pie / andando</span>.</p>
</section>`,
  vocab: [
    ['seguir todo recto', 'continuer tout droit'], ['girar a la derecha', 'tourner à droite'], ['a la izquierda', 'à gauche'], ['cruzar', 'traverser'],
    ['la esquina', 'le coin (de rue)'], ['el semáforo', 'le feu (tricolore)'], ['la glorieta / la rotonda', 'le rond-point'], ['coger el metro', 'prendre le métro'],
    ['bajarse en', 'descendre à'], ['hacer transbordo', 'changer (de ligne)'], ['el billete', 'le billet'], ['la estación', 'la gare'],
    ['el ayuntamiento', 'la mairie'], ['el museo', 'le musée'], ['perderse', 'se perdre'], ['a pie / andando', 'à pied'],
    ['tardar (diez minutos)', 'mettre (dix minutes)'], ['el plano', 'le plan'],
  ],
  lecture: {
    titre: 'Cómo llegar a mi fiesta', genre: 'Mensaje',
    texte: `¡Hola a todos!

Muchas gracias por venir el sábado a mi fiesta de cumpleaños. Empieza a las nueve de la noche en mi piso nuevo. Como muchos no conocéis el barrio, aquí tenéis las instrucciones.

Si venís en metro, coged la línea 5 y bajaos en la parada «Ópera». Salid por la salida «Calle Arenal» y caminad todo recto unos doscientos metros. En la segunda calle, girad a la izquierda: es la calle del Espejo. Mi portal es el número 12, enfrente de una librería pequeña. Vivo en el tercero B. Ojo: el ascensor no funciona los fines de semana, así que subid por la escalera.

Si venís en coche, es mejor dejarlo en el aparcamiento de la Plaza de Oriente, porque en mi calle es imposible aparcar. Desde allí tardáis cinco minutos andando.

Si os perdéis, llamadme al 612 345 678. Y una última cosa: traed algo para beber, ¡yo preparo la comida!

Un beso,
Clara`,
    qcm: [
      ['¿En qué parada de metro hay que bajarse?', ['Ópera.', 'Calle Arenal.', 'Plaza de Oriente.'], 'Bajaos en la parada «Ópera».'],
      ['Al salir del metro, ¿qué hay que hacer?', ['Caminar recto y girar a la izquierda en la segunda calle.', 'Girar a la derecha en la primera calle.', 'Cruzar la plaza y coger un autobús.'], 'Caminad todo recto… En la segunda calle, girad a la izquierda.'],
      ['¿Qué hay delante del portal de Clara?', ['Una librería.', 'Un aparcamiento.', 'Una parada de metro.'], 'Enfrente de una librería pequeña.'],
      ['¿Por qué hay que subir por la escalera?', ['Porque el ascensor no funciona el fin de semana.', 'Porque Clara vive en el primer piso.', 'Porque no hay ascensor en el edificio.'], 'El ascensor no funciona los fines de semana.'],
      ['¿Qué tienen que llevar los invitados?', ['Bebidas.', 'Comida.', 'Un regalo.'], 'Traed algo para beber.'],
    ],
    vf: [
      ['La fiesta es en casa de los padres de Clara.', false, 'Es en mi piso nuevo.'],
      ['Es fácil aparcar en la calle de Clara.', false, 'En mi calle es imposible aparcar.'],
      ['Desde el aparcamiento se llega andando.', true, 'Desde allí tardáis cinco minutos andando.'],
      ['Clara vive en el tercer piso.', true, 'Vivo en el tercero B.'],
    ],
    glossaire: [['el portal', 'l\'entrée de l\'immeuble'], ['ojo', 'attention'], ['aparcar', 'se garer'], ['traer', 'apporter']],
  },
  trous: {
    titre: 'En la oficina de turismo', consigne: 'Complète le dialogue. Mets les verbes à l\'impératif « usted » ou choisis le bon mot.',
    texte: `— Buenos días. Perdone, ¿para ir al Museo del Prado?
— Está un poco lejos. Mire, [[coja;coger, usted]] el autobús 27 en esa parada, enfrente del banco. [[Bájese|Bajese;bajarse, usted]] en la cuarta parada, en la glorieta de Atocha.
— ¿Y luego?
— Luego [[siga;seguir, usted]] todo [[recto;tout droit]] por el paseo del Prado. El museo está a la [[derecha;à droite]], después del jardín botánico.
— ¿Cuánto [[tarda;tardar, el autobús]] el autobús?
— Unos quince minutos. Si prefiere ir a [[pie;à pied]], [[cruce;cruzar, usted]] la plaza y [[gire;girar, usted]] a la izquierda en el [[segundo;2e]] semáforo. Son veinte minutos andando.
— Muchas gracias.
— De nada. Y [[tenga;tener, usted]] cuidado con el bolso en el autobús.`,
    pourquoi: {
      'coja': 'Impératif usted de coger : coja (g → j devant a).',
      'Bájese': 'Impératif + pronom collé : bájese (avec accent).',
      'siga': 'seguir → usted siga.',
      'cruce': 'cruzar → cruce (z → c devant e).',
      'tenga': 'tener → usted tenga.',
    },
  },
  ordre: [
    ['Sigue todo recto y gira a la derecha.', 'Continue tout droit et tourne à droite.'],
    ['Perdone, ¿dónde está la estación de tren?', 'Excusez-moi, où est la gare ?'],
    ['Coge la línea dos y bájate en Sol.', 'Prends la ligne deux et descends à Sol.'],
    ['El museo está enfrente del ayuntamiento.', 'Le musée est en face de la mairie.'],
    ['Tardo veinte minutos en llegar a pie.', 'Je mets vingt minutes pour arriver à pied.'],
    ['Cruza la plaza y pregunta en el quiosco.', 'Traverse la place et demande au kiosque.'],
  ],
  expression: {
    genre: 'Mensaje',
    consigne: 'Invitas a una amiga española a tomar algo en tu bar favorito. Escríbele un mensaje para explicarle cómo llegar desde la estación de tren: transporte, calles, dónde girar, qué hay cerca del bar.',
    fr: 'Explique à une amie comment aller de la gare à ton bar préféré, avec des instructions à l\'impératif.',
    min: 60, max: 80,
    points: [
      ['Un imperativo (coge, sigue, gira, cruza…)', '\\b(coge|sigue|gira|cruza|baja|bajate|sube|camina|toma|ve|ven|pregunta|sal)\\b'],
      ['Derecha / izquierda / recto', '\\b(derecha|izquierda|recto)\\b'],
      ['Un medio de transporte', '\\b(metro|autobus|bus|tranvia|tren|bici|bicicleta|taxi|a pie|andando)\\b'],
      ['Situar el bar (enfrente de, al lado de…)', '\\b(al lado|enfrente|delante|detras|cerca|entre|esquina)\\b'],
      ['Una hora o un día de cita', '\\b(a las|manana|sabado|domingo|viernes|esta tarde|esta noche)\\b'],
    ],
    utiles: ['Cuando salgas de la estación,…', 'Coge el tranvía / la línea…', 'Sigue todo recto hasta…', 'Gira a la izquierda en…', 'El bar está enfrente de…', '¡Te espero a las…!'],
    modele: `¡Hola, Marta! Te espero el sábado a las seis en el bar Le Comptoir. Es fácil: sal de la estación Part-Dieu por la salida principal y coge el tranvía T1. Bájate en la tercera parada, «Liberté». Luego cruza la avenida y sigue todo recto hasta la plaza. Gira a la derecha en la primera calle: el bar está en la esquina, al lado de una farmacia. Si te pierdes, llámame. ¡Hasta el sábado!`,
  },
});

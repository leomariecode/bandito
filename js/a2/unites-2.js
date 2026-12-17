/* Parcours A2 — unités 5 à 8. */

A2_UNITS.push({
  id: 'comer', titre: '¡A comer!', fr: 'Les goûts, le restaurant, commander', ico: '🥘',
  objectifs: ['Exprimer ses goûts (gustar, encantar, preferir)', 'Être d\'accord ou pas (a mí también, a mí tampoco)', 'Commander au restaurant', 'Les quantités'],
  liens: [['#/gram', 'Fiches de grammaire']],
  fiche: `
<section class="card">
  <h2>Gustar et ses amis</h2>
  <p>Le verbe s'accorde avec la chose aimée : <span class="es">me gusta el chocolate</span>, <span class="es">me gustan las fresas</span>, <span class="es">me gusta cocinar</span>.</p>
  <div class="table-scroll"><table>
    <thead><tr><th>Pronom</th><th>Exemple</th></tr></thead>
    <tbody>
      <tr><td class="es">(a mí) me</td><td class="es">Me encanta la paella.</td></tr>
      <tr><td class="es">(a ti) te</td><td class="es">¿Te gustan las aceitunas?</td></tr>
      <tr><td class="es">(a él / ella / usted) le</td><td class="es">A mi padre le gusta el pescado.</td></tr>
      <tr><td class="es">(a nosotros) nos</td><td class="es">Nos gusta comer fuera.</td></tr>
      <tr><td class="es">(a vosotros) os</td><td class="es">¿Os gusta el picante?</td></tr>
      <tr><td class="es">(a ellos / ustedes) les</td><td class="es">A mis amigos les encantan las tapas.</td></tr>
    </tbody>
  </table></div>
  <h3>Réagir</h3>
  <p>Phrase positive : <span class="es">A mí también</span> (moi aussi) / <span class="es">A mí no</span> (pas moi). Phrase négative : <span class="es">A mí tampoco</span> (moi non plus) / <span class="es">A mí sí</span> (moi si).</p>
  <h3>Au restaurant</h3>
  <ul class="examples">
    <li><span class="es">¿Qué van a tomar? — De primero, una ensalada, y de segundo, el pollo.</span><span class="fr">Que prenez-vous ? — En entrée une salade, et en plat le poulet.</span></li>
    <li><span class="es">¿Me trae la cuenta, por favor?</span><span class="fr">Vous m'apportez l'addition, s'il vous plaît ?</span></li>
    <li><span class="es">Quería una mesa para dos.</span><span class="fr">Je voudrais une table pour deux.</span></li>
  </ul>
</section>`,
  vocab: [
    ['encantar', 'adorer'], ['odiar', 'détester'], ['el primer plato', 'l\'entrée'], ['el segundo plato', 'le plat principal'],
    ['el postre', 'le dessert'], ['la cuenta', 'l\'addition'], ['el camarero', 'le serveur'], ['la carta', 'la carte, le menu'],
    ['el menú del día', 'le menu du jour'], ['picante', 'épicé'], ['salado/a', 'salé'], ['dulce', 'sucré'],
    ['una botella de agua', 'une bouteille d\'eau'], ['un kilo de', 'un kilo de'], ['una docena de huevos', 'une douzaine d\'œufs'], ['la propina', 'le pourboire'],
    ['estar rico/a', 'être délicieux'], ['probar', 'goûter'],
  ],
  lecture: {
    titre: 'Restaurante «La Abuela»: nuestra opinión', genre: 'Reseña en internet',
    texte: `★★★★☆ — Publicado por Marisa_84

El viernes pasado fuimos a cenar a «La Abuela», un restaurante pequeño en el centro de Granada. Mi marido y yo buscábamos un sitio tradicional y no nos equivocamos.

El local es muy acogedor: solo tiene diez mesas, así que es mejor reservar. El camarero, un chico joven y muy amable, nos explicó todos los platos de la carta. De primero pedimos una ensalada de naranja y bacalao, muy fresca, y unas croquetas caseras deliciosas. De segundo, yo tomé el cordero asado y mi marido, que es vegetariano, unas verduras a la plancha con salsa de almendras. ¡A los dos nos encantaron!

Lo único negativo fue el postre: la tarta de queso estaba demasiado dulce para nosotros y el café no estaba muy caliente.

El precio es razonable: pagamos 58 euros por los dos, con una botella de vino de la casa. Entre semana tienen un menú del día de 14 euros con primero, segundo, postre y bebida.

Lo recomiendo, sobre todo para probar la cocina andaluza de toda la vida. Eso sí: no aceptan tarjeta, solo efectivo.`,
    qcm: [
      ['¿Por qué es mejor reservar?', ['Porque el restaurante es pequeño.', 'Porque siempre está lleno de turistas.', 'Porque cierra muy pronto.'], 'Solo tiene diez mesas, así que es mejor reservar.'],
      ['¿Qué comió el marido de Marisa de segundo?', ['Verduras a la plancha.', 'Cordero asado.', 'Bacalao.'], 'Mi marido, que es vegetariano, unas verduras a la plancha.'],
      ['¿Qué no le gustó a Marisa?', ['El postre.', 'El camarero.', 'Las croquetas.'], 'Lo único negativo fue el postre.'],
      ['¿Cuánto cuesta el menú del día?', ['14 euros.', '29 euros.', '58 euros.'], 'Un menú del día de 14 euros.'],
      ['¿Cómo hay que pagar?', ['En efectivo.', 'Con tarjeta.', 'Por internet.'], 'No aceptan tarjeta, solo efectivo.'],
    ],
    vf: [
      ['Marisa fue al restaurante con su marido.', true, 'Mi marido y yo…'],
      ['El camarero era antipático.', false, 'Un chico joven y muy amable.'],
      ['El menú del día se puede pedir el domingo.', false, 'Entre semana tienen un menú del día.'],
      ['Marisa recomienda el restaurante.', true, 'Lo recomiendo.'],
    ],
    glossaire: [['acogedor', 'chaleureux, accueillant'], ['casero', 'fait maison'], ['el cordero asado', 'l\'agneau rôti'], ['en efectivo', 'en espèces']],
  },
  trous: {
    titre: 'Gustos de familia', consigne: 'Complète avec le bon pronom (me, te, le, nos, os, les) et la bonne forme de gustar / encantar, ou avec también / tampoco.',
    texte: `En mi familia cada uno tiene sus gustos. A mí [[me;pronom, à moi]] [[gustan;gustar, les pâtes (pl.)]] mucho la pasta y el arroz. A mi hermano [[le;pronom, à lui]] [[encanta;encantar, le chocolat]] el chocolate, pero no le [[gusta;gustar, les légumes = la verdura (sg.)]] nada la verdura. A mis padres [[les;pronom, à eux]] gusta cocinar juntos los domingos. ¿Y a vosotros? ¿Qué [[os;pronom, à vous]] gusta comer?
— A mí no me gusta el pescado.
— A mí [[tampoco;moi non plus]]. Pero me encantan las ensaladas.
— ¡A mí [[también|tambien;moi aussi]]!
— A nosotros [[nos;pronom, à nous]] encantan los postres de la abuela.`,
    pourquoi: {
      'gustan': 'La chose aimée est au pluriel (la pasta y el arroz) : gustan.',
      'tampoco': 'Accord avec une phrase négative : tampoco.',
      'también': 'Accord avec une phrase positive : también.',
      'les': 'À eux (mis padres) : les.',
    },
  },
  ordre: [
    ['A mi hermana no le gustan los tomates.', 'Ma sœur n\'aime pas les tomates.'],
    ['¿Me trae la cuenta, por favor?', 'Vous m\'apportez l\'addition, s\'il vous plaît ?'],
    ['De primero quiero una sopa de verduras.', 'En entrée je veux une soupe de légumes.'],
    ['Nos encanta comer en la terraza.', 'Nous adorons manger en terrasse.'],
    ['Esta tortilla está muy rica.', 'Cette omelette est très bonne.'],
    ['A mí tampoco me gusta el picante.', 'Moi non plus, je n\'aime pas les plats épicés.'],
  ],
  expression: {
    genre: 'Reseña',
    consigne: 'Escribe una reseña de un restaurante o bar que conoces para una web de opiniones: dónde está, cómo es, qué comiste, qué te gustó y qué no, el precio y si lo recomiendas.',
    fr: 'Écris un avis sur un restaurant : lieu, ambiance, plats, ce que tu as aimé ou non, prix, recommandation.',
    min: 60, max: 80,
    points: [
      ['Gustar o encantar', '\\b(me|nos|le|les) (gusta|gustan|gusto|gustaron|encanta|encantan|encanto|encantaron)\\b'],
      ['Un plato o una bebida', '\\b(primero|segundo|postre|plato|ensalada|carne|pescado|pasta|pizza|tapas?|cafe|vino|agua|cerveza|tarta)\\b'],
      ['Un adjetivo de opinión', '\\b(ric[oa]s?|delicios[oa]s?|buen[oa]?s?|mal[oa]?s?|car[oa]s?|barat[oa]s?|acogedor|amable|excelente)\\b'],
      ['El precio (euros)', '\\b(euros?|€|precio|caro|barato)\\b|€'],
      ['Una recomendación', '\\b(recomiendo|recomendable|os aconsejo|vale la pena|no vuelvo|volvere)\\b'],
      ['Un contraste (pero, aunque, lo malo…)', '\\b(pero|aunque|sin embargo|lo malo|lo unico)\\b'],
    ],
    utiles: ['El sábado fui a… con…', 'El local es muy…', 'De primero tomé… y de segundo…', 'Me encantó… pero…', 'Pagamos… euros por persona.', 'Lo recomiendo para…'],
    modele: `★★★★ Pizzería Da Marco, en el barrio de la Croix-Rousse. El sábado fui con mis amigos. El local es pequeño pero muy acogedor y los camareros son muy amables. De primero pedimos una ensalada para compartir y de segundo, cada uno una pizza. ¡Me encantó la mía, estaba buenísima! Lo malo fue el postre: el tiramisú no estaba muy fresco. Pagamos veinte euros por persona con bebida. Lo recomiendo para una cena tranquila con amigos.`,
  },
});

A2_UNITS.push({
  id: 'compras', titre: 'De compras', fr: 'Les vêtements, les prix, comparer', ico: '🛍️',
  objectifs: ['Acheter des vêtements, demander un prix, une taille', 'Comparer (más… que, menos… que, tan… como)', 'Les démonstratifs (este, ese, aquel)', 'Les pronoms COD (lo, la, los, las)'],
  liens: [['#/gram', 'Fiches de grammaire']],
  fiche: `
<section class="card">
  <h2>Comparer</h2>
  <ul class="examples">
    <li><span class="es">Esta camiseta es más cara que esa.</span><span class="fr">Ce tee-shirt est plus cher que celui-là.</span></li>
    <li><span class="es">El abrigo azul es menos elegante que el negro.</span><span class="fr">Le manteau bleu est moins élégant que le noir.</span></li>
    <li><span class="es">Estos zapatos son tan cómodos como mis zapatillas.</span><span class="fr">Ces chaussures sont aussi confortables que mes baskets.</span></li>
  </ul>
  <p>Irréguliers : <span class="es">mejor</span> (meilleur), <span class="es">peor</span> (pire), <span class="es">mayor</span> (plus âgé), <span class="es">menor</span> (plus jeune). Superlatif : <span class="es">el más barato de la tienda</span>, <span class="es">carísimo</span> (très cher).</p>
  <h3>Démonstratifs</h3>
  <p><span class="es">este/esta/estos/estas</span> (ici, près de moi) · <span class="es">ese/esa/esos/esas</span> (là, près de toi) · <span class="es">aquel/aquella/aquellos/aquellas</span> (là-bas).</p>
  <h3>Pronoms COD</h3>
  <p>Pour ne pas répéter : <span class="es">¿Te gusta este jersey? — Sí, me lo llevo.</span> <span class="es">lo</span> (masc.), <span class="es">la</span> (fém.), <span class="es">los / las</span> (pluriel). Ils se placent avant le verbe conjugué ou collés à l'infinitif : <span class="es">¿Puedo probármela?</span></p>
  <h3>À la boutique</h3>
  <p><span class="es">¿Cuánto cuesta? / ¿Cuánto es?</span> · <span class="es">¿Qué talla tiene? — La M.</span> · <span class="es">¿Qué número calza? — El 42.</span> · <span class="es">¿Puedo probármelo?</span> · <span class="es">Me queda grande / pequeño / bien.</span></p>
</section>`,
  vocab: [
    ['la talla', 'la taille (vêtement)'], ['el número', 'la pointure'], ['el probador', 'la cabine d\'essayage'], ['probarse', 'essayer (sur soi)'],
    ['quedar bien / mal', 'aller bien / mal (vêtement)'], ['las rebajas', 'les soldes'], ['el descuento', 'la réduction'], ['el jersey', 'le pull'],
    ['los vaqueros', 'le jean'], ['el abrigo', 'le manteau'], ['las zapatillas', 'les baskets'], ['de rayas', 'à rayures'],
    ['de cuadros', 'à carreaux'], ['de algodón', 'en coton'], ['devolver', 'rendre, se faire rembourser'], ['el tique', 'le ticket de caisse'],
    ['pagar con tarjeta', 'payer par carte'], ['más barato que', 'moins cher que'],
  ],
  lecture: {
    titre: 'Normas de cambios y devoluciones', genre: 'Información de una tienda',
    texte: `TIENDA MODA URBANA — Cambios y devoluciones

Si no estás contento con tu compra, puedes cambiarla o devolverla en un plazo de 30 días desde la fecha del tique. Para hacerlo, necesitas el tique de compra y la prenda tiene que estar en perfecto estado, con la etiqueta.

Durante las rebajas (del 7 de enero al 28 de febrero), el plazo es más corto: solo 15 días.

No aceptamos devoluciones de ropa interior, bañadores ni productos personalizados.

Si pagaste con tarjeta, te devolvemos el dinero en la misma tarjeta (puede tardar hasta 10 días). Si pagaste en efectivo, te damos el dinero en el momento.

Si compraste en nuestra tienda online, puedes devolver el producto en cualquiera de nuestras tiendas o por correo. La devolución en tienda es gratuita; por correo cuesta 3,95 €.

¿Es un regalo? Pide un «tique regalo» al pagar: así la persona que lo recibe puede cambiarlo sin ver el precio.

Horario de atención al cliente: de lunes a sábado, de 10:00 a 21:00.`,
    qcm: [
      ['¿Cuánto tiempo tienes normalmente para devolver una prenda?', ['30 días.', '15 días.', '10 días.'], 'En un plazo de 30 días desde la fecha del tique.'],
      ['¿Qué producto no puedes devolver?', ['Un bañador.', 'Unos vaqueros.', 'Un abrigo.'], 'No aceptamos devoluciones de… bañadores.'],
      ['Pagaste en efectivo. ¿Cuándo recibes el dinero?', ['En el momento.', 'En 10 días.', 'En 15 días.'], 'Si pagaste en efectivo, te damos el dinero en el momento.'],
      ['Compraste por internet. ¿Cómo puedes devolver gratis?', ['En una tienda.', 'Por correo.', 'No es posible.'], 'La devolución en tienda es gratuita.'],
      ['¿Para qué sirve el «tique regalo»?', ['Para cambiar el producto sin ver el precio.', 'Para tener un descuento.', 'Para pagar en dos veces.'], 'Puede cambiarlo sin ver el precio.'],
    ],
    vf: [
      ['Se puede devolver una prenda sin la etiqueta.', false, 'Tiene que estar en perfecto estado, con la etiqueta.'],
      ['En rebajas el plazo de devolución es más largo.', false, 'Es más corto: solo 15 días.'],
      ['La tienda abre los domingos.', false, 'De lunes a sábado.'],
      ['Devolver por correo cuesta dinero.', true, 'Por correo cuesta 3,95 €.'],
    ],
    glossaire: [['la prenda', 'le vêtement (l\'article)'], ['el plazo', 'le délai'], ['la etiqueta', 'l\'étiquette'], ['la ropa interior', 'les sous-vêtements']],
  },
  trous: {
    titre: 'En el probador', consigne: 'Complète le dialogue : comparatifs, démonstratifs ou pronoms COD.',
    texte: `— Hola, ¿puedo probarme [[estos;ces (ici, près de moi), masc. pl.]] vaqueros?
— Claro, el probador está al fondo.
(…)
— ¿Qué tal te quedan?
— Me quedan un poco pequeños. ¿[[Los;les (vaqueros)]] tiene en una talla más grande?
— Sí, un momento… Aquí tiene la 40. Y mire [[esa;cette (là), la chaqueta]] chaqueta de ahí: está rebajada.
— Es bonita, pero es [[más|mas;plus]] cara [[que;que]] la otra.
— Sí, pero es de mejor calidad. Es [[tan;aussi]] cómoda como un jersey.
— Vale, me [[la;la (chaqueta)]] pruebo… ¡Me encanta! Me [[la;la (chaqueta)]] llevo.
— Perfecto. ¿Y los vaqueros?
— También me [[los;les (vaqueros)]] llevo. ¿Puedo pagar con [[tarjeta;carte]]?`,
    pourquoi: {
      'Los': 'Los vaqueros → los (masc. pl.).',
      'esa': 'Près de l\'interlocuteur (« de ahí ») : ese/esa.',
      'tan': 'Égalité : tan + adjectif + como.',
      'la': 'La chaqueta → la.',
    },
  },
  ordre: [
    ['Este abrigo es más caro que aquel.', 'Ce manteau est plus cher que celui-là.'],
    ['¿Cuánto cuestan estas zapatillas?', 'Combien coûtent ces baskets ?'],
    ['Me queda un poco grande.', 'Il me va un peu grand.'],
    ['¿Puedo probarme la talla mediana?', 'Je peux essayer la taille M ?'],
    ['Me gusta mucho, me lo llevo.', 'Il me plaît beaucoup, je le prends.'],
    ['Mi hermano es mayor que yo.', 'Mon frère est plus âgé que moi.'],
  ],
  expression: {
    genre: 'Correo a una tienda',
    consigne: 'Compraste un jersey por internet, pero tienes un problema (talla, color, defecto…). Escribe un correo a la tienda: qué compraste y cuándo, cuál es el problema, qué quieres (cambiarlo, devolverlo) y despídete de forma educada.',
    fr: 'Écris à une boutique en ligne : ce que tu as acheté, quand, le problème, ce que tu veux. Ton poli (usted).',
    min: 60, max: 80,
    points: [
      ['Un saludo formal (Estimados señores, Buenos días…)', '\\b(estimad[oa]s?|buenos dias|buenas tardes|senores|senora|senor)\\b'],
      ['Qué compraste (compré, pedí…)', '\\b(compre|pedi|recibi|encargue)\\b'],
      ['El problema (talla, color, roto…)', '\\b(talla|grande|pequen[oa]|color|rot[oa]|defecto|mancha|no funciona)\\b'],
      ['Lo que quieres (cambiar, devolver…)', '\\b(cambiar|devolver|cambio|devolucion|reembolso|dinero)\\b'],
      ['Un comparativo (más grande, menos…)', '\\b(mas|menos|tan) \\w+'],
      ['Una despedida formal', '\\b(atentamente|un saludo|saludos cordiales|gracias de antemano|muchas gracias)\\b'],
    ],
    utiles: ['Estimados señores:', 'El pasado lunes compré en su web…', 'Desgraciadamente, me queda…', 'Me gustaría cambiarlo por una talla más…', '¿Pueden decirme cómo hacerlo?', 'Atentamente,'],
    modele: `Estimados señores:
El pasado 3 de diciembre compré en su web un jersey de lana azul, talla M. Lo recibí ayer, pero me queda pequeño y el color es más oscuro que en la foto. Me gustaría cambiarlo por una talla más grande, la L, y en gris si es posible. ¿Pueden decirme cómo hacer el cambio? Tengo el número de pedido: 45821.
Muchas gracias de antemano.
Atentamente,
Léo Martin`,
  },
});

A2_UNITS.push({
  id: 'salud', titre: 'Cuerpo y salud', fr: 'Le corps, se sentir mal, donner des conseils', ico: '🩺',
  objectifs: ['Dire où on a mal (doler, tener dolor de)', 'Décrire son état (estar cansado, tener fiebre)', 'Donner des conseils (tienes que, deberías, hay que)', 'Prendre rendez-vous chez le médecin'],
  liens: [['#/conj/condicional', 'Conditionnel (deberías)'], ['#/gram/ser-estar', 'Ser ou estar']],
  fiche: `
<section class="card">
  <h2>Avoir mal : doler</h2>
  <p><span class="es">doler</span> fonctionne comme <span class="es">gustar</span> : <span class="es">me duele la cabeza</span> (une chose), <span class="es">me duelen los pies</span> (plusieurs). On dit <span class="es">la</span> cabeza, pas « mi cabeza ».</p>
  <p>Autres façons : <span class="es">tengo dolor de muelas</span>, <span class="es">tengo fiebre / tos / gripe</span>, <span class="es">estoy resfriado/a</span>, <span class="es">estoy mareado/a</span> (j'ai la tête qui tourne).</p>
  <h3>Conseiller</h3>
  <div class="table-scroll"><table>
    <thead><tr><th>Structure</th><th>Exemple</th></tr></thead>
    <tbody>
      <tr><td class="es">tener que + infinitif</td><td class="es">Tienes que descansar.</td></tr>
      <tr><td class="es">deber / deberías + infinitif</td><td class="es">Deberías ir al médico.</td></tr>
      <tr><td class="es">hay que + infinitif (général)</td><td class="es">Hay que beber mucha agua.</td></tr>
      <tr><td class="es">¿Por qué no…?</td><td class="es">¿Por qué no te tomas un té?</td></tr>
      <tr><td class="es">impératif</td><td class="es">Toma este jarabe tres veces al día.</td></tr>
    </tbody>
  </table></div>
  <h3>Chez le médecin</h3>
  <ul class="examples">
    <li><span class="es">Quería pedir cita con el médico de cabecera.</span><span class="fr">Je voudrais prendre rendez-vous avec le médecin traitant.</span></li>
    <li><span class="es">¿Qué le pasa? — Me encuentro fatal desde ayer.</span><span class="fr">Qu'est-ce qui ne va pas ? — Je me sens très mal depuis hier.</span></li>
  </ul>
</section>`,
  vocab: [
    ['la cabeza', 'la tête'], ['la garganta', 'la gorge'], ['la espalda', 'le dos'], ['el estómago', 'l\'estomac'],
    ['la muela', 'la dent (molaire)'], ['la rodilla', 'le genou'], ['doler', 'faire mal'], ['la fiebre', 'la fièvre'],
    ['la tos', 'la toux'], ['estar resfriado/a', 'être enrhumé'], ['la receta', 'l\'ordonnance ; la recette'], ['el jarabe', 'le sirop'],
    ['la pastilla', 'le comprimé'], ['pedir cita', 'prendre rendez-vous'], ['encontrarse mal', 'se sentir mal'], ['descansar', 'se reposer'],
    ['la farmacia de guardia', 'la pharmacie de garde'], ['hacer ejercicio', 'faire de l\'exercice'],
  ],
  lecture: {
    titre: 'Cinco consejos para dormir mejor', genre: 'Blog de salud',
    texte: `Muchos estudiantes duermen menos de seis horas en época de exámenes. Pero dormir poco es un error: el cerebro necesita descanso para recordar lo que estudiamos. Aquí tienes cinco consejos sencillos.

1. Acuéstate y levántate siempre a la misma hora, también los fines de semana. Tu cuerpo se acostumbra y te duermes más rápido.

2. No tomes café ni bebidas con cafeína después de las cinco de la tarde. Si te gusta tomar algo caliente por la noche, prueba una infusión de manzanilla.

3. Deja el móvil fuera de la habitación. La luz de las pantallas le dice al cerebro que todavía es de día. Una hora antes de dormir, es mejor leer un libro en papel.

4. Haz ejercicio, pero no tarde. Correr o nadar te ayuda a dormir mejor, aunque solo si lo haces por la mañana o por la tarde, nunca justo antes de acostarte.

5. Cena ligero. Una cena muy grande o muy picante hace la digestión más difícil. Lo ideal es cenar dos horas antes de ir a la cama.

¿Y si a pesar de todo no puedes dormir durante semanas? Entonces no esperes más: pide cita con tu médico.`,
    qcm: [
      ['Según el texto, ¿por qué es importante dormir en época de exámenes?', ['Porque el cerebro necesita descanso para recordar.', 'Porque los exámenes son por la mañana.', 'Porque estudiar de noche está prohibido.'], 'El cerebro necesita descanso para recordar lo que estudiamos.'],
      ['¿Qué se recomienda beber por la noche?', ['Una infusión.', 'Un café.', 'Un refresco.'], 'Prueba una infusión de manzanilla.'],
      ['¿Qué hay que hacer con el móvil?', ['Dejarlo fuera de la habitación.', 'Bajar la luz de la pantalla.', 'Apagarlo a las cinco.'], 'Deja el móvil fuera de la habitación.'],
      ['¿Cuándo no se debe hacer deporte?', ['Justo antes de acostarse.', 'Por la mañana.', 'Por la tarde.'], 'Nunca justo antes de acostarte.'],
      ['¿Cuándo hay que ir al médico?', ['Si no puedes dormir durante semanas.', 'Si duermes menos de seis horas una noche.', 'Antes de cada examen.'], 'Si… no puedes dormir durante semanas… pide cita con tu médico.'],
    ],
    vf: [
      ['Los fines de semana se puede dormir hasta muy tarde.', false, 'A la misma hora, también los fines de semana.'],
      ['La luz del móvil hace pensar al cerebro que es de día.', true, 'Le dice al cerebro que todavía es de día.'],
      ['Leer un libro antes de dormir es un buen hábito.', true, 'Es mejor leer un libro en papel.'],
      ['Es bueno cenar mucho y picante.', false, 'Cena ligero.'],
    ],
    glossaire: [['el cerebro', 'le cerveau'], ['acostumbrarse', 's\'habituer'], ['la manzanilla', 'la camomille'], ['ligero', 'léger']],
  },
  trous: {
    titre: 'En la consulta', consigne: 'Complète avec doler (duele / duelen), un verbe de conseil ou le bon mot.',
    texte: `— Buenos días, ¿qué le pasa?
— Pues me [[duele;doler, la garganta]] mucho la garganta y también me [[duelen;doler, los oídos]] los oídos. Además tengo [[tos;la toux]] por la noche.
— ¿Tiene [[fiebre;la fièvre]]?
— Sí, ayer tenía treinta y ocho.
— A ver… Es una infección de garganta. Le voy a dar una [[receta;l'ordonnance]] para un antibiótico. [[Tiene;tener, usted]] que tomar una pastilla cada ocho horas durante siete días.
— ¿Puedo ir a trabajar?
— Mejor no. [[Debería|Deberia;deber, conditionnel, usted]] quedarse en casa dos o tres días y [[descansar;se reposer]]. Y [[hay;il faut]] que beber mucha agua.
— Muy bien. ¿Necesito volver?
— Si dentro de una semana todavía se [[encuentra;encontrarse, usted]] mal, pida otra cita.`,
    pourquoi: {
      'duele': 'Une seule chose fait mal (la garganta) : duele.',
      'duelen': 'Plusieurs choses (los oídos) : duelen.',
      'Debería': 'Conseil poli : debería + infinitif.',
      'hay': 'Obligation générale : hay que.',
      'encuentra': 'encontrarse : o → ue au présent.',
    },
  },
  ordre: [
    ['Me duele mucho la espalda.', 'J\'ai très mal au dos.'],
    ['Deberías descansar un poco más.', 'Tu devrais te reposer un peu plus.'],
    ['Tengo fiebre y me encuentro fatal.', 'J\'ai de la fièvre et je me sens très mal.'],
    ['Quería pedir cita para mañana.', 'Je voudrais prendre rendez-vous pour demain.'],
    ['Hay que beber mucha agua.', 'Il faut boire beaucoup d\'eau.'],
    ['¿Por qué no vas al médico?', 'Pourquoi ne vas-tu pas chez le médecin ?'],
  ],
  expression: {
    genre: 'Mensaje',
    consigne: 'Mañana no puedes ir a clase de español porque estás enfermo/a. Escribe un mensaje a tu profesora: explica qué te pasa (síntomas), qué te ha dicho el médico y qué vas a hacer para recuperar la clase.',
    fr: 'Préviens ta prof que tu es malade : symptômes, ce que dit le médecin, comment tu vas rattraper.',
    min: 60, max: 80,
    points: [
      ['Un saludo', '\\b(hola|querid[oa]|estimad[oa]|buenos dias|buenas tardes)\\b'],
      ['Doler o tener dolor', '\\b(me duele|me duelen|dolor de)\\b'],
      ['Un síntoma (fiebre, tos, resfriado…)', '\\b(fiebre|tos|resfriad[oa]|gripe|maread[oa]|cansad[oa]|enferm[oa])\\b'],
      ['El médico', '\\b(medic[oa]|doctor[a]?|receta|pastillas?|jarabe)\\b'],
      ['Una obligación (tengo que, debo…)', '\\b(tengo que|debo|deberia|hay que)\\b'],
      ['Un plan para recuperar (voy a…)', '\\bvoy a \\w+'],
    ],
    utiles: ['Lo siento mucho, pero mañana no puedo ir a clase.', 'Desde ayer me duele…', 'El médico me ha dicho que tengo que…', 'Voy a pedir los apuntes a…', '¿Me puede mandar los ejercicios?', 'Un saludo,'],
    modele: `Hola, Carmen:
Lo siento mucho, pero mañana no puedo ir a clase. Desde ayer me duele la garganta, tengo tos y treinta y ocho de fiebre. Esta mañana fui al médico y me dijo que tengo gripe. Tengo que quedarme en casa tres días y tomar un jarabe. Voy a pedir los apuntes a Sophie y voy a hacer los ejercicios del libro. ¿Me puede mandar los deberes por correo?
Un saludo,
Léo`,
  },
});

A2_UNITS.push({
  id: 'hoy', titre: '¿Qué has hecho hoy?', fr: 'Le passé composé, les expériences', ico: '✅',
  objectifs: ['Raconter ce qu\'on a fait aujourd\'hui, cette semaine', 'Le pretérito perfecto (he hablado, he hecho)', 'Ya / todavía no, alguna vez / nunca', 'Les participes irréguliers'],
  liens: [['#/conj/perfecto', 'Passé composé']],
  fiche: `
<section class="card">
  <h2>Le pretérito perfecto</h2>
  <p><span class="es">haber</span> au présent (<span class="es">he, has, ha, hemos, habéis, han</span>) + participe (<span class="es">-ado</span> / <span class="es">-ido</span>). Le participe ne change jamais : <span class="es">ella ha llegado</span>, <span class="es">ellas han llegado</span>.</p>
  <p>On l'utilise en Espagne pour un passé lié au présent : <span class="es">hoy, esta mañana, esta semana, este año, ya, todavía no, alguna vez, nunca</span>.</p>
  <h3>Participes irréguliers</h3>
  <p><span class="es">hacer → hecho</span>, <span class="es">decir → dicho</span>, <span class="es">ver → visto</span>, <span class="es">escribir → escrito</span>, <span class="es">poner → puesto</span>, <span class="es">volver → vuelto</span>, <span class="es">abrir → abierto</span>, <span class="es">romper → roto</span>, <span class="es">morir → muerto</span>, <span class="es">descubrir → descubierto</span>.</p>
  <h3>Les expériences</h3>
  <ul class="examples">
    <li><span class="es">¿Has estado alguna vez en México? — No, nunca he estado.</span><span class="fr">Tu es déjà allé au Mexique ? — Non, jamais.</span></li>
    <li><span class="es">¿Ya has terminado el informe? — Todavía no.</span><span class="fr">Tu as déjà fini le rapport ? — Pas encore.</span></li>
    <li><span class="es">Esta semana he ido dos veces al cine.</span><span class="fr">Cette semaine je suis allé deux fois au cinéma.</span></li>
  </ul>
  <p>Les pronoms se placent devant <span class="es">haber</span> : <span class="es">me he levantado</span>, <span class="es">lo he visto</span>.</p>
</section>`,
  vocab: [
    ['hoy', 'aujourd\'hui'], ['esta mañana', 'ce matin'], ['este fin de semana', 'ce week-end'], ['ya', 'déjà'],
    ['todavía no', 'pas encore'], ['alguna vez', 'déjà (une fois)'], ['nunca', 'jamais'], ['últimamente', 'ces derniers temps'],
    ['hecho', 'fait'], ['dicho', 'dit'], ['visto', 'vu'], ['escrito', 'écrit'],
    ['puesto', 'mis'], ['vuelto', 'revenu'], ['roto', 'cassé'], ['abierto', 'ouvert'],
    ['la tarea', 'la tâche'], ['probar', 'essayer, goûter'],
  ],
  lecture: {
    titre: 'Mi primera semana de Erasmus', genre: 'Blog personal',
    texte: `¡Hola de nuevo desde Valencia!

Ya llevo una semana aquí y han pasado muchísimas cosas. Os cuento.

Primero, he encontrado una habitación en un piso del barrio de Benimaclet y he conocido a mis compañeras de piso: una italiana, Giulia, y una alemana, Lena. Son muy simpáticas y ya hemos ido a cenar juntas tres veces.

Esta semana he tenido mis primeras clases en la universidad. Los profesores hablan muy rápido, pero he entendido casi todo. Lo más difícil ha sido la clase de Derecho, ¡qué vocabulario!

También he hecho muchas cosas típicas: he probado la auténtica paella valenciana (con pollo y conejo, sin marisco) y he montado en bici por el antiguo cauce del río Turia, que ahora es un parque enorme. Todavía no he visitado la Ciudad de las Artes y las Ciencias; vamos a ir el sábado.

Lo único malo: he perdido mi tarjeta de transporte el miércoles y he tenido que comprar otra. Y todavía no me he acostumbrado a cenar a las diez de la noche.

¿Y vosotros? ¿Habéis estado alguna vez en Valencia?

Besos,
Inès`,
    qcm: [
      ['¿De dónde son las compañeras de piso de Inès?', ['De Italia y de Alemania.', 'De Valencia.', 'De Francia.'], 'Una italiana, Giulia, y una alemana, Lena.'],
      ['¿Qué clase le ha parecido más difícil?', ['La de Derecho.', 'La de español.', 'La de Historia.'], 'Lo más difícil ha sido la clase de Derecho.'],
      ['¿Cómo era la paella que probó?', ['Con pollo y conejo.', 'Con marisco.', 'Vegetariana.'], 'Con pollo y conejo, sin marisco.'],
      ['¿Qué es hoy el antiguo cauce del Turia?', ['Un parque.', 'Un río.', 'Una carretera.'], 'Ahora es un parque enorme.'],
      ['¿Qué problema ha tenido Inès?', ['Ha perdido su tarjeta de transporte.', 'Ha perdido su vuelo.', 'Se ha roto la bici.'], 'He perdido mi tarjeta de transporte.'],
    ],
    vf: [
      ['Inès vive sola.', false, 'Vive con dos compañeras de piso, Giulia y Lena.'],
      ['Inès no entiende nada en clase.', false, 'He entendido casi todo.'],
      ['Ya ha visitado la Ciudad de las Artes y las Ciencias.', false, 'Todavía no; vamos a ir el sábado.'],
      ['A Inès le resulta raro cenar tan tarde.', true, 'Todavía no me he acostumbrado a cenar a las diez.'],
    ],
    glossaire: [['llevar una semana', 'être là depuis une semaine'], ['el conejo', 'le lapin'], ['el cauce', 'le lit (de rivière)'], ['acostumbrarse', 's\'habituer']],
  },
  trous: {
    titre: 'Un día complicado', consigne: 'Conjugue au pretérito perfecto (haber + participe). Attention aux participes irréguliers.',
    texte: `¡Qué día! Esta mañana no [[ha sonado;sonar, el despertador]] el despertador y [[me he levantado;levantarse, yo]] tarde. [[He salido;salir, yo]] de casa sin desayunar y, claro, [[he perdido;perder, yo]] el autobús. En el trabajo, mi jefa me [[ha dicho;decir, ella]] que el informe tiene errores, así que lo [[he escrito;escribir, yo]] otra vez. A mediodía mis compañeros y yo [[hemos comido;comer, nosotros]] juntos, por suerte. Por la tarde [[he vuelto;volver, yo]] a casa a las ocho y… ¡[[he roto;romper, yo]] las llaves en la puerta! ¿Y vosotros? ¿Qué tal [[habéis pasado|habeis pasado;pasar, vosotros]] el día? ¿[[Habéis visto|Habeis visto;ver, vosotros]] el partido?`,
    pourquoi: {
      'ha dicho': 'decir → dicho (irrégulier).',
      'he escrito': 'escribir → escrito (irrégulier).',
      'he vuelto': 'volver → vuelto (irrégulier).',
      'he roto': 'romper → roto (irrégulier).',
      'me he levantado': 'Le pronom se place devant haber.',
    },
  },
  ordre: [
    ['¿Has estado alguna vez en Argentina?', 'Es-tu déjà allé en Argentine ?'],
    ['Todavía no he terminado los deberes.', 'Je n\'ai pas encore fini les devoirs.'],
    ['Esta mañana me he levantado muy pronto.', 'Ce matin je me suis levé très tôt.'],
    ['Nunca he visto una película mexicana.', 'Je n\'ai jamais vu de film mexicain.'],
    ['Hoy hemos comido en un restaurante chino.', 'Aujourd\'hui nous avons mangé dans un restaurant chinois.'],
    ['¿Ya has hecho la compra?', 'Tu as déjà fait les courses ?'],
  ],
  expression: {
    genre: 'Correo electrónico',
    consigne: 'Escribe a un amigo hispanohablante para contarle tu semana: qué has hecho (estudios, trabajo, ocio), algo interesante o raro que te ha pasado, y algo que todavía no has hecho pero quieres hacer.',
    fr: 'Raconte ta semaine au pretérito perfecto : activités, un événement, une chose pas encore faite.',
    min: 60, max: 80,
    points: [
      ['Pretérito perfecto (he + participio)', '\\b(he|has|ha|hemos|habeis|han) \\w+(ado|ido|cho|sto|to|rto|ierto)\\b'],
      ['Un marcador (esta semana, hoy, este…)', '\\b(esta semana|hoy|esta manana|este fin de semana|este mes|ultimamente)\\b'],
      ['Ya o todavía no', '\\b(ya|todavia no|aun no)\\b'],
      ['Un participio irregular (hecho, visto, dicho…)', '\\b(hecho|visto|dicho|escrito|puesto|vuelto|roto|abierto|descubierto|muerto)\\b'],
      ['Un saludo y una despedida', '\\b(hola|querid[oa])[\\s\\S]*\\b(abrazo|besos?|hasta pronto|saludos)\\b'],
    ],
    utiles: ['¡Qué semana he tenido!', 'Esta semana he…', 'Lo más divertido ha sido…', 'Todavía no he… pero quiero…', '¿Y tú? ¿Qué has hecho?'],
    modele: `¡Hola, Mateo!
¡Qué semana he tenido! He estudiado mucho porque he tenido dos exámenes, pero también me he divertido. El miércoles he ido a un concierto de jazz con mis compañeros y el viernes hemos hecho una cena en casa. Lo más raro: esta mañana me he encontrado a mi profesor de español en el supermercado. Todavía no he visto la película de Almodóvar que me recomendaste, pero quiero verla este fin de semana.
Un abrazo,
Léo`,
  },
});

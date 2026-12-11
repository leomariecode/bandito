/* Listes de vocabulaire thématiques, ajoutées à VOCAB (chargé avant core.js).
   Chaque entrée : [espagnol, français, note?, variantes FR acceptées?, variantes ES acceptées?].
   Les id sont stables (th-<liste>-<n°>) : ajouter les nouveaux mots EN FIN de liste pour ne pas
   mélanger la progression déjà enregistrée. */
(function () {
  function theme(key, list, cat, rows) {
    rows.forEach((r, i) => {
      const w = { id: 'th-' + key + '-' + String(i + 1).padStart(2, '0'), cat: r.cat || cat, list, es: r[0], fr: r[1] };
      if (r[2]) w.note = r[2];
      if (r[3]) w.frAlt = r[3];
      if (r[4]) w.esAlt = r[4];
      VOCAB.push(w);
    });
  }
  const noun = 'noun', verb = 'verb', adj = 'adj', other = 'other', expr = 'expr';
  const as = (cat, row) => Object.assign(row, { cat });

  theme('salut', 'Salutations & politesse', expr, [
    ['hola', 'salut', 'Le h ne se prononce jamais en espagnol.', 'bonjour'],
    ['buenos días', 'bonjour', 'Le matin, jusqu\'au déjeuner (vers 14 h).'],
    ['buenas tardes', 'bonjour (l\'après-midi)', 'De 14 h jusqu\'à la nuit.', 'bon après midi / bonsoir'],
    ['buenas noches', 'bonsoir / bonne nuit', 'Le soir, pour dire bonjour ou au revoir.'],
    ['adiós', 'au revoir', '', 'adieu'],
    ['hasta luego', 'à plus tard', '', 'à tout à l\'heure / à plus'],
    ['hasta mañana', 'à demain'],
    ['¿Qué tal?', 'Comment ça va ?', 'Très courant, plus familier que « ¿Cómo está usted? ».', 'ça va / comment vas tu'],
    ['por favor', 's\'il te plaît', '', 's\'il vous plaît'],
    ['muchas gracias', 'merci beaucoup', '', 'merci'],
    ['de nada', 'de rien', '', 'je vous en prie'],
    ['lo siento', 'je suis désolé', 'Littéralement « je le ressens ».', 'désolé / désolée / je suis désolée'],
    ['perdón', 'pardon', '', 'excusez moi / excuse moi'],
    ['encantado/a', 'enchanté(e)', 'Un homme dit encantado, une femme encantada.'],
    ['me llamo…', 'je m\'appelle…', 'Du verbe llamarse.', 'je m\'appelle', 'me llamo'],
    ['¿Cómo te llamas?', 'Comment tu t\'appelles ?', '', 'comment t\'appelles tu / tu t\'appelles comment'],
    ['bienvenido/a', 'bienvenue'],
    ['¡Buen provecho!', 'Bon appétit !', '', 'bon appétit'],
  ]);

  theme('fam', 'Famille & personnes', noun, [
    ['el padre', 'le père'], ['la madre', 'la mère'],
    ['los padres', 'les parents', 'Attention : « los padres » = le père et la mère. Les parents au sens large = los parientes.'],
    ['el hermano', 'le frère'], ['la hermana', 'la sœur', '', 'la soeur'],
    ['el hijo', 'le fils'], ['la hija', 'la fille', 'La fille de quelqu\'un. Une jeune fille = una chica.'],
    ['el marido', 'le mari', '', 'l\'époux / esposo', 'el esposo'],
    ['la mujer', 'la femme', 'Aussi « l\'épouse ».', 'l\'épouse'],
    ['el tío', 'l\'oncle', 'À l\'oral en Espagne, « tío » veut aussi dire « mec ».'],
    ['la tía', 'la tante'], ['el primo', 'le cousin'], ['la prima', 'la cousine'],
    ['el sobrino', 'le neveu'], ['el nieto', 'le petit-fils', '', 'petit fils'],
    ['el novio', 'le petit ami', 'Aussi « le fiancé » ou « le marié » le jour du mariage.', 'copain / fiancé / petit copain'],
    ['la novia', 'la petite amie', '', 'copine / fiancée / petite copine'],
    ['el niño', 'l\'enfant', 'Masculin ; une petite fille = la niña.', 'le garçon / le petit garçon'],
    ['el chico', 'le garçon', '', 'le jeune / le gars'], ['la chica', 'la fille', 'Une jeune fille.', 'la jeune fille'],
    ['el amigo', 'l\'ami', '', 'le copain'], ['el vecino', 'le voisin'],
    ['el compañero', 'le camarade', 'Compañero de clase / de trabajo / de piso (colocataire).', 'le collègue / le collegue'],
  ]);

  theme('food', 'Nourriture & repas', noun, [
    ['el desayuno', 'le petit-déjeuner', '', 'petit déjeuner'],
    ['la comida', 'le déjeuner', 'Aussi « la nourriture » en général. En Espagne on déjeune vers 14 h.', 'la nourriture / le repas'],
    ['la cena', 'le dîner', '', 'le souper'],
    ['el agua', 'l\'eau', 'Féminin, mais « el » devant un a tonique : el agua fría.'],
    ['el pan', 'le pain'], ['la leche', 'le lait'], ['el queso', 'le fromage'],
    ['la carne', 'la viande'], ['el pollo', 'le poulet'], ['el pescado', 'le poisson', 'Dans l\'assiette. Vivant : el pez.'],
    ['el huevo', 'l\'œuf', '', 'l\'oeuf'], ['las verduras', 'les légumes', '', 'légume / la verdure'],
    ['la fruta', 'le fruit', 'Féminin en espagnol.', 'les fruits'], ['la manzana', 'la pomme'],
    ['el arroz', 'le riz'], ['el azúcar', 'le sucre'], ['la sal', 'le sel', 'Féminin en espagnol.'],
    ['el vino', 'le vin'], ['la cerveza', 'la bière'], ['el zumo', 'le jus', 'En Amérique latine : el jugo.', '', 'el jugo'],
    ['la cuenta', 'l\'addition', '« La cuenta, por favor. » Aussi : le compte.', 'le compte'],
    ['el camarero', 'le serveur', '', 'le garçon de café'],
    as(adj, ['rico/a', 'délicieux', 'Pour un plat ; pour une personne : riche.', 'délicieuse / bon / riche']),
    as(expr, ['tener hambre', 'avoir faim', 'Tengo hambre = j\'ai faim.']),
    as(expr, ['tener sed', 'avoir soif']),
  ]);

  theme('maison', 'Maison & objets', noun, [
    ['la casa', 'la maison'], ['el piso', 'l\'appartement', 'En Espagne. Aussi : l\'étage.', 'l\'étage', 'el apartamento'],
    ['la habitación', 'la chambre', 'Aussi : la pièce.', 'la pièce'], ['la cocina', 'la cuisine'],
    ['el baño', 'la salle de bain', 'Aussi : les toilettes.', 'les toilettes / salle de bains'],
    ['el salón', 'le salon'], ['la puerta', 'la porte'], ['la ventana', 'la fenêtre'],
    ['la llave', 'la clé', '', 'la clef'], ['la cama', 'le lit'], ['la mesa', 'la table'], ['la silla', 'la chaise'],
    ['el armario', 'l\'armoire', '', 'le placard'], ['la nevera', 'le frigo', '', 'le réfrigérateur', 'el frigorífico'],
    ['el ordenador', 'l\'ordinateur', 'En Amérique latine : la computadora.', '', 'la computadora'],
    ['el móvil', 'le portable', 'En Amérique latine : el celular.', 'le téléphone portable', 'el celular'],
    ['la cuchara', 'la cuillère'], ['el tenedor', 'la fourchette'], ['el cuchillo', 'le couteau'],
  ]);

  theme('ville', 'Ville & transports', noun, [
    ['la ciudad', 'la ville'], ['la calle', 'la rue'], ['la plaza', 'la place'],
    ['el ayuntamiento', 'la mairie'], ['la tienda', 'le magasin', '', 'la boutique'],
    ['el supermercado', 'le supermarché'], ['la farmacia', 'la pharmacie'], ['el banco', 'la banque', 'Aussi : le banc.', 'le banc'],
    ['la estación', 'la gare', '', 'la station'], ['el aeropuerto', 'l\'aéroport'],
    ['el tren', 'le train'], ['el autobús', 'le bus', '', 'l\'autobus'], ['el coche', 'la voiture', 'En Amérique latine : el carro / el auto.'],
    ['el billete', 'le billet', 'Billet de train ou de banque. En Amérique latine : el boleto.', 'le ticket'],
    ['el puente', 'le pont'], ['el barrio', 'le quartier'],
    as(other, ['a la derecha', 'à droite']), as(other, ['a la izquierda', 'à gauche']),
    as(other, ['todo recto', 'tout droit', '', '', 'todo derecho']),
    as(expr, ['¿Dónde está…?', 'Où est… ?', '', 'où se trouve', '¿Dónde está?']),
  ]);

  theme('temps', 'Temps, jours & météo', noun, [
    ['el lunes', 'lundi', 'Les jours s\'écrivent sans majuscule.', 'le lundi'],
    ['el martes', 'mardi', '', 'le mardi'], ['el miércoles', 'mercredi', '', 'le mercredi'],
    ['el jueves', 'jeudi', '', 'le jeudi'], ['el viernes', 'vendredi', '', 'le vendredi'],
    ['el sábado', 'samedi', '', 'le samedi'], ['el domingo', 'dimanche', '', 'le dimanche'],
    ['la semana', 'la semaine'], ['el mes', 'le mois'], ['el año', 'l\'année', '', 'l\'an'],
    ['la hora', 'l\'heure'], ['el fin de semana', 'le week-end', '', 'le weekend / week end'],
    as(other, ['ayer', 'hier']), as(other, ['mañana', 'demain', '« la mañana » = le matin.']),
    as(other, ['anoche', 'hier soir']), as(other, ['pronto', 'bientôt', 'Aussi : tôt.', 'tôt']),
    as(expr, ['hace calor', 'il fait chaud', 'Avec hacer, comme en français.']),
    as(expr, ['hace frío', 'il fait froid']), as(expr, ['hace sol', 'il y a du soleil', '', 'il fait soleil / il fait beau']),
    as(expr, ['llueve', 'il pleut', 'Du verbe llover (o → ue).']),
    as(expr, ['está nublado', 'c\'est nuageux', '', 'il fait gris / le ciel est couvert']),
  ]);

  theme('corps', 'Corps & santé', noun, [
    ['la cabeza', 'la tête'], ['el pelo', 'les cheveux', 'Singulier en espagnol.', 'le cheveu'],
    ['la cara', 'le visage', '', 'la figure'], ['el ojo', 'l\'œil', '', 'l\'oeil'], ['la boca', 'la bouche'],
    ['la nariz', 'le nez', 'Féminin en espagnol.'], ['el diente', 'la dent'],
    ['la mano', 'la main', 'Féminin malgré le -o : la mano.'], ['el brazo', 'le bras'],
    ['la pierna', 'la jambe'], ['el pie', 'le pied'], ['la espalda', 'le dos'], ['el corazón', 'le cœur', '', 'le coeur'],
    ['el médico', 'le médecin', '', 'le docteur'],
    as(expr, ['me duele la cabeza', 'j\'ai mal à la tête', 'Doler fonctionne comme gustar : me duelen los pies.']),
    as(expr, ['estoy enfermo/a', 'je suis malade', 'Avec estar : c\'est un état.']),
    as(adj, ['cansado/a', 'fatigué(e)', 'Avec estar : estoy cansado.']),
  ]);

  theme('etudes', 'Études & travail', noun, [
    ['la universidad', 'l\'université', '', 'la fac'], ['la asignatura', 'la matière', 'Une matière scolaire.', 'le cours'],
    ['la clase', 'le cours', '', 'la classe'], ['el examen', 'l\'examen'], ['la nota', 'la note'],
    ['los deberes', 'les devoirs'], ['el trabajo', 'le travail', '', 'le boulot / l\'emploi'],
    ['la empresa', 'l\'entreprise', '', 'la société'], ['el jefe', 'le chef', '', 'le patron'],
    ['la reunión', 'la réunion'], ['el sueldo', 'le salaire'], ['las prácticas', 'le stage', 'Toujours au pluriel.', 'les stages'],
    ['el horario', 'l\'emploi du temps', '', 'les horaires / l\'horaire'],
    as(verb, ['aprobar', 'réussir (un examen)', 'Aprobar un examen. Le contraire : suspender.', 'réussir / être reçu']),
    as(verb, ['suspender', 'rater (un examen)', 'Faux ami ! Ne veut pas dire « suspendre » ici.', 'échouer / rater']),
    as(verb, ['aprender', 'apprendre']), as(verb, ['enseñar', 'enseigner', 'Aussi : montrer.', 'apprendre à quelqu\'un']),
    as(expr, ['buscar trabajo', 'chercher du travail', '', 'chercher un emploi / chercher un travail']),
  ]);

  theme('verbes', 'Verbes essentiels', verb, [
    ['ser', 'être', 'Identité, caractère : soy francés.'], ['estar', 'être', 'Lieu, état passager : estoy en casa.'],
    ['tener', 'avoir', 'Posséder. Tener que + infinitif = devoir.', 'posséder'],
    ['haber', 'avoir', 'Seulement comme auxiliaire (he comido) et dans « hay » (il y a).'],
    ['hacer', 'faire'], ['ir', 'aller'], ['venir', 'venir'], ['poder', 'pouvoir'],
    ['saber', 'savoir'], ['conocer', 'connaître', 'Une personne, un lieu. Saber = un fait, un savoir-faire.'],
    ['decir', 'dire'], ['dar', 'donner'], ['ver', 'voir'], ['poner', 'mettre', '', 'poser'],
    ['salir', 'sortir', '', 'partir'], ['volver', 'revenir', '', 'rentrer / retourner'],
    ['llegar', 'arriver'], ['quedar', 'rester', 'Aussi : avoir rendez-vous (quedar con alguien).', 'avoir rendez vous / se donner rendez vous'],
    ['quedarse', 'rester', 'Me quedo en casa = je reste à la maison.'], ['tomar', 'prendre', 'Tomar un café, el autobús.'],
    ['coger', 'prendre', 'En Espagne seulement : coger el tren. À éviter en Amérique latine (vulgaire).', 'attraper'],
    ['llevar', 'porter', 'Aussi : emmener, apporter.', 'emmener / apporter'],
    ['pensar', 'penser', 'Pensar + infinitif = avoir l\'intention de.'], ['creer', 'croire'],
    ['necesitar', 'avoir besoin de'], ['gustar', 'plaire', 'Me gusta el café = j\'aime le café (le café me plaît).', 'aimer'],
    ['dejar', 'laisser', 'Dejar de + infinitif = arrêter de.', 'quitter / prêter'],
    ['pasar', 'passer', '¿Qué pasa? = qu\'est-ce qui se passe ?', 'se passer'],
    ['empezar', 'commencer'], ['terminar', 'finir', '', 'terminer'],
    ['intentar', 'essayer', '', 'tenter'], ['parecer', 'sembler', '', 'paraître'],
  ]);

  theme('liaison', 'Mots de liaison', other, [
    ['pero', 'mais'], ['y', 'et', 'Devient « e » devant un mot qui commence par i/hi : padre e hijo.'],
    ['o', 'ou', 'Devient « u » devant o/ho : siete u ocho.'], ['porque', 'parce que', '', 'car'],
    ['entonces', 'alors', '', 'donc'], ['también', 'aussi'], ['tampoco', 'non plus'],
    ['sin embargo', 'cependant', '', 'pourtant / toutefois / néanmoins'],
    ['además', 'de plus', '', 'en plus'], ['aunque', 'bien que', 'Aussi : même si.', 'même si / quoique'],
    ['mientras', 'pendant que', '', 'tandis que'], ['luego', 'ensuite', 'Aussi : plus tard.', 'puis / après'],
    ['por eso', 'c\'est pourquoi', '', 'c\'est pour ça / pour cette raison'],
    ['es decir', 'c\'est-à-dire', '', 'c\'est a dire'], ['por ejemplo', 'par exemple'],
    ['sobre todo', 'surtout'], ['casi', 'presque'], ['ya', 'déjà', 'Ya no = ne… plus.'],
    ['todavía', 'encore', 'Todavía no = pas encore.', 'toujours'],
    ['siempre', 'toujours'], ['nunca', 'jamais'], ['a veces', 'parfois', '', 'quelquefois'],
    ['a menudo', 'souvent'], ['muy', 'très', 'Devant un adjectif ou un adverbe : muy bueno.'],
    ['mucho', 'beaucoup', 'Avec un verbe ou un nom : trabajo mucho, mucha gente.'],
  ]);

  theme('faux', 'Faux amis', other, [
    as(adj, ['embarazada', 'enceinte', 'Faux ami ! « Embarrassée » se dit avergonzada.']),
    as(adj, ['constipado/a', 'enrhumé(e)', 'Faux ami ! « Constipé » se dit estreñido.']),
    as(noun, ['la carta', 'la lettre', 'Aussi : la carte du restaurant. Une carte (géographique) = un mapa.', 'la carte (du restaurant)']),
    as(noun, ['el éxito', 'le succès', 'Faux ami ! « La sortie » se dit la salida.', 'la réussite']),
    as(noun, ['la salida', 'la sortie']),
    as(verb, ['contestar', 'répondre', 'Faux ami ! Contester = protestar / discutir.']),
    as(adj, ['largo/a', 'long(ue)', 'Faux ami ! « Large » se dit ancho.', 'longue']),
    as(adj, ['ancho/a', 'large']),
    as(noun, ['la ropa', 'les vêtements', 'Faux ami ! « Une robe » se dit un vestido.', 'le vêtement / les habits']),
    as(noun, ['el vaso', 'le verre', 'Le verre à boire. Un vase = un jarrón.']),
    as(adj, ['salado/a', 'salé(e)', 'Faux ami ! « Sale » se dit sucio.']),
    as(adj, ['sucio/a', 'sale']),
    as(verb, ['quitar', 'enlever', 'Faux ami ! « Quitter » se dit dejar ou irse.', 'retirer / ôter']),
    as(verb, ['salir', 'sortir', 'Faux ami ! « Salir » (rendre sale) se dit ensuciar.', 'partir']),
    as(noun, ['la firma', 'la signature', 'Faux ami ! « La firme » se dit la empresa.']),
    as(verb, ['firmar', 'signer']),
    as(noun, ['el polvo', 'la poussière', 'Aussi : la poudre.', 'la poudre']),
    as(noun, ['un rato', 'un moment', 'Faux ami ! « Raté » se dit fallado ; un rat = una rata.', 'un instant']),
    as(noun, ['la prenda', 'le vêtement', 'Une pièce de vêtement. « Prendre » = tomar / coger.']),
    as(adj, ['simpático/a', 'sympathique', 'Vrai ami, celui-là !', 'sympa']),
    as(verb, ['enviar', 'envoyer', 'Pas « envier » : envier = envidiar.', 'expédier']),
    as(verb, ['acordarse', 'se souvenir', 'Faux ami ! « S\'accorder » = ponerse de acuerdo.', 'se rappeler']),
    as(adj, ['exquisito/a', 'délicieux', 'Pour la nourriture : ¡Está exquisito!', 'délicieuse / exquis']),
    as(noun, ['el compromiso', 'l\'engagement', 'Faux ami ! « Un compromis » se dit un acuerdo.', 'l\'obligation']),
  ]);
})();

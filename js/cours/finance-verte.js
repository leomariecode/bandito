/* Cours : Finance verte (M2 EEET, Emilien Veron, PSAE INRAE-AgroParisTech, 2026-2027).
   Rédigé à partir des trois PDF du cours ; chaque section indique les diapos correspondantes.
   Format décrit en tête de js/courses.js (bonne réponse en premier dans chaque QCM). */
COURSES.push({
 id: "finance-verte",
 icone: "€",
 couleur: "#1f7a55",
 titre: "Finance verte",
 matiere: "M2 EEET",
 description: "Financement de la transition, perspective européenne, labels et notation ESG.",
 source: "Emilien Veron, Finance verte, M2 EEET, 2026-2027",
 parties: [
  {
   id: "p1",
   titre: "Financement de la transition zéro carbone",
   court: "Partie 1",
   intro: "Combien faut-il investir pour la transition, où va réellement l'argent, et avec quels instruments (prix du carbone, obligations vertes, actions) ?",
   sections: [
    {
     titre: "Pourquoi financer la transition ?",
     diapos: "5, 11",
     points: [
      "GIEC (AR6, 2023) : pour limiter le réchauffement à ≈ 1,5 °C, les émissions mondiales de GES doivent baisser d'environ **43 % d'ici 2030** (par rapport à **2019**).",
      "Budget carbone restant ≈ **500 GtCO2** à partir de 2020, pour **50 % de chances** de rester sous 1,5 °C. Avec ≈ **40 GtCO2 émises par an**, il serait épuisé en **une dizaine d'années** sans réduction rapide.",
      "Lettre ouverte de **2 100 chercheurs européens** (23/10/2025). Opportunités : **850 Mds €** d'économies sur les importations fossiles (2025-2040), **plus de 2 millions d'emplois** dans les industries propres, jusqu'à **deux tiers** de baisse des factures d'énergie des ménages.",
      "Coût de l'inaction : risque de franchir des **points de basculement**, catastrophes plus fréquentes et plus graves (inondations, sécheresses, vagues de chaleur), **verrouillage des émissions** qui augmente les actifs échoués."
     ],
     cartes: [
      ["Baisse des émissions mondiales nécessaire d'ici 2030 (GIEC AR6)", "≈ -43 % par rapport à 2019, pour rester proche de 1,5 °C."],
      ["Budget carbone restant pour 1,5 °C (50 % de chances)", "≈ 500 GtCO2 depuis 2020, soit ≈ 12 ans d'émissions au rythme de 40 Gt/an."]
     ],
     qcm: [
      ["Selon le GIEC, de combien les émissions mondiales doivent-elles baisser d'ici 2030 (vs 2019) pour rester proche de 1,5 °C ?", ["Environ 43 %", "Environ 20 %", "Environ 55 %", "Environ 80 %"], "IPCC AR6 (2023) : -43 % d'ici 2030 par rapport à 2019. Attention au piège : -55 % est l'objectif européen pour 2030, mais par rapport à 1990."],
      ["Au rythme actuel de ≈ 40 GtCO2 par an, en combien de temps le budget carbone restant pour 1,5 °C (≈ 500 GtCO2) serait-il épuisé ?", ["Une dizaine d'années", "Environ 3 ans", "Environ 50 ans", "Environ un siècle"], "500 / 40 ≈ 12 ans : le cours parle d'une dizaine d'années sans réduction rapide des émissions."],
      ["Selon la lettre ouverte des 2 100 chercheurs européens (2025), combien l'UE pourrait-elle économiser sur ses importations fossiles entre 2025 et 2040 ?", ["850 Mds €", "85 Mds €", "8 500 Mds €", "477 Mds €"], "850 Mds € d'économies, plus de 2 millions d'emplois et jusqu'à deux tiers de baisse des factures d'énergie. 477 Mds € est le besoin d'investissement additionnel de l'UE."],
      ["Lequel de ces éléments fait partie du « coût de l'inaction » présenté dans le cours ?", ["Le verrouillage des émissions, qui augmente les actifs échoués", "La baisse des factures d'énergie des ménages", "La création d'emplois dans les industries propres", "Les économies sur les importations fossiles"], "Les trois autres propositions sont des opportunités de la transition. Le coût de l'inaction : points de basculement, catastrophes plus graves, verrouillage des émissions."]
     ]
    },
    {
     titre: "Double matérialité et risques climatiques",
     diapos: "6-10",
     points: [
      "**Double matérialité** : **matérialité financière** (climat ⇒ entreprise) et **matérialité d'impact** (entreprise ⇒ climat). Source : Commission européenne.",
      "Exemples par secteur : AFOLU (climat → pertes de rendement ; secteur → élevage, déforestation), villes (climat → dommages aux réseaux, inondations ; secteur → bâtiments), énergie et industrie (climat → chaînes d'approvisionnement, performance des centrales ; secteur → combustion fossile), santé et travail (climat → productivité, mortalité liées à la chaleur).",
      "**Risque physique** : préjudice économique causé par les dangers naturels liés au climat. **Risque = Aléa × Exposition × Vulnérabilité** (GIEC).",
      "**Aléa** = phénomène climatique dommageable (fréquence, intensité). **Exposition** = actifs ou activités présents dans les zones touchées. **Vulnérabilité** = sensibilité des éléments exposés et capacité ou incapacité d'adaptation.",
      "**Adaptation** : actions de l'entreprise pour limiter son **exposition** ou sa **vulnérabilité** (l'aléa, lui, ne dépend pas d'elle).",
      "**Risque de transition** : risque financier lié au passage vers une économie bas-carbone. Quatre composantes : **réglementaire** (taxe carbone, interdiction d'une molécule), **technologique** (voiture électrique), **réputation** (name and shame, boycott), **actifs échoués**.",
      "**Actifs échoués** : actifs dont la valeur chute fortement à cause du risque de transition. Exemples : réserves fossiles jamais exploitées, centrales et pipelines obsolètes, immobilier dévalorisé (montée des mers, fonte de l'enneigement).",
      "Ordre de grandeur : **1 000 à 4 000 Mds USD** d'actifs fossiles échoués d'ici 2050, contre ≈ **250 Mds USD** d'actifs à risque dans la crise des subprimes (2008)."
     ],
     cartes: [
      ["Matérialité financière vs matérialité d'impact", "Financière : effet du climat sur l'entreprise. Impact : effet de l'entreprise sur le climat."],
      ["Formule du risque physique (GIEC)", "Risque = Aléa × Exposition × Vulnérabilité"],
      ["Les 4 composantes du risque de transition", "Réglementaire, technologique, réputation, actifs échoués."],
      ["Actifs fossiles échoués estimés d'ici 2050", "1 000 à 4 000 Mds USD (vs ≈ 250 Mds USD d'actifs à risque dans les subprimes)."]
     ],
     qcm: [
      ["Comment le GIEC définit-il le risque climatique physique pour une entité ?", ["Aléa × Exposition × Vulnérabilité", "Aléa × Adaptation × Exposition", "Exposition × Vulnérabilité × Prix du carbone", "Aléa × Exposition × Résilience"], "Risque = Aléa × Exposition × Vulnérabilité. L'adaptation n'est pas un facteur : c'est l'action qui réduit l'exposition ou la vulnérabilité."],
      ["La matérialité financière décrit l'effet…", ["du climat sur l'entreprise", "de l'entreprise sur le climat", "des investisseurs sur le prix des actions", "de la réglementation sur les finances publiques"], "Double matérialité : financière = climat ⇒ entreprise ; d'impact = entreprise ⇒ climat."],
      ["Une baisse de rendement agricole due aux sécheresses illustre quelle relation ?", ["Climat → secteur (matérialité financière)", "Secteur → climat (matérialité d'impact)", "Un risque de transition réglementaire", "Un actif échoué"], "Le climat affecte l'activité : c'est la matérialité financière. Les émissions de l'élevage ou la déforestation seraient l'inverse (secteur → climat)."],
      ["Lequel de ces éléments n'est PAS une composante du risque de transition ?", ["Une inondation qui détruit une usine", "Une nouvelle taxe carbone", "L'arrivée de la voiture électrique", "Un boycott des consommateurs"], "L'inondation relève du risque physique. Le risque de transition regroupe les volets réglementaire, technologique, réputationnel et les actifs échoués."],
      ["Une entreprise déplace un entrepôt hors d'une zone inondable. Sur quel facteur agit-elle ?", ["L'exposition", "L'aléa", "Le risque de transition", "La matérialité d'impact"], "L'adaptation réduit l'exposition (présence d'actifs dans la zone) ou la vulnérabilité. L'aléa (fréquence et intensité des événements) ne dépend pas de l'entreprise."],
      ["À combien sont estimés les actifs fossiles échoués d'ici 2050 ?", ["1 000 à 4 000 Mds USD", "100 à 250 Mds USD", "10 000 à 20 000 Mds USD", "Environ 500 Mds USD"], "Entre 1 000 et 4 000 Mds USD, à comparer aux ≈ 250 Mds USD d'actifs à risque dans la crise des subprimes."],
      ["Un chalet de station de ski dévalorisé par la fonte de l'enneigement est un exemple…", ["d'actif échoué", "de prime verte", "de matérialité d'impact", "d'additionnalité"], "Le cours cite l'immobilier dévalorisé par la montée des mers ou la fonte de l'enneigement parmi les actifs échoués, à côté des réserves fossiles et des centrales obsolètes."]
     ]
    },
    {
     titre: "Finance verte : définition et flux",
     diapos: "12-13",
     points: [
      "Branche du secteur financier qui vise à **canaliser des capitaux vers des projets à impact environnemental positif** (Banque de France, 2019).",
      "Objectifs : réduire les émissions de carbone, préserver les écosystèmes, développer des solutions durables à l'échelle locale et mondiale.",
      "Leviers : **instruments financiers** (obligations et prêts verts), **politiques incitatives et désincitatives** (subventions, taxes), **réglementation** (fin des véhicules thermiques).",
      "Essor avec l'**Accord de Paris, article 2** : rendre les flux financiers compatibles avec un développement à faibles émissions de GES et résilient au climat, tout en soutenant le développement durable et la lutte contre la pauvreté.",
      "Flux financiers climatiques mondiaux : **+8 %/an** entre 2018 et 2020, puis **+26 %/an** entre 2020 et 2023 (Global Landscape of Climate Finance 2025)."
     ],
     cartes: [
      ["Définition de la finance verte (Banque de France, 2019)", "Branche du secteur financier qui canalise des capitaux vers des projets à impact environnemental positif."],
      ["Objectif de l'article 2 de l'Accord de Paris pour la finance", "Rendre les flux financiers compatibles avec un développement bas-carbone et résilient au climat."]
     ],
     qcm: [
      ["Quel article de l'Accord de Paris vise à orienter les flux financiers vers un développement bas-carbone et résilient ?", ["Article 2", "Article 4", "Article 127", "Article 9"], "Article 2 de l'Accord de Paris. L'article 4 du TFUE (compétence partagée), l'article 127 TFUE (BCE) et l'article 9 SFDR sont d'autres textes du module."],
      ["Comment ont évolué les flux financiers climatiques mondiaux entre 2020 et 2023 ?", ["+26 % par an", "+8 % par an", "-26 % par an", "Stables"], "+8 %/an entre 2018 et 2020, puis une accélération à +26 %/an entre 2020 et 2023 (Global Landscape of Climate Finance 2025)."],
      ["Lequel de ces leviers relève de la réglementation dans la définition de la finance verte ?", ["La fin des véhicules thermiques", "Une obligation verte", "Une subvention à l'achat", "Un prêt vert"], "Trois leviers : instruments financiers (obligations, prêts verts), politiques incitatives et désincitatives (subventions, taxes), réglementation (fin des véhicules thermiques)."]
     ]
    },
    {
     titre: "Besoins mondiaux et financing gap",
     diapos: "14-16",
     points: [
      "Les investissements dans l'énergie propre et l'efficacité énergétique sont nettement insuffisants : il faudrait **multiplier par 3 à 6** les flux financiers (GIEC, 2023).",
      "Besoin mondial pour une transition zéro carbone en 2050 (scénario 1,5 °C) : **6 900 Mds $/an** (OCDE, 2016), soit ≈ **6 % du PIB mondial**, dont **3 500 Mds $** pour l'énergie (AIE, 2017).",
      "En 2023 : financements verts ≈ **1 900 Mds $**, **financing gap ≈ 5 000 Mds $**. Investissements fossiles ≈ **950 Mds $** (AIE, 2024).",
      "Le financing gap est **plus important dans les pays du Sud**."
     ],
     cartes: [
      ["Financements verts mondiaux en 2023 et financing gap", "≈ 1 900 Mds $ de financements, gap ≈ 5 000 Mds $."],
      ["Besoin mondial annuel pour la neutralité en 2050 (OCDE, 2016)", "6 900 Mds $/an, ≈ 6 % du PIB mondial (dont 3 500 Mds $ pour l'énergie, AIE)."]
     ],
     qcm: [
      ["En 2023, à combien est estimé le financing gap climatique mondial ?", ["≈ 5 000 Mds $", "≈ 1 900 Mds $", "≈ 950 Mds $", "≈ 6 900 Mds $"], "Financements verts ≈ 1 900 Mds $ ; gap ≈ 5 000 Mds $ ; 950 Mds $ = investissements fossiles en 2023 ; 6 900 Mds $ = besoin annuel estimé par l'OCDE."],
      ["Selon l'OCDE (2016), quel est le besoin d'investissement mondial annuel pour une transition zéro carbone en 2050 ?", ["6 900 Mds $, ≈ 6 % du PIB mondial", "690 Mds $, ≈ 0,6 % du PIB mondial", "3 500 Mds $, ≈ 3 % du PIB mondial", "69 000 Mds $, ≈ 60 % du PIB mondial"], "6 900 Mds $/an selon l'OCDE, dont 3 500 Mds $ dans l'énergie selon l'AIE (2017)."],
      ["Par combien faudrait-il multiplier les flux vers l'énergie propre et l'efficacité énergétique selon le GIEC (2023) ?", ["Par 3 à 6", "Par 1,5 à 2", "Par 10 à 20", "Par 64"], "×3 à 6 selon le GIEC. Le facteur ≈ 64 correspond à l'écart besoins/dépenses du seul secteur AFOLU (UNEP)."],
      ["Où le financing gap climatique est-il le plus important ?", ["Dans les pays du Sud", "En Europe", "Aux États-Unis", "En Chine"], "La comparaison des flux de mitigation et des besoins par région montre un écart plus marqué dans les pays du Sud."]
     ]
    },
    {
     titre: "Budget France : pourquoi agir et méthode I4CE",
     diapos: "18-21",
     points: [
      "La France représente **moins de 1 %** des émissions mondiales : impact direct limité, le réchauffement dépend surtout des grands émetteurs (Chine, États-Unis, Inde).",
      "Raisons d'agir : responsabilité morale et politique, éviter le **passager clandestin** (compter sur les autres pays), enjeux sanitaires : ≈ **47 000 morts par an** liés à la pollution (PM2.5 et NO2), soit ≈ **8 % de la mortalité** (Santé publique France, 2021).",
      "**Démarche I4CE** en trois temps : 1) **cibles en volume** d'équipements nécessaires (logements rénovés, éolien/solaire, transports), à partir du scénario de la **SNBC 3** ; 2) **prix unitaires** futurs (base 2024) ; 3) **méthode additive : volumes × prix unitaires**.",
      "Projections de prix : **baisse** attendue pour les batteries et le photovoltaïque (économies d'échelle), **hausse** en euros constants pour les travaux publics et la construction.",
      "Exemples de cibles 2030 : **600 000 logements** rénovés de manière globale et performante, **51 %** des véhicules légers et **46 %** des poids lourds électriques, **100 000 km** de pistes cyclables.",
      "Limite : **pas de bouclage macroéconomique** (effets d'offre et de demande non pris en compte).",
      "Résultat : investissement additionnel de **66 à 87 Mds €/an**, soit **2,5 à 3,3 % du PIB**."
     ],
     cartes: [
      ["Méthode I4CE pour chiffrer les besoins", "Volumes d'équipements (scénario SNBC 3) × prix unitaires : méthode additive."],
      ["Investissement additionnel nécessaire en France (I4CE)", "66 à 87 Mds €/an, soit 2,5 à 3,3 % du PIB."],
      ["Limite principale de la méthode I4CE", "Pas de bouclage macroéconomique : effets d'offre et de demande ignorés."]
     ],
     qcm: [
      ["Quel est l'investissement additionnel annuel nécessaire en France selon I4CE ?", ["66 à 87 Mds €", "6 à 9 Mds €", "160 à 200 Mds €", "477 Mds €"], "66 à 87 Mds €/an, soit 2,5 à 3,3 % du PIB. 477 Mds € est le besoin additionnel à l'échelle de l'UE."],
      ["Quelle est la principale limite de la méthode I4CE ?", ["Pas de bouclage macroéconomique", "Elle ignore le secteur du bâtiment", "Elle ne repose sur aucun scénario", "Elle utilise des prix de 1990"], "La méthode additive (volumes × prix unitaires, scénario SNBC 3, prix 2024) ne tient pas compte des effets d'offre et de demande."],
      ["Sur quel scénario s'appuie I4CE pour fixer les volumes d'équipements ?", ["La Stratégie nationale bas carbone (SNBC 3)", "Le scénario du Shift Project", "Le scénario Net Zero de l'AIE", "Le Pacte vert européen"], "I4CE part du projet de SNBC 3 pour modéliser la transformation sectorielle, puis applique des prix unitaires."],
      ["Pour quels équipements I4CE anticipe-t-il une baisse des prix unitaires ?", ["Batteries et photovoltaïque", "Travaux publics et construction", "Chaudières à gaz", "Logements neufs"], "Baisse grâce aux économies d'échelle et à l'industrialisation mondiale (BNEF 2024, RTE 2023). Hausse attendue en euros constants pour les travaux publics et la construction."],
      ["Pourquoi la France devrait-elle agir alors qu'elle pèse moins de 1 % des émissions mondiales ?", ["Pour éviter le passager clandestin et pour des raisons sanitaires", "Parce que son action suffit à stopper le réchauffement", "Parce que l'Accord de Paris l'oblige à -43 % en 2030", "Parce que la pollution ne cause aucun décès en France"], "Responsabilité morale et politique, ne pas compter sur les autres pays (passager clandestin) et enjeu sanitaire : ≈ 47 000 morts par an liés à la pollution (≈ 8 % de la mortalité)."]
     ]
    },
    {
     titre: "Budget France : secteurs, mécanismes et financement",
     diapos: "22-25",
     points: [
      "Répartition 2030 des investissements additionnels nets : **bâtiment 48 Mds €** (résidentiel 21, tertiaire 27), **énergie 9** (renouvelables, nucléaire), **industrie 4** (sites émetteurs, hydrogène), **transport routier 3** (contre **20** sans sobriété ni report modal), **agriculture 2**.",
      "Deux mécanismes : **substitution du capital aux énergies fossiles ≈ 85 %** de la réduction (électricité, rénovation, véhicules électriques, procédés industriels, engins agricoles) et **sobriété ≈ 15 %** (**16 à 23 MtCO2e** en moins d'ici 2030 : mobilité, consommation, énergie des bâtiments).",
      "Impact macroéconomique : **risque inflationniste** (énergie, matériaux critiques) et tensions sur le marché du travail (destructions et créations d'emplois).",
      "**Pisani-Ferry et Mahfouz (2023)** : redéploiement des dépenses brunes (**25 Mds €/an**), dépenses publiques supplémentaires (**25 à 34 Mds €/an**), perte des recettes fossiles (35 Mds € en 2021, taxe sur l'essence), dette publique jusqu'à **+25 points de PIB en 2040**, prélèvement exceptionnel sur les ménages aisés (taxe Zucman ?).",
      "Autres enjeux : compétitivité européenne (prix de l'énergie élevés, retard face à la Chine et aux États-Unis). Limites : secteurs non inclus (biens verts importés, aviation et maritime, puits de carbone forestier).",
      "**Shift Project (2022)**, plan pour une France neutre en 2050 : débat nucléaire vs renouvelables, **rôle central de la sobriété** (déplacements, relocalisation), importance du progrès technique, couverture sectorielle plus large mais **pas de chiffrage détaillé**."
     ],
     cartes: [
      ["Premier poste d'investissement additionnel en France en 2030", "Le bâtiment : 48 Mds € (résidentiel 21, tertiaire 27)."],
      ["Substitution du capital vs sobriété dans la réduction des émissions", "Substitution ≈ 85 %, sobriété ≈ 15 % (16 à 23 MtCO2e d'ici 2030)."],
      ["Principales différences du plan du Shift Project", "Sobriété centrale, débat nucléaire/renouvelables, couverture plus large, mais pas de chiffrage détaillé."]
     ],
     qcm: [
      ["Quel secteur concentre le plus d'investissements additionnels en France à l'horizon 2030 ?", ["Le bâtiment", "L'énergie", "Le transport routier", "L'industrie"], "Bâtiment : 48 Mds € (résidentiel 21, tertiaire 27), loin devant l'énergie (9), l'industrie (4), le transport routier (3) et l'agriculture (2)."],
      ["Quelle part de la réduction des émissions vient de la substitution du capital aux énergies fossiles ?", ["≈ 85 %", "≈ 15 %", "≈ 50 %", "≈ 100 %"], "Substitution du capital ≈ 85 %, sobriété ≈ 15 % (16 à 23 MtCO2e d'ici 2030)."],
      ["Pourquoi le besoin d'investissement dans le transport routier n'est-il que de 3 Mds € ?", ["Grâce à la sobriété et au report modal (20 Mds € sinon)", "Parce que le parc est déjà électrique", "Parce que le transport est exclu du scénario", "Parce que l'UE finance tout le reste"], "Sans sobriété ni report modal, il faudrait environ 20 Mds € : la sobriété réduit fortement le besoin d'équipement."],
      ["Selon Pisani-Ferry et Mahfouz (2023), de combien la dette publique pourrait-elle augmenter d'ici 2040 ?", ["+25 points de PIB", "+2,5 points de PIB", "+100 points de PIB", "Elle baisserait de 25 points"], "Ils évoquent aussi le redéploiement de 25 Mds €/an de dépenses brunes, 25 à 34 Mds €/an de dépenses publiques en plus et la perte de 35 Mds € de recettes fossiles."],
      ["Qu'est-ce qui distingue le plan du Shift Project de l'approche I4CE ?", ["Un rôle central de la sobriété, sans chiffrage détaillé", "Un chiffrage plus précis secteur par secteur", "L'absence totale de sobriété", "Une couverture limitée au seul bâtiment"], "Le Shift Project couvre plus de secteurs (mobilité, santé, culture, finances publiques…) et mise sur la sobriété, mais sans chiffrage détaillé."]
     ]
    },
    {
     titre: "Budget européen",
     diapos: "26-28",
     points: [
      "Objectif de l'UE : **neutralité climatique en 2050** et au moins **-55 % d'émissions nettes en 2030** (par rapport à **1990**).",
      "Investissement vert moyen de l'UE : **764 Mds €/an** (2011-2020), soit **5,1 % du PIB**. Financement additionnel estimé : **477 Mds €** (BCE, 2025).",
      "Les estimations divergent : la **Commission** compte le **coût total** des technologies vertes (ex. coût total d'un véhicule électrique), **I4CE** seulement le **surcoût** par rapport à la technologie fossile équivalente (ex. prix de la batterie).",
      "Périmètre : **BNEF et AIE** incluent l'**hydrogène, le nucléaire et le captage du carbone**, pas la Commission ni I4CE. D'où l'importance de la **taxonomie verte**."
     ],
     cartes: [
      ["Objectifs climat de l'UE", "Neutralité en 2050, au moins -55 % d'émissions nettes en 2030 vs 1990."],
      ["Coût total vs coût additionnel", "Commission : coût complet de la techno verte. I4CE : seulement le surcoût par rapport à l'équivalent fossile."]
     ],
     qcm: [
      ["Quel est l'investissement additionnel estimé pour la transition de l'UE (BCE, 2025) ?", ["477 Mds €", "764 Mds €", "66 à 87 Mds €", "5 000 Mds €"], "477 Mds € de financement additionnel. 764 Mds €/an est l'investissement vert moyen observé en 2011-2020 (5,1 % du PIB)."],
      ["Pourquoi les estimations de la Commission et d'I4CE diffèrent-elles ?", ["La Commission compte le coût total des technologies, I4CE seulement le surcoût", "I4CE compte le coût total, la Commission seulement le surcoût", "I4CE inclut le nucléaire et l'hydrogène", "La Commission ignore le bâtiment"], "Exemple : la Commission compte le coût total d'un véhicule électrique, I4CE seulement le prix de la batterie ajouté à celui d'une voiture thermique."],
      ["Quelles sources incluent l'hydrogène, le nucléaire et le captage du carbone dans leurs besoins d'investissement ?", ["BNEF et AIE", "Commission européenne et I4CE", "I4CE seulement", "Aucune"], "BNEF et AIE les incluent, pas la Commission ni I4CE : ces différences de périmètre montrent l'importance de la taxonomie verte."]
     ]
    },
    {
     titre: "Où va l'argent ?",
     diapos: "30-38",
     points: [
      "Financement climat 2023 (monde) vs part des émissions : **énergie 834 Mds $ (44 %)** pour 34 % des émissions ; **transport 545 Mds $ (29 %)** pour 15 % ; **bâtiments et industrie 316 Mds $ (16 %)** pour 30 % ; **AFOLU 38 Mds $ (2 %) pour 22 %** ; autres (déchets, eau, TIC) 170 Mds $ (9 %) pour 1 %.",
      "Écart entre besoins et dépenses (UNEP 2024) : ≈ **3 fois** pour l'énergie et le transport, ≈ **64 fois** pour l'AFOLU.",
      "**75 %** des financements vont à l'énergie et aux transports. **Krueger et al. (2020)**, enquête auprès de **439 investisseurs institutionnels** : opportunité d'investissement à **rendements élevés et risques faibles**.",
      "Le secteur de l'énergie est le **premier pôle d'investissement**, porté par la hausse de la part des renouvelables dans le mix."
     ],
     cartes: [
      ["Secteur sous-financé : AFOLU", "2 % des financements climat (38 Mds $) pour 22 % des émissions ; écart besoins/dépenses ≈ ×64."],
      ["Krueger et al. (2020)", "439 investisseurs institutionnels : énergie et transport = rendements élevés, risques faibles."]
     ],
     qcm: [
      ["Quel secteur reçoit 2 % des financements climat mondiaux alors qu'il représente 22 % des émissions ?", ["AFOLU (agriculture, forêts, usage des terres)", "Transport", "Bâtiments et industrie", "Déchets, eau et TIC"], "AFOLU : 38 Mds $ (2 %) pour 22 % des émissions, avec un écart besoins/dépenses d'environ 64 fois."],
      ["Quel secteur reçoit la plus grande part du financement climat mondial en 2023 ?", ["L'énergie (≈ 44 %)", "Le transport (≈ 29 %)", "Bâtiments et industrie (≈ 16 %)", "L'AFOLU (≈ 2 %)"], "Énergie 834 Mds $ (44 %) pour 34 % des émissions. Bâtiments et industrie ne reçoivent que 16 % pour 30 % des émissions."],
      ["Pourquoi les investisseurs privilégient-ils l'énergie et le transport (Krueger et al., 2020) ?", ["Rendements élevés et risques faibles", "Obligation légale d'y investir", "Subventions européennes exclusives", "Absence de concurrence chinoise"], "Enquête auprès de 439 investisseurs institutionnels : ce sont des opportunités à rendement élevé et risque faible."],
      ["Selon l'UNEP (2024), de combien les besoins dépassent-ils les dépenses pour l'énergie et le transport ?", ["≈ 3 fois", "≈ 64 fois", "≈ 1,5 fois", "Les dépenses dépassent déjà les besoins"], "≈ 3 fois pour l'énergie et le transport, contre ≈ 64 fois pour l'AFOLU."]
     ]
    },
    {
     titre: "Solaire, véhicules électriques et AFOLU",
     diapos: "39-45",
     points: [
      "**Solaire** : coûts **-40 % entre 2018 et 2023** (IRENA, 2024). Les États investissent car cela sert leur stratégie de réduction du CO2.",
      "**Chine** : le solaire pèse ≈ **10 % du PIB** et **80 % de la fabrication mondiale**, grâce à une politique de stimulation de l'**offre** (subventions à l'investissement et à la production) et de la **demande** (subventions à l'achat) (Banares-Sanchez et al., 2024).",
      "**Véhicules électriques** : l'AIE prévoit **39 millions** de VE aux États-Unis en 2030 (≈ 10 millions en 2025) et **230 millions** dans le monde.",
      "Infrastructures insuffisantes aux États-Unis (Yang et al., 2024) : besoin de **13 à 30 millions de chargeurs**, **97 Mds $** nécessaires d'ici 2030 contre **24 Mds $** prévus. Peu rentables pour le privé ⇒ besoin de **dépense publique**.",
      "**AFOLU, secteur oublié** : **1 à 2 %** des investissements (**7 %** avec l'agrivoltaïsme), **+286 %** entre 2018 et 2023 grâce à l'agrivoltaïsme, **20 %** d'investissement privé (agrivoltaïsme, biomasse, reforestation via crédits carbone).",
      "Projets d'atténuation AFOLU : forêts (reforestation, gestion), agriculture (sols, eau, riz, biochar, pâturages), élevage (alimentation, sélection génétique, fumier), agroforesterie, méthanisation, zones humides.",
      "Pourquoi si peu pour l'AFOLU ? (Bustamante et al., 2014 ; Chiriac, 2022) : **rentabilité faible**, revenus incertains, retour sur investissement long ; **projets petits et fragmentés** ; **risque élevé** (climat, foncier, politique) ; **CO2 difficile à mesurer** (puits de carbone) ; **pas de standardisation** ; **peu de projets**. L'énergie a l'inverse : contrats d'achat d'électricité, grands projets, technologies matures, émissions évitées faciles à mesurer."
     ],
     cartes: [
      ["Part de la Chine dans la fabrication mondiale de panneaux solaires", "≈ 80 %, grâce à des subventions à l'offre et à la demande."],
      ["Bornes de recharge aux États-Unis d'ici 2030", "97 Mds $ nécessaires vs 24 Mds $ prévus : il faut de la dépense publique."],
      ["5 freins à l'investissement dans l'AFOLU", "Faible rentabilité, petits projets fragmentés, risque élevé, CO2 difficile à mesurer, pas de standardisation."]
     ],
     qcm: [
      ["Laquelle n'est PAS une raison du sous-investissement dans l'AFOLU ?", ["Des technologies trop matures et standardisées", "Un CO2 difficile à mesurer", "Des projets petits et fragmentés", "Une rentabilité faible et incertaine"], "C'est l'inverse : l'énergie bénéficie de technologies matures et standardisées, l'AFOLU de projets locaux spécifiques."],
      ["De combien le coût du solaire a-t-il baissé entre 2018 et 2023 (IRENA) ?", ["≈ -40 %", "≈ -10 %", "≈ -80 %", "Il a augmenté de 40 %"], "-40 % entre 2018 et 2023. La Chine assure 80 % de la fabrication mondiale : ne pas confondre les deux chiffres."],
      ["Comment la Chine a-t-elle soutenu son industrie solaire ?", ["Subventions à l'offre (investissement, production) et à la demande (achat)", "Uniquement par une taxe carbone élevée", "Par l'interdiction des centrales à charbon", "Par des obligations vertes européennes"], "Banares-Sanchez et al. (2024) : stimulation de l'offre et de la demande. Le solaire pèse ≈ 10 % du PIB chinois."],
      ["Pourquoi les bornes de recharge nécessitent-elles des dépenses publiques aux États-Unis ?", ["Elles sont peu rentables pour le privé", "Elles sont interdites au privé", "Les VE ne se vendent pas", "Elles sont déjà toutes installées"], "97 Mds $ nécessaires d'ici 2030 contre 24 Mds $ prévus (Yang et al., 2024) : investissements peu rentables, donc besoin de public."],
      ["Qu'est-ce qui explique la hausse de +286 % des investissements AFOLU entre 2018 et 2023 ?", ["L'agrivoltaïsme", "La reforestation tropicale", "La méthanisation", "La sélection génétique du bétail"], "L'agrivoltaïsme (comptabilisé dans l'énergie) porte la hausse : avec lui, l'AFOLU passe de 1-2 % à 7 % des investissements."]
     ]
    },
    {
     titre: "Taxe carbone et marché carbone",
     diapos: "48-51",
     points: [
      "Deux façons de donner un prix au carbone. **Taxe carbone** : l'État fixe le **prix** (X €/tCO2), les entreprises paient pour chaque tonne émise. **Marché carbone** : l'État fixe la **quantité** maximale d'émissions, les entreprises échangent des quotas.",
      "Exemple : 10 000 tCO2 × 44,6 €/t = **446 000 €** de taxe (la diapo arrondit à 500 000 € et 50 €/t). L'entreprise a intérêt à réduire ses émissions tant que son **coût de réduction est inférieur au prix du carbone**.",
      "Avantages de la taxe : **prix connu à l'avance**, **recettes pour l'État**.",
      "Marché : plafond d'émissions avec **allocation gratuite ou enchères** ; **1 quota = droit d'émettre 1 tCO2**. Une entreprise qui émet 100 000 t et reçoit 110 000 quotas peut en **vendre 10 000** ; celle qui en reçoit 90 000 doit en **acheter 10 000**. Le prix résulte de l'**offre et de la demande**.",
      "Même signal économique : émettre devient coûteux ⇒ investir dans des technologies moins carbonées, réduire la consommation fossile, modifier les procédés. Le prix doit être **assez élevé** pour inciter."
     ],
     cartes: [
      ["Taxe carbone vs marché carbone : que fixe l'État ?", "Taxe : le prix. Marché : la quantité (le prix vient de l'offre et la demande)."],
      ["1 quota d'émission =", "Le droit d'émettre 1 tonne de CO2."],
      ["Quand une entreprise a-t-elle intérêt à réduire ses émissions face à un prix du carbone ?", "Quand son coût de réduction par tonne est inférieur au prix du carbone."]
     ],
     qcm: [
      ["Avec une taxe carbone, que fixe l'État ?", ["Le prix de la tonne de CO2", "La quantité totale d'émissions", "Le nombre de quotas alloués", "Le prix des quotas sur le marché"], "Taxe : l'État fixe le prix. Marché carbone : l'État fixe la quantité, le prix découle de l'offre et de la demande."],
      ["Une entreprise émet 10 000 tCO2 avec une taxe de 44,6 €/t. Combien paie-t-elle ?", ["446 000 €", "44 600 €", "4 460 000 €", "100 000 €"], "10 000 × 44,6 = 446 000 € (la diapo arrondit à 500 000 €)."],
      ["Une entreprise émet 2 000 tCO2 avec une taxe de 44,6 €/t. Combien paie-t-elle ?", ["89 200 €", "8 920 €", "892 000 €", "44 600 €"], "2 000 × 44,6 = 89 200 €. Même raisonnement que l'exemple du cours."],
      ["Sur un marché carbone, une entreprise émet 100 000 t et reçoit 90 000 quotas. Que doit-elle faire ?", ["Acheter 10 000 quotas", "Vendre 10 000 quotas", "Payer une taxe sur 90 000 t", "Rien, le plafond est national"], "1 quota = 1 tCO2. Il lui manque 10 000 quotas : elle les achète à une entreprise qui en a en trop (110 000 reçus pour 100 000 t émises)."],
      ["Le coût de réduction d'une entreprise est de 30 €/tCO2 et la taxe de 44,6 €/t. Que fait-elle rationnellement ?", ["Elle réduit ses émissions", "Elle paie la taxe sans réduire", "Elle augmente ses émissions", "Elle achète des obligations vertes"], "Réduire coûte 30 € par tonne au lieu de payer 44,6 € : elle a intérêt à réduire tant que le coût de réduction est inférieur au prix du carbone."],
      ["Quel est un avantage de la taxe carbone par rapport au marché ?", ["Le prix du carbone est connu à l'avance", "La quantité d'émissions est garantie", "Le prix s'ajuste à l'offre et à la demande", "Elle ne rapporte rien à l'État"], "Avec la taxe, le prix est connu et l'État perçoit des recettes. Avec le marché, c'est la quantité qui est fixée et le prix qui varie."]
     ]
    },
    {
     titre: "Prix du carbone en Europe et dans le monde",
     diapos: "52-58",
     points: [
      "**2005** : création du marché carbone européen (**EU ETS**). **2025** : élargissement du marché carbone chinois à de nouveaux secteurs.",
      "EU ETS : prix très bas (**≈ 5 €**) en **2013-2017** à cause d'**allocations trop généreuses** (faible demande). **Janvier 2019** : mécanisme de retrait des quotas non utilisés (**-24 % de quotas** entre 2019 et 2023).",
      "L'EU ETS couvre ≈ **40 %** des émissions de GES de l'UE.",
      "France : composante carbone de la fiscalité énergétique de **44,6 €/tCO2e**, qui couvre ≈ **41 %** des émissions françaises (transports, résidentiel-tertiaire, industrie hors EU ETS).",
      "Monde 2025 : **78 instruments** (**43 taxes**, **35 marchés**), prix de **0,1 à 160 $/t**, **74 % des émissions couvertes sous 20 $/t**.",
      "Recettes : **103 Mds $** (**67 % marchés**, 33 % taxes) ; ≈ **75 Mds $** de recettes potentielles non perçues, notamment à cause de l'**allocation gratuite** de quotas."
     ],
     cartes: [
      ["Pourquoi le prix EU ETS était ≈ 5 € en 2013-2017", "Allocations gratuites trop généreuses, donc faible demande de quotas."],
      ["Composante carbone française", "44,6 €/tCO2e, couvre ≈ 41 % des émissions (transport, résidentiel-tertiaire, industrie hors ETS)."],
      ["Tarification du carbone dans le monde en 2025", "78 instruments (43 taxes, 35 marchés), 74 % des émissions couvertes sous 20 $/t, 103 Mds $ de recettes."]
     ],
     qcm: [
      ["Pourquoi le prix du quota EU ETS était-il très bas (≈ 5 €) entre 2013 et 2017 ?", ["Des allocations gratuites trop généreuses", "Une taxe carbone européenne concurrente", "La sortie du Royaume-Uni", "Un plafond d'émissions trop strict"], "Trop de quotas distribués, donc peu de demande. Depuis janvier 2019, un mécanisme retire les quotas inutilisés (-24 % entre 2019 et 2023)."],
      ["Quelle part des émissions de l'UE l'EU ETS couvre-t-il ?", ["≈ 40 %", "≈ 10 %", "≈ 75 %", "100 %"], "L'EU ETS (créé en 2005) couvre environ 40 % des émissions de l'UE. En France, la composante carbone couvre ≈ 41 % des émissions."],
      ["Quels secteurs couvre principalement la composante carbone française (44,6 €/t) ?", ["Transports, résidentiel-tertiaire, industrie hors EU ETS", "Production d'électricité et aviation", "Uniquement l'industrie lourde", "L'agriculture et la forêt"], "Elle complète l'EU ETS en visant les émissions qu'il ne couvre pas : transports, bâtiments, industrie hors ETS."],
      ["En 2025, quelle part des émissions couvertes par un prix du carbone l'est à moins de 20 $/t ?", ["74 %", "25 %", "50 %", "10 %"], "74 % des émissions couvertes ont un prix inférieur à 20 $/tCO2e, sur 78 instruments (43 taxes, 35 marchés)."],
      ["D'où viennent la majorité des 103 Mds $ de recettes de la tarification carbone en 2025 ?", ["Des marchés carbone (67 %)", "Des taxes carbone (67 %)", "Des MACF (67 %)", "Des amendes (67 %)"], "67 % marchés, 33 % taxes. Environ 75 Mds $ supplémentaires ne sont pas perçus à cause de l'allocation gratuite."]
     ]
    },
    {
     titre: "Prime verte et préférences des épargnants",
     diapos: "59-61",
     points: [
      "**Prime verte (greenium)** : différence de rendement entre un actif **vert** (faible intensité carbone) et un actif **brun** comparable. Elle est **négative** : l'actif vert rapporte moins.",
      "Explication 1, **préférences des investisseurs** : goûts verts, ils paient plus cher les actifs durables, donc acceptent un rendement plus faible.",
      "Explication 2, **couverture contre le risque climatique** : les actifs verts sont moins exposés aux chocs climatiques et de transition ; moins de risque = rendement inférieur.",
      "IFOP (2020) : **62 %** des Français accordent une place importante aux impacts environnementaux et sociaux dans leurs placements. Priorités : social (emploi > bien-être au travail > égalité femmes-hommes), environnement (pollution > changement climatique > biodiversité).",
      "**Aruga (2025)**, 1 400 épargnants : prêts à investir dans des obligations vertes dès **1,1 %** de rendement, contre **2,14 %** en vigueur."
     ],
     cartes: [
      ["Prime verte (greenium)", "Écart de rendement entre un actif vert et un actif brun comparable ; négative (le vert rapporte moins)."],
      ["Deux explications de la prime verte", "Préférences vertes des investisseurs, couverture contre le risque climatique."]
     ],
     qcm: [
      ["Que désigne la prime verte (greenium) ?", ["L'écart de rendement entre un actif vert et un actif brun comparable", "La subvention versée aux émetteurs d'obligations vertes", "Le surcoût d'une technologie verte par rapport au fossile", "Le rendement supplémentaire exigé pour détenir un actif brun"], "Elle est négative : l'actif vert rapporte moins. Le rendement supplémentaire exigé sur un actif brun, c'est la prime carbone."],
      ["Laquelle est une explication de la prime verte vue en cours ?", ["Les actifs verts couvrent contre le risque climatique, donc rapportent moins", "Les actifs verts sont plus risqués, donc rapportent plus", "Les États garantissent les actifs verts", "Les actifs bruns sont exonérés d'impôt"], "Deux explications : préférences vertes (on paie plus cher) et couverture du risque climatique (moins de risque = rendement inférieur)."],
      ["Selon Aruga (2025), à partir de quel rendement les épargnants sont-ils prêts à acheter des obligations vertes ?", ["1,1 %, contre 2,14 % en vigueur", "2,14 %, contre 1,1 % en vigueur", "5 %, contre 2,5 % en vigueur", "0 %, sans condition"], "Ils acceptent un rendement plus faible que le taux en vigueur : c'est l'idée de la prime verte côté épargnants."],
      ["Selon l'IFOP (2020), quelle préoccupation environnementale arrive en tête pour les épargnants français ?", ["La pollution", "Le changement climatique", "La biodiversité", "L'eau"], "Ordre : pollution > changement climatique > biodiversité. 62 % des Français accordent une place importante à ces impacts."]
     ]
    },
    {
     titre: "Obligations : flux et rendement",
     diapos: "63-66",
     points: [
      "Flux d'une obligation achetée au prix P0 : **coupons** C1…CT, **revente** sur le marché secondaire au prix Pt (plus-value si Pt > P0, moins-value sinon), ou **remboursement du nominal N** à l'échéance.",
      "**Gain total = Σ coupons + (Pt − P0)** ; si l'obligation est conservée jusqu'à l'échéance, Pt est remplacé par N.",
      "**Rendement courant = C / P0 × 100**. Coupon de 50 € pour un prix de 1 000 € : **5 %**.",
      "Le rendement courant augmente si le coupon augmente (rare, taux souvent fixe) ou si le **prix baisse** : même coupon de 50 € pour un prix de 900 € = **5,56 %**. **Prix et rendement varient en sens inverse.**"
     ],
     cartes: [
      ["Formule du rendement courant d'une obligation", "R = C / P0 × 100 (coupon annuel / prix d'achat)."],
      ["Relation prix / rendement d'une obligation", "À coupon fixe, quand le prix baisse le rendement monte, et inversement."]
     ],
     qcm: [
      ["Une obligation verse 50 € de coupon et s'achète 900 €. Quel est son rendement courant ?", ["≈ 5,56 %", "5 %", "≈ 4,5 %", "≈ 9 %"], "50 / 900 × 100 ≈ 5,56 %. À coupon constant, une baisse du prix fait monter le rendement."],
      ["Une obligation verse 50 € de coupon et s'achète 1 250 €. Quel est son rendement courant ?", ["4 %", "5 %", "6,25 %", "2,5 %"], "50 / 1 250 × 100 = 4 %. Le prix est plus élevé que dans l'exemple du cours (1 000 €), donc le rendement est plus faible."],
      ["Qu'arrive-t-il au rendement courant d'une obligation à taux fixe quand son prix augmente ?", ["Il baisse", "Il augmente", "Il ne change pas", "Il devient négatif"], "R = C / P0 : à coupon fixe, prix et rendement varient en sens inverse."],
      ["Un investisseur garde son obligation jusqu'à l'échéance. Que reçoit-il à la fin ?", ["Le remboursement du nominal", "Le prix du marché secondaire", "Un dividende", "Rien de plus que les coupons"], "À l'échéance, l'émetteur rembourse la valeur nominale N, qui remplace Pt dans le calcul du gain total."]
     ]
    },
    {
     titre: "Obligations vertes",
     diapos: "67-78",
     points: [
      "Première obligation verte en **2001 à San Francisco** (panneaux solaires) ; essor après l'**Accord de Paris (2015)**. Elle se distingue par le **bénéfice environnemental attendu** du projet financé.",
      "**Green Bond Principles (ICMA, 2014)** : 1) **utilisation des fonds** (projets verts ou bleus, nouveaux ou refinancés), 2) **évaluation** du caractère vert (Climate Bonds Initiative, agences spécialisées), 3) **reporting** après émission. Émetteurs : privés, publics, institutions internationales.",
      "En 2018 : encours mondial **464 Mds $** (0,4 % des encours obligataires), **171 Mds $** émis (2 % des émissions).",
      "France : **3e mondiale et 1re européenne** (encours 44 Mds USD, S1 2018). Émetteurs : sociétés non financières **44 %**, administrations publiques **37 %** (État : 10 Mds € en 2017, 5 Mds € en 2018), sociétés financières **19 %**.",
      "**OAT verte 1,75 % 25/06/2039** : émise le 03/02/2017 à 0,9679, nominal 1 €, ≈ 36,3 Mds € émis. Rapports annuels d'allocation et de performance **audités par KPMG**. Rendement : 1,75 / 70 = **2,5 %** (nov. 2026) contre 1,75 / 130 = **1,3 %** (sept. 2019).",
      "Obligations jumelles allemandes à 10 ans : demande plus forte pour la verte ⇒ prix plus élevé ⇒ **prime verte moyenne de -0,046 %** (Pástor et al., 2022).",
      "Europe (Pietsch et Salakhova, 2025, 984 obligations) : **-0,037 %** sur 2016-2023, **non significative en 2016-2019**, **-0,067 %** pour celles détenues par les particuliers. En 2023 (Banque de France) : France -0,018 %, Allemagne -0,031 %, Italie -0,052 %. Plus forte à maturité courte (5 ans : -0,07 % ; > 20 ans : -0,015 à -0,03 %). ⇒ **Financement moins coûteux de la transition**.",
      "Limites : **greenwashing** (pas de définition juridique mondiale, d'où la taxonomie européenne ; ex. extension de l'aéroport de Hong Kong financée par BNP Paribas via des obligations vertes) et **manque d'additionnalité** (projets qui auraient pu être financés par des obligations classiques, pas plus de projets verts, Nicol et al., 2018)."
     ],
     cartes: [
      ["Les 3 piliers des Green Bond Principles (ICMA, 2014)", "Utilisation des fonds, évaluation du caractère vert, reporting post-émission."],
      ["Première obligation verte", "2001, San Francisco, pour des panneaux solaires."],
      ["Prime verte en Europe (Pietsch et Salakhova, 2025)", "-0,037 % sur 2016-2023 (non significative en 2016-2019), -0,067 % si détenue par des particuliers."],
      ["Manque d'additionnalité", "Les projets auraient pu être financés par des obligations classiques : pas plus de projets verts."]
     ],
     qcm: [
      ["Lequel n'est PAS un des Green Bond Principles (ICMA, 2014) ?", ["Un rendement garanti supérieur au marché", "L'utilisation des fonds pour des projets verts", "L'évaluation du caractère vert", "Le reporting après émission"], "Les trois piliers vus en cours : utilisation des fonds, évaluation (par exemple Climate Bonds Initiative), reporting."],
      ["Où et quand a eu lieu la première émission d'obligation verte ?", ["San Francisco, 2001", "Paris, 2015", "Luxembourg, 2007", "Francfort, 2005"], "En 2001 à San Francisco, pour financer des panneaux solaires. Le marché a décollé après l'Accord de Paris (2015)."],
      ["L'OAT verte 1,75 % 2039 cote 70 % de son nominal. Quel est son rendement courant ?", ["2,5 %", "1,75 %", "1,3 %", "0,7 %"], "1,75 / 70 × 100 = 2,5 %. Quand elle cotait 130 % en 2019, le rendement était de 1,3 %."],
      ["Quel rang occupe la France sur le marché des obligations vertes (2018) ?", ["3e mondiale et 1re européenne", "1re mondiale", "10e mondiale et 3e européenne", "2e européenne derrière l'Allemagne"], "3e mondiale et 1re européenne, avec 44 Mds USD d'encours au premier semestre 2018."],
      ["Quels émetteurs dominent les obligations vertes françaises ?", ["Les sociétés non financières (44 %)", "Les administrations publiques (60 %)", "Les sociétés financières (44 %)", "Les ménages (19 %)"], "Sociétés non financières 44 %, administrations publiques 37 %, sociétés financières 19 % (Quang et al., 2019)."],
      ["Quelle prime verte moyenne Pietsch et Salakhova (2025) trouvent-ils en Europe sur 2016-2023 ?", ["-0,037 %", "-3,7 %", "+0,37 %", "-0,37 %"], "-0,037 % sur 2016-2023, mais non significative sur 2016-2019. La prime est plus forte pour les obligations détenues par les particuliers (-0,067 %)."],
      ["Sur les obligations jumelles allemandes, pourquoi la verte a-t-elle un rendement plus faible ?", ["Une demande plus forte fait monter son prix", "Son coupon est plus élevé", "Elle est moins liquide", "Elle n'est pas notée"], "Demande supérieure ⇒ prix de l'obligation verte plus élevé ⇒ rendement plus faible : prime verte moyenne de -0,046 % (Pástor et al., 2022)."],
      ["Selon le cours, la prime verte est-elle plus forte à maturité courte ou longue ?", ["Courte (5 ans : -0,07 %)", "Longue (> 20 ans : -0,07 %)", "Identique quelle que soit la maturité", "Elle n'existe qu'à maturité longue"], "5 ans : -0,07 % ; plus de 20 ans : -0,015 à -0,03 %."],
      ["Que reproche-t-on aux obligations vertes en parlant de manque d'additionnalité ?", ["Les projets auraient pu être financés par des obligations classiques", "Les coupons ne s'ajoutent pas au nominal", "Elles ne peuvent pas être revendues", "Elles excluent les émetteurs publics"], "Elles n'incitent pas forcément à créer plus de projets verts (Nicol et al., 2018). L'autre limite est le greenwashing (aéroport de Hong Kong)."],
      ["Quel exemple de greenwashing par obligation verte est cité en cours ?", ["L'extension de l'aéroport de Hong Kong financée via BNP Paribas", "L'OAT verte 2039 de l'État français", "Les panneaux solaires de San Francisco", "Les obligations jumelles allemandes"], "Projet signalé par Reclaim Finance. D'où la volonté d'harmoniser la définition du vert via la taxonomie européenne."]
     ]
    },
    {
     titre: "Actions : rendement et dividende",
     diapos: "80-83",
     points: [
      "Flux d'une action achetée au prix F0 : **dividendes** d1…dT tant qu'on la détient, puis **produit de la revente** FT (plus-value si FT > F0). Après la vente, plus de dividendes.",
      "**R = (D + P1 − P0) / P0 × 100** = rendement en dividendes (D / P0) + plus ou moins-value ((P1 − P0) / P0).",
      "Exemple : achetée 100 €, 3 € de dividende, vaut 105 € un an plus tard : (3 + 5) / 100 = **8 %**.",
      "Le rendement augmente si les **dividendes augmentent** ou si le **prix d'achat baisse** (à dividende constant).",
      "Le dividende est **proposé par le conseil d'administration** et **voté en assemblée générale**. Le bénéfice peut aussi être conservé pour investir ou servir à réduire la dette : **bénéfice ne rime pas forcément avec dividende**."
     ],
     cartes: [
      ["Rendement annuel d'une action", "R = (D + P1 − P0) / P0 × 100 : dividendes + plus-value, rapportés au prix d'achat."],
      ["Qui décide du dividende ?", "Proposé par le conseil d'administration, voté par les actionnaires en assemblée générale."]
     ],
     qcm: [
      ["Une action achetée 100 € verse 3 € de dividende et vaut 105 € un an après. Quel est son rendement ?", ["8 %", "5 %", "3 %", "108 %"], "R = (3 + 105 − 100) / 100 × 100 = 8 % : 3 % de dividende et 5 % de plus-value."],
      ["Une action achetée 50 € verse 2 € de dividende et vaut 48 € un an après. Quel est son rendement ?", ["0 %", "4 %", "-4 %", "8 %"], "R = (2 + 48 − 50) / 50 × 100 = 0 % : le dividende (+4 %) compense exactement la moins-value (-4 %)."],
      ["Qui vote le versement du dividende ?", ["Les actionnaires en assemblée générale", "Le conseil d'administration seul", "L'Autorité des marchés financiers", "Les salariés"], "Le conseil d'administration propose, l'assemblée générale vote. Bénéfice ne rime pas forcément avec dividende."],
      ["Que peut faire une entreprise de son bénéfice, à part verser un dividende ?", ["Le conserver pour investir ou réduire sa dette", "Le reverser obligatoirement à l'État", "Le convertir en quotas carbone", "Rien, il doit être distribué"], "Elle arbitre entre dividendes, investissement et développement, et éventuellement désendettement."]
     ]
    },
    {
     titre: "Prime carbone et régulation",
     diapos: "84-88",
     points: [
      "**Prime carbone** : compensation (rendement supplémentaire) exigée par les investisseurs pour détenir des actions d'entreprises **plus émettrices**. Plus de CO2 ⇒ plus de risque physique et de transition ⇒ rendement attendu plus élevé.",
      "**Bolton et Kacperczyk (2023)** : 14 400 firmes, 77 pays, 2005-2018. Effet sur le rendement annuel de +1 écart-type : **niveau** scope 1 +1,06 %, scope 2 +1,36 %, scope 3 +1,97 % ; **croissance** scope 1 +2,17 %, scope 2 +3,06 %, scope 3 +3,38 %.",
      "Le **niveau** d'émissions mesure la distance à l'objectif zéro émission nette : **risque de long terme**. La **croissance** des émissions mesure la vitesse de décarbonation : **risque de court terme**.",
      "Europe (**Loyson et al., 2023**, 1 555 firmes, 2005-2019, émissions par million $ de revenus) : **pas de prime carbone** (négative non significative) ⇒ les investisseurs n'intègrent pas le risque ; positive mais non significative en 2015-2019.",
      "Intensité carbone (émissions / CA ou kWh) : **pas de relation** pour Bolton et Kacperczyk ; relation positive aux États-Unis avec les pollutions chimiques (Toxic Release Inventory, **Hsu et al., 2023**). Limite : l'intensité est une mauvaise mesure du risque de transition (**effet rebond**).",
      "**Noailly et al. (2024)**, 1 400 entreprises cotées aux États-Unis (2004-2019) : une **annonce de régulation environnementale** fait baisser le prix des actions **brunes** (désengagement, reventes), avec report sur les entreprises moins émettrices. Ex. une taxe carbone augmente les coûts, donc réduit les dividendes futurs."
     ],
     cartes: [
      ["Prime carbone", "Rendement supplémentaire exigé pour détenir des actions d'entreprises plus émettrices."],
      ["Bolton et Kacperczyk (2023) : niveau vs croissance des émissions", "Niveau = risque de long terme ; croissance = risque de court terme."],
      ["Loyson et al. (2023), Europe 2005-2019", "Pas de prime carbone significative : les investisseurs n'intègrent pas le risque."]
     ],
     qcm: [
      ["Que désigne la prime carbone ?", ["Le rendement supplémentaire exigé pour détenir des actions d'entreprises plus émettrices", "La différence de rendement entre une obligation verte et une classique", "Le prix d'un quota EU ETS", "La subvention aux entreprises qui réduisent leurs émissions"], "Plus une entreprise est polluante ou exposée au risque de transition, plus son rendement attendu doit être élevé. L'écart sur les obligations vertes, c'est la prime verte."],
      ["Selon Bolton et Kacperczyk (2023), que reflète la croissance des émissions d'une entreprise ?", ["Un risque de transition de court terme", "Un risque de transition de long terme", "Un risque physique", "Uniquement la taille de l'entreprise"], "Le niveau d'émissions reflète la distance à l'objectif zéro net (long terme), la croissance la vitesse de décarbonation (court terme)."],
      ["Selon Bolton et Kacperczyk (2023), quel scope a l'effet le plus fort sur le rendement des actions ?", ["Le scope 3", "Le scope 1", "Le scope 2", "Aucun effet significatif"], "Niveau : scope 1 +1,06 %, scope 2 +1,36 %, scope 3 +1,97 %. Croissance : jusqu'à +3,38 % pour le scope 3."],
      ["Que trouvent Loyson et al. (2023) sur le marché actions européen 2005-2019 ?", ["Pas de prime carbone significative", "Une prime carbone de +3 % par an", "Une prime verte de +1 %", "Une prime carbone uniquement en 2005-2010"], "Pas de prime carbone significative : les investisseurs européens n'intègrent pas ce risque. Elle est positive mais non significative en 2015-2019."],
      ["Pourquoi l'intensité carbone est-elle une mauvaise mesure du risque de transition ?", ["À cause de l'effet rebond", "Parce qu'elle ignore le scope 1", "Parce qu'elle n'est publiée qu'aux États-Unis", "Parce qu'elle mesure le risque physique"], "Une baisse de l'intensité (émissions par € de CA ou par kWh) peut s'accompagner d'une hausse des volumes, donc des émissions totales."],
      ["Selon Noailly et al. (2024), que se passe-t-il après l'annonce d'une régulation environnementale ?", ["Le prix des actions brunes baisse", "Le prix des actions brunes monte", "Toutes les actions montent", "Rien de mesurable"], "Les investisseurs se désengagent des entreprises brunes (reventes, baisse de prix) et se reportent sur les entreprises moins émettrices."]
     ]
    },
    {
     titre: "Investissements fossiles",
     diapos: "89-92",
     points: [
      "France : **71,1 Mds €** investis dans le fossile, **+2 % en 2024**.",
      "Véhicules thermiques dominants : **plus de 40 Mds €/an** depuis trois ans pour les voitures thermiques des particuliers ; utilitaires et poids lourds : +2,9 Mds € entre 2022 et 2024 ; électrique et GNV marginaux ; malus et ZFE insuffisants.",
      "Chauffage : chaudières fioul et charbon **interdites depuis 2022**, mais **aucune restriction sur le gaz** ⇒ hausse des investissements en 2024. Aérien : **4,8 Mds €** en 2024, trafic revenu au niveau pré-Covid.",
      "Monde : profits records en 2022 (revenus pétroliers et gaziers ≈ **4 000 Mds USD**, résultats nets doublés). Investissements fossiles **+6 % à 950 Mds USD en 2023**, dont **moins de la moitié** pour augmenter les capacités (contre **75 %** en 2010-2019)."
     ],
     cartes: [
      ["Investissements fossiles en France", "71,1 Mds €, +2 % en 2024 (voitures thermiques > 40 Mds €/an, chaudières gaz, aérien)."],
      ["Investissements fossiles mondiaux en 2023", "950 Mds USD (+6 %), moins de la moitié pour augmenter les capacités (75 % en 2010-2019)."]
     ],
     qcm: [
      ["Pourquoi les investissements dans les chaudières à gaz ont-ils augmenté en France en 2024 ?", ["Seules les chaudières fioul et charbon sont interdites depuis 2022", "Le gaz est subventionné par l'UE", "Les pompes à chaleur sont interdites", "Le prix du gaz a été fixé à zéro"], "L'interdiction de 2022 ne vise que le fioul et le charbon : aucune restriction sur le gaz."],
      ["Combien la France investit-elle dans le fossile (2024) ?", ["71,1 Mds €, en hausse de 2 %", "7,1 Mds €, en baisse de 2 %", "950 Mds €, en hausse de 6 %", "48 Mds €, stable"], "71,1 Mds € (+2 % en 2024). 950 Mds USD est le chiffre mondial de 2023 (+6 %)."],
      ["En 2023, quelle part des investissements fossiles mondiaux vise à augmenter les capacités de production ?", ["Moins de la moitié (contre 75 % en 2010-2019)", "Plus de 90 %", "Exactement 75 %", "Aucune"], "Le rebond à 950 Mds USD (+6 %) sert de moins en moins à de nouvelles capacités."]
     ]
    },
    {
     titre: "Conclusion de la partie 1",
     diapos: "93",
     points: [
      "Le **privé** (entreprises, banques, ménages) représente environ **deux tiers** des investissements mondiaux d'atténuation en 2023, surtout dans le transport et l'énergie (**71 %**), porté par le marché des véhicules électriques.",
      "Le **public** est clé dans les secteurs peu rentables ou émergents (**AFOLU, bâtiments, infrastructures**) et fournit les cadres politiques et réglementaires (ex. EU Nature Restoration Law).",
      "Les investissements suivent la **rentabilité économique**, pas seulement l'impact environnemental.",
      "Il faut combiner une approche **quantitative** (y a-t-il assez d'argent ?) et **qualitative** (va-t-il vers les secteurs à plus fort potentiel ?).",
      "Prime verte : le comportement pro-environnemental des épargnants permet un **financement moins coûteux de la transition**."
     ],
     cartes: [
      ["Rôle du public vs du privé dans l'investissement climat", "Privé ≈ 2/3 (énergie, transport). Public : secteurs peu rentables (AFOLU, bâtiment, infrastructures) et cadres réglementaires."]
     ],
     qcm: [
      ["Quelle part des investissements mondiaux d'atténuation est privée en 2023 ?", ["Environ deux tiers", "Environ 10 %", "Environ un tiers", "La totalité"], "Le privé représente environ deux tiers, surtout dans le transport et l'énergie. Le public reste clé pour les secteurs peu rentables."],
      ["Dans quels secteurs la dépense publique est-elle particulièrement nécessaire selon la conclusion ?", ["AFOLU, bâtiments, infrastructures", "Énergie solaire et éolienne", "Véhicules électriques des particuliers", "Pétrole et gaz"], "Secteurs à faible rentabilité commerciale ou en phase de développement initial."],
      ["Quelles sont les deux questions de l'analyse quantitative et qualitative du budget vert ?", ["Y a-t-il assez d'argent ? Va-t-il vers les secteurs à plus fort potentiel ?", "Qui paie ? Quand ?", "Quel est le taux d'intérêt ? Quelle est la maturité ?", "Combien de labels ? Combien de fonds ?"], "Quantitatif : le volume suffit-il ? Qualitatif : est-il bien orienté ?"]
     ]
    }
   ]
  },
  {
   id: "p2",
   titre: "Perspective européenne",
   court: "Partie 2",
   intro: "L'Union européenne, acteur majeur de la transition : MACF, politique agricole commune, Banque européenne d'investissement et BCE.",
   sections: [
    {
     titre: "L'UE : bon ou mauvais élève ?",
     diapos: "3-7",
     points: [
      "Entre 1990 et 2020, l'UE a réduit ses **émissions territoriales d'environ 31 %** : elle semble être un bon élève.",
      "Mais une partie de la pollution est **déplacée** : des biens consommés en Europe sont produits à l'étranger, et leurs émissions ne sont pas comptées dans les émissions territoriales.",
      "**Inventaire** (émissions sur le territoire) ≠ **empreinte** (émissions liées à la consommation, importations comprises). L'empreinte des Européens reste **stable, ≈ 8,5 tCO2 par habitant et par an**."
     ],
     cartes: [
      ["Inventaire vs empreinte carbone", "Inventaire : émissions produites sur le territoire. Empreinte : émissions liées à la consommation, importations comprises."],
      ["Baisse des émissions territoriales de l'UE (1990-2020)", "≈ -31 %, mais empreinte stable ≈ 8,5 tCO2/hab/an."]
     ],
     qcm: [
      ["De combien l'UE a-t-elle réduit ses émissions territoriales entre 1990 et 2020 ?", ["Environ 31 %", "Environ 55 %", "Environ 10 %", "Environ 43 %"], "≈ -31 %. -55 % est l'objectif 2030 et -43 % la baisse mondiale recommandée par le GIEC."],
      ["Quelle est la différence entre inventaire et empreinte carbone ?", ["L'empreinte inclut les émissions des biens importés", "L'inventaire inclut les émissions des biens importés", "L'empreinte ne compte que le CO2, pas le méthane", "Il n'y en a aucune"], "L'inventaire compte les émissions sur le territoire ; l'empreinte compte celles liées à la consommation, y compris les biens produits à l'étranger."],
      ["Pourquoi l'UE n'est-elle pas forcément un « bon élève » malgré la baisse de ses émissions territoriales ?", ["Une partie de la pollution est déplacée à l'étranger via les importations", "Ses émissions territoriales ont augmenté", "Elle ne mesure pas le méthane", "Elle a quitté l'Accord de Paris"], "L'empreinte carbone, qui inclut les importations, reste stable autour de 8,5 tCO2 par habitant et par an."]
     ]
    },
    {
     titre: "Pourquoi une politique environnementale européenne ?",
     diapos: "8",
     points: [
      "**Compétence partagée** entre l'UE et les États membres (**article 4 du TFUE**) : l'UE définit un cadre commun, les États le mettent en œuvre et peuvent le compléter.",
      "**Effet d'entraînement** : pousser les États vers des normes plus ambitieuses et **éviter le passager clandestin**.",
      "**Économies d'échelle** : mutualiser les moyens financiers, techniques et humains.",
      "**Externalités transfrontalières** : pollution de l'air, de l'eau, changement climatique dépassent les frontières.",
      "**Harmonisation des règles** : éviter les distorsions de concurrence entre entreprises européennes."
     ],
     cartes: [
      ["Article 4 du TFUE", "L'environnement est une compétence partagée entre l'UE et les États membres."],
      ["5 raisons d'une politique environnementale européenne", "Compétence partagée, effet d'entraînement, économies d'échelle, externalités transfrontalières, harmonisation."]
     ],
     qcm: [
      ["Quel article du TFUE fait de l'environnement une compétence partagée ?", ["Article 4", "Article 127", "Article 309", "Article 191"], "Article 4 TFUE : compétence partagée. L'article 191 inscrit les objectifs environnementaux, le 127 fixe le mandat de la BCE, le 309 celui de la BEI."],
      ["Quel argument justifie une politique européenne par le fait que la pollution de l'air ignore les frontières ?", ["Les externalités transfrontalières", "Les économies d'échelle", "L'harmonisation des règles", "L'effet d'entraînement"], "Les externalités transfrontalières : un problème qui dépasse les frontières nationales se traite mieux à l'échelle européenne."],
      ["Quel argument vise à éviter les distorsions de concurrence entre entreprises européennes ?", ["L'harmonisation des règles", "Les externalités transfrontalières", "La compétence partagée", "Les économies d'échelle"], "Des réglementations environnementales différentes d'un pays à l'autre fausseraient la concurrence."]
     ]
    },
    {
     titre: "Dates clés et Pacte vert",
     diapos: "9-11",
     points: [
      "**1979** : **Directive Oiseaux**, première grande loi européenne sur la biodiversité (espèces menacées, chasse), à l'origine du réseau **Natura 2000**.",
      "**1992** : **Traité de Maastricht**, l'environnement devient un **objectif explicite** de l'UE ; principe d'intégration de l'environnement dans les autres politiques.",
      "**2005** : **EU ETS**, premier grand marché carbone international.",
      "**2007** : **Traité de Lisbonne** (en vigueur en **2009**) : développement durable et lutte contre le changement climatique parmi les objectifs fondamentaux (**article 191 TFUE**) ; compétence partagée reconnue.",
      "**Décembre 2019** : **Pacte vert européen** (Green Deal), stratégie de croissance qui concilie économie et transition : neutralité climatique en 2050, au moins -55 % d'émissions nettes en 2030 vs 1990.",
      "**2020** : **NextGenerationEU**, plan de relance de **750 Mds €** (prix 2018) financé par un **emprunt commun** de l'UE, pour une économie plus verte, plus numérique et plus résiliente.",
      "**30 %** du budget 2021-2027 et de NGEU consacrés au climat. Une partie de NGEU est financée par des **obligations vertes européennes** (ex. EU NextGen Green Bond 1,25 %)."
     ],
     cartes: [
      ["1979 – Directive Oiseaux", "Première grande loi européenne sur la biodiversité, à l'origine de Natura 2000."],
      ["1992 – Traité de Maastricht", "L'environnement devient un objectif explicite de l'UE."],
      ["2007 – Traité de Lisbonne (en vigueur 2009)", "Climat et développement durable parmi les objectifs fondamentaux (article 191 TFUE)."],
      ["NextGenerationEU (2020)", "750 Mds € (prix 2018), emprunt commun ; 30 % pour le climat, en partie via des obligations vertes."]
     ],
     qcm: [
      ["Quel texte est à l'origine du réseau Natura 2000 ?", ["La Directive Oiseaux (1979)", "Le Traité de Maastricht (1992)", "Le Pacte vert (2019)", "Le Traité de Lisbonne (2007)"], "La Directive Oiseaux de 1979 est la première grande loi européenne sur la biodiversité."],
      ["Quel traité fait de l'environnement un objectif explicite de l'UE ?", ["Le Traité de Maastricht (1992)", "Le Traité de Lisbonne (2007)", "Le Traité de Rome (1957)", "La Directive Oiseaux (1979)"], "Maastricht (1992) introduit l'environnement comme objectif explicite. Lisbonne (2007, en vigueur en 2009) place la lutte contre le changement climatique parmi les objectifs fondamentaux."],
      ["Quels sont les objectifs du Pacte vert européen (2019) ?", ["Neutralité en 2050 et -55 % d'émissions nettes en 2030 vs 1990", "Neutralité en 2030 et -40 % en 2050", "-43 % en 2030 vs 2019", "Zéro fossile en 2035"], "Neutralité climatique en 2050 et au moins -55 % d'émissions nettes en 2030 par rapport à 1990."],
      ["Comment est financé NextGenerationEU ?", ["Par un emprunt commun de l'UE", "Par les recettes de l'EU ETS uniquement", "Par la BCE via le QE", "Par une taxe européenne sur les transactions"], "750 Mds € (prix 2018) financés par un emprunt commun, en partie via des obligations vertes européennes."],
      ["Quelle part du budget 2021-2027 et de NextGenerationEU est consacrée au climat ?", ["30 %", "12 %", "50 %", "75 %"], "30 %. Ne pas confondre avec les 31 % du budget consacrés à la PAC ou les 50 % de financements climat visés par la BEI."]
     ]
    },
    {
     titre: "MACF : le problème de la fuite de carbone",
     diapos: "14-15",
     points: [
      "L'UE impose un prix du carbone aux entreprises européennes via le marché des quotas (**SEQE / EU ETS**).",
      "Les producteurs européens peuvent être désavantagés face à des producteurs étrangers moins contraints : risque de **délocalisation** ou de remplacement par des **importations plus carbonées**. C'est la **fuite de carbone**.",
      "Principe du **MACF** (mécanisme d'ajustement carbone aux frontières) : faire payer aux importations de certains produits un **coût carbone comparable** à celui des producteurs européens.",
      "Gouvernance : la **Commission** coordonne, gère le registre et suit les échanges ; les **douanes nationales** contrôlent les marchandises."
     ],
     cartes: [
      ["Fuite de carbone", "Production délocalisée ou remplacée par des importations plus carbonées à cause du prix du carbone européen."],
      ["Principe du MACF", "Faire payer aux importations un coût carbone comparable à celui des producteurs européens."]
     ],
     qcm: [
      ["Quel problème le MACF cherche-t-il à résoudre ?", ["La fuite de carbone", "Le manque d'additionnalité des obligations vertes", "La surproduction laitière", "Le zero lower bound"], "Le MACF évite que la production se délocalise ou soit remplacée par des importations plus carbonées."],
      ["Qui contrôle les marchandises importées dans le cadre du MACF ?", ["Les douanes nationales", "La BCE", "La BEI", "Les agences de notation"], "La Commission coordonne et gère le registre ; les douanes nationales contrôlent les marchandises."]
     ]
    },
    {
     titre: "MACF : fonctionnement",
     diapos: "16",
     points: [
      "1) **Importation** : l'importateur déclare les **émissions de GES incorporées** dans le produit.",
      "2) **Calcul** : le nombre de **certificats MACF** dépend des émissions incorporées. Leur prix suit la **moyenne trimestrielle des prix de clôture des quotas EU ETS** (**82,32 € au T3 2026**, +9,35 % par rapport au T2).",
      "3) **Achat et restitution** des certificats. Si un **prix du carbone a déjà été payé dans le pays d'origine**, il peut être **déduit**.",
      "Secteurs couverts : **ciment, fer et acier, aluminium, engrais, électricité, hydrogène**."
     ],
     cartes: [
      ["Prix des certificats MACF", "Moyenne trimestrielle des prix de clôture des quotas EU ETS (82,32 € au T3 2026)."],
      ["Les 6 secteurs du MACF", "Ciment, fer et acier, aluminium, engrais, électricité, hydrogène."]
     ],
     qcm: [
      ["Sur quoi est basé le prix des certificats MACF ?", ["La moyenne trimestrielle du prix des quotas EU ETS", "Un prix fixe voté par le Parlement", "La taxe carbone française", "Le prix du carbone du pays exportateur"], "Moyenne trimestrielle des prix de clôture des quotas EU ETS (82,32 € au T3 2026). Un prix carbone payé à l'origine est déductible."],
      ["Lequel de ces secteurs n'est PAS couvert actuellement par le MACF ?", ["Le textile", "Le ciment", "L'aluminium", "Les engrais"], "Secteurs couverts : ciment, fer et acier, aluminium, engrais, électricité, hydrogène."],
      ["Un exportateur a déjà payé un prix du carbone dans son pays. Que se passe-t-il au titre du MACF ?", ["Ce montant peut être déduit", "Il paie deux fois", "Il est exempté de tout certificat", "Il reçoit des quotas gratuits"], "Le montant correspondant au prix du carbone déjà payé dans le pays d'origine peut être déduit du coût MACF."],
      ["Qui déclare les émissions incorporées dans un produit importé ?", ["L'importateur européen", "Le producteur étranger auprès de l'OMC", "La BCE", "L'agence de notation ESG"], "L'importateur déclare les émissions incorporées, puis achète et restitue les certificats correspondants."]
     ]
    },
    {
     titre: "PAC : histoire",
     diapos: "18-20",
     points: [
      "L'agriculture représente ≈ **12 %** des émissions de GES de l'UE.",
      "La PAC est la principale compétence de l'UE : **31 % du budget**, **53,7 Mds €/an**, **7 millions** de bénéficiaires.",
      "**1962** : politique de soutien à la production (prix garantis, intervention sur les marchés, protection aux frontières) pour accroître la production, assurer la sécurité alimentaire et garantir les revenus.",
      "À partir de **1992** (réforme **MacSharry**) : libéralisation progressive. **1999** : rapprochement des prix mondiaux et création du **second pilier** (développement rural).",
      "**2003** : **découplage** d'une grande partie des aides (paiement à l'hectare), sous **condition** de normes environnementales et sanitaires. **2013-2020 / 2021-2027** : conditionnalité renforcée et **verdissement**."
     ],
     cartes: [
      ["Poids de la PAC dans le budget européen", "31 % du budget, 53,7 Mds €/an, 7 millions de bénéficiaires."],
      ["Découplage des aides (2003)", "Aides versées à l'hectare et non plus selon la production, sous conditions environnementales et sanitaires."]
     ],
     qcm: [
      ["Quelle part du budget européen la PAC représente-t-elle ?", ["≈ 31 %", "≈ 5 %", "≈ 75 %", "≈ 12 %"], "31 % du budget, 53,7 Mds €/an. 75 % est la part du pilier 1 dans la PAC, 12 % la part de l'agriculture dans les émissions."],
      ["Quelle réforme a découplé une grande partie des aides de la production ?", ["La réforme de 2003", "La création de la PAC en 1962", "La réforme de 1999", "Les écorégimes de 2023"], "En 2003, les aides deviennent un paiement à l'hectare, sous condition de normes environnementales et sanitaires. 1999 crée le second pilier."],
      ["Quand le second pilier (développement rural) a-t-il été créé ?", ["En 1999", "En 1962", "En 2003", "En 2023"], "1999 : rapprochement des prix mondiaux et création du second pilier. 1962 = création de la PAC, 2003 = découplage, 2023 = écorégimes."],
      ["Quels étaient les objectifs initiaux de la PAC en 1962 ?", ["Accroître la production, la sécurité alimentaire et les revenus agricoles", "Réduire les émissions de méthane", "Libéraliser les marchés agricoles", "Développer l'agriculture biologique"], "Une politique de soutien à la production : prix garantis, intervention publique, protection aux frontières."]
     ]
    },
    {
     titre: "PAC : piliers, instruments et émissions",
     diapos: "21-23",
     points: [
      "**Pilier 1** (≈ **75 %** du budget PAC) : soutien aux marchés et aux revenus agricoles. **Pilier 2** : développement rural.",
      "Instruments de transition agroécologique : **paiement vert** (2014-2022 : diversification des cultures, prairies permanentes, surfaces d'intérêt écologique), **écorégimes** depuis **2023**, aides au **bio** et **MAEC** (mesures agroenvironnementales et climatiques).",
      "Pilier 1 (**Balogh, 2023**) : les aides directes ont historiquement **augmenté les émissions** en soutenant des activités intensives ; le **découplage** a réduit l'incitation à intensifier. Bilan : effet positif sur les émissions, atténué par le découplage.",
      "Pilier 2 : a globalement **réduit les émissions** (prairies permanentes, légumineuses, haies).",
      "Agriculture biologique : moins d'intrants de synthèse, mais rendements plus faibles et changements d'usage des sols ; l'effet global dépend du **périmètre de mesure** (**par hectare ou par unité produite**) (Reganold et Wachter, 2016)."
     ],
     cartes: [
      ["Pilier 1 vs pilier 2 de la PAC", "Pilier 1 (≈ 75 %) : marchés et revenus. Pilier 2 : développement rural et mesures agroenvironnementales."],
      ["Effet du pilier 1 sur les GES (Balogh, 2023)", "Hausse des émissions (soutien aux activités intensives), atténuée par le découplage."]
     ],
     qcm: [
      ["Selon Balogh (2023), quel effet ont eu les aides directes du pilier 1 sur les émissions ?", ["Elles les ont augmentées, effet atténué par le découplage", "Elles les ont fortement réduites", "Aucun effet", "Elles ont supprimé les émissions de méthane"], "Elles ont soutenu le maintien d'activités intensives en émissions ; le découplage a réduit l'incitation à intensifier."],
      ["Quel pilier de la PAC a globalement contribué à réduire les émissions agricoles ?", ["Le pilier 2 (développement rural)", "Le pilier 1 (aides directes)", "Aucun des deux", "Les deux de la même façon"], "Le pilier 2 finance des pratiques agroenvironnementales (prairies permanentes, légumineuses, haies)."],
      ["Depuis quand les écorégimes existent-ils ?", ["2023", "2014", "2003", "1992"], "Paiement vert de 2014 à 2022, puis écorégimes depuis 2023."],
      ["Pourquoi l'effet de l'agriculture biologique sur les GES est-il discuté ?", ["Il dépend du périmètre : par hectare ou par unité produite", "Le bio utilise plus d'engrais de synthèse", "Le bio n'est pas aidé par la PAC", "Le bio est exclu des statistiques"], "Moins d'intrants par hectare, mais des rendements plus faibles : rapporté à la quantité produite, le bilan peut changer (Reganold et Wachter, 2016)."],
      ["Quelle part du budget de la PAC va au pilier 1 ?", ["≈ 75 %", "≈ 31 %", "≈ 50 %", "≈ 12 %"], "≈ 75 % pour le pilier 1. 31 % est la part de la PAC dans le budget de l'UE."]
     ]
    },
    {
     titre: "Étude de cas : les quotas laitiers",
     diapos: "24-29",
     points: [
      "Contexte : années 1970-1980, surproduction due aux prix garantis : **montagnes de beurre** (1,28 million de tonnes en réserve) et **lac de lait**.",
      "**1984** : quotas laitiers. Volume maximal de lait fixé, **quota national** réparti entre producteurs, **pénalité financière** en cas de dépassement.",
      "1984-2015 : cheptel laitier de l'UE-10 de 25,8 à 16,3 millions de vaches (**-38 %**) ⇒ **-27,9 MtCO2e de méthane entre 1990 et 2010**. Mais agriculture plus extensive, **fermes peu productives maintenues** (≈ 40 vaches), frein à l'agrandissement, pas d'économies d'échelle.",
      "Suppression progressive (**+1 %/an** pendant 5 ans, 2009-2015) puis définitive le **1er avril 2015**, pour la compétitivité et la demande mondiale.",
      "Après 2015 : intensification. **Marge extensive** : plus de vaches par ferme (**40 → 77**), +0,27 vache/ha (2000-2017). **Marge intensive** : **+720 L/vache/an** (Irlande).",
      "Bilan : **+2,1 MtCO2e entre 2010 et 2020** (AEE), mais **intensité d'émission par litre en baisse** (-3 %, Irlande, Läpple et al., 2021)."
     ],
     cartes: [
      ["Quotas laitiers : dates", "Introduits en 1984, suppression progressive dès 2009, fin le 1er avril 2015."],
      ["Effet des quotas laitiers sur les GES", "Cheptel -38 %, -27,9 MtCO2e de méthane (1990-2010), mais fermes peu productives maintenues."],
      ["Après la fin des quotas (2015)", "Intensification : +2,1 MtCO2e (2010-2020), mais intensité par litre en baisse."]
     ],
     qcm: [
      ["Pourquoi les quotas laitiers ont-ils été introduits en 1984 ?", ["Pour lutter contre la surproduction (montagnes de beurre, lac de lait)", "Pour réduire les émissions de méthane", "Pour soutenir les exportations", "Pour appliquer l'Accord de Paris"], "Les prix garantis de la PAC avaient créé des excédents structurels. L'effet climatique est venu ensuite, comme conséquence non recherchée."],
      ["Quel a été l'effet des quotas laitiers (1984-2015) sur les émissions ?", ["Baisse, via la réduction du cheptel", "Hausse, via l'intensification", "Aucun effet", "Hausse du méthane de 27,9 Mt"], "Le cheptel UE-10 a baissé de 38 %, d'où -27,9 MtCO2e de méthane entre 1990 et 2010."],
      ["Après la fin des quotas laitiers en 2015, qu'observe-t-on ?", ["Hausse des émissions mais baisse de l'intensité par litre", "Baisse des émissions et de la production", "Hausse de l'intensité par litre", "Retour aux fermes de 40 vaches"], "Intensification (77 vaches par ferme, +720 L/vache/an) : +2,1 MtCO2e entre 2010 et 2020, mais l'intensité d'émission par litre baisse."],
      ["Quel inconvénient économique des quotas laitiers est souligné en cours ?", ["Ils maintiennent des fermes peu productives, sans économies d'échelle", "Ils ont fait exploser les émissions", "Ils ont ruiné tous les éleveurs", "Ils ont supprimé la PAC"], "Agriculture plus extensive, frein à l'agrandissement, fermes d'environ 40 vaches."],
      ["Après 2015, que désigne la « marge intensive » dans l'élevage laitier ?", ["Plus de lait par vache (+720 L/vache/an)", "Plus de vaches par ferme (40 → 77)", "Plus de fermes", "Plus de surface en prairie"], "Marge intensive = productivité par vache. Marge extensive = taille du troupeau (40 → 77 vaches par ferme, +0,27 vache/ha)."]
     ]
    },
    {
     titre: "Banque européenne d'investissement (BEI)",
     diapos: "31-34",
     points: [
      "Banque publique de l'UE **détenue par les États membres** : financer des projets qui servent les politiques économiques, sociales et environnementales européennes.",
      "**Principe de complémentarité (article 309 TFUE)** : financer des projets **viables** qui ne peuvent être intégralement financés par les marchés privés ou les États.",
      "Instruments : **prêts à long terme** à des conditions adaptées, **garanties** (couvrir une partie des pertes en cas de défaut, pour attirer le privé), financement en général **jusqu'à 50 % du coût** d'un projet.",
      "Missions : 1) **cohésion** économique et territoriale (convergence), 2) **grands investissements** européens dépassant les capacités d'un État ou du privé, 3) **accompagner les politiques** de l'UE.",
      "**Novembre 2019** : ambition de devenir la **banque européenne du climat**. Priorités **atténuation** et **adaptation**, **fin du financement des fossiles à partir de 2021**.",
      "Domaines : transports propres et ferroviaire, renouvelables, efficacité énergétique et rénovation, eau et déchets. Objectifs : **50 %** des financements annuels pour le climat et l'environnement d'ici **2025**, **1 000 Mds €** mobilisés sur **2021-2030**."
     ],
     cartes: [
      ["Article 309 TFUE (BEI)", "Principe de complémentarité : financer des projets viables que le privé ou les États ne financent pas seuls."],
      ["BEI « banque du climat » (nov. 2019)", "Fin des fossiles dès 2021, 50 % de financements climat d'ici 2025, 1 000 Mds € sur 2021-2030."]
     ],
     qcm: [
      ["Quel principe guide l'action de la BEI (article 309 TFUE) ?", ["La complémentarité", "La neutralité de marché", "La stabilité des prix", "La subsidiarité"], "Financer des projets viables qui ne peuvent être intégralement financés par les marchés privés ou les États."],
      ["Quelle part du coût d'un projet la BEI finance-t-elle généralement au maximum ?", ["50 %", "100 %", "10 %", "75 %"], "Jusqu'à 50 % du coût total, le reste étant mobilisé ailleurs, notamment grâce aux garanties."],
      ["Depuis quand la BEI exclut-elle les projets liés aux combustibles fossiles ?", ["2021", "2015", "2019", "2025"], "Ambition de « banque du climat » adoptée en novembre 2019, exclusion des fossiles à partir de 2021."],
      ["À quoi servent les garanties de la BEI ?", ["Couvrir une partie des pertes pour attirer les financements privés", "Garantir un rendement minimal aux épargnants", "Fixer le prix des quotas carbone", "Racheter des obligations d'État"], "En s'engageant à couvrir une partie des pertes en cas de défaut, la BEI réduit le risque et facilite la mobilisation du privé."],
      ["Combien d'investissements climat la BEI veut-elle mobiliser sur 2021-2030 ?", ["1 000 Mds €", "100 Mds €", "750 Mds €", "477 Mds €"], "1 000 Mds €. 750 Mds € est le montant de NextGenerationEU, 477 Mds € le besoin additionnel de l'UE."]
     ]
    },
    {
     titre: "La BEI est-elle verte ? (Ebeling, 2022)",
     diapos: "35-45",
     points: [
      "**Ebeling (2022)**, International Economics : évaluer le caractère vert des prêts de la BEI en distinguant projets **verts, bruns et neutres** par **text mining**.",
      "Revue de littérature : pas de définition fixe de l'investissement vert (Eyraud et Clements, 2013) ; il oriente l'activité vers des alternatives bas-carbone (Geddes et al., 2020) et ne se limite pas à l'énergie (déchets, biodiversité, captage du carbone).",
      "Déterminants de l'investissement vert : politiques (tarification du carbone, législation), **développement économique** (relation positive), capital humain.",
      "Données : ≈ **17 000 prêts** aux États membres (**1960-2019**) avec date, pays, secteur, montant et description, **sans classement environnemental**.",
      "Méthode : mots-clés de la **taxonomie verte** (242 activités, 16 secteurs) et du classement BEI. **Vert** = au moins un mot-clé de la taxonomie ; **brun** = secteurs les plus émetteurs (transport, énergie) avec mots-clés fossiles ou transport polluant ; **neutre** = aucun mot-clé.",
      "Résultats : 4 374 projets verts (**290 Mds €**), 9 464 neutres (325 Mds €), 3 712 bruns (**341 Mds €**). Les transports concentrent le plus de prêts bruns (1 573).",
      "Environ **un quart** des projets contribuent à l'atténuation et à l'adaptation, surtout dans les **transports et l'énergie**. Transition **à deux vitesses** : engagée à l'Ouest (soutien de l'opinion), lente à l'Est (manque de consensus). Part verte **corrélée au PIB par habitant** et aux **politiques environnementales nationales**.",
      "Limites : caractère vert jugé sur la **seule description**, pas d'évaluation ex ante (greenwashing ?), **50 % de projets neutres**."
     ],
     cartes: [
      ["Méthode d'Ebeling (2022)", "Text mining des descriptions de ≈ 17 000 prêts BEI : vert / brun / neutre selon des mots-clés (taxonomie)."],
      ["Résultats d'Ebeling (2022)", "≈ 1/4 de projets verts, transition à deux vitesses (Ouest/Est), corrélée au PIB/hab et aux politiques nationales."],
      ["Limites de l'étude d'Ebeling", "Jugement sur la seule description, pas d'évaluation ex ante, 50 % de projets neutres."]
     ],
     qcm: [
      ["Quelle méthode Ebeling (2022) utilise-t-il pour classer les prêts de la BEI ?", ["Une analyse textuelle par mots-clés (text mining)", "Les notes ESG des emprunteurs", "Une enquête auprès des porteurs de projets", "Le prix des quotas EU ETS"], "Un algorithme analyse le titre et la description de chaque projet et repère des mots-clés de la taxonomie verte ou liés aux fossiles."],
      ["Selon Ebeling (2022), à quoi est corrélée la part de prêts verts de la BEI dans un pays ?", ["Au PIB par habitant et aux politiques environnementales nationales", "Au taux de chômage", "À la part du nucléaire", "Uniquement à la population"], "Transition à deux vitesses : plus avancée à l'Ouest, plus lente à l'Est, corrélée au PIB par habitant et aux politiques nationales."],
      ["Quelle est une limite méthodologique de l'étude d'Ebeling sur la BEI ?", ["La moitié des projets sont classés neutres", "Elle ne couvre que l'année 2019", "Elle exclut les transports", "Elle utilise les notes ESG"], "50 % des projets sont classés neutres et le caractère vert n'est jugé que sur la description, sans évaluation ex ante."],
      ["Quelle catégorie de prêts BEI représente le montant total le plus élevé sur 1960-2020 selon Ebeling ?", ["Les prêts bruns (≈ 341 Mds €)", "Les prêts verts (≈ 290 Mds €)", "Les prêts neutres (≈ 325 Mds €)", "Les trois sont égaux"], "Les prêts bruns sont moins nombreux (3 712) mais pèsent le plus en montant, notamment dans les transports."],
      ["Comment Ebeling classe-t-il un projet comme « brun » ?", ["Secteur très émetteur (transport, énergie) avec mots-clés fossiles ou transport polluant", "Absence de tout mot-clé", "Au moins un mot-clé de la taxonomie verte", "Note ESG inférieure à 50"], "Vert = au moins un mot-clé de la taxonomie ; brun = secteurs émetteurs avec mots-clés fossiles ; neutre = aucun mot-clé."],
      ["Environ quelle part des projets de la BEI contribuent à l'atténuation et à l'adaptation ?", ["Un quart", "La moitié", "Les trois quarts", "Moins de 5 %"], "Environ un quart, principalement dans les transports et l'énergie. La moitié des projets sont classés neutres."]
     ]
    },
    {
     titre: "BCE : climat et mandat",
     diapos: "47-49",
     points: [
      "Mandat principal : **stabilité des prix (article 127 TFUE)**. Le climat affecte la formation des prix.",
      "Canaux : **chocs d'offre** (sécheresses, inondations : prix alimentaires et énergétiques), **inflation climatique (heatflation)** liée aux chaleurs extrêmes, **risque financier systémique** (actifs dépréciés, assureurs fragilisés).",
      "Intégrer le risque climatique est une condition de la **stabilité des prix** et de la **stabilité financière**.",
      "Discours de **Mark Carney** (gouverneur de la Banque d'Angleterre, **29 septembre 2015**) : appel à verdir la politique monétaire. Deux objectifs : **financer la transition** et **intégrer les risques physiques et de transition**.",
      "**4 juillet 2022** : la BCE intègre le climat dans ses **achats d'obligations d'entreprises**, sa **politique de garanties** (collatéral), ses exigences de **reporting** et sa **gestion des risques**. Elle privilégie les entreprises à bonne comptabilité carbone et limite les titres d'entreprises polluantes acceptés en garantie. C'est aussi de la **forward guidance**."
     ],
     cartes: [
      ["Article 127 TFUE", "Mandat principal de la BCE : la stabilité des prix."],
      ["Heatflation", "Inflation climatique : les chaleurs extrêmes font monter les prix alimentaires et les coûts de production."],
      ["Discours de Mark Carney (29/09/2015)", "Appel à verdir la politique monétaire : financer la transition, intégrer les risques climatiques."]
     ],
     qcm: [
      ["Pourquoi la BCE est-elle concernée par le climat ?", ["Parce qu'il affecte la stabilité des prix et la stabilité financière", "Parce que son mandat principal est environnemental", "Parce qu'elle gère l'EU ETS", "Parce qu'elle finance la PAC"], "Mandat de stabilité des prix (article 127 TFUE) : chocs d'offre, heatflation, risque systémique."],
      ["Que désigne la « heatflation » ?", ["La hausse des prix liée aux épisodes de chaleur extrême", "La hausse du prix des quotas carbone", "L'inflation des actifs verts", "La surchauffe des marchés obligataires"], "Les épisodes de chaleur extrême peuvent accroître les prix alimentaires et les coûts de production (Grist, 2022)."],
      ["Qui a lancé l'appel à verdir la politique monétaire dans un discours de 2015 ?", ["Mark Carney, Banque d'Angleterre", "Christine Lagarde, BCE", "Mario Draghi, BCE", "Jerome Powell, Fed"], "Discours du 29 septembre 2015 de Mark Carney, gouverneur de la Banque d'Angleterre."],
      ["Que la BCE a-t-elle annoncé le 4 juillet 2022 ?", ["Intégrer le climat dans ses achats d'obligations, ses garanties, le reporting et la gestion des risques", "Arrêter toute politique monétaire", "Créer une taxe carbone européenne", "Racheter uniquement des obligations vertes"], "Elle tient compte du climat dans ses achats d'obligations d'entreprises et sa politique de collatéral ; l'annonce sert aussi de forward guidance."]
     ]
    },
    {
     titre: "Le Quantitative Easing",
     diapos: "51-54",
     points: [
      "Politique **conventionnelle** : baisser les **taux directeurs** pour réduire le coût du crédit et stimuler investissement et consommation.",
      "Limite : quand les taux sont proches de zéro (**zero lower bound**), on ne peut plus les baisser ⇒ instruments **non conventionnels**.",
      "**QE** : 1) la banque centrale **achète massivement des obligations** (d'État et privées) auprès des banques et investisseurs ; 2) elle paie en **créant de la monnaie centrale** (réserves bancaires), ce qui augmente les possibilités de prêt ; 3) la baisse des coûts de financement stimule crédit, investissement et consommation.",
      "**Neutralité de marché** : dans ses achats d'obligations privées, la BCE reproduit la structure du marché éligible, sans privilégier de secteur.",
      "Dates : **juin 2014** taux de dépôt négatif (-0,10 %) ; sept. 2014 premiers achats d'actifs privés ; **22 janvier 2015** programme élargi (**APP**) ; avril 2016 **80 Mds €/mois** ; déc. 2018 arrêt des achats nets ; nov. 2019 reprise (20 Mds €/mois) ; **mars 2020** programme Covid (**750 Mds €**) ; **mars 2022** fin des achats."
     ],
     cartes: [
      ["Zero lower bound", "Taux directeurs proches de zéro qu'on ne peut plus baisser : on passe au QE."],
      ["Les 3 étapes du QE", "Achat massif d'obligations, paiement en monnaie centrale (réserves), baisse des coûts de financement."],
      ["Neutralité de marché", "La BCE reproduit la structure du marché obligataire éligible, sans favoriser de secteur."]
     ],
     qcm: [
      ["Qu'est-ce que le zero lower bound ?", ["Des taux directeurs proches de zéro qu'on ne peut plus baisser", "Un plafond d'émissions nul", "Une prime verte nulle", "Un prix du carbone nul"], "Quand les taux sont proches de zéro, la banque centrale recourt à des outils non conventionnels comme le QE."],
      ["Comment la banque centrale paie-t-elle les obligations achetées dans le cadre du QE ?", ["En créant de la monnaie centrale (réserves bancaires)", "Avec les recettes fiscales des États", "En émettant des obligations vertes", "Avec les recettes de l'EU ETS"], "Elle crédite les réserves des banques, ce qui augmente leurs possibilités de prêt."],
      ["Que dit le principe de neutralité de marché de la BCE ?", ["Les achats reproduisent la structure du marché obligataire éligible", "La BCE n'achète que des obligations vertes", "La BCE n'achète jamais d'obligations privées", "Les prix sont fixés par la BCE"], "La BCE ne privilégie aucun secteur. Le QE vert suppose justement d'abandonner ce principe."],
      ["Quand la BCE a-t-elle annoncé son programme élargi d'achat d'actifs (APP) ?", ["Janvier 2015", "Juin 2014", "Mars 2020", "Décembre 2018"], "22 janvier 2015, notamment pour des obligations souveraines. Juin 2014 = taux de dépôt négatif, mars 2020 = programme Covid, décembre 2018 = arrêt des achats nets."],
      ["Quelle était l'enveloppe initiale du programme exceptionnel lancé face au Covid en mars 2020 ?", ["750 Mds €", "80 Mds €", "20 Mds €", "1 000 Mds €"], "750 Mds €. 80 Mds €/mois correspond au rythme d'achats de 2016, 20 Mds €/mois à la reprise de novembre 2019."]
     ]
    },
    {
     titre: "Politique monétaire et climat",
     diapos: "56-61",
     points: [
      "Deux canaux climatiques : la **politique d'achat d'actifs** (quelles obligations acheter) et la **politique de garanties** (éligibilité et **décotes** des actifs déposés par les banques).",
      "Acheter des actifs **bruns** soutient leur demande ⇒ prix en hausse ⇒ rendement et coût de financement en baisse ⇒ **plus d'investissement brun**. Acheter des actifs **verts** fait l'inverse : c'est le **Green QE**.",
      "**Matikainen, Campiglio et Zenghelis (2017)**, Grantham Institute : impact climatique du QE de la BCE selon la valeur ajoutée et les émissions des entreprises rachetées.",
      "Résultat : **62,1 %** des achats d'obligations d'entreprises portent sur l'**industrie manufacturière et l'électricité/gaz**, qui font **58,5 % des émissions** de la zone euro mais **18 % du PIB** ⇒ rupture de fait avec la neutralité sectorielle.",
      "Les entreprises d'énergie renouvelable sont **absentes** des achats ; pétrole et gaz ≈ **8,4 %** du portefeuille pour ≈ **1 % de la VAB**. Le QE semble **réduire le rendement des actifs bruns**.",
      "Communiqué BCE (15 juin 2026) : empreinte carbone relative des actifs d'entreprises en baisse en 2025 ; **33 % d'obligations vertes** dans le portefeuille de fonds propres fin 2025 (**7,6 Mds €**), objectif **35 % en 2026**."
     ],
     cartes: [
      ["Deux canaux de la politique monétaire sur le climat", "Politique d'achat d'actifs, politique de garanties (éligibilité, décotes)."],
      ["Matikainen et al. (2017)", "62,1 % des achats d'obligations d'entreprises de la BCE : industrie et électricité/gaz (58,5 % des émissions, 18 % du PIB)."]
     ],
     qcm: [
      ["Selon Matikainen et al. (2017), sur quoi portent 62,1 % des achats d'obligations d'entreprises de la BCE ?", ["Industrie manufacturière et électricité/gaz", "Énergies renouvelables", "Banques et assurances", "Agriculture"], "Ces secteurs font 58,5 % des émissions de la zone euro mais 18 % du PIB : rupture de fait avec la neutralité sectorielle."],
      ["Quels sont les deux canaux par lesquels la politique monétaire peut influencer la transition ?", ["La politique d'achat d'actifs et la politique de garanties", "La taxe carbone et le MACF", "La PAC et la BEI", "Le taux de change et les réserves de change"], "Achats d'actifs (quelles obligations acheter) et garanties (éligibilité et décotes des actifs déposés en collatéral)."],
      ["Quand une banque centrale achète des obligations brunes, quel est l'effet attendu ?", ["Le coût de financement des entreprises brunes baisse", "Le coût de financement des entreprises brunes monte", "Les entreprises brunes paient plus de taxe", "Aucun effet sur l'investissement"], "Demande en hausse ⇒ prix en hausse ⇒ rendement en baisse ⇒ coût de financement plus faible ⇒ plus d'investissement brun."],
      ["Quelle part de son portefeuille de fonds propres la BCE vise-t-elle en obligations vertes pour 2026 ?", ["35 %", "33 %", "62,1 %", "8,4 %"], "33 % fin 2025 (7,6 Mds €), objectif 35 % en 2026. 62,1 % et 8,4 % sont des chiffres de Matikainen et al. (2017)."],
      ["Selon Matikainen et al. (2017), quel poids ont le pétrole et le gaz dans le portefeuille de la BCE ?", ["≈ 8,4 % pour ≈ 1 % de la VAB", "≈ 1 % pour ≈ 8,4 % de la VAB", "≈ 62 % pour ≈ 18 % du PIB", "0 %"], "Une surreprésentation des actifs bruns, alors que les renouvelables sont absentes des achats."]
     ]
    },
    {
     titre: "Le QE vert",
     diapos: "62-66",
     points: [
      "**QE vert** : intégrer des critères environnementaux dans les achats d'actifs de la banque centrale, donc **abandonner la neutralité de marché**.",
      "Réduire les **risques de transition** : acheter des obligations bas-carbone ⇒ demande en hausse ⇒ prix en hausse et rendement en baisse ; limiter l'exposition aux actifs carbonés.",
      "Réduire les **risques physiques** : financer l'adaptation et la résilience (infrastructures, protection contre les inondations, gestion de l'eau).",
      "Modélisation (**Abiry et al., 2022**) : 1) **rééquilibrage de portefeuille** (le prix des actifs verts monte, le coût du financement propre baisse), 2) **éviction partielle du capital privé** (les investisseurs ne compensent pas entièrement ⇒ moins d'investissement brun), 3) **expansion de la production propre** (investissement, embauche).",
      "Efficacité : réorienter immédiatement **100 % du portefeuille privé** (≈ 10 % du PIB) ne réduit la température que de **0,04 °C en 2100**, contre **0,17 °C** pour une taxe carbone de **13,6 $/t**. La taxe est ≈ **4,3 fois plus efficace** ; une taxe de ≈ **3 $/t** égalerait le QE vert maximal.",
      "Conclusion : la BCE est légitime à intégrer le climat (article 127). Leviers : **forward guidance**, **QE vert** (faire supporter le risque de transition au privé), garanties vertes. Mais les instruments monétaires **ne remplacent ni la fiscalité carbone** ni les politiques budgétaires et industrielles."
     ],
     cartes: [
      ["QE vert", "Achats d'actifs avec critères environnementaux : abandon de la neutralité de marché."],
      ["Les 3 mécanismes du QE vert (Abiry et al., 2022)", "Rééquilibrage de portefeuille, éviction partielle du capital privé, expansion de la production propre."],
      ["QE vert maximal vs taxe carbone", "-0,04 °C contre -0,17 °C (taxe de 13,6 $/t) en 2100 : la taxe est ≈ 4,3 fois plus efficace."]
     ],
     qcm: [
      ["Selon Abiry et al. (2022), quel est l'effet d'un QE vert maximal sur la température en 2100 ?", ["≈ -0,04 °C", "≈ -0,17 °C", "≈ -1 °C", "≈ -0,4 °C"], "-0,04 °C contre -0,17 °C pour une taxe carbone de 13,6 $/t : la taxe est ≈ 4,3 fois plus efficace."],
      ["Quelle taxe carbone suffirait à obtenir le même effet climatique que le QE vert maximal ?", ["≈ 3 $/tCO2", "≈ 13,6 $/tCO2", "≈ 44,6 €/tCO2", "≈ 82 €/tCO2"], "Une taxe d'environ 3 $/t. 13,6 $/t donne -0,17 °C, 44,6 € est la composante carbone française et 82 € le prix des certificats MACF."],
      ["Le QE vert suppose d'abandonner quel principe ?", ["La neutralité de marché", "La stabilité des prix", "La complémentarité", "La compétence partagée"], "Favoriser les actifs verts, c'est ne plus reproduire la structure du marché éligible."],
      ["Dans le modèle d'Abiry et al., que signifie l'« éviction partielle du capital privé » ?", ["Les investisseurs privés ne compensent pas entièrement les achats verts de la banque centrale", "La banque centrale interdit l'investissement privé", "Les entreprises vertes remboursent leurs dettes", "Les épargnants retirent leurs dépôts"], "Comme le privé ne réalloue pas tout son portefeuille vers le brun, le QE vert a un effet réel : moins d'investissement brun."],
      ["Quelle est la conclusion du cours sur le rôle climatique de la BCE ?", ["Le QE vert est complémentaire mais ne remplace pas la fiscalité carbone", "La BCE peut à elle seule atteindre la neutralité", "La BCE ne doit pas tenir compte du climat", "Le QE vert est plus efficace qu'une taxe carbone"], "La BCE est légitime à intégrer le climat, mais la taxation du carbone reste beaucoup plus efficace."],
      ["Pourquoi le QE vert est-il peu efficace selon le cours ?", ["Il agit indirectement, via le coût du financement, sur une petite partie des actifs", "Il est interdit par le TFUE", "Il augmente les émissions", "Il ne concerne que les obligations d'État"], "Le portefeuille concerné ne représente qu'environ 10 % du PIB et l'effet passe par le coût du capital."]
     ]
    }
   ]
  },
  {
   id: "p3",
   titre: "Labellisation environnementale et RSE",
   court: "Partie 3",
   intro: "Que fait la banque de notre épargne ? Labels de fonds, taxonomie, réglementation européenne, RSE, greenwashing et notation ESG.",
   sections: [
    {
     titre: "Banques, épargne et carbone",
     diapos: "3-5",
     points: [
      "Les **dépôts** augmentent le **passif** des banques, qui ne les gèlent pas : elles les utilisent pour **accorder des crédits** ou acquérir des actifs financiers, ce qui leur permet de rémunérer les dépôts.",
      "Chaque euro prêté ou investi soutient une activité dont l'**intensité carbone** peut être estimée.",
      "Cercle vicieux de la **prime carbone** : les banques qui financent des activités polluantes peuvent proposer des **taux d'intérêt élevés**, qui attirent d'autres dépôts.",
      "Empreinte bancaire individuelle (Oxfam, Carbon4 Finance) : **25 000 € chez BNP Paribas ≈ 15,03 tCO2e**, soit **9 allers-retours Paris-New York**, pour une empreinte moyenne d'un Français de **11,2 tCO2e**."
     ],
     cartes: [
      ["Pourquoi un dépôt bancaire a-t-il une empreinte carbone ?", "La banque utilise les dépôts pour prêter ou investir dans des activités qui ont un contenu carbone."],
      ["Empreinte de 25 000 € chez BNP Paribas", "≈ 15 tCO2e, soit 9 A/R Paris-New York (empreinte moyenne d'un Français : 11,2 t)."]
     ],
     qcm: [
      ["Pourquoi les dépôts bancaires induisent-ils des émissions de GES ?", ["Les banques les utilisent pour accorder des crédits à des activités émettrices", "L'impression des billets émet du CO2", "Les dépôts sont placés à la BCE", "Les dépôts sont gelés et ne servent à rien"], "Les dépôts augmentent le passif des banques qui prêtent ou achètent des actifs ; chaque euro prêté a un contenu carbone."],
      ["Selon Oxfam et Carbon4 Finance, à quoi équivalent 25 000 € déposés chez BNP Paribas ?", ["≈ 15 tCO2e, soit 9 allers-retours Paris-New York", "≈ 1,5 tCO2e, soit un aller simple Paris-Lyon", "≈ 150 tCO2e, soit 90 allers-retours Paris-New York", "≈ 0 tCO2e, l'argent dormant n'émet rien"], "15,03 tCO2e, plus que l'empreinte annuelle moyenne d'un Français (11,2 t)."],
      ["Pourquoi parle-t-on de « cercle vicieux » de la prime carbone pour les banques ?", ["Financer des activités polluantes permet d'offrir des taux élevés qui attirent d'autres dépôts", "Les banques vertes attirent plus de dépôts", "La BCE pénalise les banques polluantes", "Les dépôts réduisent les émissions"], "Les activités polluantes rapportent une prime : la banque peut mieux rémunérer les dépôts, qui financent à leur tour ces activités."]
     ]
    },
    {
     titre: "Où va l'épargne des ménages ?",
     diapos: "7-10",
     points: [
      "**Livret A** : **100 %** géré par la **Caisse des dépôts** (logement social, politique de la ville).",
      "**Livret de développement durable (LDD)** : **60 %** à la Caisse des dépôts, **40 %** pour financer des **PME durables**.",
      "Comptes courants et livrets réglementés (A, LDD, jeune, LEP) ≈ **28 %** des flux d'épargne ; **OPC** (organismes de placement collectif : dette d'entreprises et d'États) et **actions** ≈ **72 %**.",
      "Encours total ≈ **5 726,6 Mds €** (T2 2022) : 810,7 Mds en dépôts à vue et numéraire, 1 182,8 Mds en livrets, 1 659 Mds sur les marchés obligataires, 2 030,9 Mds en actions.",
      "À comparer à l'investissement nécessaire dans la transition en France : ≈ **160 Mds €/an**. Question : **comment orienter les placements vers les projets verts ?**"
     ],
     cartes: [
      ["Livret A vs LDD", "Livret A : 100 % Caisse des dépôts. LDD : 60 % Caisse des dépôts, 40 % PME durables."],
      ["Répartition des flux d'épargne des ménages", "≈ 28 % comptes et livrets réglementés, ≈ 72 % OPC et actions."]
     ],
     qcm: [
      ["Comment sont gérés les fonds du Livret A ?", ["100 % par la Caisse des dépôts (logement social)", "60 % Caisse des dépôts, 40 % PME durables", "100 % en actions cotées", "Par la BCE"], "Livret A : 100 % Caisse des dépôts. Le LDD est réparti 60 % Caisse des dépôts et 40 % PME durables."],
      ["Quelle part des flux d'épargne des ménages passe par les OPC et les actions ?", ["≈ 72 %", "≈ 28 %", "≈ 50 %", "≈ 100 %"], "≈ 72 % pour les OPC et actions, ≈ 28 % pour les comptes courants et livrets réglementés."],
      ["Quelle catégorie représente le plus gros encours d'épargne en France (T2 2022) ?", ["Les actions (≈ 2 031 Mds €)", "Les livrets réglementés (≈ 1 183 Mds €)", "Les dépôts à vue (≈ 811 Mds €)", "Le marché obligataire (≈ 1 659 Mds €)"], "Sur ≈ 5 727 Mds € : actions 2 030,9, obligataire 1 659, livrets 1 182,8, dépôts à vue et numéraire 810,7."]
     ]
    },
    {
     titre: "Fonds d'investissement",
     diapos: "11-12",
     points: [
      "Un **fonds d'investissement** collecte l'épargne de nombreux investisseurs pour la placer sur les marchés ou dans des projets réels : accès **diversifié**, **géré par des professionnels**, **risques mutualisés**.",
      "Fonctionnement : 1) **collecte**, 2) **mutualisation** dans un portefeuille commun, 3) **gestion** par une société de gestion (actions, obligations, infrastructures…), 4) **suivi et arbitrages** selon la stratégie (indice CAC 40, secteur…), 5) **rendement** réparti **au prorata** des parts.",
      "Limite : l'épargnant **ne peut pas vérifier la nature réelle** des investissements et **ne connaît pas les entreprises financées**."
     ],
     cartes: [
      ["Les 5 étapes d'un fonds d'investissement", "Collecte, mutualisation, gestion, suivi et arbitrages, rendement au prorata."],
      ["Limite d'un fonds pour l'épargnant", "Il ne connaît pas les entreprises financées : asymétrie d'information."]
     ],
     qcm: [
      ["Quelle limite d'un fonds d'investissement justifie l'existence des labels ?", ["L'épargnant ne connaît pas les entreprises financées", "Les gains ne sont pas répartis", "Le fonds ne peut pas acheter d'actions", "Les risques ne sont pas mutualisés"], "L'épargnant ne peut pas vérifier la nature réelle des investissements : c'est une asymétrie d'information que le label veut réduire."],
      ["Comment les gains d'un fonds sont-ils répartis entre les investisseurs ?", ["Au prorata de leur participation", "À parts égales entre tous", "Uniquement au gérant", "Selon la note ESG de chacun"], "Les gains ou pertes sont répartis au prorata de la participation de chacun."]
     ]
    },
    {
     titre: "Labels : histoire et panorama",
     diapos: "13-16",
     points: [
      "Les labels visent à **réduire l'asymétrie d'information** entre épargnants et gestionnaires d'actifs.",
      "Années **1990** : premiers fonds éthiques, par **exclusion** (tabac, armement, charbon). Années **2000** : montée de l'**ESG** et premiers labels.",
      "Repères : **Umweltzeichen** (Autriche, **2004**, précurseur environnemental), **LuxFLAG** (Luxembourg, **2006**), **FNG-Siegel** (Allemagne, **2015**, premier label ESG germanophone), **label ISR** (France, **2016**, **ministère de l'Économie**, fondé sur l'ESG).",
      "Panorama et porteurs : Towards Sustainability (Belgique, association), **Greenfin** (France, **ministère de la Transition écologique**), FNG-Siegel (experts), LuxFLAG ESG (bourse), Umweltzeichen (ministère), Nordic Swan (gouvernements nordiques).",
      "Croissance après l'Accord de Paris : fin 2021, **707 fonds labellisés** en gestion française (**559 Mds €**) ; en Europe **2 219 fonds** (**1 337 Mds €**). Deux labels dominent en volume : **ISR** et **Towards Sustainability**."
     ],
     cartes: [
      ["Label ISR", "France, 2016, ministère de l'Économie, fondé sur l'ESG."],
      ["Label Greenfin", "France, ministère de la Transition écologique ; le plus exigeant sur la part verte (≈ 17 %)."],
      ["Deux labels dominants en volume en Europe", "Label ISR (France) et Towards Sustainability (Belgique)."]
     ],
     qcm: [
      ["Quel est le rôle principal d'un label de fonds ?", ["Réduire l'asymétrie d'information entre épargnants et gestionnaires", "Garantir un rendement minimal", "Remplacer la notation ESG", "Exonérer le fonds d'impôts"], "L'épargnant ne voit pas les entreprises financées ; le label lui donne un signal sur la nature des investissements."],
      ["Qui a créé le label ISR, et quand ?", ["Le ministère de l'Économie, en 2016", "Le ministère de la Transition écologique, en 2015", "L'Autriche, en 2004", "La BCE, en 2022"], "Label ISR : 2016, ministère de l'Économie, basé sur l'ESG. Greenfin dépend du ministère de la Transition écologique, Umweltzeichen est autrichien (2004)."],
      ["Quels sont les deux labels dominants en volume en Europe ?", ["Label ISR et Towards Sustainability", "Greenfin et Nordic Swan", "LuxFLAG et FNG-Siegel", "Umweltzeichen et Greenfin"], "Le label ISR français et le standard belge Towards Sustainability."],
      ["Quel label est considéré comme le précurseur centré sur l'environnement ?", ["Umweltzeichen (Autriche, 2004)", "Label ISR (France, 2016)", "FNG-Siegel (Allemagne, 2015)", "Towards Sustainability (Belgique)"], "Umweltzeichen (2004) est le précurseur, avant LuxFLAG (2006) et FNG-Siegel (2015)."],
      ["Sur quelle approche reposaient les premiers fonds éthiques des années 1990 ?", ["L'exclusion (tabac, armement, charbon)", "La taxonomie verte", "La notation ESG", "La part verte alignée"], "D'abord l'exclusion ; l'intégration ESG se développe dans les années 2000, la taxonomie arrive en 2020."]
     ]
    },
    {
     titre: "Critères des labels : exclusions",
     diapos: "17-18",
     points: [
      "**Exclusions normatives** : écarter les entreprises dont les pratiques violent les **conventions internationales** (droits humains, peine de mort…). Certains labels intègrent les **garanties sociales minimales (MSS)** de la taxonomie (droits des travailleurs, conduite responsable OCDE).",
      "**Exclusions sectorielles** : activités controversées (tabac, ingénierie génétique, armes). Elles **varient beaucoup** : seul **Umweltzeichen** exclut explicitement les **OGM** ; **LuxFLAG** n'exclut **que le tabac**.",
      "Seuils fondés sur le **% du chiffre d'affaires** lié à l'activité exclue, typiquement **entre 0 % et 10 %**.",
      "Énergies fossiles : critères très différents selon les labels et les combustibles. **Avant mars 2024, le label ISR n'excluait pas les fossiles.**"
     ],
     cartes: [
      ["Exclusion normative vs sectorielle", "Normative : violation de conventions internationales. Sectorielle : activités controversées (tabac, armes, OGM…)."],
      ["Seuils d'exclusion sectorielle", "En % du chiffre d'affaires, typiquement entre 0 % et 10 %."]
     ],
     qcm: [
      ["Quel label est le seul à exclure explicitement les OGM ?", ["Umweltzeichen", "Label ISR", "LuxFLAG", "Towards Sustainability"], "Umweltzeichen exclut les OGM ; LuxFLAG n'exclut que le tabac. Les exclusions varient beaucoup selon les labels."],
      ["Jusqu'à quand le label ISR n'intégrait-il pas d'exclusion des énergies fossiles ?", ["Mars 2024", "2016", "2021", "Il les a toujours exclues"], "La réforme de 2024 introduit l'exclusion de l'exploration et de l'extraction de charbon et de fossiles non conventionnels (seuil 5 % du CA)."],
      ["Écarter une entreprise qui viole les droits humains relève de quel type d'exclusion ?", ["Normative", "Sectorielle", "Best in class", "Taxonomique"], "Exclusion normative : pratiques contraires aux conventions internationales. L'exclusion sectorielle vise des activités (tabac, armes)."],
      ["Sur quoi reposent les seuils des exclusions sectorielles ?", ["La part du chiffre d'affaires liée à l'activité exclue", "Le nombre de salariés", "La note ESG globale", "Le pays du siège social"], "Typiquement entre 0 % et 10 % du chiffre d'affaires attribuable à l'activité exclue."]
     ]
    },
    {
     titre: "Taxonomie verte européenne",
     diapos: "19-21",
     points: [
      "Au-delà des exclusions, les labels évaluent le **caractère vert** via l'**ESG** et la **taxonomie**. Label ISR : « **amélioration significative de la note ESG moyenne** du portefeuille par rapport à l'univers initial ».",
      "**Règlement (UE) 2020/852 du 18 juin 2020** : classification des activités économiques **écologiquement durables** (**242 activités, 16 secteurs**).",
      "**Six objectifs** : 1) atténuation, 2) adaptation, 3) ressources aquatiques et marines, 4) économie circulaire, 5) prévention et contrôle de la pollution, 6) biodiversité et écosystèmes.",
      "Une activité est durable si elle : **contribue substantiellement à au moins un objectif**, **ne nuit pas significativement aux autres (DNSH)**, respecte des **garanties sociales minimales** et les **critères techniques de sélection**.",
      "Exemples : agriculture (cultures pérennes, zones humides), foresterie (boisement, gestion durable), énergie (solaire, éolien, hydroélectricité), industrie (batteries, hydrogène), transport (ferroviaire)."
     ],
     cartes: [
      ["Règlement taxonomie", "Règlement (UE) 2020/852 du 18 juin 2020 : 242 activités dans 16 secteurs."],
      ["Les 6 objectifs de la taxonomie", "Atténuation, adaptation, eau et mer, économie circulaire, pollution, biodiversité."],
      ["Les 4 conditions pour être « durable » (taxonomie)", "Contribution substantielle à 1 objectif, DNSH, garanties sociales minimales, critères techniques."]
     ],
     qcm: [
      ["Combien d'objectifs environnementaux compte la taxonomie verte européenne ?", ["Six", "Trois", "Dix-sept", "Quatre"], "Atténuation, adaptation, eau et ressources marines, économie circulaire, pollution, biodiversité. Dix-sept, ce sont les ODD de l'ONU."],
      ["Que signifie DNSH dans la taxonomie ?", ["Ne pas nuire significativement aux autres objectifs", "Décarboner tous les secteurs d'ici 2050", "Divulguer les scopes 1, 2 et 3", "Dépasser le seuil de 5 % du CA"], "Do No Significant Harm : une activité durable contribue à au moins un objectif sans nuire significativement aux autres."],
      ["Quel règlement établit la taxonomie verte européenne ?", ["Le règlement 2020/852 du 18 juin 2020", "Le règlement SFDR de 2019", "La directive CSRD de 2023", "La directive NFRD de 2014"], "Règlement 2020/852 : 242 activités dans 16 secteurs. SFDR, CSRD et NFRD portent sur la transparence."],
      ["Laquelle de ces conditions n'est PAS requise pour qu'une activité soit durable au sens de la taxonomie ?", ["Avoir une note ESG supérieure à la moyenne du secteur", "Contribuer substantiellement à au moins un objectif", "Ne pas nuire significativement aux autres objectifs", "Respecter des garanties sociales minimales"], "La taxonomie ne repose pas sur la note ESG, mais sur la contribution, le DNSH, les garanties sociales et des critères techniques."],
      ["Quel critère « vert » le label ISR exige-t-il pour un portefeuille ?", ["Une amélioration significative de la note ESG moyenne par rapport à l'univers initial", "100 % d'activités alignées sur la taxonomie", "Aucune entreprise du CAC 40", "Le classement en article 9 SFDR"], "Le label ISR repose sur l'ESG : le portefeuille doit faire nettement mieux que son univers d'investissement."]
     ]
    },
    {
     titre: "Part verte d'un fonds",
     diapos: "22",
     points: [
      "Objectif : mesurer la **part d'activités alignées sur la taxonomie** au niveau du portefeuille.",
      "**% aligné = Σ poidsᵢ × (CA vertᵢ + CapEx vertᵢ + OpEx vertᵢ) / CAᵢ**, avec poidsᵢ la part de l'entreprise i dans le portefeuille.",
      "**CA aligné** = activités durables **actuelles** ; **CapEx (dépenses d'investissement) alignées** = capacité **future** à augmenter la part verte ; **OpEx (dépenses opérationnelles) alignées** = durabilité de l'**amont**.",
      "Résultats (Novethic 2025) : ≈ **17 % pour Greenfin**, ≈ **7 à 8 %** pour le label ISR et Towards Sustainability."
     ],
     cartes: [
      ["Part verte d'un fonds", "Moyenne pondérée de (CA + CapEx + OpEx alignés taxonomie) / CA de chaque entreprise."],
      ["Que mesurent les CapEx alignées ?", "La capacité future de l'entreprise à augmenter sa part verte."]
     ],
     qcm: [
      ["Quel label affiche la part verte (alignée taxonomie) la plus élevée ?", ["Greenfin (≈ 17 %)", "Label ISR (≈ 17 %)", "Towards Sustainability (≈ 17 %)", "Aucun ne dépasse 1 %"], "Greenfin ≈ 17 % contre ≈ 7 à 8 % pour ISR et Towards Sustainability (Novethic 2025)."],
      ["Dans le calcul de la part verte, que reflètent les CapEx (dépenses d'investissement) alignées ?", ["La capacité future à augmenter la part verte", "Les activités durables actuelles", "La durabilité de l'amont", "La note ESG de l'entreprise"], "CA aligné = activités actuelles ; CapEx = capacité future ; OpEx = durabilité de l'amont."],
      ["Un fonds contient deux entreprises à 50 % chacune : A a 20 % d'activités alignées, B 0 %. Quelle est la part verte du fonds ?", ["10 %", "20 %", "0 %", "40 %"], "0,5 × 20 % + 0,5 × 0 % = 10 %. C'est une moyenne pondérée par le poids de chaque entreprise dans le portefeuille."]
     ]
    },
    {
     titre: "Les fonds labellisés sont-ils plus verts ?",
     diapos: "25-28",
     points: [
      "**Bui Quang et Nefzi (2023, Banque de France)** : intensité carbone des fonds ISR **-21 % (scope 1)** et **-14 % (scopes 1 + 2)** par rapport aux fonds non labellisés.",
      "Mais en tirant **au hasard** un fonds ISR et un fonds non labellisé, il y a **47 % de risque** que le fonds ISR soit **moins vert** : forte dispersion.",
      "**EPSOR (2024)** : **88 %** des fonds ISR financent au moins une entreprise fossile ; **6,63 %** de leurs actifs exposés aux fossiles en 2023 (**en hausse** par rapport à 2021) ; **TotalEnergies 5e** entreprise la plus financée.",
      "TotalEnergies est présente dans **24,1 %** des fonds ISR (poids moyen **4 %**) ; fin 2023, les 320 fonds ISR étudiés détiennent **0,94 %** de ses actions. **LVMH** est dans le top 10 de **31,6 %** des fonds ISR.",
      "**Réforme du label ISR (2024)** : **exclusion des 30 %** d'entreprises les moins bien notées de l'univers (sélectivité ESG accrue) ; exclusion des entreprises qui explorent ou extraient du **charbon** ou des **fossiles non conventionnels**, seuil maximal **5 % du CA**."
     ],
     cartes: [
      ["Fonds ISR vs non labellisés (Bui Quang et Nefzi, 2023)", "Intensité carbone -21 % (scope 1), mais 47 % de risque qu'un fonds ISR tiré au hasard soit moins vert."],
      ["EPSOR (2024) sur les fonds ISR", "88 % financent au moins une entreprise fossile ; TotalEnergies 5e entreprise la plus financée."],
      ["Réforme du label ISR (2024)", "Exclusion des 30 % les moins bien notés ; charbon et fossiles non conventionnels exclus au-delà de 5 % du CA."]
     ],
     qcm: [
      ["Selon Bui Quang et Nefzi (2023), quelle est la probabilité qu'un fonds ISR tiré au hasard soit moins vert qu'un fonds non labellisé ?", ["47 %", "5 %", "21 %", "88 %"], "47 %, alors que l'intensité carbone moyenne des fonds ISR est inférieure de 21 % (scope 1)."],
      ["Selon EPSOR (2024), quelle part des fonds ISR finance au moins une entreprise fossile ?", ["88 %", "47 %", "24 %", "6,6 %"], "88 %. Par ailleurs 6,63 % de leurs actifs sont exposés aux fossiles et TotalEnergies figure dans 24,1 % des fonds ISR."],
      ["Que prévoit la réforme du label ISR de 2024 en matière de sélectivité ?", ["Exclure les 30 % d'entreprises les moins bien notées", "Exclure les 5 % les moins bien notées", "N'investir que dans des activités de la taxonomie", "Imposer l'article 9 SFDR"], "Exclusion systématique des 30 % d'entreprises les moins bien notées de l'univers. Le seuil de 5 % concerne le CA lié aux fossiles."],
      ["De combien l'intensité carbone (scope 1) des fonds ISR est-elle inférieure à celle des fonds non labellisés ?", ["-21 %", "-47 %", "-88 %", "-2 %"], "-21 % en scope 1 et -14 % en scopes 1 + 2 (Bui Quang et Nefzi, 2023)."],
      ["Quelle est la place de TotalEnergies parmi les entreprises les plus financées par les fonds ISR (EPSOR 2024) ?", ["5e", "1re", "10e", "Absente du classement"], "5e entreprise la plus financée, présente dans 24,1 % des fonds ISR avec un poids moyen de 4 %."]
     ]
    },
    {
     titre: "Réglementation européenne : SFDR, NFRD, CSRD",
     diapos: "29-31, 42",
     points: [
      "**SFDR** (Sustainable Finance Disclosure Regulation, adoptée en 2019, appliquée en **2021**) : obligations pour les **acteurs financiers**, trois catégories de fonds. **Article 6** : aucune démarche ESG intégrée ; **article 8** : prise en compte explicite de critères ESG ; **article 9** : ESG + **objectif d'investissement durable**.",
      "La classification SFDR permet de **discriminer l'exigence des labels** (part de fonds article 8 ou 9 selon le label). Top 25 du classement d'impact EPSOR/Morningstar : **13 fonds article 9**.",
      "**NFRD** (2014) : reporting extra-financier pour les **grandes entreprises (> 500 salariés)**.",
      "**CSRD** (Corporate Sustainability Reporting Directive, adoptée en 2023, appliquée en **2024**) : **étend le champ** et introduit des **normes standardisées (ESRS)** ; publication annuelle d'indicateurs obligatoires (GES, biodiversité, droits humains).",
      "Contenu : **environnement** (scopes 1, 2, 3, énergie, biodiversité), **social** (diversité, conditions de travail, droits humains), **gouvernance** (structure, éthique, anticorruption, risques ESG). But : **transparence et comparabilité**."
     ],
     cartes: [
      ["SFDR : articles 6, 8 et 9", "6 : pas d'ESG. 8 : critères ESG pris en compte. 9 : objectif d'investissement durable."],
      ["NFRD vs CSRD", "NFRD (2014) : grandes entreprises > 500 salariés. CSRD (2023/2024) : champ élargi, normes ESRS."],
      ["Qui est visé par SFDR ?", "Les acteurs financiers (fonds), pas les entreprises en général."]
     ],
     qcm: [
      ["Dans SFDR, quel article correspond à un fonds ayant un objectif d'investissement durable ?", ["Article 9", "Article 8", "Article 6", "Article 4"], "Article 6 : pas de démarche ESG ; article 8 : prise en compte de critères ESG ; article 9 : objectif d'investissement durable."],
      ["Un fonds qui prend en compte des critères ESG sans objectif d'investissement durable relève de quel article SFDR ?", ["Article 8", "Article 9", "Article 6", "Article 2"], "Article 8 : critères ESG explicites. L'article 9 exige en plus un objectif d'investissement durable."],
      ["Que fait la CSRD par rapport à la NFRD ?", ["Elle étend le champ et impose des normes standardisées (ESRS)", "Elle supprime le reporting extra-financier", "Elle ne vise que les acteurs financiers", "Elle classe les fonds en articles 6, 8, 9"], "La NFRD (2014) visait les grandes entreprises de plus de 500 salariés ; la CSRD élargit et standardise. SFDR vise les acteurs financiers."],
      ["À qui s'adressent principalement les obligations de SFDR ?", ["Aux acteurs financiers", "À toutes les PME", "Aux ménages", "Aux États membres"], "SFDR impose une divulgation extra-financière comparable entre acteurs financiers ; NFRD et CSRD visent les entreprises."],
      ["Dans le top 25 des fonds les plus durables (score d'impact EPSOR/Morningstar), combien sont classés article 9 ?", ["13", "25", "3", "0"], "13 sur 25 : la classification SFDR permet de discriminer l'exigence entre les fonds et les labels."]
     ]
    },
    {
     titre: "Rendement et ralentissement des fonds durables",
     diapos: "33-36",
     points: [
      "Morgan Stanley (≈ 99 000 fonds, 2024) : rendement médian **article 9 : -0,3 %**, **article 8 : +0,2 %**.",
      "En 2024, rendement médian de **0,8 %** pour les fonds durables contre **1,5 %** pour les fonds traditionnels (Morgan Stanley, 2025). Flux nets en baisse entre 2023 et 2024.",
      "Facteurs **conjoncturels** : **hausse des taux d'intérêt** (coût du capital élevé pour les renouvelables et infrastructures très capitalistiques), sous-performance, incertitudes économiques et politiques.",
      "Facteurs **structurels** : incertitudes réglementaires (Europe, États-Unis) ; en 2024, **213 fonds ont changé de nom**, dont **115 ont retiré les termes ESG** (Morningstar, 2025) ⇒ confusion et perte de confiance."
     ],
     cartes: [
      ["Rendement médian 2024 : fonds durables vs traditionnels", "0,8 % contre 1,5 % (Morgan Stanley)."],
      ["Pourquoi la hausse des taux pénalise-t-elle les fonds durables ?", "Elle renchérit le capital pour des projets très capitalistiques (renouvelables, infrastructures)."]
     ],
     qcm: [
      ["En 2024, quel était le rendement médian des fonds durables comparé aux fonds traditionnels ?", ["0,8 % contre 1,5 %", "1,5 % contre 0,8 %", "8 % contre 5 %", "Identique"], "Les fonds durables ont sous-performé en 2024, notamment à cause de la hausse des taux qui pénalise les projets très capitalistiques."],
      ["Pourquoi la hausse des taux d'intérêt pèse-t-elle particulièrement sur les fonds durables ?", ["Elle renchérit le coût du capital des projets très capitalistiques comme les renouvelables", "Elle interdit les obligations vertes", "Elle augmente la prime verte", "Elle supprime les labels"], "C'est un facteur conjoncturel : les renouvelables et infrastructures demandent de gros investissements initiaux."],
      ["Combien de fonds ont retiré les termes ESG de leur nom en 2024 (Morningstar) ?", ["115 sur 213 renommés", "213 sur 115 renommés", "47 sur 88", "13 sur 25"], "213 fonds ont changé de nom, dont 115 ont supprimé les termes liés à l'ESG : facteur structurel qui crée de la confusion."],
      ["Laquelle est un facteur structurel du ralentissement des fonds durables ?", ["Les incertitudes réglementaires et les changements de nom des fonds", "La hausse des taux d'intérêt", "La sous-performance de 2024", "L'attentisme face à la conjoncture"], "Les trois autres sont conjoncturels. Structurel : environnement politique et réglementaire moins favorable."]
     ]
    },
    {
     titre: "RSE et théorie du signal",
     diapos: "38-39",
     points: [
      "**RSE** : intégration **volontaire** des enjeux environnementaux, sociaux et de gouvernance dans les activités et la stratégie de l'entreprise, avec objectifs, actions et **rapport**.",
      "Trois piliers : **environnement** (émissions, ressources, économie circulaire), **social** (conditions de travail, diversité, droits humains, ancrage local), **gouvernance** (éthique, transparence, structure du pouvoir, prévention des risques).",
      "**Théorie du signal** : un engagement **coûteux ou difficile à imiter** (investissements, certification, reporting indépendant) est **crédible** ; il **différencie** l'entreprise, facilite l'accès au financement durable et **réduit l'asymétrie d'information** (investisseurs, clients, salariés).",
      "**Bénabou et Tirole (2010)** : **hétérogénéité des préférences** ; les individus ont des valeurs différentes, et la RSE permet de porter un message éthique pour **capter** ces individus."
     ],
     cartes: [
      ["RSE", "Intégration volontaire des enjeux E, S et G dans la stratégie de l'entreprise, avec un rapport."],
      ["Théorie du signal appliquée à la RSE", "Un engagement coûteux ou difficile à imiter est crédible et réduit l'asymétrie d'information."],
      ["Bénabou et Tirole (2010)", "Hétérogénéité des préférences : la RSE capte des individus aux valeurs différentes."]
     ],
     qcm: [
      ["Selon la théorie du signal, qu'est-ce qui rend un engagement RSE crédible ?", ["Qu'il soit coûteux ou difficile à imiter", "Qu'il soit publié sur les réseaux sociaux", "Qu'il soit gratuit", "Qu'il soit identique à celui des concurrents"], "Un signal coûteux (investissements, certification, reporting indépendant) distingue les entreprises réellement engagées."],
      ["Quel concept Bénabou et Tirole (2010) mobilisent-ils pour expliquer la RSE ?", ["L'hétérogénéité des préférences", "La double matérialité", "La neutralité de marché", "Le passager clandestin"], "Les individus ont des valeurs différentes ; la RSE permet de porter un message éthique pour les capter."],
      ["La RSE est-elle obligatoire par définition ?", ["Non, c'est une intégration volontaire des enjeux ESG", "Oui, imposée par la taxonomie", "Oui, imposée par l'article 127 TFUE", "Non, elle est interdite aux PME"], "La RSE est volontaire ; c'est le reporting extra-financier (NFRD, CSRD) qui est obligatoire pour certaines entreprises."]
     ]
    },
    {
     titre: "Greenwashing",
     diapos: "40-41",
     points: [
      "**Divulgation sélective** : publier uniquement les informations positives et omettre volontairement les indicateurs défavorables ⇒ image biaisée.",
      "**Manipulation expressive** : narratifs stratégiques, **divulgation symbolique** (descriptions qualitatives, déclarations) plutôt que **substantielle** (chiffres, études de cas vérifiables).",
      "**Li et al. (2024)** : le greenwashing **augmente les rendements boursiers à court terme** (confiance, manque de compréhension des investisseurs) mais les **diminue à long terme** (perte de confiance).",
      "Exemple **TotalEnergies** (rapport 2025) : divulgation sélective (scope 3 déclaré de **455 MtCO2** en 2023 contre ≈ **1 600 Mt** selon Greenpeace avec le GHG Protocol) ; manipulation expressive (raison d'être « plus abordable, plus disponible et plus durable », discours sur le « rôle positif du gaz » pour justifier d'en accroître la part d'ici 2030)."
     ],
     cartes: [
      ["Divulgation sélective", "Ne publier que les bons indicateurs et omettre les mauvais."],
      ["Manipulation expressive", "Récits et divulgation symbolique (qualitative) au lieu de substantielle (chiffrée, vérifiable)."],
      ["Effet du greenwashing sur les rendements (Li et al., 2024)", "Hausse à court terme, baisse à long terme."]
     ],
     qcm: [
      ["Publier uniquement ses bons indicateurs environnementaux, c'est…", ["de la divulgation sélective", "de la manipulation expressive", "de la divulgation substantielle", "de la double matérialité"], "La divulgation sélective omet les indicateurs défavorables ; la manipulation expressive joue sur les récits et la divulgation symbolique."],
      ["Selon Li et al. (2024), quel est l'effet du greenwashing sur les rendements boursiers ?", ["Hausse à court terme, baisse à long terme", "Baisse à court terme, hausse à long terme", "Aucun effet", "Hausse permanente"], "Les investisseurs font d'abord confiance, puis la perte de confiance pèse sur les rendements à long terme."],
      ["Le discours de TotalEnergies sur le « rôle positif du gaz dans la transition » illustre…", ["la manipulation expressive", "la divulgation sélective", "la divulgation substantielle", "l'additionnalité"], "Un narratif qui atténue l'impact du GNL. L'écart sur le scope 3 (455 Mt déclarées vs ≈ 1 600 Mt) illustre plutôt la divulgation sélective."],
      ["Laquelle est une divulgation « substantielle » plutôt que « symbolique » ?", ["Des données chiffrées et des études de cas vérifiables", "Un slogan sur la raison d'être", "Une déclaration d'intention", "Une description qualitative de ses valeurs"], "La divulgation substantielle est quantitative et vérifiable ; la symbolique reste qualitative et déclarative."]
     ]
    },
    {
     titre: "Notation ESG : principes et construction",
     diapos: "43-49",
     points: [
      "Besoin d'évaluation externe : multiplication des engagements RSE, **hétérogénéité des rapports**, absence d'indicateurs standardisés ⇒ besoin de comparabilité et de **contrôle indépendant**.",
      "Les **agences de notation ESG** collectent, vérifient et analysent les données extra-financières, produisent des scores et influencent l'accès au financement durable et l'intégration dans les indices responsables. Marché très **concentré**.",
      "Objectif : informer sur l'**exposition et la gestion des risques ESG**, en intégrant la **double matérialité**. La note **ne mesure pas à quel point l'entreprise est verte**, mais sa **résilience** face aux risques extra-financiers. Elle combine **niveau absolu** et **tendance**.",
      "Structure : **indicateurs → sous-catégories → piliers E, S, G → score global = wE·E + wS·S + wG·G** (exemple typique **40 / 30 / 30**). Les poids reflètent l'importance des risques pour le secteur.",
      "Critères : **E** (déchets, GES, pollutions, ressources, biodiversité), **S** (droit du travail, diversité, santé et sécurité), **G** (corruption, transparence financière, rémunération des dirigeants, contrôle et audit).",
      "Données : documents de l'entreprise (politiques, rapports RSE), **sources externes** (médias, régulateurs, ONG), **certifications** (**ISO 14001**, ISO 26000, FSC : effet positif), **audits tiers**."
     ],
     cartes: [
      ["Que mesure une note ESG ?", "La gestion des risques extra-financiers (résilience), pas à quel point l'entreprise est verte."],
      ["Formule du score ESG global", "wE·E + wS·S + wG·G (exemple : 40 % / 30 % / 30 %)."],
      ["ISO 14001", "Norme de management environnemental, qui améliore la note ESG."]
     ],
     qcm: [
      ["Que mesure une note ESG ?", ["La capacité de l'entreprise à gérer ses risques extra-financiers", "À quel point l'entreprise est verte", "Uniquement ses émissions de CO2", "Sa rentabilité boursière"], "Elle évalue la résilience face aux risques ESG, pas le caractère vert. D'où des pétrolières bien notées en logique best in class."],
      ["Avec E = 60, S = 50, G = 70 et des poids 40 / 30 / 30, quelle est la note ESG globale ?", ["60", "50", "70", "180"], "0,4 × 60 + 0,3 × 50 + 0,3 × 70 = 24 + 15 + 21 = 60."],
      ["Avec E = 80, S = 40, G = 40 et des poids 40 / 30 / 30, quelle est la note ESG globale ?", ["56", "53,3", "80", "40"], "0,4 × 80 + 0,3 × 40 + 0,3 × 40 = 32 + 12 + 12 = 56. La moyenne simple (53,3) ignore les pondérations."],
      ["Laquelle de ces sources n'est PAS citée comme donnée mobilisée par les agences ESG ?", ["Le cours de bourse quotidien", "Les rapports RSE de l'entreprise", "Les articles de presse et rapports d'ONG", "Les certifications ISO 14001"], "Données de l'entreprise, sources externes (médias, ONG, régulateurs), certifications et audits tiers."],
      ["La lutte contre la corruption relève de quel pilier ESG ?", ["Gouvernance", "Social", "Environnement", "Aucun"], "G : corruption et conflits d'intérêts, transparence financière, rémunération des dirigeants, contrôle et audit."]
     ]
    },
    {
     titre: "Notation ESG en pratique",
     diapos: "51-53",
     points: [
      "**LSEG** : pondération homogène entre et au sein des thèmes. **TotalEnergies 6e sur 414** pétrolières et gazières, **Exxon 94e**.",
      "**Morningstar Sustainalytics** : score de **risque inversé** (plus il est élevé, **moins** l'entreprise est durable) ; poids important (**62 %**) des risques environnementaux dans la note de Total.",
      "Indicateur qualitatif de **controverses** : ex. Total et l'**oléoduc d'Afrique de l'Est** (Ouganda, Tanzanie), **118 000 personnes déplacées** selon Greenpeace.",
      "Logique **best in class** : comparaison **au sein d'un secteur**, même très polluant. Une pétrolière peut donc être bien notée."
     ],
     cartes: [
      ["Score Sustainalytics", "Score de risque inversé : plus il est élevé, moins l'entreprise est durable."],
      ["Logique best in class", "Comparer une entreprise aux autres de son secteur : une pétrolière peut être bien notée."]
     ],
     qcm: [
      ["Chez Sustainalytics, que signifie un score de risque ESG élevé ?", ["L'entreprise est moins durable", "L'entreprise est plus durable", "L'entreprise a peu de controverses", "L'entreprise est exclue du marché"], "Le score est inversé : plus il est élevé, plus le risque est grand et moins l'entreprise est durable."],
      ["Que signifie la logique best in class ?", ["Comparer une entreprise aux autres de son secteur", "N'investir que dans les meilleures entreprises mondiales", "Exclure les secteurs polluants", "Noter uniquement la gouvernance"], "C'est pourquoi TotalEnergies peut être bien classée parmi les pétrolières (6e sur 414 chez LSEG)."],
      ["Quel exemple de controverse est cité pour TotalEnergies ?", ["L'oléoduc d'Afrique de l'Est (118 000 personnes déplacées)", "L'aéroport de Hong Kong", "Les quotas laitiers irlandais", "Les bornes de recharge américaines"], "Incident pour les communautés locales en Ouganda et en Tanzanie, pris en compte dans l'indicateur de controverses."]
     ]
    },
    {
     titre: "Divergence des notations ESG",
     diapos: "54-60",
     points: [
      "**Berg, Kölbel et Rigobon (2022), « Aggregate confusion »** : fortes divergences entre agences pour une même entreprise (corrélation Sustainalytics–S&P ≈ **64,5 %**).",
      "Trois sources d'écart : **mesure 56 %** (indicateurs différents pour un même attribut), **périmètre 38 %** (sous-catégories différentes), **pondération 6 %** (mêmes indicateurs, poids différents).",
      "Limites des notes ESG : **forte hétérogénéité** ; **manque de lisibilité** pour les entreprises (contrairement au **Nutri-Score**, dont la méthode est publique) ; **faible incitation** à s'améliorer (impossible de simuler l'effet d'une stratégie) ; **problème d'agrégation** (note globale ou par pilier ?)."
     ],
     cartes: [
      ["Aggregate confusion (Berg et al., 2022) : sources de divergence", "Mesure 56 %, périmètre 38 %, pondération 6 %."],
      ["Pourquoi comparer la note ESG au Nutri-Score ?", "Le Nutri-Score a une méthode publique qui permet de s'améliorer ; pas la note ESG."]
     ],
     qcm: [
      ["Selon Berg et al. (2022), quelle est la principale source de divergence entre agences de notation ESG ?", ["La mesure (56 %)", "Le périmètre (38 %)", "La pondération (6 %)", "Les conflits d'intérêts"], "Divergence de mesure 56 %, de périmètre 38 %, de pondération seulement 6 %."],
      ["Deux agences notent le même attribut (ex. émissions) avec des indicateurs différents. Quel type de divergence est-ce ?", ["Divergence de mesure", "Divergence de périmètre", "Divergence de pondération", "Divergence de matérialité"], "Mesure : indicateurs différents pour un même attribut. Périmètre : sous-catégories différentes. Pondération : poids différents."],
      ["Pourquoi le cours oppose-t-il la note ESG au Nutri-Score ?", ["Le Nutri-Score a une méthode publique qui permet aux entreprises de s'améliorer", "Le Nutri-Score est plus ancien", "La note ESG ne concerne que l'alimentation", "Le Nutri-Score est calculé par la BCE"], "Les entreprises comprennent mal les leviers de leur note ESG et ne peuvent pas simuler l'effet de nouvelles stratégies."],
      ["Quelle corrélation Berg et al. trouvent-ils entre les notes de Sustainalytics et de S&P ?", ["≈ 64,5 %", "≈ 99 %", "≈ 6 %", "Négative"], "Une corrélation modérée : deux agences peuvent juger très différemment une même entreprise."]
     ]
    },
    {
     titre: "Focus biodiversité",
     diapos: "61-67",
     points: [
      "Les données de biodiversité sont **insuffisamment reportées** par les entreprises (ex. rapport de Total). Double matérialité entreprise ↔ nature (Trucost).",
      "**MSCI Biodiversity & Land** : 1) niveau d'**exposition** (selon les segments d'activité et la **localisation** des opérations ; score élevé = forte probabilité que la perte de biodiversité devienne un risque financier), 2) niveau de **gestion** (stratégies, politiques, objectifs ; bonne gestion = meilleur score).",
      "Score biodiversité moyen 2013-2020 (Xin et al., 2023) : **exploration et production pétrole/gaz 3,34** (forte exposition), industrie routière et ferroviaire **8,78**.",
      "**Trucost (S&P, 2025)** : importance écologique d'un site via l'**Ecosystem Contribution Index** et la **rareté et l'endémisme** des espèces. **Ecosystem Significance Footprint = surface occupée (ha) × Ecosystem Significance Index** (entre 0 et 1).",
      "**Xin et al. (2023)** : **pas d'impact significatif** des scores biodiversité MSCI sur la performance économique ni sur les rendements boursiers. Raisons : lien faible avec les fondamentaux, notes ignorées par les investisseurs institutionnels et analystes, métriques jugées approximatives."
     ],
     cartes: [
      ["Ecosystem Significance Footprint (Trucost)", "Surface occupée (ha) × Ecosystem Significance Index (0 à 1)."],
      ["Les 2 volets du score biodiversité MSCI", "Exposition (localisation, activités) et gestion du risque (politiques, objectifs)."],
      ["Xin et al. (2023)", "Pas d'effet significatif des scores biodiversité sur la performance ni sur les rendements."]
     ],
     qcm: [
      ["Comment Trucost calcule-t-il l'Ecosystem Significance Footprint ?", ["Surface occupée × Ecosystem Significance Index", "Émissions scope 3 × prix du carbone", "Nombre d'espèces / chiffre d'affaires", "Note E × 40 %"], "Footprint = Land use (ha) × indice (0 à 1) : plus l'écosystème est important, plus l'empreinte est élevée."],
      ["Un site de 200 ha a un Ecosystem Significance Index de 0,5. Quelle est son empreinte ?", ["100", "200", "400", "0,0025"], "200 × 0,5 = 100. Un site de même surface dans un écosystème plus important (indice proche de 1) aurait une empreinte plus élevée."],
      ["Selon Xin et al. (2023), les scores biodiversité MSCI ont-ils un effet sur les rendements boursiers ?", ["Non, pas d'effet significatif", "Oui, +2 % par an", "Oui, -5 % par an", "Seulement pour les pétrolières"], "Pas d'impact significatif : lien faible avec les fondamentaux, notes ignorées par les investisseurs et métriques approximatives."],
      ["Quelle donnée MSCI utilise-t-il principalement pour mesurer l'exposition au risque biodiversité ?", ["La localisation des activités", "Le chiffre d'affaires", "Le nombre de salariés", "La note de crédit"], "L'exposition dépend des segments d'activité et de la localisation des opérations (zones à enjeux). La gestion repose sur les stratégies et politiques."],
      ["Quel secteur a le score biodiversité MSCI moyen le plus faible selon Xin et al. (2023) ?", ["Exploration et production pétrole/gaz (3,34)", "Industrie routière et ferroviaire (8,78)", "Banques", "Logiciels"], "3,34 pour le pétrole et le gaz, en raison d'une forte exposition, contre 8,78 pour le routier et le ferroviaire."]
     ]
    },
    {
     titre: "Conclusion de la partie 3",
     diapos: "69",
     points: [
      "Les entreprises ne sont pas intrinsèquement altruistes : elles peuvent adopter des **comportements stratégiques** (lobbying, greenwashing) pour influencer l'opinion, les consommateurs et les investisseurs.",
      "RSE et labels sont des **leviers de différenciation et de communication**.",
      "Face au greenwashing, **agences de notation et régulateurs** encadrent et harmonisent le secteur. Labels et réglementation visent des engagements **ambitieux, mesurables et vérifiables**.",
      "Secteur **jeune**, régulièrement réformé. Conseil : tester ce que sa banque fait de son argent (change-de-banque.org)."
     ],
     cartes: [
      ["Ce que doivent garantir labels et réglementation", "Des engagements ambitieux, mesurables et vérifiables."]
     ],
     qcm: [
      ["Selon la conclusion, quel est le rôle des agences de notation et des régulateurs ?", ["Encadrer et harmoniser le secteur face au greenwashing", "Remplacer la RSE", "Fixer le prix du carbone", "Garantir le rendement des fonds"], "Ils interviennent pour que les engagements soient ambitieux, mesurables et vérifiables."],
      ["Pourquoi le cours affirme-t-il que les entreprises ne sont pas intrinsèquement altruistes ?", ["Elles peuvent adopter des comportements stratégiques comme le lobbying ou le greenwashing", "Elles refusent toute RSE", "Elles ne publient aucun rapport", "Elles sont toutes notées article 6"], "RSE et labels servent aussi de leviers de différenciation et de communication."]
     ]
    }
   ]
  }
 ]
});

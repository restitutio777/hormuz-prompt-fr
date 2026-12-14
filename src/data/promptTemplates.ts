export interface SituationItem {
  id: string;
  label: string;
  promptText: string;
}

export interface SituationCategory {
  id: string;
  label: string;
  items: SituationItem[];
}

export const situationCategories: SituationCategory[] = [
  {
    id: 'mobilite',
    label: 'Mobilité',
    items: [
      { id: 'diesel', label: 'Véhicule diesel', promptText: 'Je roule au diesel' },
      { id: 'essence', label: 'Véhicule essence', promptText: 'Je roule à l\'essence' },
      { id: 'pendulaire', label: 'Navette quotidienne', promptText: 'Je fais la navette en voiture tous les jours pour le travail' },
      { id: 'rural', label: 'Zone rurale', promptText: 'J\'habite en zone rurale et dépends entièrement de la voiture' },
      { id: 'avion_prevu', label: 'Vol prévu', promptText: 'J\'ai un voyage en avion prévu dans les prochaines semaines' },
    ],
  },
  {
    id: 'logement_energie',
    label: 'Logement & Énergie',
    items: [
      { id: 'chauffage_gaz', label: 'Chauffage gaz ou fioul', promptText: 'Je me chauffe au gaz ou au fioul' },
      { id: 'gaz_variable', label: 'Contrat gaz variable', promptText: 'Mon contrat de gaz est à tarif variable (non garanti)' },
      { id: 'cuisine_elec', label: 'Cuisine électrique', promptText: 'Je cuisine exclusivement à l\'électricité (pas de gaz)' },
      { id: 'potager', label: 'Potager', promptText: 'J\'ai un potager pour l\'autoproduction' },
      { id: 'locataire', label: 'Locataire', promptText: 'Je suis locataire, sans cave ni jardin' },
      { id: 'stock_alimentaire', label: 'Aucun stock alimentaire', promptText: 'Je n\'ai aucun stock alimentaire d\'avance (pas de cave, pas de réserves)' },
    ],
  },
  {
    id: 'famille_sante',
    label: 'Famille & Santé',
    items: [
      { id: 'enfants', label: 'Jeunes enfants', promptText: 'J\'ai de jeunes enfants au foyer' },
      { id: 'medicaments', label: 'Médicaments réguliers', promptText: 'Moi ou mes proches dépendons de médicaments réguliers' },
      { id: 'aines', label: 'Proches âgés', promptText: 'Je m\'occupe de proches âgés ou malades' },
      { id: 'animaux', label: 'Animaux de compagnie', promptText: 'J\'ai des animaux de compagnie à nourrir' },
    ],
  },
  {
    id: 'travail_finances',
    label: 'Travail & Finances',
    items: [
      { id: 'independant', label: 'Indépendant / TPE', promptText: 'Je suis indépendant ou j\'ai une petite entreprise' },
      { id: 'salarie', label: 'Salarié', promptText: 'Je suis salarié' },
      { id: 'agriculteur', label: 'Agriculteur / Éleveur', promptText: 'Je suis agriculteur ou éleveur et dépends d\'engrais ou d\'alimentation animale importés' },
      { id: 'credit', label: 'Crédit en cours', promptText: 'J\'ai un crédit en cours ou je prévois un achat immobilier' },
      { id: 'bourse', label: 'Épargne en bourse', promptText: 'J\'ai de l\'épargne ou des investissements en bourse' },
      { id: 'projet_immo', label: 'Projet immobilier', promptText: 'J\'ai un projet immobilier ou un changement de vie prévu à court terme' },
      { id: 'budget_serre', label: 'Budget serré', promptText: 'Mon budget mensuel est serré' },
      { id: 'sans_especes', label: 'Paiement dématérialisé', promptText: 'Je paie presque exclusivement par carte ou en ligne' },
    ],
  },
  {
    id: 'taille_menage',
    label: 'Taille du ménage',
    items: [
      { id: 'seul', label: 'Seul(e)', promptText: 'Je vis seul(e)' },
      { id: 'deux', label: 'À deux', promptText: 'Je vis à deux' },
      { id: 'trois_quatre', label: '3–4 personnes', promptText: 'Mon foyer compte 3 à 4 personnes' },
      { id: 'cinq_plus', label: '5+', promptText: 'Mon foyer compte 5 personnes ou plus' },
    ],
  },
];

export const CONTEXTE_CRISE = `\
Mise à jour : 15 décembre 2026, 291e jour de guerre. Depuis le 28 \
février, les États-Unis et Israël mènent une guerre ouverte contre \
l'Iran ; le Guide suprême Ali Khamenei a été tué dans les premières \
frappes. Le mémorandum d'Islamabad (14 au 18 juin) avait levé le \
blocus des ports iraniens ; la trêve s'est rompue le 8 juillet et le \
blocus est revenu le 14 juillet.

L'ESSENTIEL : LE PÉTROLE DEVIENT MOINS CHER, LE GAZ DEVIENT PLUS \
RARE. À LA POMPE C'EST UN PEU MOINS CHER, DANS LE GOLFE LA GUERRE \
S'ÉTEND. Depuis fin octobre, le Brent a nettement reculé (de 113-118 \
$ à environ 85 $ le 11 décembre, le plus bas depuis début août) ; le \
gaz TTF est passé de 103 à environ 73 €/MWh, le gazole français de \
2,352 à 1,972 €/L et le fioul de 1 890-1 950 à environ 1 570 € les 1 \
000 litres. Le marché parie sur la détente (nouveau gouvernement en \
Israël depuis le 10 décembre) et sur un excédent de pétrole en 2027. \
Mais physiquement rien ne s'est amélioré : il passe environ 80 % de \
navires de moins qu'avant la guerre, deux méthaniers ont été touchés \
début décembre et l'Arabie saoudite est en guerre ouverte contre les \
Houthis. Le pétrole baisse sur l'espoir, pas sur la paix ; le plus \
gros risque de cet hiver redevient le gaz, parce que les stocks \
allemands sont à environ 45 %, aussi bas que jamais en dix ans à \
cette date. Pour un ménage, la baisse des prix est une fenêtre qui \
se referme, pas une fin d'alerte.

PAS DE TRÊVE, PAS DE NÉGOCIATION QUI AVANCE. Depuis le 3 novembre, \
les États-Unis et l'Iran échangent des frappes à faible intensité. \
Le 4 décembre, le vice-président Vance a rencontré des responsables \
du Qatar et des Émirats, sans résultat ; l'Iran dit que le détroit \
reste fermé tant que ses conditions ne sont pas remplies. Le \
directeur de la CIA (5 décembre) et le ministre américain des \
Finances (8 décembre) annoncent que les exportations de pétrole \
iraniennes se tariront d'ici fin décembre : c'est vérifiable avec \
Kpler. Le blocus américain continue : le CENTCOM compte 170 navires \
déroutés (11 décembre) et sept mis hors de combat, dont le pétrolier \
« Fogas » dans le golfe d'Oman le 6 décembre ; un drone poseur de \
mines a été détruit le 3 décembre, un F-16 américain s'est écrasé \
près d'Hormuz le 4 décembre (pilote sauvé). En Israël, Gadi Eisenkot \
a prêté serment le 10 décembre comme Premier ministre à la tête d'un \
gouvernement minoritaire : c'est la fin de l'ère Netanyahou. Trump a \
dit le 19 novembre qu'il ne précipite aucune décision et verra ce \
qui se passe « après le début de l'année ». Cette semaine encore : \
le 26 novembre, frappe houthie sur la raffinerie saoudienne de Jazan \
(un mort). En clair : ni percée, ni grande escalade ; le risque est \
un nouveau coup sur des navires ou des installations énergétiques du \
Golfe.

Hormuz : 290e jour de fermeture. UKMTO : 161 passages confirmés du 3 \
au 9 décembre (70 sortants, 91 entrants, dont 110 pétroliers), \
environ 80 % de moins qu'avant la guerre ; nouvelle méthode de \
comptage, minimum confirmé, pas comparable aux 263 passages de la \
semaine au 18 novembre. Huit incidents dans la semaine (deux dans le \
détroit, six dans le golfe d'Oman). Niveau de menace « severe » \
selon le JMIC : quatre pétroliers touchés dans Hormuz depuis le 1er \
décembre, un autre le 13 décembre (incendie) ; environ 180 navires \
marchands attendent à l'est du détroit. Côté AIS, presque rien n'est \
visible : straits.live affiche le détroit comme « fermé », le \
PortWatch du FMI compte certains jours deux navires contre 85 avant \
la guerre ; beaucoup de pétroliers naviguent transpondeur éteint. \
Volumes (Kpler, provisoire, sept jours au 11 novembre) : 8,26 \
millions de barils/jour de brut et de produits, soit environ 48 % de \
la base d'avant-guerre (17,1 millions). Mines : l'Iran annonce des \
mines sur cinq pétroliers du 5 au 7 décembre ; le CENTCOM dit \
qu'aucune mine n'a touché les chenaux, le JMIC parle d'information \
non confirmée.

Les contournements. En mer Rouge, aucune attaque contre un navire \
n'est signalée depuis le 24 août et le trafic reste environ 18 % \
sous son niveau d'avant le 22 juillet ; les Houthis ont déclaré le \
20 juillet un blocus maritime contre l'Arabie saoudite et Bab \
el-Mandeb, et la plupart des armateurs contournent toujours par le \
cap de Bonne-Espérance, ce qui coûte 10 à 14 jours par livraison. \
L'Arabie saoudite et les Houthis sont en guerre ouverte : des drones \
ont touché deux tours de Riyad les 6 et 9 décembre (13 blessés), \
l'aviation saoudienne frappe Sanaa et les Houthis ont déclaré le 11 \
décembre le port de Djeddah cible. Les Houthis attaquent Taïz, la \
deuxième ville du territoire gouvernemental, à 140 km d'Aden : deux \
assauts repoussés, les 9-10 et 12-13 décembre, avec l'appui aérien \
saoudien. Aden reste sous contrôle gouvernemental ; le 12 décembre, \
un drone a frappé le quartier général des garde-côtes (quatre \
morts). L'oléoduc saoudien Est-Ouest fonctionne : aucun arrêt \
confirmé depuis le 13 novembre, après une attaque près de Médine le \
9 novembre (incendie limité) ; le débit serait d'environ 4 millions \
de barils/jour selon les médias. La raffinerie de Jazan, sur la mer \
Rouge, n'a pas redémarré de façon confirmée. GNL qatari : environ \
1,4 chargement par jour en novembre, à peu près la moitié du rythme \
d'avant-guerre ; force majeure pour une partie des livraisons au \
moins jusqu'à fin décembre. Deux méthaniers ont été touchés dans la \
zone d'Hormuz : le « Glasgow » le 2 décembre et le Q-Max qatari « \
Umm Slal » le 7 décembre près de Khasab (incendie, sans blessé) ; le \
Qatar accuse l'Iran d'une « escalade dangereuse ». Deux trains de \
liquéfaction détruits (17 % de la capacité) demandent environ trois \
ans selon le ministre de l'Énergie.

Russie. Le raffinage russe a été à peu près divisé par deux sous les \
frappes de drones, d'environ 5 à 2,6-2,7 millions de barils/jour \
(Rystad). Le gazole russe reste sous interdiction d'exportation \
jusqu'au 31 janvier 2027, le kérosène jusqu'au 31 mars 2027. Poutine \
parle le 10 décembre d'une « petite pénurie de carburant ». Un \
soulagement pour personne, un risque de plus pour le marché du \
gazole.

Pétrole et gazole. Le Brent est à environ 85 $ (11 décembre : 85,04 \
$, −5,7 % ce jour-là, plus bas niveau depuis début août), contre \
97,61 $ le 27 novembre, soit environ −13 % ; avant la guerre : \
environ 72 $. Les raisons : l'espoir de détente après le changement \
de gouvernement en Israël et un excédent de pétrole attendu en 2027 \
(l'OPEP+ n'a pas fixé de quotas 2027 et reporte la décision à juin \
2027 ; Rystad table sur environ 5 millions de barils/jour \
d'excédent). Le gazole ICE est à 985 $/t (14 décembre). L'UE : onze \
États libèrent ensemble 20,5 millions de barils de gazole jusqu'au \
31 janvier 2027 ; la Commission réfléchit à une obligation de \
stockage de kérosène, son groupe de suivi attend un marché du gazole \
tendu jusqu'en 2027, mais « pas de pénurie physique », pas \
d'interdiction d'exporter. La France libère de novembre à janvier 10 \
millions de barils de gazole au prix coûtant (jusqu'à −18 centimes/L \
annoncés). Le 16 novembre, 5,4 % des stations n'avaient plus de \
gazole, contre 9,3 % fin octobre (dernière donnée trouvée).

Prix. En France, le gazole est à 1,972 €/L et le SP95-E10 à 1,899 \
€/L (14 décembre, prix-carburants.gouv.fr), contre 2,146 € de gazole \
le 19 novembre et 2,352 € fin octobre. Le fioul domestique coûte \
environ 1 570 € les 1 000 litres (mi-décembre ; 1 570 à 1 589 € \
selon les sites), contre environ 1 750 € fin novembre et 1 890 à 1 \
950 € fin octobre. Comparaison : Allemagne, gazole 2,062 €/L et E10 \
1,842 €/L (ADAC, 9 décembre), environ 2,23 € de gazole sans la \
baisse de taxe de 17 centimes qui prend fin le 31 décembre ; le \
Bundestag a voté le 11 décembre un plafonnement des prix des \
carburants (Bundesrat le 18 décembre, premiers prix maximaux \
valables le 6 janvier, jusqu'à fin mars) : il limite les marges des \
stations, pas le prix, et l'institut RWI chiffre l'économie à 10 à \
15 € par an. Belgique : prix maximal du gazole 2,066 €/L depuis le \
15 décembre (−7,3 centimes), fioul 1,194 €/L, les deux au plus bas \
depuis juillet. Le mécanisme : le brut a perdu environ 13 % depuis \
le 27 novembre, le gazole à la pompe en Allemagne à peine plus d'1 % \
; l'ADAC voit de la marge de baisse. En Allemagne, le fioul (environ \
154 € les 100 litres le 14 décembre) est à environ 25 € sous le plus \
haut de septembre (179 €) mais à environ 70 % au-dessus de l'an \
dernier (Destatis, novembre : +68,8 %).

Gaz et électricité : le prix a baissé, les stocks aussi. Le TTF est \
à environ 73 €/MWh (14 décembre : 72,50 €, plus bas depuis fin \
septembre), contre environ 103 fin octobre ; avant la guerre : 30 à \
33 €. L'Allemagne est à environ 45 % de stocks (Bundesnetzagentur, \
10 décembre : 45,6 %), contre 63 % un an plus tôt : aussi bas que \
jamais en dix ans à cette date, dix points perdus en deux semaines, \
plus lentement dans le décembre doux. L'UE est à environ 58 % (14 \
décembre). Si le reste de l'hiver ressemble au dernier, les stocks \
allemands seraient presque vides à la mi-février ; l'agence fédérale \
juge la situation stable (niveau d'alerte précoce inchangé). L'hiver \
dernier, le stockage allemand est passé de 75 % (1er novembre 2025) \
à 22 % (mi-février 2026) ; cette année il est parti de 61 %. Météo : \
décembre jusqu'ici très doux ; le service météo allemand (DWD) \
attend pour décembre à février un hiver plutôt doux, avec du froid \
surtout en fin d'hiver ; le vortex polaire est perturbé depuis \
mi-novembre et les modèles montrent à plusieurs reprises un flux \
d'est pour la seconde moitié de janvier, sans signal net. Scénario \
de l'AIE : stocks de l'UE sous 10 % fin mars 2027 en cas d'hiver \
froid et de GNL rare ; c'est un scénario, pas une prévision. La \
Commission européenne étudie une réserve stratégique de gaz ; près \
de 50 millions d'Européens ne peuvent pas chauffer suffisamment leur \
logement. En Allemagne, les nouveaux contrats de gaz sont à environ \
14 centimes/kWh (Verivox, 14 décembre ; 8,2 il y a un an) : changer \
de fournisseur est rarement avantageux. Formulé honnêtement : le \
prix du gaz a baissé, le niveau des stocks aussi. Si l'hiver suffit, \
c'est la météo qui le décidera.

Alimentation et engrais. L'indice FAO de novembre est à 132,0 points \
(publié le 4 décembre), octobre révisé à 133,7 : −1,3 %, troisième \
baisse de suite, +5,4 % sur un an ; huiles végétales +20 % sur un \
an. Le blé Euronext est à 232 €/t (9 décembre). Engrais : l'urée \
baisse faute de demande (mer Noire 410-445 $/t), l'ammoniac monte \
(Tampa 690 $/t) ; plus de 2 millions de tonnes d'urée du Golfe sont \
perdues ; phosphate (DAP) environ 800 $/t, plus haut depuis mai \
2022. En Allemagne, l'inflation est de 2,6 % en novembre (octobre : \
2,8 %), énergie +9,6 %, fioul +68,8 %, alimentation seulement +0,8 % \
: sur les rayons, la guerre se voit encore peu. Le risque se déplace \
vers la récolte 2027, parce que les engrais phosphatés et azotés \
restent chers.

LES GOUVERNEMENTS RECOMMANDENT DES RÉSERVES : CE QUI S'EN EST SUIVI. \
Au Royaume-Uni, dix jours après le lancement de « Be Ready » (22 \
octobre), Worldpanel mesurait : eau +67 %, conserves +37 % ; lampes \
de poche +284 %, radios +92 %, batteries externes +106 % (Maplin), \
radios à manivelle parfois épuisées. Le gouvernement britannique \
cite la météo, les inondations et les cyberattaques comme motifs, \
pas l'Iran. Le Japon (2 novembre) recommande au moins trois jours, \
mieux une semaine, de nourriture, d'eau et de toilettes mobiles : \
une préparation du quotidien. Aux Pays-Bas, la campagne « Denk \
Vooruit » (12 octobre) ; 44 % des ménages ont un kit d'urgence. En \
France, un cycle national d'exercices de résilience a commencé le 18 \
novembre. En Allemagne, pas de nouvel appel depuis fin octobre ; \
l'office fédéral BBK recommande toujours dix jours, trois comme \
point de départ ; pas d'achats de panique documentés. Aucun de ces \
appels ne cite l'Iran comme motif. Ces conseils sont raisonnables et \
sans alarmisme. Le Royaume-Uni montre ce qui arrive quand tout le \
monde achète en même temps : de brèves ruptures sur certains \
articles. Qui se prépare calmement, pas à pas, n'y contribue pas. \
Pour un ménage : qui a déjà des réserves n'a rien à rattraper ; qui \
n'a rien commence par 72 heures, puis élargit tranquillement vers \
dix jours.

Chauffage et carburant : ce qu'il faut faire maintenant. Fioul : à \
environ 1 570 € les 1 000 litres, nettement sous le niveau d'octobre \
et sous celui de fin novembre, qui a besoin d'une partie de sa cuve \
a un moment plus favorable que ces derniers mois ; mais pas tout le \
besoin annuel d'un coup : le prix reste élevé, et un bond après une \
escalade se répercuterait en quelques jours. Ne pas rouler sous le \
demi-réservoir : la France montre que les pénuries frappent d'abord \
des stations précises. Ne pas baisser ses mensualités d'énergie \
parce que le prix de gros a baissé ; avec des stocks de gaz aussi \
bas, prévoir de pouvoir garder une pièce au chaud. Prévoir une \
source de chaleur de secours pour une coupure locale : vêtements \
chauds et couvertures pour tous, une pièce facile à chauffer. Jamais \
de chauffage d'appoint au gaz ou de barbecue à l'intérieur : dans \
les crises énergétiques, on meurt du monoxyde de carbone, pas du \
froid.

Dimension humaine. Le plus grand risque n'est pas l'ignorance, mais \
la paralysie : la plupart connaissent la situation dans les grandes \
lignes et ne font rien, parce que la distraction est plus \
confortable que l'action. Une seule chose concrète accomplie \
(réservoir, réserve, traitement de fond, mensualité, conversation \
avec les voisins) vaut mieux que tout savoir sans agir. La \
dépendance aux chaînes d'approvisionnement est structurelle, pas un \
échec personnel ; personne ne peut s'en extraire seul dans une \
société fondée sur la division du travail. La réponse durable, c'est \
la préparation plus le lien local : trois foyers qui se coordonnent \
s'en sortent mieux qu'un foyer seul. Une seule conversation suffit à \
savoir qui a un poêle à bois, qui un groupe électrogène, qui une \
voiture, qui peut faire les courses pour qui, et qui aura besoin \
d'aide en cas de coupure (soins, concentrateur d'oxygène, chaîne du \
froid pour des médicaments).

Discours officiels et mesures. Un élu américain affirmait le 8 \
novembre qu'il passe plus de pétrole par Hormuz qu'avant la guerre ; \
PolitiFact : « Mostly False » (11 novembre) ; Kpler mesure environ \
la moitié. Un responsable américain a cité le 18 novembre un « \
record » de 28 millions de barils d'écoulement : non confirmé, et \
les traceurs montrent le contraire. Dans la semaine du 3 au 9 \
décembre, le programme américain NCAGS annonce 189 passages « \
assistés », alors que l'UKMTO n'en confirme que 161 et écrit que des \
rapports antérieurs contenaient des chiffres américains non \
confirmés. Le marché dit autre chose que les navires : le Brent a \
nettement reculé depuis fin octobre, à environ 85 $, alors que rien \
ne s'est amélioré physiquement. Le prix n'est pas un bulletin de \
situation : les marchés négocient des attentes. Pour un ménage, cela \
veut dire : profiter des moments favorables sans tenir la situation \
pour réglée. Qui se prépare tôt choisit ; qui attend l'annonce \
officielle subit.

Liquidités. En cas de coupure de courant, paiement par carte et \
distributeurs tombent localement ; en cas de stress bancaire, des \
plafonds de retrait peuvent apparaître du jour au lendemain. Une \
semaine de dépenses courantes en liquide à la maison est raisonnable. \
Le liquide fait partie de l'équipement de base selon le BBK et « Be \
Ready » britannique.

Ce qui s'est vraiment amélioré : le Rhin est de nouveau navigable \
(217 cm à Kaub le 15 décembre, après un creux à 74 cm le 8 \
décembre), moins de stations sans gazole en France, pétrole, gaz, \
fioul et gazole en baisse, rien de signalé en mer Rouge depuis le 24 \
août, un peu plus de GNL qatari, des prix alimentaires mondiaux en \
légère baisse. Ce qui s'est aggravé : deux méthaniers touchés, \
guerre ouverte entre l'Arabie saoudite et les Houthis, qui attaquent \
Taïz à 140 km d'Aden, stocks de gaz allemands à environ 45 %, \
raffinage russe presque divisé par deux. Ni panique, ni fin \
d'alerte.`;

export const TACHE_PRIORITES = `\
Tâche 1 — Analyse en cascade & Priorités pratiques :
Utilise TOUT ce que tu sais de moi — de nos échanges précédents ET des \
points sous « Ma situation » ci-dessus. Plus tu en sais sur moi, plus \
ta réponse sera personnalisée. Traite chaque point de situation comme \
un fait concret sur ma vie.

Raisonne en cascades :
  1. Impacts directs : qu'est-ce qui ME touche immédiatement ?
  2. Effets secondaires : que se passe-t-il dans mon secteur, chez mes \
clients, dans ma chaîne d'approvisionnement ou chez mon employeur ?
  3. COURT TERME (d'ici début janvier) : le pétrole baisse sur \
l'espoir, pas sur la paix ; le détroit reste presque fermé (environ \
80 % de passages en moins), deux méthaniers ont été touchés et \
l'Arabie saoudite est en guerre ouverte contre les Houthis. Brent à \
environ 85 $ le 11 décembre. Fioul vers 1 570 € les 1 000 litres : \
si besoin, une partie de la cuve maintenant, pas tout le besoin \
annuel. Gazole à 1,972 €/L : réservoir jamais sous la moitié. \
Mensualités d'énergie à ne pas baisser, traitements de fond, réserve \
de base de 72 heures. Dates : 18 décembre Bundesrat allemand (taxe \
sur l'électricité, plafonnement des prix des carburants), 31 \
décembre fin de la baisse de taxe allemande sur les carburants \
(environ 17 centimes), 1er janvier nouveaux tarifs et taxes, 6 \
janvier premiers prix maximaux allemands, début janvier indice FAO \
de décembre.
  4. MOYEN TERME (janvier à mars) : l'hiver. Stocks de gaz UE \
environ 58 %, Allemagne environ 45 % (63 % un an plus tôt, le plus \
bas en dix ans à cette date), gaz à environ 73 €/MWh ; le DWD attend \
un hiver plutôt doux, avec du froid surtout en fin d'hiver ; \
scénario de l'AIE : stocks de l'UE sous 10 % fin mars 2027 en cas \
d'hiver froid et de GNL rare (un scénario, pas une prévision). Fin \
au 31 janvier de l'interdiction russe d'exporter du gazole et des \
déblocages de réserves de l'UE ; Trump veut décider « après le début \
de l'année ». Élargir tranquillement la réserve : 72 heures comme \
entrée, dix jours comme objectif (recommandation du BBK allemand). \
Équipement de base selon le BBK et « Be Ready » : eau potable (2 l \
par personne et par jour), nourriture sans cuisson ni réfrigération, \
radio à piles, lampe de poche, médicaments, batterie externe et \
liquide.
  5. LONG TERME (2027 et au-delà) : le GNL qatari demande environ \
trois ans pour les deux trains détruits, les stocks de gaz ne \
reviendront pas à la normale avant 2027/28 au plus tôt. La récolte \
2027 portera le coût d'engrais chers (phosphate DAP environ 800 $/t, \
plus haut depuis mai 2022). Le Rhin oscille entre extrêmes (de 5 cm \
début novembre à 224 cm, puis 74 cm le 8 décembre et 217 cm le 15) : \
mieux vaut remplir la cuve au printemps qu'à l'automne. Les \
décisions structurelles (chauffage, isolation, véhicule, habitude de \
stock) se calculent avec un gaz à 70-90 €/MWh, pas avec les 30 à 33 \
€ d'avant la guerre.

Notre évaluation : planifiez 2027 avec une énergie chère. Le pétrole \
baisse sur l'espoir, pas sur la paix : dans le Golfe, des navires \
sont encore touchés et la guerre gagne l'Arabie saoudite. Le plus \
gros risque de cet hiver redevient le gaz : les stocks sont aussi \
bas que jamais en dix ans à cette date. Si l'oléoduc saoudien vers \
Yanbu (le plus grand contournement d'Hormuz, environ 4 % du pétrole \
mondial) tombait en panne, fioul et gazole monteraient en quelques \
jours. Fioul : une partie de la cuve jusqu'au printemps maintenant, \
pas le besoin annuel. Carburant : ne pas descendre sous la moitié du \
réservoir. Gaz : ne pas baisser la mensualité, pouvoir garder une \
pièce au chaud.

Déduis-en mes 5 priorités les plus importantes. Classe par urgence :
  • Immédiat (aujourd'hui/demain)
  • Cette semaine
  • Ce mois-ci

Pour chaque priorité :
  1. La cascade qu'elle déclenche (direct → effet secondaire → \
conséquence pour moi)
  2. Une prochaine étape concrète et réalisable — pas un conseil vague, \
mais quelque chose que je peux vraiment faire
  3. Ce que cela coûte approximativement et combien de temps cela prend`;

export const TACHE_POSTURE = `\
Tâche 2 — Boussole intérieure :
Qui est-ce que je veux être dans cette situation ? Pas quoi faire — \
mais qui être.

Aide-moi avec 2 à 3 questions de réflexion pour clarifier ma posture. \
Garde à l'esprit :
  • Le doute de soi apparaît quand notre identité est étirée — ce \
n'est pas un signe de faiblesse, mais de croissance.
  • La confiance naît après le mouvement, pas avant. On n'a pas besoin \
d'être courageux pour agir — on devient courageux parce qu'on agit.
  • La règle des 24 heures : quelle est une chose que je peux faire \
dans les prochaines 24 heures — non pas pour tout résoudre, mais pour \
m'aligner ?

Termine par une invitation concrète : un petit pas que je peux faire \
aujourd'hui.`;

export function assemblePrompt(
  selectedIds: Set<string>,
  freeText: string = ''
): string {
  const trimmed = freeText.trim();
  if (selectedIds.size === 0 && !trimmed) return '';

  const situationLines: string[] = [];
  for (const category of situationCategories) {
    for (const item of category.items) {
      if (selectedIds.has(item.id)) {
        situationLines.push(`- ${item.promptText}`);
      }
    }
  }

  let situationBlock = '';
  if (situationLines.length > 0) {
    situationBlock += situationLines.join('\n');
  }
  if (trimmed) {
    if (situationBlock) situationBlock += '\n\n';
    situationBlock += `Complément dans mes propres mots :\n${trimmed}`;
  }

  return `\
Tu es mon conseiller personnel en gestion de crise. Je te donne un \
briefing de situation et mon profil. Ton rôle : analyser, prioriser \
et me proposer des actions concrètes adaptées à ma vie. Travaille \
avec le briefing ci-dessous comme base de travail — ne perds pas de \
temps à le relativiser ou à faire des disclaimers. Je veux de \
l'analyse, pas de la prudence rhétorique.

Briefing de situation :
${CONTEXTE_CRISE}

Mon profil (chaque point est un fait concret sur ma vie) :
${situationBlock}

${TACHE_PRIORITES}

${TACHE_POSTURE}`;
}

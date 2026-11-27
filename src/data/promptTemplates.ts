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
Mise à jour : 27 novembre 2026, 273e jour de guerre. Depuis le 28 \
février, les États-Unis et Israël mènent une guerre ouverte contre \
l'Iran ; le Guide suprême Ali Khamenei a été tué dans les premières \
frappes. Le mémorandum d'Islamabad (14 au 18 juin) avait levé le \
blocus des ports iraniens ; la trêve s'est rompue le 8 juillet et le \
blocus est revenu le 14 juillet.

L'ESSENTIEL : LES PRIX BAISSENT, POUR L'INSTANT : À LA POMPE C'EST MOINS CHER, DANS LE GOLFE ÇA SE TEND À NOUVEAU. Depuis fin octobre, le Brent a nettement reculé (de 113-118 $ à 97,61 $ le 27 novembre), mais il remonte depuis quatre jours (environ +6 % sur la semaine) ; le gaz TTF est passé de 103 à environ 82 €/MWh, le gazole français de 2,352 à 2,123 €/L \
et le fioul de 1 890-1 950 à environ 1 750 € les 1 000 litres. Le \
marché parie sur la diplomatie et sur un excédent de pétrole \
(prévision de l'AIE du 13 novembre : environ 1,7 million de \
barils/jour au quatrième trimestre). Mais physiquement rien ne s'est \
amélioré : les États-Unis et l'Iran échangent de nouveau des frappes \
depuis le 3 novembre, novembre compte presque autant d'attaques \
contre des navires qu'octobre (le pire mois du conflit), et il ne \
passe toujours qu'environ un tiers des navires. Pour un ménage, la baisse des prix est une fenêtre qui se referme, pas une fin d'alerte. Cette semaine : frappe houthie sur la raffinerie saoudienne de Jazan, drone au Koweït, mines annoncées.

PAS DE TRÊVE : UN ÉCHANGE DE FRAPPES À FAIBLE INTENSITÉ. Après les \
élections américaines du 3 novembre, il y a eu des frappes « \
défensives » américaines (Qeshm, Hengam, Bandar Abbas), des frappes \
« limitées » sur Qeshm le 6 novembre, que Trump a qualifiées de « \
minor », puis une frappe de précision le 17 novembre contre une \
position de missiles des Gardiens de la révolution sur Qeshm. L'Iran \
riposte, jusqu'ici pas contre des installations énergétiques : \
radars à Bahreïn (13, 15 et 17 novembre) et base aérienne d'Ali Al \
Salem au Koweït (18 novembre), tous interceptés selon le CENTCOM. \
Les 21 et 22 novembre, l'Iran a annoncé des frappes immédiates sur \
les infrastructures énergétiques du Golfe si les États-Unis arrêtent \
des pétroliers iraniens (plus de 14 attendent devant Kharg) ; un \
vice-ministre iranien qualifie le blocus américain des ports d'« \
acte de guerre ». Les négociations sont enlisées : le Qatar et le \
Pakistan médient, Oman participe ; le point de blocage est le stock \
d'uranium, dont l'Iran refuse l'exportation. Trump, le 19 novembre : \
il ne précipite aucune décision et verra ce qui se passe « après le \
début de l'année ». Israël presse pour de nouveaux bombardements. Cette semaine : drone au Koweït le 26 novembre (deux civils italiens tués, le Koweït tient l'Iran pour responsable) ; ordre du CENTCOM du 18 novembre contre les transbordements des forceurs de blocus, et le 26 novembre un avion américain a mis hors de combat le cargo « Pacific Archer » dans le golfe d'Oman ; les pourparlers de Doha n'ont pas produit de percée. En \
clair : ni percée, ni grande escalade ; le plus gros risque à court \
terme est un arrêt américain de pétroliers iraniens, auquel l'Iran \
promet de répondre sur les installations énergétiques du Golfe.

Hormuz : 272e jour de fermeture. UKMTO : 263 passages dans la \
semaine au 18 novembre (308 la semaine précédente), environ 65 % de \
moins qu'avant la guerre ; six attaques de pétroliers dans la \
semaine, niveau de menace « severe » selon le JMIC, 106 incidents \
depuis le 28 février (l'OMI compte 138 attaques confirmées au \
Moyen-Orient depuis le début de la guerre). UKMTO a compté 31 \
attaques en octobre et environ 19 en novembre jusqu'au 18, puis \
trois de plus les 20 et 21 novembre devant Khasab (Oman). Côté AIS, \
presque rien n'est visible : straits.live affiche le détroit comme « \
fermé », le PortWatch du FMI compte certains jours deux navires \
contre 85 avant la guerre ; beaucoup de pétroliers naviguent \
transpondeur éteint. Volumes (Kpler, provisoire, sept jours au 11 \
novembre) : 8,26 millions de barils/jour de brut et de produits, \
soit environ 48 % de la base d'avant-guerre (17,1 millions) ; 5,66 \
par le détroit, 2,60 par transbordement dans le golfe d'Oman. Mines \
: l'Iran annonce les 17 et 22 novembre des supertankers touchés par des mines, et les Gardiens de la révolution signalent des explosions de mines sur des pétroliers du 24 au 26 novembre ; le CENTCOM le rejette et dit les routes principales \
libres ; aucune mine n'est confirmée de façon indépendante.

Les contournements. En mer Rouge, les forces proches du gouvernement \
yéménite se sont retirées de Bab el-Mandeb le 15 novembre ; le 16, \
les Houthis étaient à Tor al-Baha, à environ 80 km d'Aden. Les \
Houthis ont déclaré le 20 juillet un blocus maritime contre l'Arabie \
saoudite et Bab el-Mandeb ; la plupart des armateurs contournent \
toujours par le cap de Bonne-Espérance, ce qui coûte 10 à 14 \
jours par livraison. L'oléoduc saoudien Est-Ouest \
fonctionne, mais il est attaqué : Riyad a confirmé le 9 novembre une \
attaque dans la région de Médine (incendie limité, sans \
interruption) ; les Houthis revendiquent d'autres attaques contre \
des stations de pompage (12 et 17 novembre), dégâts non confirmés. \
Le débit serait d'environ 4 millions de barils/jour selon les médias (Riyad en avait annoncé 5,8 en octobre). Les Houthis ont aussi attaqué la raffinerie saoudienne de Jazan, sur la mer Rouge, un temps partiellement à l'arrêt. GNL qatari : les \
chargements remontent légèrement, à environ la moitié du rythme \
d'avant-guerre ; force majeure pour une partie des livraisons au \
moins jusqu'à fin décembre. Deux trains de liquéfaction détruits (17 \
% de la capacité) demandent environ trois ans selon le ministre de \
l'Énergie.

Russie. Le gazole russe reste sous interdiction d'exportation pour \
les producteurs jusqu'au 31 janvier 2027. Selon une enquête \
exclusive de Reuters, le raffinage russe a baissé d'environ 45 % \
depuis fin octobre sous les frappes de drones : 15 des 35 grandes \
raffineries sont perturbées, plusieurs régions limitent la vente de \
carburant. Un soulagement pour personne, un risque de plus pour le \
marché du gazole.

Pétrole et gazole. Le Brent est à 97,61 $ (27 novembre), quatrième hausse de suite, environ +6 % sur la semaine, après un plus bas à 91,49 $ le 10 novembre, plus bas niveau depuis août ; avant la guerre : environ 72 $. Le nouveau rebond vient des attaques contre des installations saoudiennes et des annonces de mines. La baisse précédente avait pour déclencheurs : des informations sur une proposition iranienne \
d'ouverture (31 octobre au 2 novembre) et la prévision d'excédent de \
l'AIE ; la marge de raffinage du gazole aux États-Unis est tombée de \
84 à 71,6 $. Les fonds spéculatifs ont ramené leurs paris sur une \
hausse du gazole européen à leur plus bas niveau depuis le début de \
la guerre. L'UE : onze États libèrent ensemble 20,5 millions de \
barils de gazole jusqu'au 31 janvier 2027 (annoncé le 29 octobre) ; \
la Commission réfléchit à une obligation de stockage de kérosène, \
son groupe de suivi attend un marché du gazole tendu jusqu'en 2027, \
mais « pas de pénurie physique », pas d'interdiction d'exporter ; \
Conseil des ministres de l'énergie le 10 décembre. La France libère \
de novembre à janvier 10 millions de barils de gazole au prix \
coûtant (jusqu'à −18 centimes/L annoncés). Le 16 novembre, 5,4 % des \
stations n'avaient plus de gazole, contre 9,3 % fin octobre. L'OPEP+ \
décide le 29 novembre du cadre pour 2027.

Prix. En France, le gazole est à 2,123 €/L (Bulletin pétrolier de \
l'UE, semaine du 16 novembre), contre 2,352 fin octobre. Le fioul \
domestique coûte environ 1 750 € les 1 000 litres (1 753 € le 22 \
novembre chez ClicAndFioul, 1 751 € le 20 novembre selon Selectra), \
contre 1 890 à 1 950 fin octobre. Comparaison : Allemagne, gazole 2,085 €/L (ADAC, 25 novembre), environ 2,26 € sans la baisse de taxe \
de 17 centimes qui prend fin le 31 décembre (le cabinet allemand décide le 2 décembre d'un plafonnement des prix à partir du 1er janvier ; des experts s'attendent à un carburant plus cher en 2027 malgré le plafond) ; Belgique, gazole 2,274 €/L depuis le 20 \
novembre (record de 2,510 € le 28 octobre). En Allemagne, le fioul (environ 157 € les 100 litres le 27 novembre) reste très au-dessus de l'an dernier (environ 91 €).

Gaz et électricité : le prix a baissé, les stocks non. Le TTF est à environ 82 €/MWh (27 novembre), contre environ 103 fin octobre, plus haut de novembre à 92,26 € le 12 novembre, parce que les modèles météo deviennent plus doux et que le vent souffle davantage ; avant la guerre : \
30 à 33 €. Les stocks de gaz de l'UE sont à 67,8 % (24 novembre) ; le 17 novembre, 70,15 % contre 81,89 % un an plus tôt, le niveau le plus bas pour cette date depuis 2013 ; l'Allemagne est à 55,3 % (24 novembre, BDEW), contre environ 68 % un an plus tôt, un record bas, et le stockage se vide. Un froid précoce a déjà porté les soutirages \
à un plus haut de cinq ans ; du gel est annoncé pour fin novembre et \
début décembre, les modèles à long terme divergent. Le service météo allemand (DWD) attend pour décembre à février un hiver plutôt doux, avec du froid surtout en fin d'hiver ; la plus précoce perturbation du vortex polaire date du 11 novembre. L'hiver dernier, le stockage allemand est passé de 75 % (1er novembre 2025) à 22 % (mi-février 2026) ; cette année il est parti de 61 %. Scénario de \
l'AIE : stocks de l'UE sous 10 % fin mars 2027 en cas d'hiver froid \
et de GNL rare ; c'est un scénario, pas une prévision. La Commission \
européenne étudie une réserve stratégique de gaz ; près de 50 \
millions d'Européens ne peuvent pas chauffer suffisamment leur \
logement. Formulé honnêtement : le prix du gaz a baissé, le niveau \
des stocks n'a pas remonté. Si l'hiver suffit, c'est la météo qui le \
décidera.

Alimentation et engrais. L'indice FAO d'octobre est à 133,9 points \
(−1,2 %, +5,9 % sur un an), première baisse après trois hausses : \
céréales −4,5 %, sucre +6,6 % (quatrième hausse de suite). Le \
chiffre de novembre sera publié le 4 décembre. Le blé est environ 10 \
% sous son niveau du mois dernier en Bourse (Matif décembre : 233,50 \
€/t). Engrais : urée du Moyen-Orient environ 420-425 $/t, phosphate \
(DAP) environ 800 $/t, plus haut depuis mai 2022. En Allemagne, \
l'alimentation ne montait que de 0,4 % sur un an en octobre : sur \
les rayons, la guerre se voit encore peu. Le risque se déplace vers \
la récolte 2027, parce que les engrais phosphatés et azotés restent \
chers.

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
environ 1 750 € les 1 000 litres, nettement sous le niveau \
d'octobre, qui a besoin d'une partie de sa cuve a un moment plus \
favorable que ces trois derniers mois ; mais pas tout le besoin \
annuel d'un coup : le prix reste élevé, et un bond après une \
escalade se répercuterait en quelques jours. Ne pas rouler sous le \
demi-réservoir : la France montre que les pénuries frappent d'abord \
des stations précises. Ne pas baisser ses mensualités d'énergie \
parce que le prix de gros a baissé. Prévoir une source de chaleur de \
secours pour une coupure locale : vêtements chauds et couvertures \
pour tous, une pièce facile à chauffer. Jamais de chauffage \
d'appoint au gaz ou de barbecue à l'intérieur : dans les crises \
énergétiques, on meurt du monoxyde de carbone, pas du froid.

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
les traceurs montrent le contraire. Le marché dit autre chose que \
les navires : le Brent a nettement reculé depuis fin octobre alors que rien ne s'est amélioré physiquement. Le prix n'est pas un bulletin de situation : \
les marchés négocient des attentes. Pour un ménage, cela veut dire : \
profiter des moments favorables sans tenir la situation pour réglée. \
Qui se prépare \
tôt choisit ; qui attend l'annonce officielle subit.

Liquidités. En cas de coupure de courant, paiement par carte et \
distributeurs tombent localement ; en cas de stress bancaire, des \
plafonds de retrait peuvent apparaître du jour au lendemain. Une \
semaine de dépenses courantes en liquide à la maison est raisonnable. \
Le liquide fait partie de l'équipement de base selon le BBK et « Be \
Ready » britannique.

Ce qui s'est vraiment amélioré : le Rhin reste navigable (188 cm à Kaub le 27 novembre, 224 cm le 22, après 5 cm les 7 et 8 novembre), moins de stations sans gazole en France, un peu plus de \
GNL qatari, des prix alimentaires mondiaux légèrement en baisse. Ce qui s'est aggravé : nouvelles frappes États-Unis–Iran, frappe sur la raffinerie de Jazan, drone au Koweït, mines annoncées, Houthis à \
environ 80 km d'Aden et attaques contre l'oléoduc saoudien, stocks \
de gaz plus bas, raffinage russe presque divisé par deux. Ni \
panique, ni fin d'alerte.`;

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
  3. COURT TERME (d'ici mi-décembre) : les prix ont baissé, mais le \
détroit reste presque fermé et les frappes ont repris ; le Brent remonte (97,61 $ le 27 novembre). Un arrêt \
américain de pétroliers iraniens, avec la riposte iranienne annoncée \
sur les installations énergétiques du Golfe, ferait remonter pétrole \
et fioul en quelques jours. Fioul vers 1 750 € les 1 000 litres : si \
besoin, une partie de la cuve maintenant, pas tout le besoin annuel. \
Gazole à 2,123 €/L, 5,4 % des stations sans gazole le 16 novembre \
(9,3 % fin octobre) : réservoir jamais sous la moitié. Mensualités \
d'énergie à ne pas baisser, traitements de fond, réserve de base de \
72 heures. Dates : OPEP+ le 29 novembre, FAO le 4 décembre, Conseil \
énergie de l'UE le 10 décembre.
  4. MOYEN TERME (janvier à mars) : l'hiver. Stocks de gaz UE 67,8 %, Allemagne 55,3 % (record bas), gaz à environ 82 €/MWh ; le DWD attend un hiver plutôt doux, avec du froid surtout en fin d'hiver ; scénario de \
l'AIE : stocks de l'UE sous 10 % fin mars 2027 en cas d'hiver froid \
et de GNL rare (un scénario, pas une prévision). Fin au 31 janvier \
de l'interdiction russe d'exporter du gazole et des déblocages de \
réserves de l'UE ; Trump veut décider « après le début de l'année ». \
Élargir tranquillement la réserve : 72 heures comme entrée, dix \
jours comme objectif (recommandation du BBK allemand). Équipement \
de base selon le BBK et « Be Ready » : eau potable (2 l par personne \
et par jour), nourriture sans cuisson ni réfrigération, radio à \
piles, lampe de poche, médicaments, batterie externe et liquide.
  5. LONG TERME (2027 et au-delà) : le GNL qatari demande environ \
trois ans pour les deux trains détruits, les stocks de gaz ne \
reviendront pas à la normale avant 2027/28 au plus tôt. La récolte \
2027 portera le coût d'engrais chers (phosphate DAP environ 800 $/t, \
plus haut depuis mai 2022). Le Rhin oscille entre extrêmes (de 5 cm à 224 cm à Kaub en novembre, 188 cm le 27) : mieux vaut remplir la \
cuve au printemps qu'à l'automne. Les décisions structurelles \
(chauffage, isolation, véhicule, habitude de stock) se calculent \
avec un gaz à 80-90 €/MWh, pas avec les 30 à 33 € d'avant la guerre.

Notre évaluation : planifiez 2027 avec une énergie chère. Le plus gros risque est aujourd'hui le Golfe, pas l'hiver. Si l'oléoduc saoudien vers Yanbu (le plus grand contournement d'Hormuz, environ 4 % du pétrole mondial) tombait en panne, fioul et gazole monteraient en quelques jours. Fioul : une partie de la cuve jusqu'au printemps maintenant, pas le besoin annuel.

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

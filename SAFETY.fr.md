# Règles de sécurité (`SAFETY.fr.md`)

> Traduction assistée par machine, à faire relire par un locuteur natif. La version de référence est [SAFETY.md](SAFETY.md) (anglais) ; en cas de différence, la version anglaise prévaut.

> **Avis important :** `open-electric-farm-cart-kit` fournit **uniquement des plans open-source gratuits sous licence MIT** — **non certifiés** (aucune certification Directive Machines CE, ANSI, UL ou équipement professionnel). Transporter des charges de 100–200 kg sur des pentes raides comporte de graves risques de pincement, d'écrasement et d'emballement de la charge. Faites vérifier votre châssis, vos bras de couple, vos freins et votre câblage 48 V par un mécanicien ou un technicien qualifié avant de charger ou d'utiliser le chariot en pente.

---

## 1. Règles obligatoires de sécurité mécanique et en pente

1. **Boulonnez de solides bras de couple en acier des DEUX côtés de l'axe moteur :** Un moteur-moyeu à fort couple de 500–750 W gravissant une pente raide avec 150 kg de compost arrachera un axe de vélo standard hors de pattes fines et cisaillera les câbles moteur. Boulonnez toujours des **bras de couple en acier de 6–8 mm** solidement sur les bras en acier de la fourche.
2. **Levier homme-mort à action maintenue (*hold-to-run*) — ne le bloquez JAMAIS avec du ruban adhésif ! :** Le chariot ne doit avancer QUE lorsque l'opérateur serre activement le levier homme-mort à rappel par ressort (câblé à sécurité intrinsèque). Ne l'attachez, ne le scotchez et ne le shuntez jamais : le relâcher doit immédiatement couper l'accélérateur et déclencher le freinage de maintien en côte (*hill-hold*).
3. **Limites strictes de vitesse de marche :** Conservez les plafonds du firmware à **<= 6,0 km/h en marche avant** et **<= 2,5 km/h en marche arrière**. Ne vous tenez jamais directement en aval d'un chariot lourdement chargé sur une forte pente !
4. **Utilisez toujours un frein de stationnement mécanique ou une cale de roue à l'arrêt :** Le freinage électronique de maintien en côte du VESC nécessite l'alimentation de la batterie. Chaque fois que vous lâchez le chariot pour charger/décharger en pente — ou lorsque vous coupez l'alimentation — engagez le frein mécanique physique ou placez une cale solide sous la roue.
5. **Équilibre de charge et sécurité anti-basculement :** Placez les sacs et caisses lourds centrés et bas au-dessus de l'axe moteur. Le capteur d'inclinaison / IMU anti-basculement optionnel coupe le moteur si l'inclinaison dépasse `35°`.

---

## 2. Règles de sécurité batterie 48 V et électricité CC

1. **Ne fabriquez jamais un pack lithium maison à partir de cellules nues :** Achetez un pack scellé 48 V (13S Li-ion ou 15S/16S LiFePO4) doté d'une carte de sécurité **BMS intelligente** documentée et du chargeur adapté.
2. **Utilisez un fusible calibré >= 60 V CC (25 A) sur le fil ROUGE (`+`) :** Placez-le à moins de 15 cm du connecteur batterie. **N'UTILISEZ JAMAIS un fusible automobile à lame 12 V / 32 V standard** — il peut créer un arc électrique et rester conducteur sous 54,6 V CC !
3. **Contrôleur et convertisseur abaisseur (buck) prévus pour une entrée >= 60 V CC :** Un pack 13S 48 V plein atteint **54,6 V** (et davantage en freinage régénératif !). Le contrôleur VESC comme le convertisseur abaisseur 5 V DOIVENT être prévus pour **>= 60 V CC** (**75 V+** recommandé pour le VESC lors du freinage régénératif en descente).
4. **Protection contre la surtension régénérative :** N'utilisez jamais un freinage régénératif fort en descente avec une batterie chargée à 100 % — le BMS pourrait couper pour éviter une surcharge. Réglez la limite de tension régénérative VESC en toute sécurité sous le maximum du BMS (`<= 54,2 V` pour 13S Li-ion).
5. **Câblez avec la batterie complètement débranchée :** Gardez la batterie débranchée à l'autre bout de la pièce pendant tout le câblage, et effectuez toujours le **test à vide roue décollée du sol** sur des cales en bois avant de charger le chariot !

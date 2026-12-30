# Guide technique de montage et de mise en service (`BUILD-GUIDE.fr.md`)

> **Lisez [SAFETY.fr.md](SAFETY.fr.md) d'abord.** Cette conception doit être revue par une personne qualifiée avant toute construction ou utilisation. Non certifiée, aucune conformité revendiquée.
>
> Traduction assistée par machine, relecture par des locuteurs natifs bienvenue. Version de référence : [BUILD-GUIDE.md](BUILD-GUIDE.md) (anglais) · [Español](BUILD-GUIDE.es.md).
>
> Débutant en électronique ? Commencez par [`START-HERE.md`](START-HERE.md) et [`SHOPPING-GUIDE.md`](SHOPPING-GUIDE.md).

## 1. Architecture de puissance et de commande
- **Batterie et protection :** Pack scellé 48 V (`13S Li-ion` 54,6 V max ou `15S/16S LiFePO4`) → **fusible 25 A prévu pour >= 60 V CC** sur le fil ROUGE (`+`) → sectionneur CC 60 V+ → contrôleur VESC 75 V+ et convertisseur abaisseur (buck) CC-CC isolé `60 V+ -> 5 V`.
- **Cerveau de sécurité (`ESP32` ou `Raspberry Pi Pico 2`) :**
  - Lit le **levier homme-mort** (*dead-man squeeze lever*, `PIN_DEADMAN`, câblé à sécurité intrinsèque actif à l'état BAS avec `INPUT_PULLUP` — un fil débranché = `LOCKED` !).
  - Lit la **gâchette d'accélérateur au pouce** (`ADC` 0,8–3,2 V, avec détection de défaut de fil coupé `< 0,3 V` ou `> 3,25 V`).
  - Lit le **sélecteur Marche Avant / Marche Arrière** (changement de sens autorisé UNIQUEMENT à l'arrêt `< 0,5 km/h` afin que l'opérateur ne puisse pas enclencher la marche arrière en descente !).
  - Lit le **capteur d'inclinaison/basculement optionnel** (une inclinaison `> 35°` coupe et verrouille le moteur).
  - Pilote le VESC par liaison UART : impose **<= 6,0 km/h en marche avant**, **<= 2,5 km/h en marche arrière**, une rampe douce (`12 A/s`) et un **courant de frein électromagnétique actif de maintien en côte (*hill-hold*)** dès que le levier homme-mort est relâché !

## 2. Réglages VESC Tool (à vérifier sur matériel réel)
- **Courant moteur max (*Motor Current Max*) :** `35 A` (à ajuster selon les limites thermiques du moteur-moyeu)
- **Courant de freinage / maintien en côte (*Motor Brake / Hill-Hold Current*) :** `15–20 A`
- **Courant max de régénération batterie (*Battery Max Regen Current*) :** `-8 A` (à garder modéré pour éviter une coupure BMS en surtension sur forte pente)
- **Seuil de coupure tension batterie Début / Fin (*Battery Voltage Cutoff Start / End*) :** `41,0 V / 39,0 V` (13S Li-ion)
- **Tension max batterie (garde régénération) :** `54,2 V` (13S Li-ion)
- **Délai d'expiration applicatif (*App Timeout*) :** `500 ms` (le VESC s'arrête automatiquement si la liaison UART du microcontrôleur devient silencieuse)

## 3. Compilation et tests du firmware (développeurs)
```bash
cd firmware
pio test -e native
pio run -e esp32dev -t upload
# Ou pour Pico 2 :
pio run -e pico2
```
*(Les débutants peuvent flasher la `v1.0.0` en 1 clic sur `https://open-alternative-energy.yamesai.workers.dev/#flasher`.)*

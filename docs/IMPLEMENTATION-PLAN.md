# Implementačný plán Restaurant

Stav: plánovanie, žiadna implementácia. Vízia a pravidlá v AGENTS.md; ostatné dokumenty sú návrhy. Priorita: hrateľná izometrická manažérska hra, nie množstvo prázdnych modulov.

## Míľniky
- 0.1.0: vertikálny rez — modulárne jadro, izometrická kamera, detailná štartovacia reštaurácia, 3 stoly, kuchár, čašník, 3 recepty, kompletný cyklus zákazníka, financie, základné zásoby a uloženie. Akceptácia: 20 skupín bez zaseknutia, bilancia, reload, reálny WebGL a mobilné gestá.
- 0.2.0: funkčný stavebný režim, katalóg, nákup a presun zariadení, navigácia po zmene, kontextové panely. Akceptácia: rozšírenie bez blokovania východu a straty objednávok.
- 0.3.0: dodávky, menu, ceny, mzdy, reputácia, úlohy a zmeny personálu. Akceptácia: dlhá simulácia, nedostatok zásob, strata a zotavenie bez resetu.
- 0.4.0: pozemky, terasa, nové miestnosti, poschodia a výber podlažia. Akceptácia: funkčná kapacita a uloženie rozšírenia.
- 0.5.0: mesto, štvrte, doprava, dopytové profily a udalosti. Akceptácia: prepojený svet a meranie škálovania.
- 0.6.0: pekáreň, výroba, bankety, logistika a drive-through. Akceptácia: každý nový systém má úplný pracovný cyklus.
- 0.7.0: CO-OP, reconnect, autoritatívne transakcie a trvalé uloženie; protokol navrhovať už od 0.1.0. Akceptácia: dvaja reálni klienti, súbežné nákupy, výpadok a obnova. Server vybrať po schválení nákladov.
- 0.8.0: dlhodobý progres, balans, rozšírený katalóg, dostupnosť a lokalizácia.
- 0.9.0: beta, dlhé playtesty, bezpečnosť, výkon a opravy.
- 1.0.0: vydanie až po splnení akceptácie, nie podľa počtu commitov.

## Prvý implementačný blok
Vytvoriť funkčný bootstrap, čistý stav a príkazy, deterministický cyklus objednávky a testy; súčasne reprezentatívny 3D interiér, kamera a mobilný vstup. Následne prepojiť animácie a HUD so stavom, uloženie, CI a browser test. Každý commit má konkrétny funkčný výsledok. Žiadne prázdne súbory ani predstierané výsledky.

## Spoločné brány
Pred blokom skontrolovať aktuálny kód, plán a CI. Po bloku syntax, jednotkové a integračné testy, relevantné browser testy, vizuálne snímky a výkon podľa dostupnosti. Pri chybe zmeniť diagnostiku po dvoch neúspechoch. Neoznačovať nedostupné testy za úspešné. Evidovať commit, výsledky a otvorené chyby v DEVELOPMENT-STATUS.md. Grafika a výkon priebežne. Bez núteného resetu, sivých nákupných plôch a platených služieb bez súhlasu.

## Otvorené rozhodnutia
Finálny balans, rozmery mesta, offline progres, limit CO-OP hráčov, server a licencie konkrétnych assetov. Nezabraňujú prvému sólo prototypu. Harmonogram je poradie míľnikov, nie garantovaný kalendár.

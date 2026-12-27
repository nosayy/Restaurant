# Restaurant — Bistro vo dvoch
Mobilná 3D reštaurácia pre sólo a dvoch hráčov cez PeerJS. Jedna mapa, trvalý postup, bez prestige a bez resetovania.

## Spustenie
Statický web, bez bundlera. Otvor cez lokálny HTTP server (`python -m http.server 8080`) alebo GitHub Pages; Three.js r128 a PeerJS 1.5.2 sú pôvodné pripnuté CDN závislosti. Na mobile joystick, na PC WASD/šípky. Vylepšenia: ostan na sivom nákupnom boxe pred bistrom približne 1,15 s; ďalšia kúpa až po vystúpení a návrate. Hostiteľ uchováva spoločný progres v localStorage. Sólo nepotrebuje funkčné PeerJS spojenie. Bez serverovej databázy sa spoločný svet zatiaľ nespúšťa bez hostiteľa.
## Štruktúra
- `index.html`: kostra UI a zoradené deferred skripty.
- `css/game.css`: mobilné UI.
- `src/state.js`: uloženia, konfigurácia, ekonomika a nákupné plochy.
- `src/scene.js`, `materials.js`, `world.js`, `upgrades-world.js`, `characters.js`: 3D prezentácia.
- `src/gameplay.js`, `customers.js`, `input.js`: simulačná logika, trasy a ovládanie.
- `src/ui.js`, `feedback.js`, `network.js`, `main.js`: rozhranie, komunikácia, hlavný cyklus.
Ide o samostatné klasické JS skripty so zdieľaným kontextom, bez komplikácie bundlerom; načítavajú sa v deklarovanom poradí.

## Vývoj
[40 nápadov a roadmapa](docs/ROADMAP.md). Prvý blok opravuje potvrdené zdrojové chyby v polohe zákazníkov, objednávkach, ukladaní, interakciách a nákupoch. Progres zo starého kľúča `bistroV3` sa migruje na rovnakom origin; prechod zo súboru na inú doménu automaticky nepresunie údaje prehliadača. Žiadny reset v UI. Po dosiahnutí jednorazových upgradov funguje opakovaný trvalý rozvoj podniku.
## Testy
`npm install --ignore-scripts` a `npm test`. Node testuje herné pravidlá, reálne objekty Three.js so stubom GPU rendereru, nie fyzický WebGL výkon alebo živé PeerJS spojenie.

## Blok 0.5 — nové pozemky
Jedáleň (950 €, reputácia 24) pridá tri funkčné stoly na západnom pozemku. Parkovisko (520 €, reputácia 12) skráti interval príchodu hostí o 12 %. Sivé plochy pri pozemkoch spustia výstavbu (18/10 s herného času). Rozostavaná stavba sa ukladá, ďalší nákup sa zablokuje. Staré uloženia z deviatich stolov sa doplnia na dvanásť bez straty dát. Co-op vyžaduje rovnakú verziu hry u oboch hráčov.

## Blok 0.6 — zásobovanie a obsluha
Debnička stojí 32 €, kapacita skladu je 34 + 20 za úroveň skladu, veľkosť dodávky je 10 + 8 za úroveň. Zaplatená debnička sa pri vrátení, zahodení alebo odpojení hosťa uloží ako predplatená. Pri nulových zásobách a nedostatku peňazí možno čerpať dodávateľský úver, ktorý sa splatí z ďalších tržieb. Výdajný pult umožňuje odložiť hotové jedlo z kuchynskej strany a vyzdvihnúť ho zo strany jedálne. Čašník prenáša len skutočne pripravené jedlo, pri zrušení objednávky alebo načítaní ho vráti do zásoby. Trasy zohľadňujú kolízie aj novú jedáleň.

## Blok 0.7 — živá prevádzka
Raňajky, obed, popoludnie, večera a noc majú odlišný dopyt. Štyri typy hostí majú rozdielne čakanie a prepitné. Pri plných stoloch čakajú maximálne traja hostia vo viditeľnom rade a postupne sa usádzajú; neobslúžení odídu bez resetu. Zákazníci využívajú navigáciu po kolíznej mape. Na ulici jazdí dekoratívne vozidlo a vybudované parkovisko má tri zaparkované autá.

## Blok 0.8 — pekáreň
Pekáreň za 1 350 € a reputáciu 32 sa stavia 22 sekúnd na severovýchodnej parcele. Sivý box je pri zadnom sklade. Cesto spotrebuje dve jednotky surovín a dá sa upiecť v jednej z dvoch samostatných pecí: croissant (+9 €) alebo koláč (+15 €). Pripravené jedlo sa obsluhuje existujúcim cyklom alebo odovzdá na spoločnom pulte. Nové pečivo sa objaví v dopyte až po dokončení stavby. Pôvodný kuchár pripravuje iba pôvodné jedlá.

## Blok 0.9 — noví zamestnanci
Pekár (1 800 €, reputácia 45, hotová pekáreň) chodí k pracovisku, pripraví cesto, pečie a prenesie výsledok na spoločný pult. Upratovač (1 100 €, reputácia 40) fyzicky prichádza k špinavým stolom, kontroluje stav a čistí. Obaja sa kupujú na sivých boxoch v zadnom dvore. Obsluha a hráči nemôžu získať rovnaké jedlo alebo odpad dvakrát. Po obnovení hry sa skutočne držané cesto/jedlo vráti do príslušnej zásoby. Mzdy zatiaľ nie sú zavedené.

## Blok 0.10 — údržba a recyklácia
Zariadenia sa opotrebujú používaním; pri 25 % sa dajú preventívne servisovať pri rozvádzači, pri 100 % nastane porucha. Dve úrovne preventívneho servisu znižujú opotrebenie. Recyklácia (420 €, reputácia 16) vypláca 1 € za jednotku skutočne odovzdaného odpadu. Obsah vrecka sa neznižuje pri odpojení hosťa alebo zahodení a pri odovzdaní sa vyplatí iba raz. Všetky nové nákupy sú fyzické sivé boxy v zadnom dvore.

## Blok 0.11 — objednávky mimo stolov
Výdajňa so sebou (850 €, reputácia 18) a donáška (1 600 €, reputácia 35) sa stavajú na západnom dvore. Každá vytvára jednu nezávislú objednávku s časovým limitom, pevnou cenou pri prijatí a vlastným miestom odovzdania. Vyžaduje správne jedlo a fyzickú blízkosť; odmena sa započíta len raz. Kuchár aj pekár zohľadňujú tieto objednávky. Viditeľný zákazník/kuriér signalizuje aktívny výdaj. Nevyžaduje obsadenie stola.

## Blok 0.12 — drive-through
Nákup za 2 600 € (reputácia 50) na východe parkoviska otvára priľahlý pozemok a časovanú stavbu 26 s. Auto vchádza z existujúcej ulice, dorazí k okienku po 5 s, prijme správne jedlo a odchádza. Hráč stojí na oddelenom chodníku, nie v jazdnom pruhu. Aktívna objednávka, príchod a odchod sa ukladajú. Ide o herné vozidlo a vyznačenú trasu, nie plnú dopravnú simuláciu.

## Revizia 0.13 — hrateľnosť a modernizácia
Hostia platia automaticky, odídu a uvoľnia stôl. Ak hráč alebo upratovač nezasiahne, stôl sa po 12 s uvoľní sám. Stavby kupuješ na malých zapustených značkách pri tom, čo sa mení. Hotové značky miznú, zamknuté nadväzujúce značky sa ukážu až po predpoklade. Ceny podľa kategórie ovplyvňujú dopyt; prijaté objednávky si zachovajú cenu. Prevádzka má prehľad tržieb, výdavkov, spokojnosti a objednávok. Menu umožňuje pauzu, nastavenia a bezpečný odchod. Sólo pauza pozastaví simuláciu, aktívny co-op pokračuje pre druhého hráča.

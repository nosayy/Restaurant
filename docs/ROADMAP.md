# Bistro vo dvoch — trvalý rozvoj (40 nových nápadov)
Zásady: jedna súvislá mapa, žiadny prestige, rebirth, sezónny wipe ani tlačidlo reset. Budovy sa kupujú fyzicky na sivých plošinách pri pozemku; podržanie na ploche, kontrola peňazí hostiteľom, viditeľná výstavba, uloženie. Vlastníctvo objektov je trvalé. Nič neodomyká povinný nový svet. Pri vysokej úrovni majú manuálna hra a spolupráca stále hodnotu. Nasledujúce sú návrhy, nie hotové funkcie.
## Rozširovanie jednej mapy
1. Rozšíriteľná hlavná jedáleň: kúpa susedného pozemku a priechod zo súčasnej budovy.
2. Prístavba pekárne s vlastnými pecami a objednávkami pečiva.
3. Drive-through okienko s autami na existujúcej ceste.
4. Výdajňa donášok a parkovisko pre kuriérov.
5. Oddelená cukráreň a chladiaci vitrínový pult.
6. Zimná záhrada s presklenou strechou a celoročným sedením.
7. Súkromný salónik pre skupinové rezervácie.
8. Detský kútik, toalety a komfortné spoločné zázemie.
## Kuchyňa a zásoby
9. Recepty z viacerých surovín, napríklad cesto, mäso a zelenina.
10. Samostatné stanice prípravy, varenia a finálneho servírovania.
11. Kvalita jedla podľa správneho času prípravy, bez zbytočného mikromanažmentu.
12. Objednávanie surovín od dodávateľov cez dodaciu zónu.
13. Chladničky, mrazničky a regály s rôznymi kapacitami.
14. Umyváreň riadu, čisté taniere ako opakovane použiteľné vybavenie.
15. Plánovaná údržba spotrebičov pred ich poruchou.
16. Separovanie odpadu, recyklácia a znižovanie nákladov na odpad.
## Zákazníci a každodenná prevádzka
17. Rôzne skupiny hostí: pracujúci, rodiny, turisti a stáli zákazníci.
18. Raňajkové, obedové a večerné špičky s odlišným dopytom.
19. Skupinové objednávky a rezervácie stolov.
20. Čakacia zóna pri plnej reštaurácii a zrozumiteľný rad hostí.
21. Anonymná spätná väzba hostí podľa času, kvality a čistoty.
22. Opakované návštevy stálych hostí podľa spokojnosti.
23. Cateringové objednávky pre externé podujatia bez zmeny mapy.
24. Rôzne druhy objednávok: na mieste, so sebou a donáška.
## Personál a kooperácia
25. Zamestnanci s rôznymi rolami (barista, pekár, upratovač).
26. Školenia zamestnancov a trvalé špecializácie.
27. Smenný plán a férové mzdy, automatizácia sa kupuje postupne.
28. Priradenie personálu ku konkrétnej stanici alebo zóne.
29. Spoločný sklad a bezpečné rezervácie surovín pri súbežných akciách.
30. Kooperatívny rozpis úloh, jednoduché odovzdávanie objednávok.
31. Reconnect hráča s obnovením inventára a pozície, hostiteľské zálohy.
32. Trvalý zdieľaný svet pre neskoršie hranie aj bez pôvodného hostiteľa (vyžaduje serverové úložisko; nie fingované P2P).
## Nekonečný ekonomický a vizuálny progres
33. Trvalé investície do značky, ktoré postupne zvyšujú výnos (základ pad Rozvoj už je v prvej verzii).
34. Nové recepty, denné špeciality a sezónne suroviny bez straty odomknutých jedál.
35. Vlastné cenové stratégie podľa kategórie jedál, nie len tri globálne možnosti.
36. Priebežná renovácia kuchyne a dekorácií; pôvodné budovy ostanú vlastníctvom hráčov.
37. Pasívne podnikateľské zmluvy a výnosy z pravidelných objednávok (vyvážené).
38. Rozvoj okolia: parkovisko, chodníky, osvetlenie, záhrada, zastávka.
39. Živý svet: počasie, dážď, svetlo, výklady, doprava a davy podľa dennej doby.
40. Dlhodobé investičné projekty s rastúcimi úrovňami, štatistikami a skutočnými viditeľnými úpravami na jednej mape.

## Poradie realizácie
1. Stabilita uloženia, fyzické nákupy, ovládanie a autentický co-op; testovať na zariadení.
2. Suroviny, stanice, ekonomika, zákazníci — manuálny cyklus zábavný pred automatizáciou.
3. Fyzické prístavby a rozšírenia existujúcej mapy, potom personál.
4. Dlhodobé projekty, vizuál, optimalizácia, trvalý online svet bez resetu.

## Implementácia 0.5
- 1: západná jedáleň s tromi obsluhovanými stolmi, fyzická výstavba, trvalé uloženie.
- 38: prvé rozšírenie infraštruktúry — samostatná plocha parkoviska s vplyvom na dopyt. Autá a doprava ešte nie.
- Ďalšie body ostávajú plánom.

## Implementácia 0.6
- 12–13: platené dodávky a limit skladu; ochrana proti trvalému bankrotu.
- 29–30: bezpečné odovzdávanie pripravených jedál cez existujúci výdajný pult.
- Stabilita personálu: čašník používa prekážkovú navigáciu, účtuje jedno jedlo len raz a vráti ho pri zrušení.

## Implementácia 0.7
- 17–18: štyri profily hostí, päť období dopytu a výber jedál.
- 20: viditeľný čakací rad s trvalým uložením a FIFO usádzaním.
- 38–39: parkované vozidlá a dekoratívna doprava; ďalšia infraštruktúra a počasie ostávajú plánom.

## Implementácia 0.8
- 2: pekáreň na severovýchodnej parcele, sivý nákupný box, fyzická časovaná výstavba, dva recepty.
- 9–10: prvý viacstupňový recept (cesto -> pečenie), oddelené stanice. Samostatné druhy surovín ešte nie.
- 34: croissant a koláč v existujúcom objednávkovom systéme.

## Implementácia 0.9
- 25: pekár a upratovač, nákup priamo vo svete, časované fyzické úlohy s navigáciou a autoritatívnym stavom.
- 27–28: prvé rozdelenie úloh podľa stanice/role (mzdy, výber smien a vlastné priradenie ešte nie).

## Implementácia 0.10
- 15: používaním rastúce opotrebenie, preventívny servis pri rozvádzači a dve úrovne investície do údržby.
- 16: recyklačné nádoby a jednorazové vyplatenie reálneho obsahu odpadového vrecka.

## Implementácia 0.11
- 4, 24: dve samostatné trvalo kúpené výdajne so sebou a pre kuriérov, samostatné objednávky a výplaty. Kuriérsky automobil ešte nie.

## Implementácia 0.12
- 3: trvalý drive-through na východe mapy s vlastnou fyzickou trasou auta, časovanou objednávkou a bezpečným peším prístupom.

## Revizia 0.13 — najskôr hrateľnosť
- 21, 35: ceny podľa kategórie a nemenná cena objednávky, hodnotenie podľa čakania, prevádzkový prehľad.
- Opravený zásadný blokujúci cyklus: automatická platba, odchod, časované uvoľnenie stola; manuálne upratanie ostáva rýchlejšie.
- Nákupné značky rozdelené podľa miesta použitia, hotové značky miznú, ostatné sa zobrazujú v blízkosti hráča.
- Vizuálny smer: súčasné útulné bistro, svetlé drevo, olivová/krémová paleta, kvalitnejšia silueta, čitateľná kamera, rozdelenie kuchyne a exteriéru, stručné HUD.
- Vývoj ďalšieho obsahu pozastaviť, kým neprejde herná slučka a vizuálny QA.

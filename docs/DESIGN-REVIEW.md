# Revizia hrateľnosti a grafiky
Referencie: aktívne obsluhovanie, varenie a rozvoj vlastnej reštaurácie v [Restaurant Tycoon 3](https://www.roblox.com/games/119048529960596/Restaurant-Tycoon-3) a [rozhovor s jeho autorom na Roblox DevForum](https://devforum.roblox.com/t/creator-spotlight-how-ultraw%E2%80%99s-love-for-food-became-a-trending-tycoon/3840933). Nejde o návrh reprodukovať konkrétne mapy, grafiku, modely ani rozhranie. Relevantné sú permanentný rozvoj, priestorovo čitateľné pracoviská, samostatné investície a jednoduchý úvodný cyklus. PlateUp/Overcooked nie sú vhodná hlavná referencia pre tento nekonečný tycoon.
## Zmeny
- Platby automaticky, jasný odchod a záložné časované upratanie: nikdy nezastaviť celý podnik pre tri obsadené stoly.
- Každá nákupná značka je v svojom funkčnom priestore. Nákup stojí hráča skutočné peniaze; neexistuje UI nákup budov. Hotové značky sa odstránia.
- Útulný súčasný štýl: olivovo-krémová paleta, jemná kresba plôch, drevené stoly, čisté zóny, pešia sieť, mosadzné detaily, vyšší uhol kamery, kompaktné rozhranie.
- Pri každom ďalšom bloku overiť úvodný cyklus, mobilnú čitateľnosť, priechodnosť, ukladanie a skutočný herný render. Nové mechaniky nesmú nahrádzať hrateľnosť a dôkaz.

## Kontrola reálneho WebGL renderu
Prvá sada snímok odhalila vyblednuté povrchy (canvas textúry bez sRGB), prekryté nápisy a stále príliš výrazné obdĺžniky. Opravené sRGB materiály, fyzické nápisy na fasáde a kruhové mosadzné nákupné značky s detailom iba nablízku. Interakcie, rozmery mapy a ekonomika zostali zachované.

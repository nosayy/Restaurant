# Restaurant — návrh herného dizajnu

Schválený smer: Hotel Tycoon ako referencia kamery, čitateľnosti a manažmentu; jedno mesto, jedna reštaurácia, permanentný progres. Nasledujúce parametre sú návrhy na overenie.

## Základný cyklus
Príchod skupiny → pridelenie voľného stola → objednávka → príprava v kuchyni → doručenie → konzumácia → platba → odchod → upratanie. Každý krok je viditeľný v 3D. Fronty, rezervácia stola a pracoviska zabránia duplicite. Pri nedostatku kapacity zákazník odíde, nie zablokuje simuláciu.

## Prvá hrateľná verzia
Malá budova s jedálňou, kuchyňou, skladom a vstupom; okolitá ulica a chodník. Navrhované 3 stoly, 1 kuchár, 1 čašník, 3 recepty. Hráč nastavuje ceny, nakupuje zásoby, zlepšuje kapacitu a prijíma pracovníkov. Kliknutie na zariadenie otvorí jeho kontextový panel. Kamera izometrická ortografická, posun, pinch zoom, voliteľná rotácia. Bez joysticku.

## Rozvoj
1. Základný cyklus a čitateľný 3D rez budovou.
2. Rozšírenie miestností, vybavenie, ďalšie recepty a zamestnanci.
3. Dodávky, sklad, hygiena, mzdy, reputácia, denný dopyt.
4. Pozemky, terasa, poschodia, pekáreň, bankety, parkovanie.
5. Mesto so štvrťami, premávkou a udalosťami; simulácia vzdialených častí v nižšej frekvencii.
6. Spoločný CO-OP s autoritatívnou ekonomikou a trvalým ukladaním.

## Architektúra
Oddeliť simuláciu od renderu; pevný krok simulácie, stav s unikátnymi ID, rezervácie zdrojov, transakcie, verzované uloženie. Render interpoluje animácie. Navigácia po priechodnej sieti, overenie dostupnosti pri výstavbe. Instancing opakovaných objektov, LOD a obmedzené tiene. CO-OP príkazy navrhovať od začiatku, transport a server vybrať po prototypovaní.

## Akceptácia prvého bloku
Aspoň 20 po sebe obslúžených skupín bez zaseknutia, správna bilancia zásob a peňazí, žiadna dvojitá rezervácia, uloženie a obnova, mobilný dotykový test, snímky reálneho WebGL renderu. Cieľ 60 FPS na referenčnom zariadení, až meranie potvrdí výsledok. Žiadne deklarovanie hotovej hry pred testami.

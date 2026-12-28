# Grafika a animácie — návrh

## Výtvarný smer
Hotel Tycoon ako referencia čitateľnosti a štylizácie, nie kopírovanie assetov. Originálny detailný farebný 3D svet, zaoblené hrany, konzistentné proporcie, teplé interiéry, mäkké tiene. Izometrická ortografická kamera, zoom a posun, automatický rez stien a výber podlažia. Žiadne sivé upgrade bloky. Nábytok a zariadenia musia byť rozpoznateľné podľa siluety a detailov.

## Produkcia modelov
Modulárne GLB/glTF stavebné diely, nábytok, kuchynské zariadenia, riad, jedlá, zásoby, vozidlá, vegetácia a postavy. Jednotná mierka v metroch, pivot na podlahe, oddelené pohyblivé časti, zdieľané materiály a textúry. Pri externých modeloch overiť licenciu a evidovať zdroj, autora a úpravy. Najprv vytvoriť reprezentatívnu miestnosť a schváliť vizuálny štandard pred masovou výrobou.

## Animácie
Postavy: idle, walk, sit, eat, pay, carry, serve, clean, chop, stir, cook, bake, unload, repair. Použiť zdieľaný rig a klipy podľa rolí, plynulé prechody, správne uchopenie predmetov a ukotvenie sedenia. Simulácia je autoritatívna; animácia nesmie sama vytvárať objednávky, jedlá ani platby. Zariadenia: dvere, para, kontrolky a pohyblivé časti podľa stavu. Vozidlá: jazda, parkovanie, vykladanie. Výstavba: vizuálna montáž bez umelého čakania. Prostredie: denný cyklus, stromy, počasie.

## Výkon
Instancing opakovaných objektov, zdieľané geometrie a materiály, atlasovanie, LOD, frustum culling, obmedzené dynamické tiene a častice. Vzdialené postavy animovať v nižšej frekvencii, mimo záberu simulovať bez renderu. Navrhované profily low/medium/high s rovnakou hernou logikou. Cieľ 60 FPS na referenčnom Android zariadení; rozpočty draw calls, trojuholníkov a pamäte stanoviť meraním prototypu, nie odhad vydávať za výsledok.

## Akceptácia
Reálne WebGL snímky pri rôznom zoome, žiadne zakryté pracoviská, správne sedenie a uchopenie, žiadne viditeľné prechádzanie stenami, animácie zodpovedajú stavu úlohy. Meranie FPS a frame time pri malej aj rozšírenej prevádzke. Modely a animácie zatiaľ nevytvorené.

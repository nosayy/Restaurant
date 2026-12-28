# Technická architektúra — návrh

## Stack
Statický GitHub Pages klient, HTML/CSS/ES modules bez bundlera, Three.js s pripnutou verziou po kompatibilitnom teste, WebGL2, glTF/GLB, IndexedDB. Node test runner a Playwright pre CI; npm len pre vývojové testy, nie runtime. Izometrický manažment nepotrebuje plný rigid-body engine: navigácia a kolízie na mriežke, animované rekvizity. Jolt až pri preukázanej potrebe. Server CO-OP samostatne, poskytovateľ otvorený.

## Súbory
index.html, css/{base,hud,panels}.css; src/core/{bootstrap,clock,commands,events}.js; src/sim/{state,economy,customers,orders,staff,inventory,construction,demand,navigation}.js; src/data/{recipes,equipment,rooms}.js; src/render/{scene,camera,assets,buildings,characters,animation,quality}.js; src/ui/{hud,panels,input,menu}.js; src/save/{schema,storage,migrations}.js; src/net/{protocol,transport,authority}.js; assets/{models,textures,audio}/; tests/; docs/. Súbory vytvárať podľa potreby, nie prázdne makety.

## Simulácia
Čistý serializovateľný stav, stabilné ID, peniaze v centoch, seedované RNG. Navrhovaný krok 100 ms; render requestAnimationFrame s interpoláciou. Príkazy validovať a aplikovať atomicky na hranici kroku, udalosti pre UI a render. Obmedziť catch-up po návrate z pozadia; žiadne nekontrolované offline zarábanie. Stavové automaty zákazníkov a úloh s timeoutom a uvoľnením rezervácií. Navigácia A* na mriežke s cache a invalidáciou pri výstavbe, dvere a poschodia cez graf spojení. Render nikdy nemení ekonomiku. Žiadne cyklické závislosti medzi modulmi.

## Výkon
Cieľ 60 FPS (16.7 ms/frame) na POCO X7 Pro, zatiaľ nemerané. Instancing, zdieľané materiály, atlas, LOD, culling, pooling, obmedzenie DPR a tieňov podľa profilu. Simulácia vzdialených štvrtí agregovaná. Merať p50/p95 frame time, draw calls, trojuholníky, pamäť a dlhodobé úniky. Navrhované počiatočné rozpočty 150 draw calls, 200k viditeľných trojuholníkov a DPR max 1.5 na strednom profile; upraviť po meraní, nie garantované limity.

## Testovanie a nasadenie
Čisté jednotkové testy ekonomiky, objednávok, rezervácií, navigácie a uloženia. Deterministický headless test minimálne 20 skupín, potom dlhý soak. Playwright reálny WebGL, screenshoty, mobilné gestá, chyby konzoly, reload. CI syntax + testy + browser pred Pages deploy. Asset manifest s licenciami, pripnuté závislosti, žiadne tajomstvá v klientovi. Záznam meraní a známych chýb. Implementácia zatiaľ nezačala.

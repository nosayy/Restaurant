# First integration block (2026-12-27)
Source: owner-uploaded bistro-vo-dvoch-v3.html, Restaurant main initially README-only. 13 classic JS scripts, independent CSS, physical 12-pad upgrade yard, no reset UI, versioned full save compatible with previous same-origin bistroV3 data. Permanent repeatable brand level; full 40-item roadmap is proposed, not implemented.
Local: 20/20 Node checks passed using available Three.js 0.180.0 geometry and GPU/DOM stubs; GitHub workflow installs the game's actual pinned 0.128.0. Tests cover boot/frame, migration, full persistence, malformed values, accessible pads, purchase limits and enter/leave latch, station proximity, progress isolation, real customer world coordinates, payment/departure and cleanup, power failure AI guard, guest authorization, day rollover and guest save ownership. No measured mobile GPU performance, actual two-device PeerJS network/latency test or visual acceptance yet. World still belongs to the host/browser, not a persistent cloud backend. Source CDN dependencies unchanged. Test actual new URL on mobile before wider changes.

## Blok 0.5
24/24 lokálnych testov vrátane ceny a jednorazového odpočtu, obnovy rozostavanej stavby, dverí a dosiahnuteľnosti všetkých troch nových stolov po mape, migrácie deviatich stolov. Rozšírenia: jedáleň a parkovisko. GPU a živé dvojzariadenie neoverené; Node s dostupnou Three.js 0.180.0.

## Blok 0.6
30/30 lokálnych testov. Pridané: platené dodávky, limit skladu, výdaj medzi hráčmi, bezpečná rezervácia jedla čašníkom, obnovenie po zrušení/uložení, trasy všetkých 12 stolov, simulovaná obsluha v západnej jedálni, záchrana zadlženého bistra bez resetu. Node Three.js 0.180.0 so stubom GPU; živý multiplayer a výkon na mobile neoverené.

## Blok 0.7
35/35 lokálnych testov: FIFO rad a jeho obnovenie, maximálna kapacita a odchod, dopyt a typy zákazníkov, stav parkoviska, kolízie zákazníkov na všetkých 12 trasách. GPU, živé dvojzariadenie a vizuálny dojem na mobile ešte neoverené.

## Blok 0.8
40/40 lokálnych testov vrátane úhrady a obnovy výstavby, dosiahnuteľnosti všetkých pekárenských staníc, spotreby surovín, migrácie piatich jedál, zachovania cesta a odomknutia dopytu. Node so stubom GPU; vizuál a živý co-op ešte neoverené.

## Blok 0.9
45/45 lokálnych testov vrátane nákupu zamestnancov a závislosti od pekárne, fyzického pohybu pekára, pozastavenia pri poruche, obnovy cesta, pohybu upratovača do prístavby a zrušenia súbežnej úlohy. Skutočná grafika a živé dvojzariadenie ostávajú neoverené.

## Blok 0.10
50/50 lokálnych testov vrátane opotrebenia a preventívnej údržby, uloženia poruchy, presného obsahu odpadového vrecka, obnovy po odpojení a jednorazového vyplatenia recyklácie. Skutočná grafika a živé dvojzariadenie stále neoverené.

## Blok 0.11
54/54 lokálnych testov vrátane fyzickej výstavby a trasy k obom miestam, presného odovzdania jedla a jednorazovej odmeny, migrácie a časového limitu objednávok, produkcie bez obsadenia stola. Živý co-op a výsledný vizuál na mobile stále neoverené.

## Blok 0.12
57/57 lokálnych testov vrátane hotovej stavby a dosiahnuteľnosti chodníka, oddelenia jazdného pruhu, zakázanej obsluhy pred príchodom vozidla, jednorazového vyplatenia a obnovy odchodu, polôh vizuálneho vozidla. GPU a živé dvojzariadenie neoverené.

## Revizia 0.13
65/65 testov s presnou Three.js r128 (lokálne získaná pôvodná CDN distribúcia). Integračný scenár: štart s 120 €, tri stoly, manuálne trasy ku kuchyni a hosťom, najmenej desať obslúžených hostí bez zakúpenia ďalšieho stola alebo zamestnanca; úspešne sa overilo uvoľnenie všetkých troch stolov aj ďalší príchod hostí. Druhý integračný scenár: 21 konečných nákupov na mape, overené dosiahnuteľné značky, trvalé uloženie. Testy zahŕňajú ostatné prevádzky a co-op autoritu, ale nie spojenie dvoch skutočných zariadení. Lokálny Chromium wrapper nemá binárku a inštalačný CDN vrátil 403; pridaný samostatný skutočný Playwright/WebGL job s päť snímkami do GitHub CI.

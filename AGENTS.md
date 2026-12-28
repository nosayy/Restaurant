# Restaurant — pravidlá vývoja

## Vízia
Jedno veľké živé mesto, jedna hlavná reštaurácia rastúca z malej prevádzky na najväčšiu v meste. Názov Restaurant. Žiadny prestige, rebirth, reset ani povinné ďalšie prevádzky.

## Herný a vizuálny smer
Inšpirácia Hotel Tycoon: štylizovaný detailný 3D svet, izometrická kamera s posunom a zoomom, čitateľné miestnosti, animovaní zákazníci a zamestnanci. Originálne modely a rozhranie. Hráč riadi podnik dotykom, nie povinným ovládaním avatara. Fyzické dodávky, varenie a logistika sú viditeľné animované procesy. Výstavba a investície priamo v kontexte miestností, bez sivých nákupných blokov. Permanentný progres, sólo a spoločný CO-OP. Žiadne nútené reklamy ani umelé časové bariéry.

## Pracovný postup
Android-first, čisté HTML/CSS/JS, modulárny 3D engine, GitHub Pages. Najprv funkčný ucelený herný cyklus, potom rozšírenia. Pred zmenou čítať aktuálny kód a plán. Samostatne testovať logiku, reálny render, mobilný výkon, ukladanie a priechodnosť. Po dvoch neúspechoch zmeniť diagnostický prístup. Commitovať overené zmeny, zaznamenávať stav a neoznačovať neoverené funkcie za hotové. Hostiteľ autoritatívny nad ekonomikou; trvalý online svet vyžaduje samostatne vyriešenú serverovú architektúru.

Vývoj po ucelených etapách: priebežné commity neblokujú ďalšiu implementáciu; komplexné testy a opravy až po dokončení funkčného celku. Nečakať na CI po každej drobnosti.

QA: run focused deterministic tests before full browser journeys. Browser waits must be bounded and report state and errors on failure; customer throughput checks must detect lack of progress rather than wait for the entire target. Do not repeatedly rerun unchanged failing scenarios.

## Záväzný režim dokončenia hry
Najprv implementovať všetky schválené herné systémy v ucelených blokoch. CI je manuálne spúšťané; počas implementácie iba lokálne kontroly syntaxe a integrácie. Po dokončení vykonať jeden komplexný QA cyklus, zhromaždiť chyby, opraviť ich hromadne a vykonať záverečný regresný cyklus. Nezastavovať vývoj čakaním na jednotlivé testy. Neoverené mechaniky označiť ako implementované, nie ako akceptované.

## Updated gameplay direction
Hybrid isometric management and playable owner mode approved by user. Preserve management systems, add direct movement and meaningful contextual work, then multiplayer avatars. Do not remove management mode. Mobile joystick and keyboard support.

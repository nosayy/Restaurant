# CO-OP a ukladanie — návrh

## Spoločný svet
Navrhovaní 2–4 rovnocenní hráči, jedna reštaurácia, spoločné financie, zásoby, zamestnanci a progres. Každý má vlastnú kameru a otvorené panely. Žiadne povinné rozdelenie rolí. Pozvánky a opätovné pripojenie. Limit hráčov ešte schváliť.

## Autorita
Jedna autoritatívna simulácia prijíma príkazy s ID hráča, sveta, príkazu a očakávanou revíziou. Validuje oprávnenia, cenu, zásoby, kolízie a dostupnosť. Atomicky vykoná zmenu a zvýši revíziu. Opakované ID nesmie zopakovať transakciu. Klienti dostávajú snapshot a následné delty, pri medzere vyžiadajú snapshot. Súbežné nákupy posledného kusu: úspech najviac jedného. Výstavba s krátkou rezerváciou plochy, ktorá po odpojení zanikne.

## Ukladanie
Verzovaná schéma: ID sveta, revízia, čas simulácie, RNG, peniaze v centoch, transakcie, parcely, miestnosti, zariadenia, zásoby, pracovníci, zákazníci, objednávky, rezervácie a úlohy. IndexedDB pre sólo, atomické snapshoty, dve posledné platné zálohy, validácia a migrácie, export/import. Navrhovaný autosave každých 30 sekúnd a po významných transakciách. Pri obnove rekonštruovať navigáciu a render zo stavu, nie zo serializovaných 3D objektov. Pri poškodení obnoviť poslednú platnú zálohu a informovať hráča. Žiadny automatický reset.

## Sieťové varianty
A: PeerJS prototyp, hostiteľ autoritatívny, bez garancie dostupnosti po odchode hostiteľa; pri strate spojenia zastaviť mutácie klientov. B: autoritatívny server s trvalým úložiskom, autentifikáciou a členstvom sveta; umožní hrať bez zakladateľa. GitHub Pages zostáva klientsky hosting, nie server. Odporúčaný cieľ B, poskytovateľ a rozpočet ešte otvorené. Žiadne platené služby bez schválenia. Sólo funguje bez servera. Prázdny svet navrhujeme pozastaviť; offline príjem otvorený.

## Bezpečnosť
Server nepreberá klientské zostatky ani ceny. Validácia schémy a limitov, autentifikácia, autorizácia členstva, rate limit, ochrana proti replay, žiadne tajomstvá v klientskom kóde. Destruktívne zmeny sveta len explicitne oprávnenou osobou; pravidlá vlastníctva ešte schváliť.

## Testy
Súbežné nákupy, duplicitný príkaz, oneskorenie, strata spojenia, reconnect, poškodený snapshot, migrácia verzie, obnovenie rozpracovanej objednávky, výpadok počas transakcie, neoprávnený prístup. Reálny test dvoch klientov a dlhá simulácia. Žiadna deklarácia trvalého CO-OP pred serverovým testom. Implementácia zatiaľ nezačala.

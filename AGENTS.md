# Restaurant — zásady vývoja
- Main a aktuálne testy sú zdroj pravdy; čítaj súbory pred zmenou.
- Jedna súvislá mapa, nekonečný permanentný progres, žiadny prestige, rebirth ani povinný reset. Budovy/rozšírenia kupovať na fyzických sivých plochách na mape, nie v UI obchode.
- Vanilla HTML/CSS/JS bez bundlera, Android-first, zachovať sólo a co-op. Hostiteľ autoritatívny nad ekonomikou. Nikdy netvrdiť, že PeerJS bez servera zachová svet po odchode hostiteľa.
- Opravy, testy, commit, overenie CI a nasadenia pred deklarovaním hotového bloku. Nevymieňať funkčný systém bez dôvodu. Roadmap: docs/ROADMAP.md.
- Priorita po revízii 0.13: žiadne ďalšie mechaniky, pokiaľ je blokovaný základný herný cyklus alebo vizuálne QA. Overiť minimálne desať hostí v pôvodnom bistre, všetky nákupné plochy a reálny browser job. Vizuálny smer a referencie: docs/DESIGN-REVIEW.md. Hotové značky skryť, nové rozmiestňovať pri konkrétnej funkcii.

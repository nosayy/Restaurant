# Katalóg obsahu — návrh

## Vybavenie
Sporák (varenie), gril (grilovanie), pec (pečenie), fritéza (vyprážanie), chladnička (chladené zásoby), umývačka (obeh riadu), kávovar (nápoje), pracovný pult (príprava), regály, stoly, stoličky, pokladňa, výdajný pult, vozíky. Každý typ má stabilné ID, rozmery, pivot, cenu, kapacitu, pracovné sloty, náklady, požadované prípojky, navigačné body, model a animácie. Investícia mení reálnu kapacitu, kvalitu, čas alebo náklady; žiadne čisté násobiče. Presun a predaj nesmú zničiť rezervované zdroje ani zablokovať cestu.

## Miestnosti
Jedáleň, kuchyňa, sklad, chladiaci sklad, umývareň, bar, pekáreň, cukráreň, terasa, VIP salónik, banketová sála, oddychová miestnosť, zásobovacia rampa, drive-through. Každá má účel, požiadavky, kapacitu, povolené vybavenie, vstupy/výstupy a prevádzkové náklady. Rozširovanie jednej hlavnej reštaurácie bez resetu.

## Recepty
Základ: burger, hranolky, polievka, sendvič, káva, nápoje. Rozšírené: pizza, cestoviny, steak, šalát, dezerty, pečivo. Prémiové: morské plody, sushi, viacchodové menu. Každý recept má ID, suroviny v jednotkách, postup krokov, požadované pracoviská, čas, porciu, model jedla, cenu a preferencie hostí. Rezervovať zásoby pri prijatí objednávky, spotrebovať raz pri príprave, uvoľniť nepoužité pri zrušení. Nedostupné recepty označiť alebo dočasne vypnúť. Jedlá sa neobjavia bez prípravy.

## Prvý hrateľný blok
Tri stoly, jeden kuchár a čašník, tri navrhované recepty (burger, hranolky, káva), gril, fritéza, kávovar, pult, chladnička, regál, výdaj a základné čistenie riadu. Ceny a časy až po meraní. Ostatné položky sú backlog, nie hotové funkcie. Obsah pridávať dátovo bez kopírovania logiky.

## Akceptácia
Overiť kompletný tok objednávky, rezerváciu pracoviska a zásob, chýbajúce suroviny, paralelné objednávky, presun zariadenia, nákup a obnovu uloženia. Každý model musí mať evidovaný zdroj a licenciu. Žiadne sivé nákupné plochy.

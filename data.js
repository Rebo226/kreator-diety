// Kategorie w kolejności listy zakupów
const KAT=['Pieczywo','Owoce','Mięso i ryby','Wędliny','Sery','Nabiał i jajka','Warzywa','Reszta'];
// id: nazwa | kategoria | kcal | białko | tłuszcz | węglowodany (na 100 g) | waga sztuki | jednostka | flagi
// flagi: m = nabiał, e = zawiera jajko, c = tylko całe sztuki, h = co pół sztuki, s = zwykle jest w domu, z = sprawdź etykietę (może zawierać mleko)
const PROD_TXT=`
razowy|Chleb żytni razowy|0|220|6.5|1.5|43|35|kromka|cz
chleb|Chleb pszenno-żytni|0|250|8|1.5|50|35|kromka|cz
tostowy|Chleb tostowy pełnoziarnisty|0|250|9|3.5|43|28|kromka|cz
grahamka|Bułka grahamka|0|260|9|2|51|70|szt|hz
tortilla|Tortilla pełnoziarnista|0|300|8.5|7|48|62|szt|hz
pita|Pita|0|265|9|1.5|53|65|szt|hz
banan|Banan|1|95|1|0.3|21.5|120|szt|h
jablko|Jabłko|1|50|0.4|0.4|12|180|szt|
gruszka|Gruszka|1|58|0.5|0.2|14|170|szt|
borowki|Borówki (świeże lub mrożone)|1|50|0.7|0.4|11|||
maliny|Maliny (świeże lub mrożone)|1|43|1.3|0.5|8|||
truskawki|Truskawki (świeże lub mrożone)|1|33|0.7|0.4|6.5|||
cytryna|Cytryna|1|35|0.8|0.3|7|100|szt|
awokado|Awokado|1|165|2|15.5|4|140|szt|h
kurczak|Pierś z kurczaka|2|100|21.5|1.3|0|||
udko|Udo z kurczaka bez kości i skóry|2|125|19|5.5|0|||
indykm|Mięso mielone z indyka|2|130|20|5.5|0|||
wolowina|Mięso mielone wołowe chude|2|170|20|10|0|||
wieprz|Szynka wieprzowa surowa|2|125|21|4.5|0|||
losos|Filet z łososia|2|205|20|13.5|0|||
dorsz|Filet z dorsza|2|78|17.7|0.7|0|||
lososw|Łosoś wędzony|2|170|21.5|9.5|0.5|||
makrela|Makrela wędzona|2|220|20.7|15.5|0|||
szynka|Szynka gotowana|3|105|18|3|1.5|||z
indykw|Polędwica z indyka|3|95|19|1.5|1.5|||z
schab|Schab pieczony|3|130|22|4.5|0.5|||z
kielbasa|Kiełbasa wieprzowa chuda|3|210|17|15|1.5|||z
zolty|Ser żółty (gouda)|4|345|25|27|0.5|20|plaster|m
mozzarella|Mozzarella|4|250|18|19|1.5|125|szt|m
feta|Feta|4|265|16.5|21.5|1|||m
twarog|Twaróg półtłusty|4|130|18.5|4.5|3.5|||m
serekk|Serek śmietankowy do kanapek|4|235|6|22|3.5|||m
jajko|Jajka|5|140|12.5|9.7|0.6|56|szt|ce
mleko|Mleko 2%|5|50|3.4|2|4.8|||m
jogurt|Jogurt naturalny|5|60|4.3|2|6|||m
skyr|Skyr naturalny|5|64|12|0|4|150|kubek|m
wiejski|Serek wiejski|5|100|11.5|4.5|2.5|200|kubek|m
maslo|Masło|5|735|0.7|82|0.7|||m
pomidor|Pomidor|6|19|0.9|0.2|3|150|szt|
ogorek|Ogórek zielony|6|14|0.7|0.1|2.5|200|szt|
papryka|Papryka|6|30|1.2|0.4|5.5|200|szt|
rzodkiewka|Rzodkiewki|6|15|1|0.2|2|||
salata|Sałata|6|14|1.2|0.2|2|||
szpinak|Szpinak (świeży lub mrożony)|6|22|2.7|0.4|1.5|||
cebula|Cebula|6|33|1.3|0.3|6|100|szt|
czosnek|Czosnek|6|150|6.5|0.5|30|5|ząbek|
marchew|Marchew|6|35|0.9|0.3|7|80|szt|
cukinia|Cukinia|6|18|1.3|0.3|2.5|300|szt|
brokul|Brokuł|6|32|3|0.4|3.5|400|szt|
ziemniaki|Ziemniaki|6|75|1.9|0.1|16.5|||
batat|Batat|6|86|1.6|0.1|19|250|szt|
pieczarki|Pieczarki|6|25|2.7|0.4|1.5|||
ogkisz|Ogórki kiszone|6|12|1|0.1|1.5|70|szt|
fasolka|Fasolka szparagowa mrożona|6|30|2.3|0.2|4.5|||
mieszanka|Warzywa na patelnię mrożone|6|40|2.3|0.4|6|||
burak|Buraki gotowane|6|42|1.7|0.1|8.5|||
kapusta|Kapusta biała|6|27|1.5|0.2|4.5|||
szczypiorek|Szczypiorek|6|30|4|0.8|2.5|||
natka|Natka pietruszki|6|45|4|0.6|5|||
platki|Płatki owsiane|7|370|12.5|7|61|||
maka|Mąka pszenna|7|345|10|1.5|73|||s
makap|Mąka pełnoziarnista|7|335|12|2|63|||s
ryz|Ryż|7|350|7|0.7|78|||
gryczana|Kasza gryczana|7|345|12.5|3|65|||
peczak|Kasza pęczak|7|345|9.5|1.5|70|||
bulgur|Bulgur|7|345|12|1.5|68|||
jaglana|Kasza jaglana|7|350|10.5|3|69|||
kuskus|Kuskus|7|360|12.5|1.5|71|||
makaron|Makaron pełnoziarnisty (bez jajek)|7|350|13|2.5|65|||
makryz|Makaron ryżowy|7|355|6.5|0.5|81|||
tunczyk|Tuńczyk w sosie własnym (odsączony)|7|110|25|1|0|120|puszka|
passata|Passata pomidorowa|7|32|1.5|0.2|5.5|||
pomkroj|Pomidory krojone z puszki|7|22|1.1|0.2|3.6|400|puszka|
koncentrat|Koncentrat pomidorowy|7|95|4.5|0.5|17|||
ciecierzyca|Ciecierzyca z puszki (odsączona)|7|125|7|2.5|17.5|240|puszka|
fasola|Fasola czerwona z puszki (odsączona)|7|105|7.5|0.5|15|240|puszka|
kukurydza|Kukurydza z puszki|7|85|2.9|1.2|15|||
soczewica|Soczewica czerwona|7|340|24|1.5|53|||
tofu|Tofu naturalne|7|130|14|7.5|1.5|180|kostka|
kokos|Mleczko kokosowe|7|180|1.8|18|3|||
curry|Pasta curry|7|110|3|5|12|||
owsiany|Napój owsiany|7|45|1|1.3|7|||
olej|Olej rzepakowy|7|885|0|100|0|||s
oliwa|Oliwa|7|885|0|100|0|||s
orzechowe|Masło orzechowe|7|610|25|50|14|||
wloskie|Orzechy włoskie|7|655|15|64|7|||
migdaly|Migdały|7|600|21|51|9|||
pestki|Pestki dyni|7|560|28|46|8|||
slonecznik|Ziarna słonecznika|7|585|21|49|14|||
chia|Nasiona chia|7|440|17|31|5|||
miod|Miód|7|325|0.3|0|80|||s
kakao|Kakao|7|330|22|18|20|||s
czekolada|Gorzka czekolada|7|560|8|40|42|||z
rodzynki|Rodzynki|7|300|3|0.5|71|||
proszek|Proszek do pieczenia|7|100|0|0|25|||s
hummus|Hummus|7|250|7.5|18|13|||
suszone|Suszone pomidory|7|195|5|14|12|||
oliwki|Oliwki|7|135|1.2|13|2|||
musztarda|Musztarda|7|110|6|6|7|||s
majonez|Majonez|7|700|1.3|76|2.5|||e
soja|Sos sojowy|7|60|8|0|6|||s
odzywka|Odżywka białkowa|7|380|75|6|8|30|miarka|ms
`;
const JEDN={kromka:['kromka','kromki','kromek','kromki'],plaster:['plaster','plastry','plastrów','plastra'],szt:['szt.','szt.','szt.','szt.'],'ząbek':['ząbek','ząbki','ząbków','ząbka'],puszka:['puszka','puszki','puszek','puszki'],kubek:['kubek','kubki','kubków','kubka'],kostka:['kostka','kostki','kostek','kostki'],miarka:['miarka','miarki','miarek','miarki']};

// Przepisy na 1 porcję bazową. Składnik z "!" jest porcjowany osobno dla każdej osoby, reszta to wspólna masa.
// "?" = osobno i tylko dla osób z odżywką (silnik sam dobiera ilość 0–45 g)
// sl: s = śniadanie, p = przekąska, o = obiad, k = kolacja; d = na ile dni można zrobić; szt = sztuk z porcji
const R=(id,sl,typ,n,min,d,szt,ing,sp,k,tw)=>({id,sl,typ,n,min,d,szt,ing:ing.split(' ').map(x=>{const o=x.endsWith('?'),i=o||x.endsWith('!');const[a,g]=x.replace(/[!?]$/,'').split(':');return{p:a,g:+g,i,o}}),sp,k,tw:!!tw});
const PRZEPISY=[
// ŚNIADANIA
R('s1','s','Placki','Placki bananowo-owsiane',20,2,5,'banan:120 jajko:112 platki:50 jogurt:60 olej:5 odzywka:20?','cynamon',['Rozgnieć banany widelcem, dodaj jajka, jogurt, płatki i cynamon. Odstaw na 5 minut.','Smaż małe placki na lekko natłuszczonej patelni, po 2 minuty z każdej strony.','Wystudź i przełóż papierem. Smakują też na zimno.']),
R('s2','s','Placki','Placki twarogowe z borówkami',20,2,5,'twarog:150 jajko:56 maka:40 miod:10 olej:5 borowki:80! odzywka:20?','cynamon',['Rozgnieć twaróg z jajkiem i miodem, wmieszaj mąkę.','Uformuj mokrymi dłońmi płaskie placki i smaż po 3 minuty z każdej strony.','Borówki spakuj osobno.']),
R('s3','s','Placki','Placki z jabłkiem i cynamonem',25,2,5,'jablko:130 makap:55 jogurt:130 jajko:56 olej:7 proszek:3 miod:5 odzywka:20?','cynamon',['Zetrzyj jabłka na grubych oczkach.','Wymieszaj jajka, jogurt, miód, mąkę, proszek i cynamon, dodaj jabłka.','Smaż na średnim ogniu po 2–3 minuty z każdej strony.']),
R('s4','s','Placki','Placki z cukinii z fetą',25,2,5,'cukinia:200 jajko:56 makap:45 feta:45 olej:6 szczypiorek:5 jogurt:60!','pieprz, czosnek granulowany',['Zetrzyj cukinię, posól, po 5 minutach mocno odciśnij.','Dodaj jajka, mąkę, pokruszoną fetę i szczypiorek.','Smaż po 3 minuty z każdej strony. Jogurt spakuj jako dip.']),
R('s5','s','Placki','Placki marchewkowe z orzechami',25,2,5,'marchew:80 platki:50 jajko:112 owsiany:60 miod:10 wloskie:12 olej:5 proszek:2 odzywka:20?','cynamon',['Zetrzyj marchew na drobnych oczkach.','Wymieszaj z resztą składników i odstaw na 5 minut.','Smaż małe placki po 2–3 minuty z każdej strony.']),
R('s6','s','Naleśniki','Naleśniki z twarogiem i malinami',30,2,3,'maka:50 mleko:110 jajko:56 olej:4 twarog:110 jogurt:40 miod:8 maliny:80 odzywka:20?','',['Zmiksuj mąkę, mleko, jajka i olej. Usmaż cienkie naleśniki.','Rozgnieć twaróg z jogurtem i miodem, wmieszaj maliny.','Nałóż farsz, zwiń w rulony i ułóż w pojemniku.']),
R('s7','s','Naleśniki','Naleśniki ze szpinakiem i fetą',30,2,2,'makap:55 mleko:120 jajko:56 olej:4 szpinak:120 feta:50 czosnek:5','gałka muszkatołowa, pieprz',['Zmiksuj mąkę, mleko, jajka i olej. Usmaż naleśniki.','Podduś szpinak z czosnkiem, odparuj wodę, wmieszaj fetę.','Posmaruj farszem i zwiń. Można zjeść na zimno.']),
R('s8','s','Naleśniki','Naleśniki z szynką, serem i warzywami',30,2,2,'maka:50 mleko:110 jajko:56 olej:4 szynka:60 zolty:20 papryka:50 salata:20','',['Usmaż naleśniki z mąki, mleka, jajek i oleju. Wystudź.','Ułóż szynkę, ser, paprykę w paski i sałatę.','Zwiń ciasno i przekrój na pół.']),
R('s9','s','Naleśniki','Naleśniki owsiane z masłem orzechowym i bananem',30,2,3,'platki:55 owsiany:130 jajko:56 olej:4 orzechowe:20! banan:60! odzywka:20?','cynamon',['Zmiksuj płatki z napojem owsianym i jajkami, odstaw na 10 minut.','Usmaż niewielkie naleśniki.','Posmaruj masłem orzechowym. Banana pokrój dopiero przed jedzeniem.']),
R('s10','s','Babeczki','Babeczki jajeczne z szynką i papryką',30,2,4,'jajko:140 szynka:40 papryka:60 szpinak:30 zolty:15 razowy:70!','pieprz, oregano',['Rozgrzej piekarnik do 180°C. Pokrój warzywa i szynkę w kostkę, rozłóż do foremek.','Zalej roztrzepanymi jajkami, posyp serem.','Piecz 18–20 minut. Pakuj z chlebem.']),
R('s11','s','Babeczki','Babeczki bananowo-kakaowe',30,2,4,'platki:55 banan:100 jajko:56 jogurt:60 kakao:6 wloskie:10 proszek:3 miod:5 odzywka:20?','',['Rozgrzej piekarnik do 180°C. Rozgnieć banany i wymieszaj ze wszystkimi składnikami.','Przełóż do foremek.','Piecz 20 minut, do suchego patyczka.']),
R('s12','s','Babeczki','Babeczki twarogowe z jabłkiem',35,2,4,'twarog:100 maka:45 jajko:56 jablko:80 miod:12 olej:5 proszek:3 odzywka:20?','cynamon',['Rozgrzej piekarnik do 180°C. Rozgnieć twaróg z jajkami, miodem i olejem.','Dodaj mąkę, proszek, cynamon i jabłko w kostkę.','Piecz w foremkach 22–25 minut.']),
R('s13','s','Babeczki','Babeczki z tuńczykiem i kukurydzą',30,2,4,'tunczyk:60 jajko:56 kukurydza:40 makap:45 jogurt:70 zolty:20 olej:4 proszek:3','pieprz, papryka słodka',['Rozgrzej piekarnik do 180°C. Wymieszaj jajka, jogurt i olej, dodaj mąkę z proszkiem.','Wmieszaj tuńczyka, kukurydzę i starty ser.','Piecz w foremkach 22 minuty.']),
R('s14','s','Pasty','Pasta z tuńczyka i jajka',15,2,0,'tunczyk:55 jajko:56 jogurt:25 majonez:8 ogkisz:40 chleb:105! pomidor:80!','pieprz',['Ugotuj jajka na twardo, wystudź i posiekaj.','Wymieszaj z tuńczykiem, jogurtem, majonezem i pokrojonymi ogórkami.','Pastę spakuj do słoiczka, chleb i pomidory osobno.'],1),
R('s15','s','Pasty','Pasta z wędzonej makreli',10,2,0,'makrela:55 twarog:60 jogurt:25 szczypiorek:5 razowy:105! ogorek:80!','pieprz',['Obierz makrelę ze skóry i ości.','Rozgnieć z twarogiem i jogurtem, dodaj szczypiorek.','Pastę spakuj osobno, żeby chleb nie rozmókł.']),
R('s16','s','Pasty','Domowy hummus z papryką',10,2,0,'ciecierzyca:120 oliwa:8 cytryna:15 pestki:10 czosnek:3 razowy:70! papryka:100!','kumin, papryka wędzona',['Zblenduj ciecierzycę z oliwą, sokiem z cytryny, czosnkiem i łyżką wody.','Dopraw i posyp pestkami.','Paprykę pokrój w słupki do maczania.']),
R('s17','s','Pasty','Pasta jajeczna ze szczypiorkiem',15,2,0,'jajko:112 jogurt:30 musztarda:5 szczypiorek:8 chleb:105! rzodkiewka:60!','pieprz',['Ugotuj jajka na twardo i posiekaj.','Wymieszaj z jogurtem, musztardą i szczypiorkiem.','Pakuj z chlebem i rzodkiewkami.'],1),
R('s18','s','Pasty','Pasta z soczewicy i suszonych pomidorów',20,2,0,'soczewica:45 suszone:25 oliwa:5 czosnek:4 slonecznik:10 chleb:70! ogorek:80!','papryka wędzona, pieprz',['Ugotuj soczewicę do miękkości (ok. 12 minut) i odcedź.','Zblenduj z pomidorami, oliwą, czosnkiem i słonecznikiem.','Wystudź i spakuj do słoiczka.']),
R('s19','s','Pasty','Pasta twarogowa z rzodkiewką',10,2,0,'twarog:120 jogurt:40 rzodkiewka:40 szczypiorek:8 razowy:105! pomidor:80!','pieprz',['Rozgnieć twaróg z jogurtem.','Dodaj startą rzodkiewkę i szczypiorek, dopraw.','Pakuj osobno z chlebem i pomidorem.']),
R('s20','s','Owsianki','Nocna owsianka ze skyrem i borówkami',5,2,0,'platki:60 skyr:150 mleko:100 chia:8 miod:8 borowki:100 odzywka:20?','',['Wymieszaj wszystkie składniki oprócz borówek.','Rozlej do słoików, na wierzch daj borówki.','Zostaw w lodówce na noc.']),
R('s21','s','Owsianki','Nocna owsianka szarlotkowa',10,2,0,'platki:60 jogurt:170 jablko:130 wloskie:12 miod:8 rodzynki:10 odzywka:20?','cynamon',['Zetrzyj jabłka i wymieszaj z cynamonem.','Dodaj płatki, jogurt, miód i rodzynki.','Przełóż do słoików, posyp orzechami, zostaw w lodówce na noc.']),
R('s22','s','Owsianki','Nocna owsianka kakaowa z bananem',5,2,0,'platki:60 owsiany:180 banan:90 kakao:8 orzechowe:15 chia:8 odzywka:20?','',['Rozgnieć banana z masłem orzechowym i kakao.','Wymieszaj z płatkami, chia i napojem owsianym.','Przełóż do słoików, zostaw w lodówce na noc.']),
R('s29','s','Placki','Placki proteinowe z bananem',20,2,5,'banan:100 jajko:84 platki:40 odzywka:25 jogurt:60 olej:5 borowki:60!','cynamon',['Rozgnieć banany, dodaj jajka, jogurt, płatki, odżywkę i cynamon. Odstaw na 5 minut.','Smaż małe placki na niewielkim ogniu, po 2 minuty z każdej strony. Z odżywką łatwiej się przypalają.','Borówki spakuj osobno.']),
R('s30','s','Owsianki','Nocna owsianka proteinowa z malinami',5,2,0,'platki:60 odzywka:25 owsiany:200 chia:8 maliny:100','',['Wymieszaj odżywkę z napojem owsianym na gładko.','Dodaj płatki i chia, rozlej do słoików, na wierzch daj maliny.','Zostaw w lodówce na noc.']),
R('s23','s','Z piekarnika','Pieczona owsianka z malinami',40,2,0,'platki:60 mleko:130 jajko:56 banan:50 maliny:80 migdaly:8 proszek:2 odzywka:20?','cynamon',['Rozgrzej piekarnik do 180°C. Rozgnieć banany, wymieszaj z jajkami i mlekiem.','Dodaj płatki, proszek i maliny, przelej do formy, posyp migdałami.','Piecz 30 minut, wystudź i pokrój na porcje. Pracy jest na 10 minut.']),
R('s24','s','Z piekarnika','Owsiane brownie z czekoladą',40,2,0,'platki:55 skyr:100 jajko:56 banan:70 kakao:8 czekolada:10 proszek:3 odzywka:20?','',['Rozgrzej piekarnik do 180°C. Zblenduj wszystko oprócz czekolady.','Przelej do formy, posyp posiekaną czekoladą.','Piecz 25–28 minut, wystudź, pokrój.']),
R('s25','s','Z piekarnika','Bułeczki twarogowe z szynką',35,2,2,'twarog:100 maka:60 jajko:28 proszek:4 slonecznik:5 szynka:40! pomidor:80!','oregano',['Rozgrzej piekarnik do 190°C. Zagnieć twaróg, mąkę, jajka i proszek, w razie potrzeby podsyp mąką.','Uformuj bułeczki, posyp słonecznikiem, piecz 20–22 minuty.','Pakuj z szynką i pomidorem.']),
R('s26','s','Z piekarnika','Zapiekane tortille z jajkiem i szpinakiem',25,2,0,'tortilla:62! jajko:112 szpinak:60 zolty:20 szynka:30','pieprz',['Usmaż jajecznicę ze szpinakiem i szynką, mocno ściętą.','Nałóż na tortille, posyp serem, zwiń.','Piecz 8 minut w 200°C, aż będą chrupiące.']),
R('s27','s','Z piekarnika','Pieczona jaglanka z jabłkiem',40,2,0,'jaglana:55 owsiany:170 jablko:120 rodzynki:12 migdaly:15 miod:5 odzywka:20?','cynamon',['Ugotuj kaszę w napoju owsianym (ok. 12 minut).','Wymieszaj ze startym jabłkiem, rodzynkami i cynamonem, przełóż do formy, posyp migdałami.','Piecz 25 minut w 180°C, wystudź i pokrój.']),
R('s28','s','Z piekarnika','Frittata z blachy z ziemniakami',35,2,0,'jajko:140 ziemniaki:150 cebula:30 papryka:50 kielbasa:30 oliwa:3','papryka słodka, pieprz',['Pokrój ziemniaki w drobną kostkę i podgotuj 6 minut.','Wymieszaj z warzywami i kiełbasą w formie, zalej roztrzepanymi jajkami.','Piecz 22–25 minut w 180°C, pokrój w kwadraty.']),
// PRZEKĄSKI
R('p1','p','Przekąska','Skyr z owocami i orzechami',3,2,0,'skyr:150! truskawki:100! wloskie:10! miod:8! odzywka:20?','',['Włóż wszystko warstwami do słoika.']),
R('p2','p','Przekąska','Jabłko z masłem orzechowym',2,2,0,'jablko:180! orzechowe:20! odzywka:20?','',['Jabłko zabierz w całości, masło orzechowe w małym pojemniku.']),
R('p3','p','Przekąska','Serek wiejski z warzywami',5,2,0,'wiejski:200! rzodkiewka:50! ogorek:60! razowy:35!','pieprz',['Pokrój warzywa i spakuj osobno od serka.']),
R('p4','p','Przekąska','Batoniki owsiane',30,2,2,'platki:30 banan:40 orzechowe:10 rodzynki:8 pestki:5 odzywka:20?','cynamon',['Rozgnieć banany z masłem orzechowym, dodaj resztę.','Rozprowadź w małej formie na 1,5 cm.','Piecz 18–20 minut w 180°C, wystudź, pokrój.']),
R('p5','p','Przekąska','Hummus z marchewką i papryką',5,2,0,'hummus:50! marchew:80! papryka:80!','',['Pokrój warzywa w słupki i spakuj z hummusem.']),
R('p6','p','Przekąska','Pudding chia z malinami',5,2,0,'chia:20 owsiany:150 maliny:80 miod:8 odzywka:15?','',['Wymieszaj chia z napojem i miodem, po 10 minutach zamieszaj ponownie.','Dodaj maliny, zostaw w lodówce na noc.']),
R('p8','p','Przekąska','Koktajl białkowy z bananem',3,2,0,'odzywka:30! owsiany:250! banan:100!','cynamon',['Zblenduj albo wstrząśnij w shakerze i przelej do butelki.']),
R('p7','p','Przekąska','Banan i garść migdałów',1,2,0,'banan:120! migdaly:15! odzywka:20?','',['Spakuj i gotowe.']),
// OBIADY – bez nabiału, jajko tylko na twardo
R('o1','o','Jednogarnkowe','Curry z kurczakiem i ciecierzycą',30,2,0,'kurczak:130 ciecierzyca:60 pomkroj:120 kokos:45 curry:15 cebula:40 olej:4 szpinak:30 ryz:65!','sól',['Podsmaż cebulę, dodaj kurczaka w kostce i pastę curry.','Wlej pomidory i mleczko kokosowe, dodaj ciecierzycę, duś 12 minut. Na koniec wrzuć szpinak.','Ugotuj ryż i szybko go wystudź przed włożeniem do lodówki.']),
R('o2','o','Jednogarnkowe','Chili z indykiem i fasolą',30,2,0,'indykm:130 fasola:70 kukurydza:30 papryka:70 pomkroj:150 cebula:40 oliwa:6 czosnek:4 ryz:60!','kumin, papryka wędzona, chili',['Podsmaż cebulę z czosnkiem, dodaj mięso i rozdrobnij.','Dodaj paprykę, pomidory, fasolę, kukurydzę i przyprawy. Duś 15 minut.','Ugotuj ryż.']),
R('o3','o','Jednogarnkowe','Gulasz wieprzowy z papryką',45,2,0,'wieprz:150 papryka:100 cebula:60 marchew:40 koncentrat:15 olej:8 maka:4 gryczana:65! ogkisz:70!','papryka słodka, majeranek, liść laurowy',['Obsmaż mięso w kostce z cebulą.','Dodaj warzywa, koncentrat i przyprawy, zalej wodą do przykrycia, duś 30 minut. Zagęść mąką.','Ugotuj kaszę, podaj z ogórkiem.']),
R('o4','o','Makaron','Makaron z sosem bolońskim z indyka',30,2,0,'indykm:130 passata:150 marchew:40 cebula:40 oliwa:8 czosnek:4 makaron:70!','oregano, bazylia',['Podsmaż cebulę, czosnek i startą marchew, dodaj mięso.','Wlej passatę, dopraw, duś 15 minut.','Ugotuj makaron o minutę krócej niż na opakowaniu, bo będzie odgrzewany.']),
R('o5','o','Z blachy','Kurczak z blachy z ziemniakami i marchewką',45,2,0,'udko:160! ziemniaki:280! marchew:100 cebula:40 oliwa:8','papryka słodka, rozmaryn, czosnek granulowany',['Rozgrzej piekarnik do 200°C. Pokrój warzywa, wymieszaj z oliwą i przyprawami.','Ułóż kurczaka obok warzyw na blasze.','Piecz 35 minut. Pracy jest na 10 minut.']),
R('o6','o','Klopsiki','Klopsiki w sosie pomidorowym z pęczakiem',35,2,4,'wolowina:120 platki:12 cebula:30 passata:170 marchew:40 oliwa:3 natka:5 peczak:60!','majeranek, pieprz',['Wymieszaj mięso z płatkami, startą cebulą i łyżką wody (bez jajka). Uformuj klopsiki.','Obsmaż, zalej passatą, dodaj marchew i duś 15 minut.','Ugotuj pęczak.']),
R('o7','o','Ryba','Łosoś z blachy z ziemniakami i fasolką',35,2,0,'losos:130! ziemniaki:270! fasolka:150 oliwa:5 cytryna:20','koperek, pieprz',['Rozgrzej piekarnik do 200°C. Ziemniaki w kostce wymieszaj z oliwą i piecz 15 minut.','Dodaj fasolkę i łososia z cytryną, piecz kolejne 15 minut.','Drugiego dnia łosoś jest dobry także na zimno.']),
R('o8','o','Sałatka','Sałatka ryżowa z tuńczykiem i jajkiem',25,2,0,'ryz:65! tunczyk:90 jajko:56! kukurydza:50 papryka:80 ogkisz:50 oliwa:8','pieprz',['Ugotuj ryż i jajka na twardo, wystudź.','Pokrój warzywa i wymieszaj z ryżem, tuńczykiem i oliwą.','Na wierzchu ułóż jajko. Nie wymaga odgrzewania.'],1),
R('o9','o','Z patelni','Kurczak w sosie sojowym z makaronem ryżowym',20,2,0,'kurczak:150 mieszanka:200 soja:20 miod:8 czosnek:4 olej:8 makryz:65!','imbir',['Obsmaż kurczaka w paskach z czosnkiem i imbirem.','Dodaj warzywa, sos sojowy i miód, smaż 8 minut.','Zalej makaron wrzątkiem według opakowania i wymieszaj.']),
R('o10','o','Jednogarnkowe','Dhal z czerwonej soczewicy',25,2,0,'soczewica:70 pomkroj:130 kokos:45 cebula:40 marchew:50 szpinak:40 czosnek:4 olej:4 ryz:45!','kurkuma, kumin, imbir',['Podsmaż cebulę, czosnek i przyprawy.','Dodaj soczewicę, marchew, pomidory, mleczko i szklankę wody na 2 porcje. Gotuj 15 minut, wrzuć szpinak.','Ugotuj ryż.']),
R('o11','o','Z blachy','Bulgur z kurczakiem i pieczonymi warzywami',35,2,0,'kurczak:150! cukinia:120 papryka:100 cebula:40 oliwa:10 cytryna:15 natka:5 bulgur:65!','oregano, papryka słodka',['Rozgrzej piekarnik do 200°C. Pokrój kurczaka i warzywa, wymieszaj z oliwą i przyprawami.','Piecz 25 minut.','Ugotuj bulgur, wymieszaj z warzywami, natką i sokiem z cytryny.']),
R('o12','o','Jednogarnkowe','Leczo z kurczakiem i kiełbasą',30,2,0,'kurczak:100 kielbasa:50 cukinia:120 papryka:120 cebula:50 pomkroj:150 olej:3 chleb:70!','papryka wędzona, pieprz',['Podsmaż kiełbasę, kurczaka i cebulę.','Dodaj paprykę i cukinię, po 5 minutach pomidory. Duś 15 minut.','Podawaj z chlebem.']),
R('o13','o','Jednogarnkowe','Wieprzowina w sosie musztardowym',40,2,0,'wieprz:150 cebula:60 pieczarki:100 musztarda:15 olej:7 maka:5 ziemniaki:280! burak:120!','tymianek, pieprz',['Obsmaż mięso w paskach, dodaj cebulę i pieczarki.','Wlej szklankę wody, dodaj musztardę, duś 25 minut. Zagęść mąką.','Ugotuj ziemniaki, podaj z burakami.']),
R('o14','o','Ryba','Dorsz w pomidorach z oliwkami',30,2,0,'dorsz:170 pomkroj:180 cebula:40 oliwki:20 oliwa:10 czosnek:4 kuskus:65!','oregano, pieprz',['Podsmaż cebulę z czosnkiem na oliwie, dodaj pomidory i oliwki, gotuj 8 minut.','Włóż rybę w kawałkach i duś pod przykryciem 8 minut.','Zalej kuskus wrzątkiem na 5 minut.']),
R('o15','o','Sałatka','Sałatka ziemniaczana z kurczakiem i jajkiem',30,2,0,'ziemniaki:280! kurczak:100! jajko:56! ogkisz:70 cebula:25 musztarda:10 oliwa:8 szczypiorek:5','pieprz',['Ugotuj ziemniaki i jajka na twardo. Usmaż kurczaka.','Wymieszaj musztardę z oliwą i łyżką wody z ogórków.','Połącz pokrojone składniki z sosem. Dobra na zimno.'],1),
R('o16','o','Miska','Miska z wołowiną, fasolą i batatem',35,2,0,'wolowina:120 fasola:60 kukurydza:30 pomkroj:80 cebula:30 batat:230! papryka:60!','kumin, papryka wędzona',['Upiecz bataty w kostce: 25 minut w 200°C.','Podsmaż cebulę i mięso, dodaj fasolę, kukurydzę, pomidory i przyprawy. Duś 10 minut.','Ułóż w pojemniku z batatami i świeżą papryką.']),
R('o17','o','Makaron','Makaron z tuńczykiem i pomidorami',20,2,0,'tunczyk:110 pomkroj:180 cebula:40 oliwki:15 oliwa:9 czosnek:4 makaron:75!','oregano, chili',['Podsmaż cebulę z czosnkiem, dodaj pomidory i oliwki, gotuj 8 minut.','Wmieszaj tuńczyka.','Ugotuj makaron i połącz z sosem.']),
R('o18','o','Jednogarnkowe','Kapusta duszona z mięsem i ziemniakami',40,2,0,'indykm:130 kapusta:200 marchew:40 cebula:40 koncentrat:20 olej:9 ziemniaki:280!','majeranek, liść laurowy, pieprz',['Podsmaż cebulę i mięso.','Dodaj poszatkowaną kapustę, marchew, koncentrat i pół szklanki wody. Duś 25 minut.','Ugotuj ziemniaki.']),
R('o19','o','Miska','Kuskus z kurczakiem, burakiem i pestkami',25,2,0,'kurczak:150! kuskus:65! burak:120 ogorek:80 oliwa:8 cytryna:15 pestki:8','pieprz, kumin',['Usmaż kurczaka w paskach z kuminem.','Zalej kuskus wrzątkiem na 5 minut.','Pokrój buraki i ogórka, wymieszaj z oliwą, cytryną i pestkami. Dobre na zimno.']),
R('o20','o','Z patelni','Tofu z warzywami i ryżem',25,2,0,'tofu:170 mieszanka:200 soja:20 miod:6 orzechowe:10 czosnek:4 olej:3 ryz:60!','imbir',['Osusz tofu, pokrój w kostkę i obsmaż na złoto.','Dodaj warzywa, smaż 8 minut. Wlej sos sojowy z miodem i masłem orzechowym.','Ugotuj ryż.']),
// KOLACJE – kanapki
R('k1','k','Kanapki','Kanapki z łososiem i serkiem',5,1,0,'razowy:70! serekk:25! lososw:60! ogorek:60!','koperek, pieprz',['Posmaruj chleb serkiem, ułóż łososia i ogórka.']),
R('k2','k','Kanapki','Kanapki z szynką, serem i pomidorem',5,1,0,'chleb:70! maslo:5! szynka:50! zolty:20! pomidor:100!','pieprz',['Posmaruj chleb masłem, ułóż szynkę, ser i pomidora.']),
R('k3','k','Kanapki','Kanapki z jajkiem i szczypiorkiem',12,1,0,'razowy:70! jajko:112! majonez:8! szczypiorek:5! pomidor:80!','pieprz',['Ugotuj jajka na twardo i pokrój.','Ułóż na chlebie z majonezem, posyp szczypiorkiem.'],1),
R('k4','k','Kanapki','Kanapki z twarogiem i rzodkiewką',7,1,0,'razowy:70! twarog:100! jogurt:30! rzodkiewka:60! szczypiorek:5! slonecznik:8!','pieprz',['Rozgnieć twaróg z jogurtem.','Posmaruj chleb, dodaj rzodkiewkę, szczypiorek i słonecznik.']),
R('k5','k','Kanapki','Caprese na grzankach',8,1,0,'chleb:70! mozzarella:65! pomidor:150! oliwa:4!','bazylia, pieprz',['Podpiecz chleb na patelni.','Ułóż mozzarellę i pomidora, skrop oliwą.']),
R('k6','k','Kanapki','Kanapki z hummusem, indykiem i papryką',5,1,0,'razowy:70! hummus:40! indykw:60! papryka:80!','papryka wędzona',['Posmaruj chleb hummusem, ułóż polędwicę i paprykę.']),
R('k7','k','Na ciepło','Tosty z szynką i serem',10,1,0,'tostowy:84! szynka:50! zolty:30! ogkisz:70! pomidor:80!','oregano',['Złóż tosty z szynką i serem, opiecz w tosterze lub na patelni.','Podaj z warzywami.']),
R('k8','k','Zawijane','Tortilla z indykiem i warzywami',8,1,0,'tortilla:62! indykw:80! serekk:20! salata:30! papryka:60!','',['Posmaruj tortillę serkiem, ułóż resztę, zwiń ciasno.']),
R('k9','k','Kanapki','Kanapki ze schabem i ogórkiem kiszonym',5,1,0,'chleb:70! maslo:6! schab:70! musztarda:5! ogkisz:70!','',['Posmaruj chleb masłem i musztardą, ułóż schab i ogórka.']),
R('k10','k','Kanapki','Kanapki z tuńczykiem i kukurydzą',7,1,0,'razowy:70! tunczyk:60! majonez:10! kukurydza:30! ogorek:60!','pieprz',['Wymieszaj tuńczyka z majonezem i kukurydzą.','Nałóż na chleb, dodaj ogórka.']),
R('k11','k','Bułki','Grahamka z jajkiem i szynką',12,1,0,'grahamka:70! jajko:56! szynka:40! maslo:5! salata:20! pomidor:80!','pieprz',['Ugotuj jajko na twardo.','Złóż bułkę z masłem, sałatą, szynką, jajkiem i pomidorem.'],1),
R('k12','k','Kanapki','Kanapki z makrelą i cebulką',7,1,0,'razowy:70! makrela:60! ogkisz:70! cebula:15! pomidor:80!','pieprz',['Rozłóż makrelę na chlebie, dodaj ogórka i cebulę.']),
R('k13','k','Kanapki','Kanapki z awokado i jajkiem',12,1,0,'razowy:70! awokado:70! jajko:56! pomidor:100!','pieprz, chili',['Ugotuj jajko na twardo.','Rozgnieć awokado na chlebie, ułóż jajko i pomidora.'],1),
R('k14','k','Bułki','Pita z fetą i warzywami',8,1,0,'pita:65! feta:50! ogorek:80! pomidor:100! oliwki:15! jogurt:40!','oregano',['Pokrój warzywa, wymieszaj z fetą, oliwkami i jogurtem.','Napełnij podgrzaną pitę.']),
R('k15','k','Na ciepło','Zapiekanki z pieczarkami i serem',15,1,0,'grahamka:70! pieczarki:100! zolty:30! szynka:30! szczypiorek:5!','oregano',['Podsmaż pieczarki, ułóż na przekrojonej bułce z szynką i serem.','Zapiekaj 7 minut w 200°C.']),
R('k16','k','Kanapki','Kanapki z serkiem wiejskim i warzywami',5,1,0,'razowy:70! wiejski:150! pomidor:100! szczypiorek:5! pestki:8!','pieprz',['Nałóż serek na chleb, dodaj pomidora, szczypiorek i pestki.']),
R('k17','k','Kanapki','Kanapki z hummusem i ogórkiem',5,1,0,'razowy:70! hummus:60! ogorek:80! pestki:8! salata:20!','papryka wędzona',['Posmaruj chleb hummusem, ułóż warzywa, posyp pestkami.']),
];

# Алгарытмы і структуры даных на JavaScript

> 🇺🇦 НА УКРАІНУ [НАПАДАЕ](https://war.ukraine.ua/) РАСІЙСКАЯ АРМІЯ. ГІНУЦЬ МІРНЫЯ ЖЫХАРЫ. БОМБЯЦЬ ЖЫЛЫЯ РАЁНЫ.
> - Дапамагчы Украіне можна праз:
>   - [Дабрачынны фонд Сяргея Прытулы](https://prytulafoundation.org/en/)
>   - [Дабрачынны фонд «Вярніся жывым»](https://savelife.in.ua/en/donate-en/)
>   - [Нацыянальны банк Украіны](https://bank.gov.ua/en/news/all/natsionalniy-bank-vidkriv-spetsrahunok-dlya-zboru-koshtiv-na-potrebi-armiyi)
> - Больш інфармацыі на [war.ukraine.ua](https://war.ukraine.ua/) і ў [МЗС Украіны](https://twitter.com/MFA_Ukraine)

<hr/>

[![CI](https://github.com/trekhleb/javascript-algorithms/workflows/CI/badge.svg)](https://github.com/trekhleb/javascript-algorithms/actions?query=workflow%3ACI+branch%3Amaster)
[![codecov](https://codecov.io/gh/trekhleb/javascript-algorithms/branch/master/graph/badge.svg)](https://codecov.io/gh/trekhleb/javascript-algorithms)
![repo size](https://img.shields.io/github/repo-size/trekhleb/javascript-algorithms.svg)

Гэты рэпазіторый змяшчае прыклады многіх
папулярных алгарытмаў і структур даных на JavaScript.

Кожны алгарытм і кожная структура даных маюць свой асобны README
з тлумачэннямі і спасылкамі для далейшага чытання (у тым ліку
на відэа ў YouTube).

_Чытаць на іншых мовах:_
[_English_](README.md),
[_简体中文_](README.zh-CN.md),
[_繁體中文_](README.zh-TW.md),
[_한국어_](README.ko-KR.md),
[_日本語_](README.ja-JP.md),
[_Polski_](README.pl-PL.md),
[_Français_](README.fr-FR.md),
[_Español_](README.es-ES.md),
[_Português_](README.pt-BR.md),
[_Русский_](README.ru-RU.md),
[_Türkçe_](README.tr-TR.md),
[_Italiano_](README.it-IT.md),
[_Bahasa Indonesia_](README.id-ID.md),
[_Українська_](README.uk-UA.md),
[_Arabic_](README.ar-AR.md),
[_Tiếng Việt_](README.vi-VN.md),
[_Deutsch_](README.de-DE.md),
[_Uzbek_](README.uz-UZ.md),
[_עברית_](README.he-IL.md)

## Структуры даных

Структура даных — гэта пэўны спосаб арганізацыі і захоўвання даных у камп'ютары, які дазваляе
эфектыўна атрымліваць да іх доступ і змяняць іх. Дакладней, структура даных — гэта сукупнасць
значэнняў даных, сувязей паміж імі, а таксама функцый або аперацый, якія можна прымяняць
да гэтых даных.

Памятайце, што ў кожнай структуры даных ёсць свае перавагі і недахопы. Звяртайце больш увагі на тое, чаму вы выбіраеце пэўную структуру даных, чым на тое, як яе рэалізаваць.

`B` — пачатковы ўзровень, `A` — прасунуты ўзровень

* `B` [Звязаны спіс](src/data-structures/linked-list)
* `B` [Двухбакова звязаны спіс](src/data-structures/doubly-linked-list)
* `B` [Чарга](src/data-structures/queue)
* `B` [Стэк](src/data-structures/stack)
* `B` [Дэк](src/data-structures/deque) — двухбаковая чарга
* `B` [Хэш-табліца](src/data-structures/hash-table)
* `B` [Куча](src/data-structures/heap) — версіі max-кучы і min-кучы
* `B` [Чарга з прыярытэтам](src/data-structures/priority-queue)
* `A` [Прэфікснае дрэва](src/data-structures/trie)
* `A` [Дрэва](src/data-structures/tree)
  * `A` [Двайковае дрэва пошуку](src/data-structures/tree/binary-search-tree)
  * `A` [АВЛ-дрэва](src/data-structures/tree/avl-tree)
  * `A` [Чырвона-чорнае дрэва](src/data-structures/tree/red-black-tree)
  * `A` [Дрэва адрэзкаў](src/data-structures/tree/segment-tree) — з прыкладамі запытаў мінімуму, максімуму і сумы на адрэзку
  * `A` [Дрэва Фенвіка](src/data-structures/tree/fenwick-tree) (двайковае індэксаванае дрэва)
* `A` [Граф](src/data-structures/graph) (як арыентаваны, так і неарыентаваны)
* `A` [Сістэма неперасякальных мностваў](src/data-structures/disjoint-set) — структура даных «аб'яднанне–пошук» (union–find)
* `A` [Фільтр Блума](src/data-structures/bloom-filter)
* `A` [LRU-кэш](src/data-structures/lru-cache/) — кэш, які выцясняе элементы, што найдаўжэй не выкарыстоўваліся (Least Recently Used, LRU)

## Алгарытмы

Алгарытм — гэта адназначнае апісанне таго, як вырашаць пэўны клас задач. Гэта
набор правілаў, якія дакладна вызначаюць паслядоўнасць аперацый.

`B` — пачатковы ўзровень, `A` — прасунуты ўзровень

### Алгарытмы па тэмах

* **Матэматыка**
  * `B` [Бітавыя аперацыі](src/algorithms/math/bits) — усталяванне, чытанне, абнаўленне і ачыстка бітаў, множанне і дзяленне на два, змена знака і г. д.
  * `B` [Двайковыя лікі з плаваючай коскай](src/algorithms/math/binary-floating-point) — двайковае прадстаўленне лікаў з плаваючай коскай.
  * `B` [Фактарыял](src/algorithms/math/factorial)
  * `B` [Лік Фібаначы](src/algorithms/math/fibonacci) — класічная версія і версія ў замкнёнай форме
  * `B` [Простыя множнікі](src/algorithms/math/prime-factors) — пошук простых множнікаў і іх падлік з дапамогай тэарэмы Хардзі–Рамануджана
  * `B` [Тэст на простасць](src/algorithms/math/primality-test) (метад пробнага дзялення)
  * `B` [Алгарытм Эўкліда](src/algorithms/math/euclidean-algorithm) — вылічэнне найбольшага агульнага дзельніка (НАД)
  * `B` [Найменшае агульнае кратнае](src/algorithms/math/least-common-multiple) (НАК)
  * `B` [Рэшата Эратасфена](src/algorithms/math/sieve-of-eratosthenes) — пошук усіх простых лікаў да зададзенай мяжы
  * `B` [Ступень двойкі](src/algorithms/math/is-power-of-two) — праверка, ці з'яўляецца лік ступенню двойкі (наіўны і бітавы алгарытмы)
  * `B` [Трохвугольнік Паскаля](src/algorithms/math/pascal-triangle)
  * `B` [Комплексны лік](src/algorithms/math/complex-number) — комплексныя лікі і асноўныя аперацыі з імі
  * `B` [Радыяны і градусы](src/algorithms/math/radian) — пераўтварэнне радыянаў у градусы і наадварот
  * `B` [Хуткае ўзвядзенне ў ступень](src/algorithms/math/fast-powering)
  * `B` [Схема Горнера](src/algorithms/math/horner-method) — вылічэнне значэння мнагачлена
  * `B` [Матрыцы](src/algorithms/math/matrix) — матрыцы і асноўныя аперацыі з імі (множанне, транспанаванне і г. д.)
  * `B` [Эўклідава адлегласць](src/algorithms/math/euclidean-distance) — адлегласць паміж дзвюма кропкамі, вектарамі або матрыцамі
  * `A` [Разбіццё цэлага ліку](src/algorithms/math/integer-partition)
  * `A` [Квадратны корань](src/algorithms/math/square-root) — метад Ньютана
  * `A` [Алгарытм Лю Хуэя для π](src/algorithms/math/liu-hui) — набліжанае вылічэнне π на аснове N-вугольнікаў
  * `A` [Дыскрэтнае пераўтварэнне Фур'е](src/algorithms/math/fourier-transform) — раскладанне функцыі часу (сігналу) на частоты, з якіх яна складаецца
* **Мноствы**
  * `B` [Дэкартаў здабытак](src/algorithms/sets/cartesian-product) — здабытак некалькіх мностваў
  * `B` [Тасаванне Фішэра–Ейтса](src/algorithms/sets/fisher-yates) — выпадковая перастаноўка канечнай паслядоўнасці
  * `A` [Булеан](src/algorithms/sets/power-set) — усе падмноствы мноства (бітавае рашэнне, пошук з вяртаннем і каскаднае рашэнне)
  * `A` [Перастаноўкі](src/algorithms/sets/permutations) (з паўторамі і без паўтораў)
  * `A` [Спалучэнні](src/algorithms/sets/combinations) (з паўторамі і без паўтораў)
  * `A` [Найдаўжэйшая агульная падпаслядоўнасць](src/algorithms/sets/longest-common-subsequence) (LCS)
  * `A` [Найдаўжэйшая ўзрастальная падпаслядоўнасць](src/algorithms/sets/longest-increasing-subsequence)
  * `A` [Найкарацейшая агульная суперпаслядоўнасць](src/algorithms/sets/shortest-common-supersequence) (SCS)
  * `A` [Задача пра ранец](src/algorithms/sets/knapsack-problem) — варыянты «0/1» і «без абмежаванняў»
  * `A` [Падмасіў з найбольшай сумай](src/algorithms/sets/maximum-subarray) — версіі «поўны перабор» і «дынамічнае праграмаванне» (алгарытм Кадане)
  * `A` [Спалучэнні з зададзенай сумай](src/algorithms/sets/combination-sum) — пошук усіх спалучэнняў, якія даюць зададзеную суму
* **Радкі**
  * `B` [Адлегласць Хэмінга](src/algorithms/string/hamming-distance) — колькасць пазіцый, у якіх сімвалы адрозніваюцца
  * `B` [Паліндром](src/algorithms/string/palindrome) — праверка, ці аднолькава чытаецца радок у адваротным парадку
  * `A` [Адлегласць Левенштэйна](src/algorithms/string/levenshtein-distance) — мінімальная адлегласць рэдагавання паміж дзвюма паслядоўнасцямі
  * `A` [Алгарытм Кнута–Морыса–Прата](src/algorithms/string/knuth-morris-pratt) (алгарытм KMP) — пошук падрадка (супастаўленне з узорам)
  * `A` [Z-алгарытм](src/algorithms/string/z-algorithm) — пошук падрадка (супастаўленне з узорам)
  * `A` [Алгарытм Рабіна–Карпа](src/algorithms/string/rabin-karp) — пошук падрадка
  * `A` [Найдаўжэйшы агульны падрадок](src/algorithms/string/longest-common-substring)
  * `A` [Супастаўленне з рэгулярным выразам](src/algorithms/string/regular-expression-matching)
* **Пошук**
  * `B` [Лінейны пошук](src/algorithms/search/linear-search)
  * `B` [Пошук скачкамі](src/algorithms/search/jump-search) (або блочны пошук) — пошук у адсартаваным масіве
  * `B` [Двайковы пошук](src/algorithms/search/binary-search) — пошук у адсартаваным масіве
  * `B` [Інтэрпаляцыйны пошук](src/algorithms/search/interpolation-search) — пошук у адсартаваным масіве з раўнамерным размеркаваннем
* **Сартаванне**
  * `B` [Сартаванне бурбалкай](src/algorithms/sorting/bubble-sort)
  * `B` [Сартаванне выбарам](src/algorithms/sorting/selection-sort)
  * `B` [Сартаванне ўстаўкамі](src/algorithms/sorting/insertion-sort)
  * `B` [Пірамідальнае сартаванне](src/algorithms/sorting/heap-sort)
  * `B` [Сартаванне зліццём](src/algorithms/sorting/merge-sort)
  * `B` [Хуткае сартаванне](src/algorithms/sorting/quick-sort) — рэалізацыі на месцы і з дадатковай памяццю
  * `B` [Сартаванне Шэла](src/algorithms/sorting/shell-sort)
  * `B` [Сартаванне падлікам](src/algorithms/sorting/counting-sort)
  * `B` [Паразраднае сартаванне](src/algorithms/sorting/radix-sort)
  * `B` [Блочнае сартаванне](src/algorithms/sorting/bucket-sort)
* **Звязаныя спісы**
  * `B` [Прамы абыход](src/algorithms/linked-list/traversal)
  * `B` [Адваротны абыход](src/algorithms/linked-list/reverse-traversal)
* **Дрэвы**
  * `B` [Пошук у глыбіню](src/algorithms/tree/depth-first-search) (DFS)
  * `B` [Пошук у шырыню](src/algorithms/tree/breadth-first-search) (BFS)
* **Графы**
  * `B` [Пошук у глыбіню](src/algorithms/graph/depth-first-search) (DFS)
  * `B` [Пошук у шырыню](src/algorithms/graph/breadth-first-search) (BFS)
  * `B` [Алгарытм Крускала](src/algorithms/graph/kruskal) — пошук мінімальнага астоўнага дрэва (MST) для ўзважанага неарыентаванага графа
  * `A` [Алгарытм Дэйкстры](src/algorithms/graph/dijkstra) — пошук найкарацейшых шляхоў ад адной вяршыні да ўсіх вяршынь графа
  * `A` [Алгарытм Белмана–Форда](src/algorithms/graph/bellman-ford) — пошук найкарацейшых шляхоў ад адной вяршыні да ўсіх вяршынь графа
  * `A` [Алгарытм Флойда–Уоршала](src/algorithms/graph/floyd-warshall) — пошук найкарацейшых шляхоў паміж усімі парамі вяршынь
  * `A` [Выяўленне цыклаў](src/algorithms/graph/detect-cycle) — для арыентаваных і неарыентаваных графаў (версіі на аснове DFS і сістэмы неперасякальных мностваў)
  * `A` [Алгарытм Прыма](src/algorithms/graph/prim) — пошук мінімальнага астоўнага дрэва (MST) для ўзважанага неарыентаванага графа
  * `A` [Тапалагічнае сартаванне](src/algorithms/graph/topological-sorting) — метад на аснове DFS
  * `A` [Пункты сачлянення](src/algorithms/graph/articulation-points) — алгарытм Тарджана (на аснове DFS)
  * `A` [Масты](src/algorithms/graph/bridges) — алгарытм на аснове DFS
  * `A` [Эйлераў шлях і Эйлераў цыкл](src/algorithms/graph/eulerian-path) — алгарытм Флёры: прайсці па кожным рабры роўна адзін раз
  * `A` [Гамільтанаў цыкл](src/algorithms/graph/hamiltonian-cycle) — наведаць кожную вяршыню роўна адзін раз
  * `A` [Кампаненты моцнай звязнасці](src/algorithms/graph/strongly-connected-components) — алгарытм Касараджу
  * `A` [Задача камівояжора](src/algorithms/graph/travelling-salesman) — найкарацейшы магчымы маршрут, які праходзіць праз кожны горад і вяртаецца ў зыходны горад
* **Крыптаграфія**
  * `B` [Паліномны хэш](src/algorithms/cryptography/polynomial-hash) — слізгальная (rolling) хэш-функцыя на аснове мнагачлена
  * `B` [Шыфр «чыгуначная загарадзь»](src/algorithms/cryptography/rail-fence-cipher) — алгарытм перастановачнага шыфра для шыфравання паведамленняў
  * `B` [Шыфр Цэзара](src/algorithms/cryptography/caesar-cipher) — просты шыфр замены
  * `B` [Шыфр Хіла](src/algorithms/cryptography/hill-cipher) — шыфр замены на аснове лінейнай алгебры
* **Машыннае навучанне**
  * `B` [NanoNeuron](https://github.com/trekhleb/nano-neuron) — 7 простых функцый на JS, якія паказваюць, як машыны насамрэч могуць навучацца (прамое і адваротнае распаўсюджванне)
  * `B` [k-NN](src/algorithms/ml/knn) — алгарытм класіфікацыі па k бліжэйшых суседзях
  * `B` [k-Means](src/algorithms/ml/k-means) — алгарытм кластарызацыі k-Means (k сярэдніх)
* **Апрацоўка выяў**
  * `B` [Seam Carving](src/algorithms/image-processing/seam-carving) — алгарытм змены памеру выявы з улікам яе змесціва
* **Статыстыка**
  * `B` [Узважаны выпадковы выбар](src/algorithms/statistics/weighted-random) — выбар выпадковага элемента са спіса з улікам вагі элементаў
* **Эвалюцыйныя алгарытмы**
  * `A` [Генетычны алгарытм](https://github.com/trekhleb/self-parking-car-evolution) — прыклад таго, як можна прымяніць генетычны алгарытм для навучання аўтамабіляў, што паркуюцца самі
* **Без катэгорыі**
  * `B` [Ханойская вежа](src/algorithms/uncategorized/hanoi-tower)
  * `B` [Паварот квадратнай матрыцы](src/algorithms/uncategorized/square-matrix-rotation) — алгарытм на месцы
  * `B` [Гульня ў скачкі](src/algorithms/uncategorized/jump-game) — прыклады пошуку з вяртаннем, дынамічнага праграмавання (зверху ўніз і знізу ўверх) і прагнага алгарытму
  * `B` [Унікальныя шляхі](src/algorithms/uncategorized/unique-paths) — прыклады на аснове пошуку з вяртаннем, дынамічнага праграмавання і трохвугольніка Паскаля
  * `B` [Дажджавыя тэрасы](src/algorithms/uncategorized/rain-terraces) — задача пра збор дажджавой вады (версіі з дынамічным праграмаваннем і поўным пераборам)
  * `B` [Рэкурсіўная лесвіца](src/algorithms/uncategorized/recursive-staircase) — падлік колькасці спосабаў дабрацца да верху (4 рашэнні)
  * `B` [Найлепшы час для куплі і продажу акцый](src/algorithms/uncategorized/best-time-to-buy-sell-stocks) — прыклады «падзяляй і пануй» і рашэння за адзін праход
  * `B` [Правільныя дужкі](src/algorithms/stack/valid-parentheses) — праверка, ці правільна расстаўлены дужкі ў радку (з дапамогай стэка)
  * `A` [Задача пра N ферзяў](src/algorithms/uncategorized/n-queens)
  * `A` [Ход каня](src/algorithms/uncategorized/knight-tour)

### Алгарытмы па парадыгмах

Алгарытмічная парадыгма — гэта агульны метад або падыход, які ляжыць у аснове праектавання цэлага класа
алгарытмаў. Гэта абстракцыя больш высокага ўзроўню, чым паняцце алгарытму, гэтак жа як
алгарытм — абстракцыя больш высокага ўзроўню, чым камп'ютарная праграма.

* **Поўны перабор** — разгледзець усе магчымасці і выбраць найлепшае рашэнне
  * `B` [Лінейны пошук](src/algorithms/search/linear-search)
  * `B` [Дажджавыя тэрасы](src/algorithms/uncategorized/rain-terraces) — задача пра збор дажджавой вады
  * `B` [Рэкурсіўная лесвіца](src/algorithms/uncategorized/recursive-staircase) — падлік колькасці спосабаў дабрацца да верху
  * `A` [Падмасіў з найбольшай сумай](src/algorithms/sets/maximum-subarray)
  * `A` [Задача камівояжора](src/algorithms/graph/travelling-salesman) — найкарацейшы магчымы маршрут, які праходзіць праз кожны горад і вяртаецца ў зыходны горад
  * `A` [Дыскрэтнае пераўтварэнне Фур'е](src/algorithms/math/fourier-transform) — раскладанне функцыі часу (сігналу) на частоты, з якіх яна складаецца
* **Прагныя алгарытмы** — выбіраць найлепшы варыянт у бягучы момант, не зважаючы на будучыню
  * `B` [Гульня ў скачкі](src/algorithms/uncategorized/jump-game)
  * `A` [Задача пра ранец без абмежаванняў](src/algorithms/sets/knapsack-problem)
  * `A` [Алгарытм Дэйкстры](src/algorithms/graph/dijkstra) — пошук найкарацейшага шляху да ўсіх вяршынь графа
  * `A` [Алгарытм Прыма](src/algorithms/graph/prim) — пошук мінімальнага астоўнага дрэва (MST) для ўзважанага неарыентаванага графа
  * `A` [Алгарытм Крускала](src/algorithms/graph/kruskal) — пошук мінімальнага астоўнага дрэва (MST) для ўзважанага неарыентаванага графа
* **Падзяляй і пануй** — падзяліць задачу на меншыя часткі, а потым вырашыць гэтыя часткі
  * `B` [Двайковы пошук](src/algorithms/search/binary-search)
  * `B` [Ханойская вежа](src/algorithms/uncategorized/hanoi-tower)
  * `B` [Трохвугольнік Паскаля](src/algorithms/math/pascal-triangle)
  * `B` [Алгарытм Эўкліда](src/algorithms/math/euclidean-algorithm) — вылічэнне найбольшага агульнага дзельніка (НАД)
  * `B` [Сартаванне зліццём](src/algorithms/sorting/merge-sort)
  * `B` [Хуткае сартаванне](src/algorithms/sorting/quick-sort)
  * `B` [Пошук у глыбіню ў дрэве](src/algorithms/tree/depth-first-search) (DFS)
  * `B` [Пошук у глыбіню ў графе](src/algorithms/graph/depth-first-search) (DFS)
  * `B` [Матрыцы](src/algorithms/math/matrix) — стварэнне і абыход матрыц розных памераў
  * `B` [Гульня ў скачкі](src/algorithms/uncategorized/jump-game)
  * `B` [Хуткае ўзвядзенне ў ступень](src/algorithms/math/fast-powering)
  * `B` [Найлепшы час для куплі і продажу акцый](src/algorithms/uncategorized/best-time-to-buy-sell-stocks) — прыклады «падзяляй і пануй» і рашэння за адзін праход
  * `A` [Перастаноўкі](src/algorithms/sets/permutations) (з паўторамі і без паўтораў)
  * `A` [Спалучэнні](src/algorithms/sets/combinations) (з паўторамі і без паўтораў)
  * `A` [Падмасіў з найбольшай сумай](src/algorithms/sets/maximum-subarray)
* **Дынамічнае праграмаванне** — пабудаваць рашэнне з дапамогай раней знойдзеных падрашэнняў
  * `B` [Лік Фібаначы](src/algorithms/math/fibonacci)
  * `B` [Гульня ў скачкі](src/algorithms/uncategorized/jump-game)
  * `B` [Унікальныя шляхі](src/algorithms/uncategorized/unique-paths)
  * `B` [Дажджавыя тэрасы](src/algorithms/uncategorized/rain-terraces) — задача пра збор дажджавой вады
  * `B` [Рэкурсіўная лесвіца](src/algorithms/uncategorized/recursive-staircase) — падлік колькасці спосабаў дабрацца да верху
  * `B` [Seam Carving](src/algorithms/image-processing/seam-carving) — алгарытм змены памеру выявы з улікам яе змесціва
  * `A` [Адлегласць Левенштэйна](src/algorithms/string/levenshtein-distance) — мінімальная адлегласць рэдагавання паміж дзвюма паслядоўнасцямі
  * `A` [Найдаўжэйшая агульная падпаслядоўнасць](src/algorithms/sets/longest-common-subsequence) (LCS)
  * `A` [Найдаўжэйшы агульны падрадок](src/algorithms/string/longest-common-substring)
  * `A` [Найдаўжэйшая ўзрастальная падпаслядоўнасць](src/algorithms/sets/longest-increasing-subsequence)
  * `A` [Найкарацейшая агульная суперпаслядоўнасць](src/algorithms/sets/shortest-common-supersequence)
  * `A` [Задача пра ранец 0/1](src/algorithms/sets/knapsack-problem)
  * `A` [Разбіццё цэлага ліку](src/algorithms/math/integer-partition)
  * `A` [Падмасіў з найбольшай сумай](src/algorithms/sets/maximum-subarray)
  * `A` [Алгарытм Белмана–Форда](src/algorithms/graph/bellman-ford) — пошук найкарацейшага шляху да ўсіх вяршынь графа
  * `A` [Алгарытм Флойда–Уоршала](src/algorithms/graph/floyd-warshall) — пошук найкарацейшых шляхоў паміж усімі парамі вяршынь
  * `A` [Супастаўленне з рэгулярным выразам](src/algorithms/string/regular-expression-matching)
* **Пошук з вяртаннем** — як і пры поўным пераборы, спрабуем згенераваць усе магчымыя рашэнні, але кожнае наступнае рашэнне правяраем,
ці задавальняе яно ўсім умовам, і толькі пасля гэтага працягваем генераваць наступныя рашэнні. Інакш вяртаемся назад і шукаем рашэнне
іншым шляхам. Звычайна выкарыстоўваецца абыход прасторы станаў у глыбіню (DFS).
  * `B` [Гульня ў скачкі](src/algorithms/uncategorized/jump-game)
  * `B` [Унікальныя шляхі](src/algorithms/uncategorized/unique-paths)
  * `B` [Булеан](src/algorithms/sets/power-set) — усе падмноствы мноства
  * `A` [Гамільтанаў цыкл](src/algorithms/graph/hamiltonian-cycle) — наведаць кожную вяршыню роўна адзін раз
  * `A` [Задача пра N ферзяў](src/algorithms/uncategorized/n-queens)
  * `A` [Ход каня](src/algorithms/uncategorized/knight-tour)
  * `A` [Спалучэнні з зададзенай сумай](src/algorithms/sets/combination-sum) — пошук усіх спалучэнняў, якія даюць зададзеную суму
* **Метад галін і межаў** — на кожным этапе пошуку з вяртаннем запамінаем рашэнне з найменшым коштам,
знойдзенае дагэтуль, і выкарыстоўваем яго кошт як ніжнюю мяжу кошту найлепшага рашэння задачы, каб
адкідаць частковыя рашэнні, кошт якіх большы за кошт найлепшага знойдзенага рашэння. Звычайна выкарыстоўваецца
абыход дрэва прасторы станаў у шырыню (BFS) у спалучэнні з абыходам у глыбіню (DFS).

## Як карыстацца гэтым рэпазіторыем

**Усталяваць усе залежнасці**

```
npm install
```

**Запусціць ESLint**

Варта запусціць яго, каб праверыць якасць кода.

```
npm run lint
```

**Запусціць усе тэсты**

```
npm test
```

**Запусціць тэсты па назве**

```
npm test -- 'LinkedList'
```

**Вырашэнне праблем**

Калі лінтар або тэсты выдаюць памылкі, паспрабуйце выдаліць папку `node_modules` і зноў усталяваць пакеты npm:

```
rm -rf ./node_modules
npm i
```

Таксама пераканайцеся, што вы карыстаецеся патрэбнай версіяй Node (`>=16`). Калі вы кіруеце версіямі Node з дапамогай [nvm](https://github.com/nvm-sh/nvm), можна запусціць `nvm use` з каранёвай папкі праекта, і патрэбная версія будзе выбрана аўтаматычна.

**Пясочніца**

Эксперыментаваць са структурамі даных і алгарытмамі можна ў файле `./src/playground/playground.js`, а тэсты
для яго пісаць у `./src/playground/__test__/playground.test.js`.

Потым проста запусціце наступную каманду, каб праверыць, ці працуе код у пясочніцы так, як чакаецца:

```
npm test -- 'playground'
```

## Карысная інфармацыя

### Спасылкі

- [▶ Структуры даных і алгарытмы на YouTube](https://www.youtube.com/playlist?list=PLLXdhg_r2hKA7DPDsunoDZ-Z769jWn4R8)
- [✍🏻 Эскізы структур даных](https://okso.app/showcase/data-structures)

### Натацыя Big O

*Натацыя Big O* выкарыстоўваецца, каб класіфікаваць алгарытмы паводле таго, як растуць час іх выканання або патрэбная памяць з ростам памеру ўваходных даных.
На графіку ніжэй паказаны найбольш распаўсюджаныя парадкі росту алгарытмаў у натацыі Big O.

![Графікі Big O](./assets/big-o-graph.png)

Крыніца: [Big O Cheat Sheet](http://bigocheatsheet.com/).

Ніжэй прыведзены найбольш ужывальныя ацэнкі ў натацыі Big O і параўнанне іх прадукцыйнасці на ўваходных даных рознага памеру.

| Натацыя Big O  | Тып         | Аперацый для 10 элементаў    | Аперацый для 100 элементаў    | Аперацый для 1000 элементаў     |
| -------------- | ----------- | ---------------------------- | ----------------------------- | ------------------------------- |
| **O(1)**       | Канстантная | 1                            | 1                             | 1                               |
| **O(log N)**   | Лагарыфмічная | 3                          | 6                             | 9                               |
| **O(N)**       | Лінейная    | 10                           | 100                           | 1000                            |
| **O(N log N)** | n log(n)    | 30                           | 600                           | 9000                            |
| **O(N^2)**     | Квадратычная | 100                         | 10000                         | 1000000                         |
| **O(2^N)**     | Экспаненцыяльная | 1024                    | 1.26e+29                      | 1.07e+301                       |
| **O(N!)**      | Фактарыяльная | 3628800                    | 9.3e+157                      | 4.02e+2567                      |

### Складанасць аперацый са структурамі даных

| Структура даных         | Доступ    | Пошук     | Устаўка   | Выдаленне | Каментарыі |
| ----------------------- | :-------: | :-------: | :-------: | :-------: | :-------- |
| **Масіў**               | 1         | n         | n         | n         |           |
| **Стэк**                | n         | n         | 1         | 1         |           |
| **Чарга**               | n         | n         | 1         | 1         |           |
| **Звязаны спіс**        | n         | n         | 1         | n         |           |
| **Хэш-табліца**         | -         | n         | n         | n         | Пры ідэальнай хэш-функцыі складанасць была б O(1) |
| **Двайковае дрэва пошуку** | n      | n         | n         | n         | Для збалансаванага дрэва складанасць была б O(log(n)) |
| **B-дрэва**             | log(n)    | log(n)    | log(n)    | log(n)    |           |
| **Чырвона-чорнае дрэва** | log(n)   | log(n)    | log(n)    | log(n)    |           |
| **АВЛ-дрэва**           | log(n)    | log(n)    | log(n)    | log(n)    |           |
| **Фільтр Блума**        | -         | 1         | 1         | -         | Пры пошуку магчымыя ілжывыя спрацоўванні |

### Складанасць алгарытмаў сартавання масіваў

| Назва                 | Найлепшы        | Сярэдні             | Найгоршы            | Памяць    | Устойлівы | Каментарыі |
| --------------------- | :-------------: | :-----------------: | :-----------------: | :-------: | :-------: | :-------- |
| **Сартаванне бурбалкай** | n            | n<sup>2</sup>       | n<sup>2</sup>       | 1         | Так       |           |
| **Сартаванне ўстаўкамі** | n            | n<sup>2</sup>       | n<sup>2</sup>       | 1         | Так       |           |
| **Сартаванне выбарам** | n<sup>2</sup>  | n<sup>2</sup>       | n<sup>2</sup>       | 1         | Не        |           |
| **Пірамідальнае сартаванне** | n&nbsp;log(n) | n&nbsp;log(n) | n&nbsp;log(n)       | 1         | Не        |           |
| **Сартаванне зліццём** | n&nbsp;log(n)  | n&nbsp;log(n)       | n&nbsp;log(n)       | n         | Так       |           |
| **Хуткае сартаванне** | n&nbsp;log(n)   | n&nbsp;log(n)       | n<sup>2</sup>       | log(n)    | Не        | Хуткае сартаванне звычайна выконваецца на месцы і выкарыстоўвае O(log(n)) памяці на стэку |
| **Сартаванне Шэла**   | n&nbsp;log(n)   | залежыць ад паслядоўнасці крокаў | n&nbsp;(log(n))<sup>2</sup>  | 1         | Не         |           |
| **Сартаванне падлікам** | n + r         | n + r               | n + r               | n + r     | Так       | r — найбольшы лік у масіве |
| **Паразраднае сартаванне** | n * k      | n * k               | n * k               | n + k     | Так       | k — даўжыня найдаўжэйшага ключа |

<!-- ## Падтрымка праекта

> Падтрымаць гэты праект можна праз ❤️️ [GitHub](https://github.com/sponsors/trekhleb) або ❤️️ [Patreon](https://www.patreon.com/trekhleb).

[Людзі, якія падтрымліваюць гэты праект](https://github.com/trekhleb/javascript-algorithms/blob/master/BACKERS.md) `∑ = 1` -->

## Аўтар

[@trekhleb](https://trekhleb.dev)

Яшчэ некалькі [праектаў](https://trekhleb.dev/projects/) і [артыкулаў](https://trekhleb.dev/blog/) пра JavaScript і алгарытмы на [trekhleb.dev](https://trekhleb.dev):

- 🧠 [yesbrainer.ai](https://yesbrainer.ai/) – рада з некалькіх мадэляў ШІ для рашэнняў, якія не прымеш не думаючы (BYOK, прыватна, без уліковага запісу)
- ✍🏻 [okso.app](https://okso.app/) – праграма для малявання, каб выказваць, асэнсоўваць і ўпарадкоўваць свае думкі і ідэі

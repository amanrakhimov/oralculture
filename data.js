const locations = [
  {
    id: 1,
    name: "Бұрынғы Орыс сауда-өнеркәсіп банкі",
    lat: 51.2294,
    lng: 51.3858,
    category: "тарихи ғимарат",
    description: "XX ғасыр басындағы қалалық сауда және қаржы тарихымен байланысты сәулеттік ескерткіш."
  },
  {
    id: 2,
    name: "Әскери шаруашылық басқармасы ғимараты",
    lat: 51.2279,
    lng: 51.3848,
    category: "тарихи ғимарат",
    description: "Оралдың әскери-әкімшілік тарихын танытатын тарихи ғимарат."
  },
  {
    id: 3,
    name: "Көпес Каревтің үйі",
    lat: 51.200389,
    lng: 51.372111,
    category: "тарихи ғимарат",
    description: "Қаладағы көпестік дәуірдің сәулет үлгісін сақтаған маңызды нысан.",
    coordinateSourceUrl: "https://uralhistoric.ru/location/gradostroitelnyjj-kompleks-ot-centra-goroda-starogo-uralska-do-sobora-mikhaila-arkhangela/dom-kupca-kareva/",
    coordinateSourceLabel: "Урал Исторический"
  },
  {
    id: 4,
    name: "Тағайындалған атамандар үйі",
    lat: 51.203833,
    lng: 51.369611,
    category: "тарихи ғимарат",
    description: "Жайық казактары тарихымен және қалалық басқару дәстүрімен байланысты ғимарат.",
    coordinateSourceUrl: "https://uralhistoric.ru/location/gradostroitelnyjj-kompleks-ot-centra-goroda-starogo-uralska-do-sobora-mikhaila-arkhangela/dom-nakaznykh-atamanov/",
    coordinateSourceLabel: "Урал Исторический"
  },
  {
    id: 5,
    name: "Орыс-қазақ қолөнер мектебі / тарихи-өлкетану музейі",
    lat: 51.205083,
    lng: 51.37025,
    category: "музейлер",
    description: "Білім беру және өлкетану тарихын біріктіретін мәдени-танымдық нысан.",
    coordinateSourceUrl: "https://uralhistoric.ru/location/russko-kirgizskaya-kazakhskaya-shkola/",
    coordinateSourceLabel: "Урал Исторический"
  },
  {
    id: 6,
    name: "Михаил Архангел шіркеуі",
    lat: 51.183561,
    lng: 51.378894,
    category: "шіркеулер",
    description: "Орал қаласының көне діни сәулет мұраларының бірі.",
    coordinateSourceUrl: "https://www.komandirovka.ru/sights/uralsk/mihaylo-arhangelskiy-sobor/",
    coordinateSourceLabel: "Командировка.ру"
  },
  {
    id: 7,
    name: "Христос Спаситель шіркеуі",
    lat: 51.211028,
    lng: 51.368417,
    category: "шіркеулер",
    description: "Қаланың рухани және тарихи келбетін айқындайтын шіркеу нысаны.",
    coordinateSourceUrl: "https://uralhistoric.ru/location/gradostroitelnyjj-kompleks-ot-centra-goroda-starogo-uralska-do-sobora-mikhaila-arkhangela/hram-hrista-spasitelya/",
    coordinateSourceLabel: "Урал Исторический"
  },
  {
    id: 8,
    name: "Дәріхана ғимараты",
    lat: 51.2261,
    lng: 51.3839,
    category: "тарихи ғимарат",
    description: "Қалалық медициналық қызмет пен дәріхана ісінің даму кезеңін көрсететін ғимарат."
  },
  {
    id: 9,
    name: "Миллер дәріханасы",
    lat: 51.2249,
    lng: 51.3889,
    category: "тарихи ғимарат",
    description: "Оралдағы дәріхана мәдениеті мен сауда тарихына қатысты тарихи орын."
  },
  {
    id: 10,
    name: "Аурухана мен дәрігер үйі",
    lat: 51.2243,
    lng: 51.3857,
    category: "тарихи ғимарат",
    description: "Медицина мекемелері қалыптасқан кезеңді бейнелейтін тарихи кешен."
  },
  {
    id: 11,
    name: "17-қызыл әскер бауырластар зираты",
    lat: 51.2431,
    lng: 51.3566,
    category: "зираттар",
    description: "Қала тарихындағы әскери оқиғалармен байланысты мемориалдық орын."
  },
  {
    id: 12,
    name: "Ұлы Отан соғысы жауынгерлері зираты",
    lat: 51.2062,
    lng: 51.3954,
    category: "зираттар",
    description: "Соғыс жылдары ерлік көрсеткен жауынгерлерді еске алатын қасиетті орын."
  },
  {
    id: 13,
    name: "Оралды қорғауға қатысқан жауынгерлер зираты",
    lat: 51.2228,
    lng: 51.3829,
    category: "зираттар",
    description: "Оралды қорғау тарихымен байланысты мемориалдық зират."
  },
  {
    id: 14,
    name: "Вагон депосы",
    lat: 51.2027,
    lng: 51.3717,
    category: "тарихи ғимарат",
    description: "Қаланың теміржол және өндірістік даму тарихын көрсететін нысан."
  },
  {
    id: 15,
    name: "Әскери аурухана",
    lat: 51.2284,
    lng: 51.3796,
    category: "тарихи ғимарат",
    description: "Әскери медицина тарихымен байланысты сақталған тарихи ғимарат."
  },
  {
    id: 16,
    name: "М. Өтемісов атындағы университеттің бас ғимараты",
    lat: 51.2274,
    lng: 51.3841,
    category: "оқу орындары",
    description: "Аймақтық жоғары білім беру тарихындағы маңызды оқу орны."
  },
  {
    id: 17,
    name: "«Қазан» қонақ үйі",
    lat: 51.2246,
    lng: 51.3811,
    category: "қонақ үйлер",
    description: "Қаланың сауда және сапар мәдениетімен байланысты тарихи қонақ үй."
  },
  {
    id: 18,
    name: "Қонақ үй ғимараты",
    lat: 51.226,
    lng: 51.3902,
    category: "қонақ үйлер",
    description: "Оралдың тарихи орталығындағы қонақжайлық қызмет нысаны."
  },
  {
    id: 19,
    name: "«Россия» қонақ үйі",
    lat: 51.2269,
    lng: 51.3844,
    category: "қонақ үйлер",
    description: "Қала орталығындағы тарихи қонақ үй архитектурасының үлгісі."
  },
  {
    id: 20,
    name: "«Орал» қонақ үйі",
    lat: 51.2255,
    lng: 51.3896,
    category: "қонақ үйлер",
    description: "Оралдың қалалық инфрақұрылым тарихымен байланысты қонақ үй."
  },
  {
    id: 21,
    name: "Қала құрылысы кешені",
    lat: 51.2258,
    lng: 51.3849,
    category: "тарихи ғимарат",
    description: "Тарихи орталықтың құрылымын көрсететін қалалық сәулет кешені."
  },
  {
    id: 22,
    name: "Көпес Ванюшин үйі",
    lat: 51.192787,
    lng: 51.373774,
    category: "тарихи ғимарат",
    description: "Көпестік дәуірдегі тұрғын және сауда сәулетінің ескерткіші.",
    coordinateSourceUrl: "https://www.komandirovka.ru/sights/uralsk/dom-kuptsov-vanyushinyih/",
    coordinateSourceLabel: "Командировка.ру"
  },
  {
    id: 23,
    name: "Мезонинді үй",
    lat: 51.2288,
    lng: 51.3853,
    category: "тарихи ғимарат",
    description: "Мезонин элементі арқылы ерекшеленетін тарихи тұрғын үй үлгісі."
  },
  {
    id: 24,
    name: "Тухватуллиндер үйі",
    lat: 51.2216,
    lng: 51.3802,
    category: "тарихи ғимарат",
    description: "Қаланың белгілі отбасылары мен тұрмыстық мәдениетімен байланысты үй."
  },
  {
    id: 25,
    name: "Ғабдолла Тоқай тұрған үй",
    lat: 51.2238,
    lng: 51.3815,
    category: "тарихи ғимарат",
    description: "Ақын Ғабдолла Тоқайдың Орал кезеңін еске салатын әдеби-тарихи орын."
  },
  {
    id: 26,
    name: "В.А. Генке тұрған үй",
    lat: 51.2282,
    lng: 51.3851,
    category: "тарихи ғимарат",
    description: "Белгілі тұлға өмірімен байланысты қала тарихының бір бөлігі."
  },
  {
    id: 27,
    name: "Казак бригадасы командирі тұрған үй",
    lat: 51.2204,
    lng: 51.3885,
    category: "тарихи ғимарат",
    description: "Әскери қызметкерлердің қалалық өмірімен байланысты тарихи тұрғын үй."
  },
  {
    id: 28,
    name: "М.А. Шолохов тоқтаған үй",
    lat: 51.2233,
    lng: 51.3891,
    category: "тарихи ғимарат",
    description: "Жазушы М.А. Шолохов есімімен байланысты әдеби естелік орны."
  },
  {
    id: 29,
    name: "Е.И. Пугачевке байланысты музейлік үй",
    lat: 51.180253,
    lng: 51.378622,
    category: "музейлер",
    description: "Е.И. Пугачев дәуіріне қатысты оқиғаларды танытатын музейлік нысан.",
    coordinateSourceUrl: "https://www.komandirovka.ru/sights/uralsk/dom-museum-emelyana-pugacheva/",
    coordinateSourceLabel: "Командировка.ру"
  },
  {
    id: 30,
    name: "Офицерлер жиналысы клубы",
    lat: 51.2251,
    lng: 51.3894,
    category: "тарихи ғимарат",
    description: "Қаланың қоғамдық және әскери мәдени өмірімен байланысты клуб ғимараты."
  },
  {
    id: 31,
    name: "Земство ауруханасы кешені",
    lat: 51.2194,
    lng: 51.3944,
    category: "тарихи ғимарат",
    description: "Земство кезеңіндегі денсаулық сақтау жүйесінің тарихи кешені."
  },
  {
    id: 32,
    name: "Көпес Губайдуллиннің үйі",
    lat: 51.2207,
    lng: 51.3922,
    category: "тарихи ғимарат",
    description: "Көпес отбасыларының қалалық тұрмысын сипаттайтын тарихи үй."
  },
  {
    id: 33,
    name: "К.А. Федин тұрған үй",
    lat: 51.2226,
    lng: 51.3869,
    category: "тарихи ғимарат",
    description: "Әдеби тұлға К.А. Фединнің өмір жолымен байланысты ескерткіш орын."
  },
  {
    id: 34,
    name: "Белгілі жазушылармен байланысты тұрғын үй",
    lat: 51.2219,
    lng: 51.3906,
    category: "тарихи ғимарат",
    description: "Оралдың әдеби тарихындағы тұлғалармен байланысы бар тұрғын үй."
  },
  {
    id: 35,
    name: "Завольный жасақ штабы орналасқан үй",
    lat: 51.2224,
    lng: 51.3932,
    category: "тарихи ғимарат",
    description: "Азаматтық кезең оқиғаларымен байланысты штаб орналасқан тарихи ғимарат."
  },
  {
    id: 36,
    name: "М.В. Фрунзе болған үй",
    lat: 51.2208,
    lng: 51.386,
    category: "тарихи ғимарат",
    description: "М.В. Фрунзе есімімен байланысты қалалық тарихи нысан."
  },
  {
    id: 37,
    name: "Көпес Каревтің кіріс үйі",
    lat: 51.2331,
    lng: 51.3891,
    category: "тарихи ғимарат",
    description: "Көпестік кіріс үйлерінің қала сәулетіндегі айқын үлгісі."
  },
  {
    id: 38,
    name: "М. Дельмединов жобасымен салынған тұрғын үй",
    lat: 51.2265,
    lng: 51.3842,
    category: "тарихи ғимарат",
    description: "Жергілікті сәулет мектебі мен тарихи тұрғын үй мәдениетін танытатын нысан."
  },
  {
    id: 39,
    name: "Тұрғын үй",
    lat: 51.2299,
    lng: 51.3861,
    category: "тарихи ғимарат",
    description: "Оралдың тарихи орталығындағы сақталған тұрғын үй үлгісі."
  },
  {
    id: 40,
    name: "Кіріс үйі",
    lat: 51.2277,
    lng: 51.3846,
    category: "тарихи ғимарат",
    description: "Қалалық жалға беру және сауда инфрақұрылымын сипаттайтын тарихи ғимарат."
  },
  {
    id: 41,
    name: "Кіріс үйлері тобы",
    lat: 51.228,
    lng: 51.3849,
    category: "тарихи ғимарат",
    description: "Тарихи орталықтағы кіріс үйлерінен құралған сәулеттік топ."
  },
  {
    id: 42,
    name: "М. Мәметова атындағы үй-мұражай",
    lat: 51.2229,
    lng: 51.3836,
    category: "музейлер",
    description: "Кеңес Одағының Батыры Мәншүк Мәметоваға арналған мемориалдық музей."
  },
  {
    id: 43,
    name: "Рухани училище",
    lat: 51.2253,
    lng: 51.3833,
    category: "оқу орындары",
    description: "Діни білім беру тарихын көрсететін оқу орнының тарихи ғимараты."
  },
  {
    id: 44,
    name: "Епархиялық қыздар училищесі",
    lat: 51.2198,
    lng: 51.3848,
    category: "оқу орындары",
    description: "Қыз балаларға арналған тарихи білім беру мекемесінің ғимараты."
  },
  {
    id: 45,
    name: "Әйелдер гимназиясы",
    lat: 51.2211,
    lng: 51.3821,
    category: "оқу орындары",
    description: "Оралдағы әйелдер білімінің даму кезеңімен байланысты оқу ғимараты."
  },
  {
    id: 46,
    name: "152-атқыштар дивизиясының штабы орналасқан ғимарат",
    lat: 51.2192,
    lng: 51.3768,
    category: "тарихи ғимарат",
    description: "Әскери бөлім штабы орналасқан тарихи маңызы бар ғимарат."
  },
  {
    id: 47,
    name: "194-ші өзен полкінің штабы орналасқан ғимарат",
    lat: 51.224,
    lng: 51.3897,
    category: "тарихи ғимарат",
    description: "Өзен полкі тарихымен байланысты әскери-тарихи ғимарат."
  },
  {
    id: 48,
    name: "Облыстық қазақ драма театры",
    lat: 51.204818,
    lng: 51.369265,
    category: "театрлар",
    description: "Аймақтың театр өнері мен қазақ драматургиясын дамытқан мәдени орталық.",
    coordinateSourceUrl: "https://kazcatalog.com/uralsk/19636-kazakhskij-dramaticheskij-teatr/",
    coordinateSourceLabel: "KazCatalog"
  },
  {
    id: 49,
    name: "Қазыналық бақ, қазіргі мәдениет және демалыс паркі",
    lat: 51.2364,
    lng: 51.3609,
    category: "тарихи ғимарат",
    description: "Қалалық демалыс мәдениеті қалыптасқан тарихи бақ және қоғамдық кеңістік."
  },
  {
    id: 50,
    name: "«Иллюзион» кинематографы",
    lat: 51.221,
    lng: 51.3863,
    category: "театрлар",
    description: "Оралдағы ерте кино көрсету мәдениетімен байланысты ойын-сауық орны."
  },
  {
    id: 51,
    name: "«Современник» кинематографы",
    lat: 51.2281,
    lng: 51.385,
    category: "театрлар",
    description: "Қаладағы мәдени демалыс пен кинематография тарихының нысаны."
  }
];

const categories = [
  "тарихи ғимарат",
  "музейлер",
  "қонақ үйлер",
  "шіркеулер",
  "театрлар",
  "зираттар",
  "оқу орындары"
];

const imageCatalog = {
  exact: {
    3: {
      image: "https://upload.wikimedia.org/wikipedia/commons/8/85/%D0%A6%D0%B5%D0%BD%D1%82%D1%80%D0%B0%D0%BB%D1%8C%D0%BD%D0%B0%D1%8F_%D1%87%D0%B0%D1%81%D1%82%D1%8C_%D1%84%D0%B0%D1%81%D0%B0%D0%B4%D0%B0_%D0%94%D0%BE%D0%BC%D0%B0_%D0%9A%D0%B0%D1%80%D0%B5%D0%B2%D0%B0.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:%D0%A6%D0%B5%D0%BD%D1%82%D1%80%D0%B0%D0%BB%D1%8C%D0%BD%D0%B0%D1%8F_%D1%87%D0%B0%D1%81%D1%82%D1%8C_%D1%84%D0%B0%D1%81%D0%B0%D0%B4%D0%B0_%D0%94%D0%BE%D0%BC%D0%B0_%D0%9A%D0%B0%D1%80%D0%B5%D0%B2%D0%B0.jpg",
      sourceLabel: "Wikimedia Commons"
    },
    4: {
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/%D0%94%D0%BE%D0%BC_%D0%B0%D1%82%D0%B0%D0%BC%D0%B0%D0%BD%D0%B0_%D0%B2_%D0%A3%D1%80%D0%B0%D0%BB%D1%8C%D1%81%D0%BA%D0%B5_-_2.jpg/1280px-%D0%94%D0%BE%D0%BC_%D0%B0%D1%82%D0%B0%D0%BC%D0%B0%D0%BD%D0%B0_%D0%B2_%D0%A3%D1%80%D0%B0%D0%BB%D1%8C%D1%81%D0%BA%D0%B5_-_2.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:%D0%94%D0%BE%D0%BC_%D0%B0%D1%82%D0%B0%D0%BC%D0%B0%D0%BD%D0%B0_%D0%B2_%D0%A3%D1%80%D0%B0%D0%BB%D1%8C%D1%81%D0%BA%D0%B5_-_2.jpg",
      sourceLabel: "Wikimedia Commons"
    },
    6: {
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Mihaylovskiy_Cathedral_%28Uralsk%29.jpg/1280px-Mihaylovskiy_Cathedral_%28Uralsk%29.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Mihaylovskiy_Cathedral_(Uralsk).jpg",
      sourceLabel: "Wikimedia Commons"
    },
    7: {
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Kazakhstan_Uralsk_Christ_the_Savior_church.jpg/1280px-Kazakhstan_Uralsk_Christ_the_Savior_church.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Kazakhstan_Uralsk_Christ_the_Savior_church.jpg",
      sourceLabel: "Wikimedia Commons"
    },
    22: {
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/Kazakhstan_Uralsk_Vanyushinyh_house.jpg/1280px-Kazakhstan_Uralsk_Vanyushinyh_house.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Kazakhstan_Uralsk_Vanyushinyh_house.jpg",
      sourceLabel: "Wikimedia Commons"
    },
    29: {
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Pugachev_home.JPG/1280px-Pugachev_home.JPG",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Pugachev_home.JPG",
      sourceLabel: "Wikimedia Commons"
    },
    37: {
      image: "https://upload.wikimedia.org/wikipedia/commons/8/85/%D0%A6%D0%B5%D0%BD%D1%82%D1%80%D0%B0%D0%BB%D1%8C%D0%BD%D0%B0%D1%8F_%D1%87%D0%B0%D1%81%D1%82%D1%8C_%D1%84%D0%B0%D1%81%D0%B0%D0%B4%D0%B0_%D0%94%D0%BE%D0%BC%D0%B0_%D0%9A%D0%B0%D1%80%D0%B5%D0%B2%D0%B0.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:%D0%A6%D0%B5%D0%BD%D1%82%D1%80%D0%B0%D0%BB%D1%8C%D0%BD%D0%B0%D1%8F_%D1%87%D0%B0%D1%81%D1%82%D1%8C_%D1%84%D0%B0%D1%81%D0%B0%D0%B4%D0%B0_%D0%94%D0%BE%D0%BC%D0%B0_%D0%9A%D0%B0%D1%80%D0%B5%D0%B2%D0%B0.jpg",
      sourceLabel: "Wikimedia Commons"
    },
    42: {
      image: "https://upload.wikimedia.org/wikipedia/commons/4/42/%D0%9C%D1%83%D0%B7%D0%B5%D0%B9_%D0%9C%D0%B0%D0%BD%D1%88%D1%83%D0%BA_%D0%9C%D0%B0%D0%BC%D0%B5%D1%82%D0%BE%D0%B2%D0%BE%D0%B9_-_panoramio.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:%D0%9C%D1%83%D0%B7%D0%B5%D0%B9_%D0%9C%D0%B0%D0%BD%D1%88%D1%83%D0%BA_%D0%9C%D0%B0%D0%BC%D0%B5%D1%82%D0%BE%D0%B2%D0%BE%D0%B9_-_panoramio.jpg",
      sourceLabel: "Wikimedia Commons"
    },
    45: {
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/%D0%97%D0%B4%D0%B0%D0%BD%D0%B8%D0%B5_%D0%BF%D0%B5%D1%80%D0%B2%D0%BE%D0%B9_%D0%B6%D0%B5%D0%BD%D1%81%D0%BA%D0%BE%D0%B9_%D0%B3%D0%B8%D0%BC%D0%BD%D0%B0%D0%B7%D0%B8%D0%B8%2C_%D0%A3%D1%80%D0%B0%D0%BB%D1%8C%D1%81%D0%BA.jpg/1280px-%D0%97%D0%B4%D0%B0%D0%BD%D0%B8%D0%B5_%D0%BF%D0%B5%D1%80%D0%B2%D0%BE%D0%B9_%D0%B6%D0%B5%D0%BD%D1%81%D0%BA%D0%BE%D0%B9_%D0%B3%D0%B8%D0%BC%D0%BD%D0%B0%D0%B7%D0%B8%D0%B8%2C_%D0%A3%D1%80%D0%B0%D0%BB%D1%8C%D1%81%D0%BA.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:%D0%97%D0%B4%D0%B0%D0%BD%D0%B8%D0%B5_%D0%BF%D0%B5%D1%80%D0%B2%D0%BE%D0%B9_%D0%B6%D0%B5%D0%BD%D1%81%D0%BA%D0%BE%D0%B9_%D0%B3%D0%B8%D0%BC%D0%BD%D0%B0%D0%B7%D0%B8%D0%B8,_%D0%A3%D1%80%D0%B0%D0%BB%D1%8C%D1%81%D0%BA.jpg",
      sourceLabel: "Wikimedia Commons"
    },
    48: {
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Uralsk_Kazakh_Drama_Theatre.JPG/1280px-Uralsk_Kazakh_Drama_Theatre.JPG",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Uralsk_Kazakh_Drama_Theatre.JPG",
      sourceLabel: "Wikimedia Commons"
    },
    49: {
      image: "https://upload.wikimedia.org/wikipedia/commons/a/a8/%D0%92%D0%BE%D0%B9%D1%81%D0%BA%D0%BE%D0%B2%D0%B0%D1%8F_%D0%B4%D0%B0%D1%87%D0%B0_%D0%B2_%D0%A3%D1%80%D0%B0%D0%BB%D1%8C%D1%81%D0%BA%D0%B5._%D0%90%D1%80%D1%85%D0%B8%D1%82%D0%B5%D0%BA%D1%82%D0%BE%D1%80_%D0%98._%D0%90._%D0%A2%D0%B5%D1%86.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:%D0%92%D0%BE%D0%B9%D1%81%D0%BA%D0%BE%D0%B2%D0%B0%D1%8F_%D0%B4%D0%B0%D1%87%D0%B0_%D0%B2_%D0%A3%D1%80%D0%B0%D0%BB%D1%8C%D1%81%D0%BA%D0%B5._%D0%90%D1%80%D1%85%D0%B8%D1%82%D0%B5%D0%BA%D1%82%D0%BE%D1%80_%D0%98._%D0%90._%D0%A2%D0%B5%D1%86.jpg",
      sourceLabel: "Wikimedia Commons"
    }
  },
  categoryFallback: {
    "тарихи ғимарат": {
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/%D0%94%D0%BE%D0%BC_%D0%B0%D1%82%D0%B0%D0%BC%D0%B0%D0%BD%D0%B0_%D0%B2_%D0%A3%D1%80%D0%B0%D0%BB%D1%8C%D1%81%D0%BA%D0%B5_-_2.jpg/1280px-%D0%94%D0%BE%D0%BC_%D0%B0%D1%82%D0%B0%D0%BC%D0%B0%D0%BD%D0%B0_%D0%B2_%D0%A3%D1%80%D0%B0%D0%BB%D1%8C%D1%81%D0%BA%D0%B5_-_2.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:%D0%94%D0%BE%D0%BC_%D0%B0%D1%82%D0%B0%D0%BC%D0%B0%D0%BD%D0%B0_%D0%B2_%D0%A3%D1%80%D0%B0%D0%BB%D1%8C%D1%81%D0%BA%D0%B5_-_2.jpg",
      sourceLabel: "Wikimedia Commons"
    },
    "музейлер": {
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Pugachev_home.JPG/1280px-Pugachev_home.JPG",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Pugachev_home.JPG",
      sourceLabel: "Wikimedia Commons"
    },
    "қонақ үйлер": {
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80",
      sourceUrl: "https://unsplash.com/s/photos/hotel-building",
      sourceLabel: "Unsplash"
    },
    "шіркеулер": {
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Kazakhstan_Uralsk_Christ_the_Savior_church.jpg/1280px-Kazakhstan_Uralsk_Christ_the_Savior_church.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Kazakhstan_Uralsk_Christ_the_Savior_church.jpg",
      sourceLabel: "Wikimedia Commons"
    },
    "театрлар": {
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Uralsk_Kazakh_Drama_Theatre.JPG/1280px-Uralsk_Kazakh_Drama_Theatre.JPG",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Uralsk_Kazakh_Drama_Theatre.JPG",
      sourceLabel: "Wikimedia Commons"
    },
    "зираттар": {
      image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
      sourceUrl: "https://unsplash.com/s/photos/memorial",
      sourceLabel: "Unsplash"
    },
    "оқу орындары": {
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/%D0%97%D0%B4%D0%B0%D0%BD%D0%B8%D0%B5_%D0%BF%D0%B5%D1%80%D0%B2%D0%BE%D0%B9_%D0%B6%D0%B5%D0%BD%D1%81%D0%BA%D0%BE%D0%B9_%D0%B3%D0%B8%D0%BC%D0%BD%D0%B0%D0%B7%D0%B8%D0%B8%2C_%D0%A3%D1%80%D0%B0%D0%BB%D1%8C%D1%81%D0%BA.jpg/1280px-%D0%97%D0%B4%D0%B0%D0%BD%D0%B8%D0%B5_%D0%BF%D0%B5%D1%80%D0%B2%D0%BE%D0%B9_%D0%B6%D0%B5%D0%BD%D1%81%D0%BA%D0%BE%D0%B9_%D0%B3%D0%B8%D0%BC%D0%BD%D0%B0%D0%B7%D0%B8%D0%B8%2C_%D0%A3%D1%80%D0%B0%D0%BB%D1%8C%D1%81%D0%BA.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:%D0%97%D0%B4%D0%B0%D0%BD%D0%B8%D0%B5_%D0%BF%D0%B5%D1%80%D0%B2%D0%BE%D0%B9_%D0%B6%D0%B5%D0%BD%D1%81%D0%BA%D0%BE%D0%B9_%D0%B3%D0%B8%D0%BC%D0%BD%D0%B0%D0%B7%D0%B8%D0%B8,_%D0%A3%D1%80%D0%B0%D0%BB%D1%8C%D1%81%D0%BA.jpg",
      sourceLabel: "Wikimedia Commons"
    }
  }
};

locations.forEach((location) => {
  const imageInfo = imageCatalog.exact[location.id] || imageCatalog.categoryFallback[location.category];
  location.image = imageInfo.image;
  location.sourceUrl = imageInfo.sourceUrl;
  location.sourceLabel = imageInfo.sourceLabel;
});

const localPhotoCatalog = Object.fromEntries(
  locations.map((location) => [
    location.id,
    {
      image: `images/objects/location-${String(location.id).padStart(2, "0")}.jpg`,
      sourceUrl: `images/objects/location-${String(location.id).padStart(2, "0")}.jpg`,
      sourceLabel: "Жергілікті фото"
    }
  ])
);

locations.forEach((location) => {
  const localPhoto = localPhotoCatalog[location.id];
  location.image = localPhoto.image;
  location.sourceUrl = localPhoto.sourceUrl;
  location.sourceLabel = localPhoto.sourceLabel;
});

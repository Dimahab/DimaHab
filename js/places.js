const places = [
  {
    "id": 1,
    "name": "Чистопрудный бульвар",
    "district": "Басманный",
    "address": "Москва, Чистопрудный бульвар, 12",
    "description": "Чистопрудный бульвар у пруда. По этому адресу подтверждён спортивный зал клуба «Родина», но сведения об отдельной уличной баскетбольной площадке подтвердить не удалось. Парк не участвует в подборе по баскетболу.",
    "image": "court",
    "type": "Открытая площадка",
    "lat": 55.765,
    "lon": 37.6384,
    "imageUrl": "images/parks/1.jpg",
    "imageCredit": "Узнай Москву",
    "activities": {},
    "sources": [
      "https://www.chistyeprudy.rodina-club.ru/infrastructure/sport"
    ],
    "imageOriginalUrl": "https://um.mos.ru/content/place/media/42/1656f226ce23cb.jpg",
    "imageCreditUrl": "https://um.mos.ru/places/chistoprudnyy_bulvar/",
    "status": "published"
  },
  {
    "id": 2,
    "name": "Парк Горького",
    "district": "Якиманка",
    "address": "Москва, улица Крымский Вал, 9",
    "description": "В спортивном центре можно арендовать поле, корт и инвентарь для командной игры. Минимальные будничные тарифы до 16 часов — 2 150 ₽ за поле на час и 2 500 ₽ за корт на 50 минут. Вечером и в выходные аренда дороже.",
    "image": "field",
    "type": "Парк",
    "lat": 55.7283,
    "lon": 37.6,
    "imageUrl": "images/parks/2.jpg",
    "imageCredit": "Fiesta.ru",
    "activities": {
      "Футбол": 2150,
      "Теннис": 2500,
      "Пляжный волейбол": null,
      "Гандбол": null,
      "Бадминтон": null
    },
    "sources": [
      "https://park-gorkogo.ru/services/",
      "https://gorky-park.timepad.ru/event/3335342/"
    ],
    "imageOriginalUrl": "https://www.fiesta.ru/uploads/slider_image/image/204059/v880_park-gorkogo.jpg",
    "status": "published"
  },
  {
    "id": 3,
    "name": "Флакон",
    "district": "Бутырский",
    "address": "Москва, Большая Новодмитровская улица, 36",
    "description": "Во дворе дизайн-завода команда Playground оборудовала баскетбольный корт с авторской разметкой. Режим доступа стоит уточнить у площадки перед поездкой.",
    "image": "workout",
    "type": "Открытая площадка",
    "lat": 55.8049,
    "lon": 37.5854,
    "imageUrl": "images/parks/3.jpg",
    "imageCredit": "РБК Недвижимость",
    "activities": {
      "Баскетбол": null
    },
    "sources": [
      "https://playground.moscow/blog/ulichnye-basketbolnye-ploshchadki-mira/"
    ],
    "imageOriginalUrl": "https://s0.rbk.ru/v6_top_pics/media/img/1/39/346923573513391.jpeg",
    "imageCreditUrl": "https://realty.rbc.ru/news/64df48449a7947fe8deb2596",
    "status": "published"
  },
  {
    "id": 4,
    "name": "Лужники",
    "district": "Хамовники",
    "address": "Москва, улица Лужники, 24",
    "description": "Во Дворце тенниса крытые корты с покрытием хард работают круглый год, а грунтовые открывают в тёплый сезон. Аренду оформляют через спорткомплекс. В соседнем Теннисном клубе «Лужники» есть корты для падела и раздевалки.",
    "image": "tennis",
    "type": "Спортивный центр",
    "lat": 55.712433,
    "lon": 37.563706,
    "imageUrl": "images/parks/4.jpg",
    "imageCredit": "СБК",
    "activities": {
      "Теннис": null,
      "Падел": null
    },
    "sources": [
      "https://www.luzhniki.ru/objects/dvorec-tennisa/",
      "https://www.luzhniki.ru/objects/tennisnyj-klub-luzhniki/",
      "https://archi.ru/projects/russia/14684/dvorec-tennisa-luzhniki"
    ],
    "imageOriginalUrl": "https://www.s-bc.ru/storage/images/hO4YhgmP4MnpANvGSfX6CBudCFBqzbbieZNZ9EPV.jpg",
    "status": "published"
  },
  {
    "id": 5,
    "name": "ВДНХ",
    "district": "Останкинский",
    "address": "Москва, проспект Мира, 119",
    "description": "На ВДНХ проложены беговые маршруты разной длины. По пути стоят указатели поворотов и километровые отметки. Старт и карту конкретной дистанции можно выбрать в путеводителе выставки.",
    "image": "running",
    "type": "Маршрут",
    "lat": 55.83,
    "lon": 37.63,
    "imageUrl": "images/parks/5.jpg",
    "imageCredit": "ВДНХ",
    "activities": {
      "Бег": null
    },
    "sources": [
      "https://vdnh.ru/begovye-marshruty-vdnh/"
    ],
    "imageOriginalUrl": "https://vdnh.ru/upload/iblock/d53/d53484feb94bc5d775a70125bbe84eea.jpeg",
    "status": "published"
  },
  {
    "id": 6,
    "name": "Воробьёвы горы",
    "district": "Раменки",
    "address": "Москва, улица Косыгина, 28",
    "description": "На Воробьёвых горах доступны прогулочные веломаршруты, а зимой действуют лыжня и горнолыжный комплекс с канатной дорогой. Оператор также предлагает бесплатные занятия кёрлингом. Перед поездкой стоит проверить открытые участки набережной.",
    "image": "cycling",
    "type": "Маршрут",
    "lat": 55.71,
    "lon": 37.55,
    "imageUrl": "images/parks/6.jpg",
    "imageCredit": "Мослента",
    "activities": {
      "Велоспорт": null,
      "Горные лыжи": null,
      "Беговые лыжи": null,
      "Кёрлинг": 0,
      "Сноуборд": null
    },
    "sources": [
      "https://srkvg.ru/",
      "https://parkgorkogo.ru/news/na-territorii-neskuchnogo-sada-i-prirodnogo-zakaznika-vorobevy-gory-vvedeny-medlennye-zony/"
    ],
    "imageOriginalUrl": "https://moslenta.ru/thumb/750x0/filters%3Aquality%2875%29/imgs/2023/02/21/07/5803757/df32c8a57f8ada75a09007def9f055a1c5389df3.jpg",
    "status": "published"
  },
  {
    "id": 7,
    "name": "Парк «Сокольники»",
    "district": "Сокольники",
    "address": "Москва, Сокольнический Вал, 1, стр. 1",
    "description": "В Сокольниках есть универсальная площадка для баскетбола и волейбола с местами для зрителей. Для аренды нужна запись. В парке также работают скейт-парк и прокат инвентаря.",
    "image": "volleyball",
    "type": "Парк",
    "lat": 55.794,
    "lon": 37.676,
    "imageUrl": "images/parks/7.jpg",
    "imageCredit": "Культура.РФ",
    "activities": {
      "Волейбол": null,
      "Баскетбол": null,
      "Скейтбординг": null,
      "Воркаут": null
    },
    "sources": [
      "https://t.me/s/parksokolniki?before=14562",
      "https://parksokolniki.mos.ru/r/_content/b4515e8ad9f06eb4a93e0dbc17e018c7/prikaz21.pdf",
      "https://mospravda.ru/2025/04/23/773266/"
    ],
    "imageOriginalUrl": "https://cdn.culture.ru/images/092ed8f9-9c24-555e-8420-12d9d1b01871",
    "status": "published"
  },
  {
    "id": 8,
    "name": "Парк «Ходынское поле»",
    "district": "Хорошёвский",
    "address": "Москва, Ходынский бульвар, 1",
    "description": "У метро «ЦСКА» находятся площадки с резиновым покрытием для волейбола и баскетбола, корты, столы для настольного тенниса и скейт-парк. Для силовой тренировки есть турники и брусья. На корт предусмотрена регистрация.",
    "image": "court",
    "type": "Парк",
    "lat": 55.789,
    "lon": 37.529,
    "imageUrl": "images/parks/8.jpg",
    "imageCredit": "РБК Недвижимость",
    "activities": {
      "Баскетбол": null,
      "Волейбол": null,
      "Воркаут": null,
      "Настольный теннис": null,
      "Теннис": null,
      "Скейтбординг": null
    },
    "sources": [
      "https://parkhodynka.ru/objects.php",
      "https://parkhodynka.ru/view-p.php?id=16",
      "https://parkhodynka.ru/objects.php?id=20"
    ],
    "imageOriginalUrl": "https://s0.rbk.ru/v6_top_pics/media/img/0/81/346913901059810.jpeg",
    "imageCreditUrl": "https://realty.rbc.ru/news/64d090809a7947e7e7119244",
    "status": "published"
  },
  {
    "id": 9,
    "name": "Таганский парк",
    "district": "Таганский",
    "address": "Москва, улица Таганская, 40–42",
    "description": "В основной части Таганского парка расположены футбольное поле, беговые дорожки и зрительские трибуны. Стадион находится на спортивной территории, а детская часть парка — через Таганскую улицу.",
    "image": "field",
    "type": "Парк",
    "lat": 55.74135,
    "lon": 37.66227,
    "imageUrl": "images/parks/9.jpg",
    "imageCredit": "Вечерняя Москва",
    "activities": {
      "Футбол": null,
      "Бег": null
    },
    "sources": [
      "https://museum.cpm.moscow/museums?union=25&view=association"
    ],
    "imageOriginalUrl": "https://cdni-vm.servicecdn.ru/2020.08/original/720_5f32adca82682c2ee123e775.JPG",
    "status": "published"
  },
  {
    "id": 10,
    "name": "Лефортовский парк",
    "district": "Лефортово",
    "address": "Москва, Госпитальная улица, 2",
    "description": "В Лефортовском парке находится спортивная база ЦСКА. Здесь есть футбольное поле и беговые дорожки, а зимой готовят лыжную трассу. Ко входу на стадион ведёт указатель со стороны Госпитальной площади.",
    "image": "workout",
    "type": "Парк",
    "lat": 55.76809,
    "lon": 37.692268,
    "imageUrl": "images/parks/10.jpg",
    "imageCredit": "Papik.pro",
    "activities": {
      "Бег": null,
      "Футбол": null,
      "Беговые лыжи": null
    },
    "sources": [
      "https://cska.ru/objects/sports_objects/sportivnaya-baza-lefortovo/",
      "https://moskva.spravka-region.ru/tags/stadiony/Lefortovo-stadion-im-NA-Ponomarevoj-20"
    ],
    "imageOriginalUrl": "https://kartin.papik.pro/uploads/posts/2023-07/1689197411_kartin-papik-pro-p-kartinki-lefortovskii-park-64.jpg",
    "status": "published"
  },
  {
    "id": 11,
    "name": "Измайловский парк",
    "district": "Измайлово",
    "address": "Москва, Измайловский парк, аллея Большого Круга, 7",
    "description": "В тёплый сезон аренда открытого теннисного корта стоит 1 000 ₽ за час. Зимой на этом месте заливают каток. Для самостоятельных упражнений есть воркаут-зоны и уличные тренажёры вдоль тропы здоровья.",
    "image": "tennis",
    "type": "Парк",
    "lat": 55.79,
    "lon": 37.77,
    "imageUrl": "images/parks/11.jpg",
    "imageCredit": "Papik.pro",
    "activities": {
      "Теннис": 1000,
      "Воркаут": null,
      "Фитнес": null,
      "Катание на коньках": null
    },
    "sources": [
      "https://www.izmailovsky-park.ru/novosti-parka/684-tennisnye-korty",
      "https://www.izmailovsky-park.ru/42-sport/269-sportivnye-ploshchadki"
    ],
    "imageOriginalUrl": "https://kartin.papik.pro/uploads/posts/2023-07/thumbs/1689163119_kartin-papik-pro-p-kartinki-park-izmailovo-33.jpg",
    "status": "published"
  },
  {
    "id": 12,
    "name": "Лосиный остров",
    "district": "Метрогородок",
    "address": "Москва, Поперечный просек, 1г",
    "description": "Лесные дорожки московской части национального парка подходят для пробежек и поездок на велосипеде. Для прогулки выбирайте разрешённую тропу по карте парка. У экокомплексов отдельные входы и правила посещения.",
    "image": "running",
    "type": "Маршрут",
    "lat": 55.858,
    "lon": 37.825,
    "imageUrl": "images/parks/12.jpg",
    "imageCredit": "VILAV",
    "activities": {
      "Бег": null,
      "Велоспорт": null,
      "Ходьба": null
    },
    "sources": [
      "https://losinyiostrov.ru/turizm-i-otdykh/pasporta-trop-i-marshrutov/",
      "https://otello.ru/nomer/park-losinyj-ostrov"
    ],
    "imageOriginalUrl": "https://static.wixstatic.com/media/73771a_aa4be6b03afa4906afdd25fc8c42558d.jpg/v1/fill/w_980%2Ch_722%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/73771a_aa4be6b03afa4906afdd25fc8c42558d.jpg",
    "status": "published"
  },
  {
    "id": 13,
    "name": "Парк Красная Пресня",
    "district": "Пресненский",
    "address": "Москва, улица Мантулинская, 5",
    "description": "В парке на месте усадьбы Студенец устроены скейт-плаза, футбольное поле с искусственным газоном, столы для пинг-понга и зона воркаута. Зимой открывают каток. Для отдыха с детьми есть две игровые площадки.",
    "image": "running",
    "type": "Парк",
    "lat": 55.75435,
    "lon": 37.54834,
    "imageUrl": "images/parks/13.jpg",
    "imageCredit": "KudaGo",
    "activities": {
      "Скейтбординг": null,
      "Футбол": null,
      "Настольный теннис": null,
      "Воркаут": null,
      "Катание на коньках": null
    },
    "sources": [
      "https://p-kp.ru/about/",
      "https://p-kp.ru/leisure/football/"
    ],
    "imageOriginalUrl": "https://media.kudago.com/images/place/27/61/2761c0fad9c74c83db50febb5c3f808f.jpeg",
    "status": "published"
  },
  {
    "id": 14,
    "name": "Парк Кузьминки",
    "district": "Кузьминки",
    "address": "Москва, Кузьминский парк, 1",
    "description": "В Кузьминках есть две площадки для пляжного волейбола, воркаут-зоны и тренажёры с резиновым покрытием. От беседки у Шибаевского пруда проходит пятикилометровый маршрут паркового забега. В парке есть кафе и детская площадка.",
    "image": "volleyball",
    "type": "Парк",
    "lat": 55.704,
    "lon": 37.781,
    "imageUrl": "images/parks/14.jpg",
    "imageCredit": "Papik.pro",
    "activities": {
      "Пляжный волейбол": null,
      "Волейбол": null,
      "Воркаут": null,
      "Бег": 0
    },
    "sources": [
      "https://park-kuzminki.ru/kuzminki/what-to-do/sportivnye-ploshchadki-/",
      "https://s95.ru/events/kuzminki"
    ],
    "imageOriginalUrl": "https://kartin.papik.pro/uploads/posts/2023-07/1689172400_kartin-papik-pro-p-kartinki-park-kuzminki-v-moskve-9.jpg",
    "status": "published"
  },
  {
    "id": 15,
    "name": "Парк Фили",
    "district": "Филёвский Парк",
    "address": "Москва, Большая Филёвская улица, 22",
    "description": "В Филях можно выбрать верёвочную трассу, сыграть в настольный теннис или баскетбол. На набережной проходят пробежки, рядом оборудована волейбольная площадка. Для детей есть городок аттракционов и отдельный верёвочный парк. Вдоль Москвы-реки в Филях проходят дорожки для велосипеда, роликов и бега. Летом работает велопрокат, зимой — лыжный прокат и катки. На крытом катке бывают бесплатные часы по записи со своими коньками. У катка есть тёплая раздевалка.",
    "image": "workout",
    "type": "Парк",
    "lat": 55.75,
    "lon": 37.488,
    "imageUrl": "images/parks/15.jpg",
    "imageCredit": "Управа района Филёвский парк",
    "activities": {
      "Верёвочный парк": null,
      "Настольный теннис": null,
      "Баскетбол": null,
      "Бег": null,
      "Пляжный волейбол": null,
      "Велоспорт": null,
      "Ролики": null,
      "Беговые лыжи": null,
      "Катание на коньках": 0,
      "Горные лыжи": null,
      "Шахматы": null
    },
    "sources": [
      "https://parkfili.ru/park_fili/",
      "https://parkfili.ru/map"
    ],
    "aliases": [
      25
    ],
    "imageOriginalUrl": "https://upravafilipark.ru/files/data/user/AiF/ivan.4/files/2020/2024.04.15-1713172428.8077_photo-2024-04-14-06-21-09.jpg",
    "status": "published"
  },
  {
    "id": 16,
    "name": "Парк спорта «Яуза»",
    "district": "Ростокино",
    "address": "Москва, проспект Мира, 163, корпус 1 (ориентир)",
    "description": "Спортивный участок «Яузы» находится у проспекта Мира напротив набережной Говорухина. На нём есть футбольное поле, волейбольная и баскетбольная площадки, два стола для пинг-понга и тренажёры. Здесь проходят и занятия с тренером.",
    "image": "running",
    "type": "Парк",
    "lat": 55.835533,
    "lon": 37.65384,
    "imageUrl": "images/parks/16.jpg",
    "imageCredit": "Экологические тропы Москвы",
    "activities": {
      "Футбол": null,
      "Волейбол": null,
      "Баскетбол": null,
      "Настольный теннис": null,
      "Фитнес": null,
      "Беговые лыжи": null
    },
    "sources": [
      "https://park-yauza.info/park/park-sporta/",
      "https://www.mos.ru/upload/documents/files/1430/5_Prilojenie5.pdf",
      "https://park-yauza.info/novosti/lyzhnaya-trassa-v-parke-yauza/"
    ],
    "imageOriginalUrl": "https://eco-trails.ru/catalog/moskva/vdol-ulitsy-severodvinskoy/img/4.jpg",
    "imageCreditUrl": "https://eco-trails.ru/catalog/moskva/vdol-ulitsy-severodvinskoy/",
    "status": "published"
  },
  {
    "id": 17,
    "name": "Парк 50-летия Октября",
    "district": "Проспект Вернадского",
    "address": "Москва, улица Удальцова, 22",
    "description": "Между улицей Удальцова и проспектом Вернадского расположены игровые площадки для бадминтона, волейбола и баскетбола, столы для пинг-понга и теннисные корты. В парке есть скалодром, турники, скейт-парк и детские городки.",
    "image": "tennis",
    "type": "Парк",
    "lat": 55.681522,
    "lon": 37.503677,
    "imageUrl": "images/parks/17.jpg",
    "imageCredit": "Москва.ру",
    "activities": {
      "Бадминтон": null,
      "Баскетбол": null,
      "Волейбол": null,
      "Теннис": null,
      "Настольный теннис": null,
      "Скалолазание": null,
      "Воркаут": null,
      "Скейтбординг": null
    },
    "sources": [
      "https://walking.sport.mos.ru/pyatdesyatletiya/pyatdesyatletiya_m1_02/",
      "https://parkfili.ru/50-letia-oktyabrya_txt"
    ],
    "imageOriginalUrl": "https://www.mos.ru/upload/newsfeed/newsfeed/1%28397854%29.jpg",
    "status": "published"
  },
  {
    "id": 18,
    "name": "Парк Северное Тушино",
    "district": "Северное Тушино",
    "address": "Москва, улица Свободы, 56",
    "description": "От «Сходненской» или «Планерной» можно добраться до парка у Химкинского водохранилища. Площадки для игр с мячом находятся в центре, для пляжного волейбола — у воды. Есть набережная и кафе. Ключ от бесплатного грунтового теннисного корта выдают в администрации. Зимой доступны каток и лыжня.",
    "image": "cycling",
    "type": "Парк",
    "lat": 55.852282,
    "lon": 37.456012,
    "imageUrl": "images/parks/18.jpg",
    "imageCredit": "Papik.pro",
    "activities": {
      "Баскетбол": null,
      "Футбол": null,
      "Волейбол": null,
      "Настольный теннис": null,
      "Теннис": 0,
      "Воркаут": 0,
      "Кроссфит": 0,
      "Беговые лыжи": null,
      "Катание на коньках": null
    },
    "sources": [
      "https://mosparks.ru/about/park-severnoe-tushino",
      "https://mosparks.ru/places/severnoe-tushino/sport-universal/",
      "https://mosparks.ru/places/severnoe-tushino/volleyball/",
      "https://mosparks.ru/places/severnoe-tushino/tennis",
      "https://mosparks.ru/places/severnoe-tushino/table-tennis",
      "https://mosparks.ru/places/severnoe-tushino/street-trainer/",
      "https://mosparks.ru/what-to-do/sport/tpost/ma74z6ryu1-dni-zimnih-vidov-sporta-v-severnih-parka"
    ],
    "aliases": [
      21
    ],
    "imageOriginalUrl": "https://kartin.papik.pro/uploads/posts/2023-07/thumbs/1689144685_kartin-papik-pro-p-kartinki-park-severnoe-tushino-39.jpg",
    "status": "published"
  },
  {
    "id": 19,
    "name": "Парк Олимпийской деревни",
    "district": "Тропарёво-Никулино",
    "address": "Москва, Мичуринский проспект, Олимпийская деревня, 2",
    "description": "Беговые дорожки огибают пруды у реки Смородинки. Для игр есть баскетбольные и волейбольные площадки, столы для пинг-понга. В парке оборудованы зоны для воркаута и кроссфита, верёвочный городок и пункты проката инвентаря.",
    "image": "court",
    "type": "Парк",
    "lat": 55.680183,
    "lon": 37.478951,
    "imageUrl": "images/parks/19.jpg",
    "imageCredit": "Афиша",
    "activities": {
      "Бег": null,
      "Баскетбол": null,
      "Волейбол": null,
      "Настольный теннис": null,
      "Воркаут": null,
      "Кроссфит": null,
      "Верёвочный парк": null
    },
    "sources": [
      "https://parkfili.ru/olimp",
      "https://orgeo.ru/place/12657"
    ],
    "imageOriginalUrl": "https://s1.afisha.ru/mediastorage/c7/d3/c9411aa6cda440858a771594d3c7.jpg",
    "status": "published"
  },
  {
    "id": 20,
    "name": "Ландшафтный парк Митино",
    "district": "Митино",
    "address": "Москва, Новотушинский проезд, 1",
    "description": "Со стороны улицы Барышихи у спортивного павильона находятся столы для настольного тенниса, площадки для пляжного волейбола, баскетбола и мини-футбола. Между Рословкой и Пенягинской улицей есть теннисный корт и площадки для панна-футбола. Парк указывает бесплатный доступ с 08:00 до 22:00.",
    "image": "cycling",
    "type": "Парк",
    "lat": 55.835155,
    "lon": 37.382748,
    "imageUrl": "images/parks/20.webp",
    "imageCredit": "Mamado",
    "activities": {
      "Теннис": 0,
      "Настольный теннис": 0,
      "Волейбол": 0,
      "Баскетбол": 0,
      "Футбол": 0,
      "Мини-футбол": 0,
      "Панна-футбол": 0
    },
    "sources": [
      "https://mitino.bapark.ru/dosug-i-razvlechenie/sport/sportivnye-ploshchadki/"
    ],
    "imageOriginalUrl": "https://cdn-imgproxy.mamado.su/mCOy72ZFHzUoyQj5FdNmp9_AjnaTjc053YlYYi5dmkY/rs%3Afit%3A1024%3A768%3A1/g%3Ace/q%3A90/czM6Ly9tYW1hZG8t/YXBpLXByb2R1Y3Rp/b24vc3RvcmFnZS8x/MzI1MjIwL9Ch0LrR/gNC40L3RiNC-0YIt/MjYtMDYtMjAyNC0x/MjIyNTkuanBn.webp",
    "status": "published"
  },
  {
    "id": 22,
    "name": "Захарковский залив",
    "district": "Северное Тушино",
    "address": "Москва, улица Свободы, 56",
    "description": "Между набережной и жилым районом есть освещённое поле с искусственным газоном и небольшой трибуной. Для футбола нужно заранее забронировать время. В заливе также есть пять столов для пинг-понга, турники и рукоход.",
    "image": "field",
    "type": "Парк",
    "lat": 55.854,
    "lon": 37.453,
    "imageUrl": "images/parks/22.jpg",
    "imageCredit": "Papik.pro",
    "activities": {
      "Футбол": 0,
      "Настольный теннис": null,
      "Воркаут": null
    },
    "sources": [
      "https://mosparks.ru/places/zakharkovskiy-zaliv/football",
      "https://mosparks.ru/places/zakharkovskiy-zaliv/tennis",
      "https://mosparks.ru/places/zakharkovskiy-zaliv/workout"
    ],
    "imageOriginalUrl": "https://kartin.papik.pro/uploads/posts/2023-07/thumbs/1689144685_kartin-papik-pro-p-kartinki-park-severnoe-tushino-39.jpg",
    "status": "published"
  },
  {
    "id": 23,
    "name": "Покровский берег",
    "district": "Покровское-Стрешнево",
    "address": "Москва, Иваньковское шоссе, владение 2",
    "description": "У Химкинского водохранилища оборудованы две песчаные волейбольные площадки, зона с турниками и освещённая площадка для мини-гольфа. Площадки находятся в свободном доступе. У воды есть пляж и беседки, для которых по выходным нужна бронь.",
    "image": "workout",
    "type": "Зона отдыха",
    "lat": 55.833087,
    "lon": 37.472612,
    "imageUrl": "images/parks/23.webp",
    "imageCredit": "Досугатор",
    "activities": {
      "Волейбол": 0,
      "Воркаут": 0,
      "Мини-гольф": null
    },
    "sources": [
      "https://mosparks.ru/about/pokrovkiy-bereg",
      "https://mosparks.ru/places/pokrovski/voleyball",
      "https://mosparks.ru/places/pokrovski/workout",
      "https://mosparks.ru/places/pokrovski/mini-golf"
    ],
    "imageOriginalUrl": "https://cdn.dosugator.ru/places/images/8c68f8cf-36bc-44ef-97bc-c15ed9af1200/Gl%28234999%29.webp",
    "status": "published"
  },
  {
    "id": 24,
    "name": "Парк Дружбы",
    "district": "Левобережный",
    "address": "Москва, улица Фестивальная, 4к3",
    "description": "У входа с Фестивальной улицы расположены универсальная площадка и зона для воркаута. Рядом с кафе есть баскетбольная площадка. Парк проводил групповые занятия фитнесом и растяжкой, даты и условия конкретной тренировки нужно сверить с афишей.",
    "image": "court",
    "type": "Парк",
    "lat": 55.85513,
    "lon": 37.485788,
    "imageUrl": "images/parks/24.jpg",
    "imageCredit": "ГранитИнвест",
    "activities": {
      "Баскетбол": null,
      "Воркаут": null,
      "Фитнес": null,
      "Стретчинг": null
    },
    "sources": [
      "https://mosparks.ru/what-to-do/sport/tpost/iu4fiecfz1-kompleksnie-trenirovki-v-parke-druzhbi",
      "https://mosparks.ru/what-to-do/sport/tpost/ypafyhnmy1-zanyatiya-po-fitnesu-v-ramkah-proekta-mo"
    ],
    "imageOriginalUrl": "https://ekb.granitinvest.ru/files_dynamic/client/userfls/images/f6232756de/2/d395fa/1508_park-druzhby---026.jpg",
    "imageCreditUrl": "https://ekb.granitinvest.ru/proekty/park-druzhby/",
    "status": "published"
  },
  {
    "id": 26,
    "name": "Музей-заповедник «Царицыно»",
    "district": "Царицыно",
    "address": "Москва, улица Дольская, 1",
    "description": "У Нижнего Царицынского пруда проходит бесплатный пятикилометровый забег. На стадионе «Огонёк» есть игровые площадки, раздевалки и прокат инвентаря. Аренда четверти футбольного поля стоит от 2000 ₽ за час в будни утром. Баскетбол и волейбол доступны бесплатно с 10:00 до 12:00 по будням, если площадка свободна. Каток и лыжные трассы сезонные.",
    "image": "running",
    "type": "Парк",
    "lat": 55.62,
    "lon": 37.68,
    "imageUrl": "images/parks/26.jpg",
    "imageCredit": "СИА",
    "activities": {
      "Бег": 0,
      "Футбол": 2000,
      "Мини-футбол": null,
      "Теннис": null,
      "Воркаут": null,
      "Настольный теннис": null,
      "Баскетбол": 0,
      "Волейбол": 0,
      "Бадминтон": null,
      "Катание на коньках": null,
      "Беговые лыжи": null,
      "Верёвочный парк": null
    },
    "sources": [
      "https://tsaritsyno-museum.ru/park/sport/",
      "https://tsaritsyno-museum.ru/park/sport/parkrun-tsaritsyno/",
      "https://tsaritsyno-museum.ru/stadion-ogonyok/",
      "https://tsaritsyno-museum.ru/the_museum/prices-and-benefits/"
    ],
    "imageOriginalUrl": "https://sia.ru/files/Image/news/2022-11/442757/img_news_442757_id112850.jpg",
    "status": "published"
  },
  {
    "id": 27,
    "name": "Парк искусств «Музеон»",
    "district": "Якиманка",
    "address": "Москва, Крымский Вал, 2",
    "description": "Двухкилометровый маршрут для ходьбы проходит вдоль Крымской набережной, мимо Вернисажа и Новой Третьяковки к парку скульптур. Здесь же начинается велосипедный маршрут вдоль Москвы-реки.",
    "image": "running",
    "type": "Городской парк",
    "lat": 55.735554,
    "lon": 37.607916,
    "imageUrl": "images/parks/27.jpg",
    "imageCredit": "Live in Moscow",
    "activities": {
      "Ходьба": null,
      "Велоспорт": null
    },
    "sources": [
      "https://walking.sport.mos.ru/parkmuzeon/",
      "https://www.mskagency.ru/materials/3303735"
    ],
    "imageOriginalUrl": "https://liveinmsk.ru/up/photos/album/museon/0554.jpg",
    "imageCreditUrl": "https://liveinmsk.ru/places/parki-i-usadby/muzeon",
    "status": "published"
  },
  {
    "id": 28,
    "name": "Музей-заповедник «Коломенское»",
    "district": "Нагатинский Затон",
    "address": "Москва, проспект Андропова, 39",
    "description": "По территории можно передвигаться на велосипеде, обычном самокате и роликах. Летний велопрокат работает у дворца Алексея Михайловича. Зимой прокладывают лыжню и открывают катки. На странице лыжни указан прокат за 300 ₽ в час, со своими лыжами аренда не нужна.",
    "image": "cycling",
    "type": "Музей-заповедник",
    "lat": 55.667,
    "lon": 37.67,
    "imageUrl": "images/parks/28.jpg",
    "imageCredit": "jfhjjhgk / Пикабу",
    "activities": {
      "Велоспорт": null,
      "Ролики": null,
      "Самокат": null,
      "Беговые лыжи": null,
      "Катание на коньках": null
    },
    "sources": [
      "https://www.mgomz.ru/ru/pages/leto",
      "https://www.mgomz.ru/ru/pages/lyzhi",
      "https://www.mgomz.ru/ru/pages/katok-2022"
    ],
    "imageOriginalUrl": "https://cs13.pikabu.ru/post_img/big/2023/05/23/5/1684825358138385412.jpg",
    "imageCreditUrl": "https://pikabu.ru/story/kolomenskoe_yablonevyiy_sad_10261822",
    "status": "published"
  },
  {
    "id": 29,
    "name": "Парк Победы на Поклонной горе",
    "district": "Дорогомилово",
    "address": "Москва, площадь Победы, 3",
    "description": "На Поклонной горе есть бесплатная открытая площадка с баскетбольными кольцами и оборудованием для силовых упражнений. Прогулочные аллеи соединяют спортивные и детские зоны. В парке проводят забеги на 5 и 10 км.",
    "image": "running",
    "type": "Мемориальный парк",
    "lat": 55.73117,
    "lon": 37.50653,
    "imageUrl": "images/parks/29.jpg",
    "imageCredit": "Musement",
    "activities": {
      "Бег": null,
      "Воркаут": 0,
      "Баскетбол": 0,
      "Велоспорт": null
    },
    "sources": [
      "https://gbuador.ru/park-pobedy/",
      "https://gbuador.ru/special/",
      "https://www.mskagency.ru/materials/3303735"
    ],
    "imageOriginalUrl": "https://images.musement.com/cover/0089/33/thumb_8832274_cover_header.jpeg",
    "status": "published"
  },
  {
    "id": 30,
    "name": "Парк «Крылатские холмы»",
    "district": "Крылатское",
    "address": "Москва, улица Крылатская, 1",
    "description": "Велосипедисты могут тренироваться на шоссейной трассе и осваивать повороты и перепады высот в байк-парке. Для выезда на трассу нужен шлем. Пешие маршруты обозначены отдельно. Вход в парк свободный.",
    "image": "cycling",
    "type": "Природный парк",
    "lat": 55.770659,
    "lon": 37.423892,
    "imageUrl": "images/parks/30.jpg",
    "imageCredit": "Крылатские холмы",
    "activities": {
      "Велоспорт": null,
      "Маунтинбайк": null,
      "Ходьба": 0
    },
    "sources": [
      "https://krylopark.ru/visitors/",
      "https://krylopark.ru/"
    ],
    "imageOriginalUrl": "https://krylopark.ru/upload/resize_cache/iblock/3eb/vwtrznnd3l1qjinbsqr96xsosh4sq7hn/2048_500_1/VLK08532.jpg",
    "status": "published"
  },
  {
    "id": 31,
    "name": "Тимирязевский парк",
    "district": "Тимирязевский",
    "address": "Москва, Большая Академическая улица,  д. 38",
    "description": "Беговой маршрут проходит по старым лесным аллеям. К месту встречи пробежек можно подойти со стороны улицы Вучетича от метро «Тимирязевская». Участие в дружеских пробежках бесплатное. Зимой по заснеженным аллеям ходят на лыжах.",
    "image": "running",
    "type": "Лесопарк",
    "lat": 55.814544,
    "lon": 37.555914,
    "imageUrl": "images/parks/31.jpg",
    "imageCredit": "Рамблер",
    "activities": {
      "Бег": 0,
      "Беговые лыжи": null,
      "Ходьба": null
    },
    "sources": [
      "https://5verst.ru/timiryazevsky/course/",
      "https://www.runpark.ru/Places/timiryazevsky"
    ],
    "imageOriginalUrl": "https://news.store.rambler.ru/img/d214f18ec241cc01fe2fe82de22bce4e?img-1-resize=width%3A100%25%2Cheight%3A560%2Cfit%3Acover&img-format=auto",
    "status": "published"
  },
  {
    "id": 32,
    "name": "Лианозовский парк",
    "district": "Лианозово",
    "address": "Москва, Угличская улица, 13",
    "description": "В парке есть теннисная и волейбольная площадки, баскетбольные кольца, зона воркаута и скейт-парк. Для спокойных занятий предусмотрена площадка для шахмат. От «Алтуфьево» можно дойти пешком. Сезонные предложения проката публикует администрация.",
    "image": "workout",
    "type": "Городской парк",
    "lat": 55.898,
    "lon": 37.567,
    "imageUrl": "images/parks/32.jpg",
    "imageCredit": "A-a-ah.ru",
    "activities": {
      "Теннис": null,
      "Бадминтон": null,
      "Настольный теннис": null,
      "Волейбол": null,
      "Баскетбол": null,
      "Воркаут": null,
      "Скейтбординг": null,
      "Шахматы": null
    },
    "sources": [
      "https://poraionu.ru/about-the-project/partners/lianozovsky-park/",
      "https://www.liapark.ru/lianozovskij-park/site/contact",
      "https://www.liapark.ru/lianozovskij-park/news/view/1940"
    ],
    "imageOriginalUrl": "https://images.a-a-ah.ru/uploads/items/142547/292701/xlarge_1wpaugxejBM.jpg",
    "status": "published"
  },
  {
    "id": 33,
    "name": "Парк «Ангарские пруды»",
    "district": "Дмитровский",
    "address": "Москва, парк Ангарские пруды",
    "description": "У Большого и Малого Ангарских прудов есть велодорожка, теннисный корт, столы для настольного тенниса и площадки для командных игр. На схеме отмечены кафе и детские площадки. Зимой работает каток, условия проката зависят от сезона.",
    "image": "running",
    "type": "Городской парк",
    "lat": 55.87638,
    "lon": 37.52834,
    "imageUrl": "images/parks/33.jpg",
    "imageCredit": "A-a-ah.ru",
    "activities": {
      "Воркаут": null,
      "Футбол": null,
      "Волейбол": null,
      "Баскетбол": null,
      "Настольный теннис": null,
      "Теннис": null,
      "Велоспорт": null,
      "Катание на коньках": null,
      "Скейтбординг": null
    },
    "sources": [
      "https://storage.yandexcloud.net/kr-konkursy-prod/0b2b06e0-0f18-4041-bc50-abde6ddeadf9.pdf",
      "https://aqua.gk-promservis.ru/park-u-angarskih-prudov/",
      "https://kartogid.ru/moskva-angarskie-prudy.html"
    ],
    "imageOriginalUrl": "https://images.a-a-ah.ru/uploads/items/17317/12732/large_596370706def5731867637.jpg",
    "status": "published"
  },
  {
    "id": 34,
    "name": "Парк у прудов «Радуга»",
    "district": "Вешняки",
    "address": "Москва, Вешняки, парк у прудов Радуга",
    "description": "У Графских прудов можно поиграть в футбол на искусственном газоне, в теннис на корте или в волейбол. Между площадками проходят пешеходные и велосипедные дорожки. Для отдыха есть беседки, для детей — игровые площадки.",
    "image": "cycling",
    "type": "Городской парк",
    "lat": 55.72941,
    "lon": 37.82656,
    "imageUrl": "images/parks/34.jpg",
    "imageCredit": "Культура.РФ",
    "activities": {
      "Футбол": null,
      "Волейбол": null,
      "Теннис": null,
      "Велоспорт": null,
      "Ходьба": null
    },
    "sources": [
      "https://terletskypark.ru/v-parke/territoriya-parka-raduga/raduga",
      "https://places.moscow/park-raduga-v-veshnyakah",
      "https://ru.aroundus.com/p/12470688-raduga"
    ],
    "imageOriginalUrl": "https://cdn.culture.ru/images/a5e2b3bf-6b79-5c0a-9283-74d2517aedce",
    "status": "published"
  },
  {
    "id": 35,
    "name": "Парк 850-летия Москвы",
    "district": "Марьино",
    "address": "Москва, вход № 11 напротив Батайского проезда, 69",
    "description": "Парк тянется вдоль Москвы-реки. Здесь оборудованы площадки для игр с мячом, гребная и биатлонная зоны, освещённая лыжероллерная трасса. Зимой открывают лыжню и катки, у ледовых площадок есть раздевалки и прокат.",
    "image": "cycling",
    "type": "Парк у реки",
    "lat": 55.641344,
    "lon": 37.741096,
    "imageUrl": "images/parks/35.jpg",
    "imageCredit": "KudaMoscow",
    "activities": {
      "Футбол": null,
      "Волейбол": null,
      "Баскетбол": null,
      "Гребля": null,
      "Биатлон": null,
      "Лыжероллеры": null,
      "Катание на коньках": null,
      "Ходьба": null,
      "Ролики": null,
      "Беговые лыжи": null
    },
    "sources": [
      "https://www.mos-gaz.ru/press-service/news-moscow/2023/11/11/7444",
      "https://www.mos.ru/upload/newsfeed/articles/24e89253c0e41e5020ff9f27b9b268b5/adresa_subbotnikov.pdf"
    ],
    "imageOriginalUrl": "https://kudamoscow.ru/uploads/aeae82dfc7cf3c04242434d8d47a5ec3.jpg",
    "status": "published"
  },
  {
    "id": 36,
    "name": "Парк «Дюссельдорфский»",
    "district": "Марьино",
    "address": "Москва, Марьино, Дюссельдорфский парк",
    "description": "Вокруг пруда в Марьине проложены дорожки для бега и велосипеда. В парке есть футбольное поле, хоккейная коробка и тренажёры. После тренировки можно подняться на смотровую площадку.",
    "image": "running",
    "type": "Городской парк",
    "lat": 55.660851,
    "lon": 37.769425,
    "imageUrl": "images/parks/36.jpg",
    "imageCredit": "KudaMoscow",
    "activities": {
      "Бег": null,
      "Велоспорт": null,
      "Футбол": null,
      "Хоккей": null,
      "Фитнес": null
    },
    "sources": [
      "https://yandex.md/maps/discovery/podborka_dosug_velodorozhka_moskva-213/",
      "https://www.runcity.org/ru/events/msk2026/routes/cp224/"
    ],
    "imageOriginalUrl": "https://kudamoscow.ru/uploads/9994a7a70a41f64a3f4d76edd0a9eaed.jpg",
    "status": "published"
  },
  {
    "id": 37,
    "name": "Парк «Покровское-Стрешнево»",
    "district": "Покровское-Стрешнево",
    "address": "Москва, вход напротив Ленинградского шоссе, 25А, стр. 24",
    "description": "На окраине лесной территории есть скейт-парк и памп-трек. В спортивном кластере оборудованы места для панна-футбола и стритбола, столы для пинг-понга и тренировочный комплекс. Для бадминтона предусмотрены грунтовые корты.",
    "image": "running",
    "type": "Природный парк",
    "lat": 55.827237,
    "lon": 37.48181,
    "imageUrl": "images/parks/37.jpg",
    "imageCredit": "Экотропы Москвы",
    "activities": {
      "Скейтбординг": null,
      "Настольный теннис": null,
      "Баскетбол": null,
      "Футбол": null,
      "Бадминтон": null,
      "Воркаут": null,
      "Велоспорт": null,
      "Бег": null
    },
    "sources": [
      "https://www.mos-gaz.ru/press-service/news-moscow/2022/10/24/6751",
      "https://badminton77.ru/map/149/",
      "https://www.sobyanin.ru/districts/pokrovskoe-streshnevo",
      "https://events.run-rus.com/event/PokrovskoeStreshnevo2"
    ],
    "imageOriginalUrl": "https://eco-trails.ru/catalog/moskva/v-parke-pokrovskoe-streshnevo/img/7.jpg",
    "status": "published"
  },
  {
    "id": 38,
    "name": "Парк «Ясеневский»",
    "district": "Ясенево",
    "address": "Москва, Ясеневский лесопарк",
    "description": "В лесопарке проходят грунтовые тропы с перепадами высот для ходьбы с палками. Зимой здесь ходят на лыжах. У пруда есть спортивная площадка и места для отдыха.",
    "image": "running",
    "type": "Лесопарк",
    "lat": 55.59611,
    "lon": 37.52194,
    "imageUrl": "images/parks/38.jpg",
    "imageCredit": "Пикабу",
    "activities": {
      "Скандинавская ходьба": null,
      "Ходьба": null,
      "Беговые лыжи": null
    },
    "sources": [
      "https://yandex.com/maps/org/yasenevskiy_lesopark/128115055396/reviews/",
      "https://yandex.com/maps/discovery/podborka_dosug_prud_r-n-yasenevo-moskva-213/",
      "https://ru.aroundus.com/p/12499962-iasenevskii-lesopark"
    ],
    "imageOriginalUrl": "https://cs13.pikabu.ru/post_img/big/2023/10/05/9/1696515416154326695.jpg",
    "status": "published"
  },
  {
    "id": 39,
    "name": "Усадьба Воронцово",
    "district": "Обручевский",
    "address": "Москва, Воронцовский парк, 7",
    "description": "В усадебном парке можно пройти пешком через дубраву, поиграть в настольный теннис или посетить танцплощадку. В зимний сезон открываются катки. Для самостоятельной прогулки вход свободный, для ледовых сеансов действуют отдельные условия.",
    "image": "running",
    "type": "Усадебный парк",
    "lat": 55.666411,
    "lon": 37.531667,
    "imageUrl": "images/parks/39.webp",
    "imageCredit": "Marie Claire Maison",
    "activities": {
      "Ходьба": 0,
      "Настольный теннис": null,
      "Танцы": null,
      "Катание на коньках": null
    },
    "sources": [
      "https://www.usadba-vorontsovo.ru/",
      "https://usadba-vorontsovo.ru/bilet/",
      "https://archi.ru/projects/russia/17922/sistema-navigacii-v-voroncovskom-parke"
    ],
    "imageOriginalUrl": "https://n1s1.hsmedia.ru/0c/69/2e/0c692effe7886ecb0535e5d837363fc5/727x499_1_f30083af5227f88ef783cadd5f18c92d%405000x3430_0xcY3DeUNa_6638711451542791643.jpg.webp",
    "status": "published"
  },
  {
    "id": 40,
    "name": "Парк «Зарядье»",
    "district": "Тверской",
    "address": "Москва, Варварка, 6",
    "description": "Прогулочный маршрут проходит через ландшафтные зоны к Парящему мосту. Открытая территория доступна бесплатно. Во Флорариум, на экскурсии и в другие павильоны действуют отдельные билеты.",
    "image": "running",
    "type": "Городской парк",
    "lat": 55.74965,
    "lon": 37.62808,
    "imageUrl": "images/parks/40.jpg",
    "imageCredit": "Wallpaper*",
    "activities": {
      "Ходьба": 0
    },
    "sources": [
      "https://welcome.zaryadyepark.ru/",
      "https://zaryadye-moskva.ru/bilety/",
      "https://kartogid.ru/moskva-park-zaryade.html"
    ],
    "imageOriginalUrl": "https://cdn.mos.cms.futurecdn.net/v2/t%3A0%2Cl%3A141%2Ccw%3A1258%2Cch%3A944%2Cq%3A80%2Cw%3A1258/N4Tf7trKjuPwNwbDVNEQCj.jpg",
    "status": "published"
  },
  {
    "id": 41,
    "name": "Парк «Сад будущего»",
    "district": "Ростокино",
    "address": "Москва, Ростокино, парк Сад будущего",
    "description": "Вдоль аллей в Ростокине проложены велосипедные дорожки. Есть площадки для бадминтона и волейбола, а на уличных тренажёрах размещены QR-коды. В парке также устроены беседка с подвесными креслами и музыкальная игровая площадка.",
    "image": "running",
    "type": "Городской парк",
    "lat": 55.842145,
    "lon": 37.640662,
    "imageUrl": "images/parks/41.jpg",
    "imageCredit": "Экотропы Москвы",
    "activities": {
      "Воркаут": null,
      "Волейбол": null,
      "Бадминтон": null,
      "Велоспорт": null,
      "Ходьба": null
    },
    "sources": [
      "https://places.moscow/park-sad-buduschego",
      "https://kudamoscow.ru/place/park-sad-buduschego/",
      "https://beautifulplacesofrussia.ru/story/moscow/sad-budushchego"
    ],
    "imageOriginalUrl": "https://eco-trails.ru/catalog/moskva/v-sadu-buduschego/img/6.jpg",
    "status": "published"
  },
  {
    "id": 42,
    "name": "Битцевский лес",
    "district": "Ясенево",
    "address": "Москва, лесной маршрут у Новоясеневского проспекта, 42А",
    "description": "Тропы Битцевского леса подходят для бега. На периферии лесного массива размещены воркаут-комплексы, скейт-парки, памп-треки, корты, столы для пинг-понга и площадки для командных игр. К Ясеневской аллее ведёт проход от метро «Новоясеневская».",
    "image": "running",
    "type": "Природный парк",
    "lat": 55.598431,
    "lon": 37.550208,
    "imageUrl": "images/parks/42.jpg",
    "imageCredit": "Papik.pro",
    "activities": {
      "Бег": null,
      "Воркаут": null,
      "Скейтбординг": null,
      "Велоспорт": null,
      "Теннис": null,
      "Настольный теннис": null,
      "Футбол": null,
      "Баскетбол": null,
      "Волейбол": null,
      "Ходьба": null
    },
    "sources": [
      "https://www.sportmaster.ru/media/routes/moscow/run/bitcevskiy/",
      "https://bitcevskij-les-uzao.aif.ru/",
      "https://probeg.org/dj_media/uploads/2022/220313_Pl_15_Probeg-Marafon__B_Moskva_2163.pdf"
    ],
    "imageOriginalUrl": "https://kartin.papik.pro/uploads/posts/2023-07/1689237622_kartin-papik-pro-p-kartinki-bittsevskogo-parka-11.jpg",
    "status": "published"
  },
  {
    "id": 43,
    "name": "Парк имени Юрия Лужкова",
    "district": "Нагатино-Садовники",
    "address": "Москва, парк имени Юрия Лужкова",
    "description": "В парке есть скейт-парк, воркаут-зона и сеть велодорожек. Для волейбола оборудованы площадки с разным покрытием, для тенниса — корт и столы для пинг-понга. Рядом работают кафе, есть детские площадки.",
    "image": "workout",
    "type": "Городской парк",
    "lat": 55.66194,
    "lon": 37.65389,
    "imageUrl": "images/parks/43.jpg",
    "imageCredit": "KudaMoscow",
    "activities": {
      "Скейтбординг": null,
      "Воркаут": null,
      "Велоспорт": null,
      "Волейбол": null,
      "Теннис": null,
      "Настольный теннис": null
    },
    "sources": [
      "https://park-kuzminki.ru/luzhkova/what-to-do/sportivnye-ploshchadki-luzhkova/",
      "https://ru.aroundus.com/p/9415313-park-imeni-iu.-m.-luzhkova"
    ],
    "imageOriginalUrl": "https://kudamoscow.ru/uploads/e887399ee8c816d6f45046098215cebc.jpg",
    "status": "published"
  },
  {
    "id": 44,
    "name": "Серебряный бор",
    "district": "Хорошёво-Мнёвники",
    "address": "Москва, Серебряный бор, пляж № 3",
    "description": "На пляжах Серебряного бора играют в волейбол и футбол. Есть столы для пинг-понга, площадки для падела и воркаута, зимой доступны лыжи и коньки. Один из операторов указывает аренду волейбольной площадки от 400 ₽ за час на всю группу. У других операторов условия отличаются.",
    "image": "volleyball",
    "type": "Природная территория",
    "lat": 55.778699,
    "lon": 37.407034,
    "imageUrl": "images/parks/44.jpg",
    "imageCredit": "mcdill / Пикабу",
    "activities": {
      "Волейбол": 400,
      "Футбол": null,
      "Падел": null,
      "Настольный теннис": null,
      "Воркаут": null,
      "Катание на коньках": null,
      "Вейкбординг": null,
      "Беговые лыжи": null
    },
    "sources": [
      "https://mospriroda.ru/media_center/serebryanyy_bor_34_goda_v_statuse_pamyatnika_prirody_oazis_gde_gorod_zhivet_v_garmonii_s_prirodoy/",
      "https://www.banket-bor.ru/pages/16/inventar/",
      "https://onebeach.ru/rent/",
      "https://probeach.ru/spot/ru-ser-bor/"
    ],
    "imageOriginalUrl": "https://cs8.pikabu.ru/post_img/big/2016/01/31/8/1454243221181988063.jpg",
    "imageCreditUrl": "https://pikabu.ru/story/parki_moskvyi_serebryanyiy_bor_3962691",
    "status": "published"
  },
  {
    "id": 45,
    "name": "Природно-исторический парк «Москворецкий»",
    "district": "Строгино",
    "address": "Москва, Строгино, аллея Дорога Жизни",
    "description": "В Строгинской пойме маршрут «5 вёрст» проходит по аллее Дорога Жизни. Старт и финиш расположены рядом с вейк-парком. Для пробежки удобно ориентироваться на эту часть большой природной территории.",
    "image": "running",
    "type": "Природно-исторический парк",
    "lat": 55.80416,
    "lon": 37.42542,
    "imageUrl": "images/parks/45.jpg",
    "imageCredit": "Москва 24",
    "activities": {
      "Бег": 0,
      "Ходьба": 0
    },
    "sources": [
      "https://5verst.ru/dorogazhizni/course/",
      "https://mospriroda.ru/about/locations/stroginskaya-poyma-prirodno-istoricheskogo-parka-moskvoretskiy/"
    ],
    "imageOriginalUrl": "https://www.m24.ru/b/d/nBkSUhL2h1Eukc2wLr6BrNOp2Z318Ji-mifGnuWR9mOBdDebBizCnTY8qdJf6ReJ58vU9meMMok3Ee2nhSR6ISeO9G1N_wjJ%3Dknz-Vqo6T7QvQsv4SvvHOg.jpg",
    "status": "published"
  },
  {
    "id": 46,
    "name": "Главный ботанический сад имени Н. В. Цицина",
    "district": "Останкинский",
    "address": "Москва, Ботаническая улица, 4",
    "description": "Для самостоятельной прогулки открыты дендрарий, партер у главного входа и дорожки вдоль Каменских прудов. В открытый дендрарий вход свободный. В оранжерее и на отдельных экспозициях действуют собственные билеты. Главный вход находится со стороны метро «Владыкино».",
    "image": "running",
    "type": "Ботанический сад",
    "lat": 55.843497,
    "lon": 37.591414,
    "imageUrl": "images/parks/46.jpg",
    "imageCredit": "Alina Vozna / Wikimedia Commons · CC BY-SA 4.0",
    "imageCreditUrl": "https://commons.wikimedia.org/wiki/File:%D0%93%D0%BB%D0%B0%D0%B2%D0%BD%D1%8B%D0%B9_%D0%B1%D0%BE%D1%82%D0%B0%D0%BD%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D0%B9_%D1%81%D0%B0%D0%B4_%D0%B8%D0%BC%D0%B5%D0%BD%D0%B8_%D0%9D._%D0%92._%D0%A6%D0%B8%D1%86%D0%B8%D0%BD%D0%B0_%D0%A0%D0%90%D0%9D._%D0%92%D0%B5%D1%81%D0%BD%D0%B0_2019._%D0%A4%D0%BE%D1%82%D0%BE_80.jpg",
    "activities": {
      "Ходьба": 0
    },
    "sources": [
      "https://t.me/s/gbsad/2143",
      "https://www.gbsad.ru/contact",
      "https://beautifulplacesofrussia.ru/story/moscow/botanicheskiy-sad"
    ],
    "imageOriginalUrl": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%93%D0%BB%D0%B0%D0%B2%D0%BD%D1%8B%D0%B9_%D0%B1%D0%BE%D1%82%D0%B0%D0%BD%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D0%B9_%D1%81%D0%B0%D0%B4_%D0%B8%D0%BC%D0%B5%D0%BD%D0%B8_%D0%9D._%D0%92._%D0%A6%D0%B8%D1%86%D0%B8%D0%BD%D0%B0_%D0%A0%D0%90%D0%9D._%D0%92%D0%B5%D1%81%D0%BD%D0%B0_2019._%D0%A4%D0%BE%D1%82%D0%BE_80.jpg?width=1200",
    "status": "published"
  },
  {
    "id": 47,
    "name": "Парк «Останкино»",
    "district": "Останкинский",
    "address": "Москва, парк Останкино, у стадиона",
    "description": "Вокруг футбольного поля стадиона проложены беговые дорожки. Рядом можно поиграть в баскетбол и волейбол или бесплатно потренироваться на турниках. Проложены фитнес-маршруты, есть танцплощадка. Зимой за стадионом работает каток. Расписание доступа к полю зависит от мероприятий.",
    "image": "field",
    "type": "Природно-исторический парк",
    "lat": 55.825332,
    "lon": 37.606024,
    "imageUrl": "images/parks/47.jpg",
    "imageCredit": "Gennady Grachev / Wikimedia Commons · CC BY 2.0",
    "imageCreditUrl": "https://commons.wikimedia.org/wiki/File:Moscow%2C_Parkovy_Pond_in_Ostankino_park_%2821247847195%29.jpg",
    "activities": {
      "Воркаут": 0,
      "Футбол": null,
      "Баскетбол": null,
      "Волейбол": null,
      "Бег": null,
      "Фитнес": null,
      "Танцы": null,
      "Катание на коньках": 0
    },
    "sources": [
      "https://vdnh.ru/places/stadion/",
      "https://walking.sport.mos.ru/parkostankino/parkostankino_m1_05/",
      "https://vdnh.ru/places/ploshchadka-dlya-vorkauta-ryadom-so-stadionom/",
      "https://vdnh.ru/places/tantsploshchadka-v-parke-ostankino/",
      "https://t.me/s/cityrunrun?before=1707"
    ],
    "imageOriginalUrl": "https://commons.wikimedia.org/wiki/Special:FilePath/Moscow%2C_Parkovy_Pond_in_Ostankino_park_%2821247847195%29.jpg?width=1200",
    "status": "published"
  }
];

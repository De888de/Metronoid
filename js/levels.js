export const levels = [
    {
        id: 1,
        title: "🌅 Путь на работу",
        description: "Успей на планёрку к 9:00",
        routeStart: 'work',
        routeEnd: 'business',
        routeLine: 'line-green', // Зеленая линия
        stages: [
            { type: 'map', text: 'Маршрут: Дом -> Рабочая', duration: 2000 },
            { type: 'train', text: 'Электричка: Рабочая', duration: 1500 },
            { type: 'gameplay', duration: 20000, speed: 1.0 },
            { type: 'transfer', text: 'Пересадка на "Деловой центр". Успей!', duration: 120000 },
            { type: 'train', text: 'Электричка: Деловой центр', duration: 1500 },
            { type: 'gameplay', duration: 20000, speed: 1.2 },
            { type: 'transfer', text: 'Пересадка на "Офисную". Ещё один шанс!', duration: 120000 },
            { type: 'train', text: 'Электричка: Офисная', duration: 1500 },
            { type: 'gameplay', duration: 20000, speed: 1.3 },
        ],
        endings: {
            perfect: "Вы успели на планёрку! Босс доволен, премия ваша 💼✨",
            normal: "Вы успели, но опоздали на пару минут. Босс недовольно кивнул, премии не будет 📉",
            fail: "Вы опоздали на планёрку. Босс в ярости. Выговор в личное дело 😡"
        }
    },
    {
        id: 2,
        title: "🏒 Хоккей с друзьями",
        description: "Матч начинается через 20 минут",
        routeStart: 'sport',
        routeEnd: 'arena',
        routeLine: 'line-red', // Красная линия
        stages: [
            { type: 'map', text: 'Маршрут: Спортивная -> Арена', duration: 2000 },
            { type: 'train', text: 'Электричка: Спортивная', duration: 1500 },
            { type: 'gameplay', duration: 20000, speed: 1.1 },
            { type: 'transfer', text: 'Пересадка на "Арена". Болельщики повсюду!', duration: 120000 },
            { type: 'train', text: 'Электричка: Арена', duration: 1500 },
            { type: 'gameplay', duration: 20000, speed: 1.4 },
            { type: 'transfer', text: 'Пересадка на "Трибуну". Не опоздай на второй период!', duration: 120000 },
            { type: 'train', text: 'Электричка: Трибуна', duration: 1500 },
            { type: 'gameplay', duration: 20000, speed: 1.5 },
        ],
        endings: {
            perfect: "Вы пришли первым! Успели купить пиво и занять лучшие места 🏒🍺",
            normal: "Вы пришли с началом матча. Пиво пришлось пить на ходу, места были не очень 🥤",
            fail: "Вы опоздали. Друзья уже празднуют без вас, а вы смотрите запись матча дома 😔"
        }
    },
    {
        id: 3,
        title: "❤️ Свидание",
        description: "Успей на встречу к 19:00",
        routeStart: 'dom',
        routeEnd: 'central',
        routeLine: 'line-green', // Идем по зеленой до Центральной
        stages: [
            { type: 'map', text: 'Маршрут: Дом -> Центральная', duration: 2000 },
            { type: 'train', text: 'Электричка: Центральная', duration: 1500 },
            { type: 'gameplay', duration: 20000, speed: 1.0 },
            { type: 'transfer', text: 'Пересадка на "Кольцевую". Успей купить цветы!', duration: 120000 },
            { type: 'train', text: 'Электричка: Кольцевая', duration: 1500 },
            { type: 'gameplay', duration: 20000, speed: 1.3 },
            { type: 'transfer', text: 'Пересадка на "Ресторанную". Опоздаешь — она уйдёт!', duration: 120000 },
            { type: 'train', text: 'Электричка: Ресторанная', duration: 1500 },
            { type: 'gameplay', duration: 20000, speed: 1.4 },
        ],
        endings: {
            perfect: "Вы успели! Купили цветы, она сияла от счастья. Свидание прошло отлично ❤️🌹",
            normal: "Вы опоздали на 15 минут. Цветы пришлось купить у метро, они были так себе. Она заставила ждать, но простила 😅",
            fail: "Вы опоздали на час. Она уже ушла, а цветы так и остались в ваших руках... 😔🥀"
        }
    },
    {
        id: 4,
        title: "🌙 Ночной магазин",
        description: "Дешёвая еда ждёт, но уже поздно",
        routeStart: 'dom',
        routeEnd: 'dark',
        routeLine: 'line-green',
        stages: [
            { type: 'map', text: 'Маршрут: Дом -> Тёмная', duration: 2000 },
            { type: 'train', text: 'Электричка: Ночная линия', duration: 1500 },
            { type: 'gameplay', duration: 20000, speed: 0.9 },
            { type: 'transfer', text: 'Пересадка на "Тёмную". Осторожно!', duration: 120000 },
            { type: 'train', text: 'Электричка: Тёмная', duration: 1500 },
            { type: 'gameplay', duration: 20000, speed: 1.5 },
            { type: 'transfer', text: 'Пересадка на "Продуктовую". Магазин вот-вот закроется!', duration: 120000 },
            { type: 'train', text: 'Электричка: Продуктовая', duration: 1500 },
            { type: 'gameplay', duration: 20000, speed: 1.6 },
        ],
        endings: {
            perfect: "Вы успели! Купили скидочную пиццу и роллы. Ужин удался 🍕🍜",
            normal: "Вы успели, но дешёвая еда закончилась. Пришлось брать дорогую лапшу. Бюджет треснул 💸",
            fail: "Магазин закрылся перед вашим носом. Голодный вечер, придется есть сухари 😢"
        }
    },
    {
        id: 5,
        title: "🏠 Путь домой",
        description: "Последняя электричка. Не опоздай!",
        routeStart: 'work',
        routeEnd: 'home',
        routeLine: 'line-purple', // Идем по фиолетовой
        stages: [
            { type: 'map', text: 'Маршрут: Работа -> Домашняя', duration: 2000 },
            { type: 'train', text: 'Электричка: Последняя', duration: 1500 },
            { type: 'gameplay', duration: 20000, speed: 1.2 },
            { type: 'transfer', text: 'Пересадка на "Домашнюю". Последний шанс!', duration: 120000 },
            { type: 'train', text: 'Электричка: Домашняя', duration: 1500 },
            { type: 'gameplay', duration: 20000, speed: 1.6 },
            { type: 'transfer', text: 'Пересадка на "Сонную". Последняя электричка уже уходит!', duration: 120000 },
            { type: 'train', text: 'Электричка: Сонная', duration: 1500 },
            { type: 'gameplay', duration: 20000, speed: 1.7 },
        ],
        endings: {
            perfect: "Вы дома! Успели принять душ и посмотреть сериал. Отдых заслужен 🛋️✨",
            normal: "Вы доехали, но пришлось идти пешком от станции. Устали, но дома 🚶‍♂️",
            fail: "Вы остались на вокзале до утра. Спали на скамейке под звуки объявлений 🌃"
        }
    }
];

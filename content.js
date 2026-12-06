(() => {
  'use strict';
  const grammar = [
    {
      id: 'be', title: 'Глагол to be', hint: 'Как представиться и рассказать о себе',
      rule: 'Чтобы назвать имя, профессию или состояние, поставь после подлежащего форму глагола be. В настоящем времени у него три формы.',
      pattern: 'I am · you / we / they are · he / she / it is',
      examples: [['I am Alina.', 'Я Алина.'], ['She is a student.', 'Она студентка.'], ['We are ready.', 'Мы готовы.']],
      quiz: [
        ['I ___ from Moscow.', ['am', 'is', 'are'], 'am', 'С местоимением I используется am.'],
        ['My friends ___ at home.', ['is', 'are', 'am'], 'are', 'My friends можно заменить на they. Для they нужна форма are.'],
        ['This postcard ___ for you.', ['are', 'am', 'is'], 'is', 'Одна открытка — это it. С it ставим is.']
      ]
    },
    {
      id: 'articles', title: 'Артикли a, an и the', hint: 'Как говорить о новом и знакомом',
      rule: 'Перед одним исчисляемым предметом, о котором говоришь впервые, поставь a или an. Выбор зависит от первого звука следующего слова. Если собеседник уже понимает, какой именно предмет ты имеешь в виду, используй the.',
      pattern: 'a book · an apple · the book on my desk',
      examples: [['I have a ticket.', 'У меня есть билет.'], ['It is an old ticket.', 'Это старый билет.'], ['The ticket is in my bag.', 'Этот билет лежит у меня в сумке.']],
      quiz: [
        ['Впервые называем предмет. It is ___ orange.', ['an', 'a', 'the'], 'an', 'Orange начинается с гласного звука.'],
        ['I see a dog. ___ dog is small.', ['An', 'The', 'A'], 'The', 'Собака уже знакома по первому предложению.'],
        ['Называем профессию. She is ___ teacher.', ['an', 'a', 'are'], 'a', 'Перед профессией в единственном числе ставим артикль. Teacher начинается с согласного звука.']
      ]
    },
    {
      id: 'plural', title: 'Множественное число', hint: 'Один город, два города',
      rule: 'Обычно к существительному добавляют -s. После -s, -sh, -ch и -x удобно произнести -es. Согласная перед конечной y меняет окончание на -ies. У некоторых слов особая форма.',
      pattern: 'book → books · box → boxes · city → cities',
      examples: [['Two buses stop here.', 'Здесь останавливаются два автобуса.'], ['I love these cities.', 'Я люблю эти города.'], ['Three children are playing.', 'Трое детей играют.']],
      quiz: [
        ['one watch → two ___', ['watchs', 'watches', 'watchies'], 'watches', 'После -ch добавляем -es.'],
        ['one city → three ___', ['citys', 'cityes', 'cities'], 'cities', 'Перед y стоит согласная t. Меняем y на -ies.'],
        ['one child → two ___', ['children', 'childs', 'childes'], 'children', 'Children — особая форма множественного числа.']
      ]
    },
    {
      id: 'simple', title: 'Present Simple', hint: 'Привычки и обычный день',
      rule: 'Используй Present Simple для привычек и регулярных действий. С I, you, we и they бери начальную форму. С he, she и it добавляй -s или -es.',
      pattern: 'I work · she works · he goes',
      examples: [['We walk to school.', 'Мы ходим в школу пешком.'], ['She reads every evening.', 'Она читает каждый вечер.'], ['He watches films on Sundays.', 'Он смотрит фильмы по воскресеньям.']],
      quiz: [
        ['Alina ___ tea every morning.', ['drink', 'drinks', 'drinking'], 'drinks', 'Alina = she, поэтому здесь нужна форма drinks.'],
        ['They ___ English on Fridays.', ['studies', 'study', 'studys'], 'study', 'После they глагол стоит в начальной форме.'],
        ['My brother ___ to work by bus.', ['go', 'going', 'goes'], 'goes', 'С he глагол go принимает форму goes.']
      ]
    },
    {
      id: 'questions', title: 'Вопросы и отрицания', hint: 'Как спросить и сказать «нет»',
      rule: 'В Present Simple перед подлежащим в вопросе ставят do или does. В отрицании после подлежащего ставят don’t или doesn’t. После does и doesn’t основной глагол возвращается в начальную форму.',
      pattern: 'Does she work? · She doesn’t work.',
      examples: [['Do you like music?', 'Тебе нравится музыка?'], ['Does he speak English?', 'Он говорит по-английски?'], ['I don’t drink coffee.', 'Я не пью кофе.']],
      quiz: [
        ['___ your sister live here?', ['Do', 'Does', 'Is'], 'Does', 'Your sister = she. Перед she ставим does.'],
        ['He doesn’t ___ coffee.', ['likes', 'like', 'liking'], 'like', 'После doesn’t нужна начальная форма like.'],
        ['We ___ play tennis.', ['doesn’t', 'aren’t', 'don’t'], 'don’t', 'С we отрицание строится с don’t.']
      ]
    },
    {
      id: 'there', title: 'There is и there are', hint: 'Что где находится',
      rule: 'Начни с there is, когда сообщаешь об одном предмете или о чём-то неисчисляемом. Для нескольких предметов используй there are. Чтобы задать вопрос, перенеси is или are в начало.',
      pattern: 'There is a café. · There are two cafés.',
      examples: [['There is milk in the fridge.', 'В холодильнике есть молоко.'], ['There are keys on the table.', 'На столе лежат ключи.'], ['Is there a park nearby?', 'Рядом есть парк?']],
      quiz: [
        ['There ___ three letters for you.', ['is', 'are', 'am'], 'are', 'Three letters — множественное число.'],
        ['There ___ water in the bottle.', ['are', 'do', 'is'], 'is', 'Water — неисчисляемое существительное.'],
        ['___ there a station near here?', ['Is', 'Are', 'Does'], 'Is', 'A station — один вокзал, поэтому вопрос начинается с Is.']
      ]
    },
    {
      id: 'continuous', title: 'Present Continuous', hint: 'Что происходит прямо сейчас',
      rule: 'Для действия в процессе соедини am, is или are с глаголом на -ing. Подсказками часто служат now и at the moment.',
      pattern: 'I am reading · she is reading · we are reading',
      examples: [['I am writing a letter.', 'Я сейчас пишу письмо.'], ['They are waiting for a bus.', 'Они ждут автобус.'], ['Is it raining?', 'Сейчас идёт дождь?']],
      quiz: [
        ['Look! The cat ___ sleeping.', ['are', 'is', 'am'], 'is', 'The cat = it. Перед sleeping ставим is.'],
        ['We are ___ dinner now.', ['cooking', 'cook', 'cooks'], 'cooking', 'После are для действия в процессе нужна форма с -ing.'],
        ['I ___ studying at the moment.', ['is', 'are', 'am'], 'am', 'С I используется am.']
      ]
    },
    {
      id: 'past', title: 'Past Simple', hint: 'Как рассказать о вчерашнем дне',
      rule: 'О законченном действии в прошлом рассказывают в Past Simple. В утверждении правильные глаголы получают -ed, а у неправильных нужна вторая форма. В вопросе с did и в отрицании с didn’t используется начальная форма.',
      pattern: 'She went. · Did she go? · She didn’t go.',
      examples: [['I visited London last year.', 'В прошлом году я посетила Лондон.'], ['We saw a film yesterday.', 'Вчера мы посмотрели фильм.'], ['Did you get my letter?', 'Ты получила моё письмо?']],
      quiz: [
        ['Yesterday she ___ a postcard.', ['writes', 'wrote', 'written'], 'wrote', 'Вторая форма write — wrote.'],
        ['Did he ___ the train?', ['took', 'taken', 'take'], 'take', 'После did используем начальную форму take.'],
        ['They ___ the museum last Sunday.', ['visit', 'visited', 'visiting'], 'visited', 'Visit — правильный глагол. В прошлом времени добавляем -ed.']
      ]
    }
  ];

  const wordSets = [
    ['people', 'Знакомство', [
      ['hello', 'привет', 'Hello, my name is Alina.'], ['name', 'имя', 'What is your name?'], ['friend', 'друг', 'This is my friend.'], ['family', 'семья', 'My family lives here.'],
      ['sister', 'сестра', 'My sister likes music.'], ['student', 'студентка, студент', 'I am a student.'], ['country', 'страна', 'Which country are you from?'], ['together', 'вместе', 'We study together.']
    ]],
    ['home', 'Дом', [
      ['home', 'дом', 'I am at home.'], ['room', 'комната', 'My room is small.'], ['kitchen', 'кухня', 'She is in the kitchen.'], ['window', 'окно', 'Please open the window.'],
      ['table', 'стол', 'The book is on the table.'], ['chair', 'стул', 'Take a chair.'], ['door', 'дверь', 'The door is open.'], ['key', 'ключ', 'I have a key.']
    ]],
    ['cafe', 'В кафе', [
      ['tea', 'чай', 'A cup of tea, please.'], ['coffee', 'кофе', 'Would you like some coffee?'], ['water', 'вода', 'Can I have some water?'], ['bread', 'хлеб', 'The bread is fresh.'],
      ['cheese', 'сыр', 'I like bread and cheese.'], ['menu', 'меню', 'Can I see the menu?'], ['breakfast', 'завтрак', 'Breakfast is at eight.'], ['bill', 'счёт', 'Could we have the bill, please?']
    ]],
    ['city', 'В городе', [
      ['street', 'улица', 'I live on this street.'], ['bridge', 'мост', 'We walk across the bridge.'], ['station', 'станция, вокзал', 'Where is the station?'], ['park', 'парк', 'Let’s meet in the park.'],
      ['museum', 'музей', 'The museum opens at ten.'], ['shop', 'магазин', 'There is a shop nearby.'], ['corner', 'угол', 'Turn left at the corner.'], ['map', 'карта', 'Look at the map.']
    ]],
    ['travel', 'Путешествия', [
      ['postcard', 'открытка', 'I sent you a postcard from London.'], ['ticket', 'билет', 'I need a ticket to London.'], ['train', 'поезд', 'Our train leaves at six.'], ['journey', 'поездка, путешествие', 'Have a good journey!'],
      ['hotel', 'отель', 'Our hotel is near the river.'], ['suitcase', 'чемодан', 'My suitcase is heavy.'], ['airport', 'аэропорт', 'We are at the airport.'], ['passport', 'паспорт', 'Here is my passport.']
    ]],
    ['time', 'Время', [
      ['today', 'сегодня', 'Today is a good day.'], ['tomorrow', 'завтра', 'See you tomorrow.'], ['yesterday', 'вчера', 'I saw her yesterday.'], ['morning', 'утро', 'I read in the morning.'],
      ['evening', 'вечер', 'We cook in the evening.'], ['week', 'неделя', 'There are seven days in a week.'], ['early', 'рано', 'I get up early.'], ['often', 'часто', 'We often walk home.']
    ]]
  ];

  const verbSets = [
    ['everyday', 'На каждый день', [
      ['go', 'went', 'gone', 'идти, ехать'], ['have', 'had', 'had', 'иметь'], ['do', 'did', 'done', 'делать'], ['make', 'made', 'made', 'создавать, делать'], ['come', 'came', 'come', 'приходить'], ['see', 'saw', 'seen', 'видеть']
    ]],
    ['talk', 'Общение', [
      ['say', 'said', 'said', 'сказать'], ['tell', 'told', 'told', 'рассказывать'], ['speak', 'spoke', 'spoken', 'говорить'], ['write', 'wrote', 'written', 'писать'], ['hear', 'heard', 'heard', 'слышать'], ['meet', 'met', 'met', 'встречать']
    ]],
    ['things', 'Дела и покупки', [
      ['buy', 'bought', 'bought', 'покупать'], ['pay', 'paid', 'paid', 'платить'], ['sell', 'sold', 'sold', 'продавать'], ['give', 'gave', 'given', 'давать'], ['take', 'took', 'taken', 'брать'], ['bring', 'brought', 'brought', 'приносить']
    ]],
    ['actions', 'В движении', [
      ['run', 'ran', 'run', 'бежать'], ['swim', 'swam', 'swum', 'плавать'], ['fly', 'flew', 'flown', 'летать'], ['ride', 'rode', 'ridden', 'ездить верхом, на велосипеде'], ['drive', 'drove', 'driven', 'водить машину'], ['leave', 'left', 'left', 'уезжать, покидать']
    ]],
    ['life', 'Впечатления и быт', [
      ['think', 'thought', 'thought', 'думать'], ['know', 'knew', 'known', 'знать'], ['feel', 'felt', 'felt', 'чувствовать'], ['eat', 'ate', 'eaten', 'есть'], ['drink', 'drank', 'drunk', 'пить'], ['sleep', 'slept', 'slept', 'спать']
    ]]
  ];
  const words = wordSets.flatMap(([, , rows]) => rows);
  const verbs = verbSets.flatMap(([, , rows]) => rows);
  const starterIds = ['be', 'be-questions', 'pronouns', 'articles', 'plural', 'demonstratives', 'possessives', 'possessive-s', 'adjectives', 'have-got', 'there', 'place-prepositions', 'simple', 'questions', 'wh-questions', 'frequency', 'time-prepositions', 'can', 'imperative', 'some-any', 'continuous', 'past'];
  const starters = [...grammar, ...(window.PostcardA1 || [])].sort((a,b) => starterIds.indexOf(a.id) - starterIds.indexOf(b.id));
  const levels = {A1:starters, A2:window.PostcardA2, B1:window.PostcardB1, B2:window.PostcardB2, C1:window.PostcardC1, C2:window.PostcardC2};
  const course = Object.entries(levels).flatMap(([level, lessons]) => (lessons || []).map(g => ({...g, level})));
  window.PostcardContent = { grammar: course, wordSets, verbSets, words, verbs };
})();

window.PostcardA1 = [
  {
    id: 'pronouns', title: 'Личные местоимения', hint: 'Кто действует и к кому обращаются',
    rule: 'Когда называешь того, кто выполняет действие, используй I, you, he, she, it, we или they. Когда действие направлено на кого-то, выбирай me, you, him, her, it, us или them. Эти же формы нужны после предлогов, например with me.',
    pattern: 'I know her. · She knows me.',
    examples: [['We live near the park.', 'Мы живём рядом с парком.'], ['Anna knows him.', 'Анна его знает.'], ['Come with us.', 'Пойдём с нами.']],
    quiz: [
      ['Maya is my neighbour. ___ works at a café.', ['Her', 'She', 'Him'], 'She', 'Майя выполняет действие. Перед works нужна форма she.'],
      ['My grandparents live nearby. I visit ___ on Sundays.', ['they', 'their', 'them'], 'them', 'После visit нужна форма them, потому что речь идёт о нескольких людях.'],
      ['«Это письмо для меня». This letter is for ___.', ['my', 'me', 'I'], 'me', 'После предлога for используется me.']
    ]
  },
  {
    id: 'possessives', title: 'My, your, his и her', hint: 'Как сказать, чья это вещь',
    rule: 'Поставь my, your, his, her, its, our или their перед названием вещи. Выбор зависит от того, кому она принадлежит. Если у Анны два билета, оба будут her tickets. Артикль перед her здесь не нужен.',
    pattern: 'my bag · his ticket · our keys · their car',
    examples: [['Where is your coat?', 'Где твоё пальто?'], ['Tom keeps his bike here.', 'Том держит здесь свой велосипед.'], ['We love our flat.', 'Мы любим свою квартиру.']],
    quiz: [
      ['«У меня есть брат. Его зовут Бен». I have a brother. ___ name is Ben.', ['Her', 'His', 'Their'], 'His', 'Имя принадлежит брату. С he соотносится his.'],
      ['«Мы взяли свои билеты». We took ___ tickets.', ['us', 'our', 'we'], 'our', 'Перед tickets нужна притяжательная форма our.'],
      ['Lina and Eva have a dog. ___ dog is small.', ['Its', 'They', 'Their'], 'Their', 'Хозяйки собаки — Лина и Ева. Для нескольких владельцев используем their.']
    ]
  },
  {
    id: 'demonstratives', title: 'This, that, these, those', hint: 'Как указать на вещи вблизи и вдали',
    rule: 'This указывает на один предмет рядом, that — на один предмет в отдалении. С несколькими предметами используй these для близких и those для далёких. Указательное слово может стоять перед существительным или заменять его.',
    pattern: 'this cup · that cup · these cups · those cups',
    examples: [['This seat is free.', 'Это место свободно.'], ['Look at that boat over there.', 'Посмотри на ту лодку вон там.'], ['These are my postcards.', 'Вот мои открытки.']],
    quiz: [
      ['«Вот эти туфли у меня в руках». ___ shoes are new.', ['That', 'This', 'These'], 'These', 'Shoes — несколько предметов рядом с говорящим.'],
      ['«Вон тот дом за рекой». ___ house across the river is blue.', ['That', 'These', 'Those'], 'That', 'Один дом в отдалении обозначаем словом that.'],
      ['«Вон те облака вдали». Look at ___ clouds over there.', ['this', 'those', 'that'], 'those', 'Для нескольких далёких предметов подходит those.']
    ]
  },
  {
    id: 'have-got', title: 'Have got и has got', hint: 'Как рассказать о том, что у тебя есть',
    rule: 'В британском английском о вещах и семье часто говорят с have got. С he, she и it используется has got. В вопросе have или has переходит в начало. Для отрицания добавь not после have или has.',
    pattern: 'I have got a bike. · Has she got a bike? · She hasn’t got a bike.',
    examples: [['I’ve got two sisters.', 'У меня две сестры.'], ['He’s got a new camera.', 'У него новая камера.'], ['Have you got a pen?', 'У тебя есть ручка?']],
    quiz: [
      ['My cousin ___ got a cat.', ['have', 'has', 'is'], 'has', 'My cousin — один человек. Здесь подходит has got.'],
      ['___ your friends got tickets?', ['Do', 'Has', 'Have'], 'Have', 'Your friends — несколько людей. Вопрос начинается с Have.'],
      ['«У меня нет велосипеда». I ___ got a bike.', ['haven’t', 'don’t', 'hasn’t'], 'haven’t', 'Отрицательная форма для I — haven’t got.']
    ]
  },
  {
    id: 'be-questions', title: 'Вопросы и отрицания с to be', hint: 'Как спросить о состоянии или месте',
    rule: 'Чтобы задать вопрос с be, перенеси am, is или are перед подлежащим. Для отрицания поставь not после формы be. Is not сокращается до isn’t, are not — до aren’t. С I обычно говорят I’m not.',
    pattern: 'You are ready. · Are you ready? · I’m not ready.',
    examples: [['Is the library open?', 'Библиотека открыта?'], ['We aren’t at the station.', 'Мы не на вокзале.'], ['Are the windows clean?', 'Окна чистые?']],
    quiz: [
      ['___ your jacket warm?', ['Are', 'Does', 'Is'], 'Is', 'Your jacket — один предмет. Вопрос начинается с Is.'],
      ['«Я не устала». I ___ tired.', ['don’t', 'am not', 'isn’t'], 'am not', 'С I нужна форма am и отрицание not.'],
      ['Are Sam and Jo here? — No, they ___.', ['don’t', 'isn’t', 'aren’t'], 'aren’t', 'В кратком ответе на Are they…? используется they aren’t.']
    ]
  },
  {
    id: 'adjectives', title: 'Как описать предмет', hint: 'Место прилагательного в предложении',
    rule: 'Поставь прилагательное перед существительным или после глагола be. Его форма одинакова для одного и нескольких предметов. В сочетании с артиклем порядок такой — артикль, прилагательное, существительное.',
    pattern: 'a quiet room · quiet rooms · the room is quiet',
    examples: [['It’s a narrow street.', 'Это узкая улица.'], ['The streets are narrow.', 'Улицы узкие.'], ['I need a warm coat.', 'Мне нужно тёплое пальто.']],
    quiz: [
      ['«Красный автобус». Выбери правильное сочетание.', ['a bus red', 'red a bus', 'a red bus'], 'a red bus', 'Артикль a стоит перед прилагательным red, затем идёт bus.'],
      ['Two ___ birds are on the roof.', ['small', 'smalls', 'smalles'], 'small', 'Прилагательное small сохраняет форму во множественном числе.'],
      ['«Эта комната светлая». Как закончить The room ___?', ['bright is', 'is bright', 'a bright'], 'is bright', 'Когда называем признак через be, порядок такой — the room is bright.']
    ]
  },
  {
    id: 'can', title: 'Can и can’t', hint: 'Умения, разрешения и просьбы',
    rule: 'Can помогает сказать, что кто-то умеет делать, или спросить разрешение. После can и can’t ставится начальная форма глагола без to. Can одинаково для всех лиц. В вопросе оно переходит в начало.',
    pattern: 'She can swim. · Can I sit here? · He can’t drive.',
    examples: [['My aunt can sing.', 'Моя тётя умеет петь.'], ['Can you help me?', 'Ты можешь мне помочь?'], ['I can’t hear the music.', 'Я не слышу музыку.']],
    quiz: [
      ['She can ___ three languages.', ['to speak', 'speaks', 'speak'], 'speak', 'После can берём начальную форму speak.'],
      ['«Можно открыть окно?» ___ I open the window?', ['Am', 'Can', 'Do'], 'Can', 'Для просьбы о разрешении подходит Can I…?'],
      ['«Лео не умеет водить». Leo ___ drive.', ['doesn’t can', 'can’t', 'isn’t'], 'can’t', 'Отрицательная форма can для любого лица — can’t.']
    ]
  },
  {
    id: 'imperative', title: 'Просьбы и инструкции', hint: 'Как попросить, подсказать дорогу или предупредить',
    rule: 'Чтобы дать короткую инструкцию, начни с глагола в начальной форме. Подлежащее you обычно опускают. Для запрета поставь don’t перед глаголом. Please в начале или конце делает просьбу вежливее.',
    pattern: 'Turn left. · Please sit down. · Don’t run.',
    examples: [['Open your book, please.', 'Открой книгу, пожалуйста.'], ['Take the second left.', 'Поверни налево на втором повороте.'], ['Don’t touch the glass.', 'Не трогай стекло.']],
    quiz: [
      ['«Закрой дверь, пожалуйста». ___ the door, please.', ['Closing', 'Closes', 'Close'], 'Close', 'Инструкция начинается с начальной формы close.'],
      ['«Не опаздывай». ___ be late.', ['Don’t', 'Doesn’t', 'Isn’t'], 'Don’t', 'Запрет выражается сочетанием don’t с начальной формой.'],
      ['«Послушай меня, пожалуйста». Please ___ to me.', ['listen', 'listening', 'listens'], 'listen', 'После please в такой просьбе ставим начальную форму listen.']
    ]
  },
  {
    id: 'place-prepositions', title: 'Предлоги места', hint: 'Как объяснить, где лежит вещь',
    rule: 'In означает «внутри», on — «на поверхности», under — «под». Если предмет рядом с другим, используй next to. Между двумя ориентирами — between A and B.',
    pattern: 'in the bag · on the shelf · under the bed · next to the door',
    examples: [['The stamp is in the envelope.', 'Марка лежит в конверте.'], ['The clock is on the wall.', 'Часы висят на стене.'], ['The post office is between the bank and the café.', 'Почта находится между банком и кафе.']],
    quiz: [
      ['«Ключ лежит внутри коробки». The key is ___ the box.', ['under', 'in', 'on'], 'in', 'Внутри предмета — in.'],
      ['«Кот под стулом». The cat is ___ the chair.', ['on', 'between', 'under'], 'under', 'Под предметом — under.'],
      ['«Магазин рядом со школой». The shop is ___ the school.', ['next to', 'in', 'between'], 'next to', 'Next to означает «рядом с».']
    ]
  },
  {
    id: 'time-prepositions', title: 'At, on и in со временем', hint: 'Часы, дни недели и месяцы',
    rule: 'С точным временем ставь at. С днями недели и датами используй on. С месяцами, годами и временами года — in. Части дня часто идут с in, например in the morning. Запомни выражение at night.',
    pattern: 'at six · on Tuesday · in July · at night',
    examples: [['The lesson starts at nine.', 'Урок начинается в девять.'], ['My birthday is on 5 May.', 'Мой день рождения пятого мая.'], ['We go skiing in winter.', 'Зимой мы катаемся на лыжах.']],
    quiz: [
      ['The train leaves ___ 7:30.', ['on', 'at', 'in'], 'at', 'Точное время требует at.'],
      ['Our next lesson is ___ Wednesday.', ['at', 'in', 'on'], 'on', 'Перед названием дня недели ставим on.'],
      ['The festival is ___ August.', ['in', 'on', 'at'], 'in', 'August — месяц. С месяцами используется in.']
    ]
  },
  {
    id: 'wh-questions', title: 'Вопросительные слова', hint: 'Кто, где, когда, почему и как',
    rule: 'Who спрашивает о человеке, what — о предмете или действии, where — о месте, when — о времени, why — о причине. How помогает узнать, как что-то происходит. Поставь вопросительное слово в начало вопроса.',
    pattern: 'Where do you live? · When is the lesson? · How do you get there?',
    examples: [['Who is your teacher?', 'Кто твой учитель?'], ['Why are you here?', 'Почему ты здесь?'], ['How do you get to work?', 'Как ты добираешься на работу?']],
    quiz: [
      ['___ is your bag? — Under the desk.', ['When', 'Where', 'Who'], 'Where', 'Ответ сообщает место, поэтому нужен вопрос Where?'],
      ['___ is the concert? — On Friday.', ['When', 'How', 'What'], 'When', 'On Friday указывает на время. О времени спрашиваем с when.'],
      ['___ do you get to school? — By bus.', ['Who', 'Why', 'How'], 'How', 'By bus объясняет способ передвижения. Такой вопрос начинается с How.']
    ]
  },
  {
    id: 'frequency', title: 'Как часто это бывает', hint: 'Always, usually, often, sometimes и never',
    rule: 'Always значит «всегда», usually — «обычно», often — «часто», sometimes — «иногда», never — «никогда». Обычно эти слова стоят перед смысловым глаголом, а с am, is и are — после него. В предложении с never отдельное not не требуется.',
    pattern: 'I often walk. · She is always kind. · We never drive.',
    examples: [['I usually cook on Sundays.', 'По воскресеньям я обычно готовлю.'], ['Our street is often quiet.', 'На нашей улице часто тихо.'], ['We sometimes meet after class.', 'Мы иногда встречаемся после урока.']],
    quiz: [
      ['«Я никогда не пью кофе». I ___ drink coffee.', ['often', 'always', 'never'], 'never', 'Never уже выражает отрицание «никогда».'],
      ['«Она обычно работает дома». She ___ at home.', ['usually works', 'works usually does', 'usually working'], 'usually works', 'Usually обычно стоит перед смысловым глаголом works.'],
      ['«Я всегда вовремя». I ___ on time.', ['always being', 'am always', 'always is'], 'am always', 'С глаголом be наречие частоты обычно идёт после am, is или are.']
    ]
  },
  {
    id: 'possessive-s', title: 'Притяжательное ’s', hint: 'Как назвать владельца по имени',
    rule: 'Добавь ’s к имени или существительному в единственном числе, чтобы показать принадлежность. Если множественное число уже заканчивается на s, добавь только апостроф. У множественного числа без s используется ’s, например children’s.',
    pattern: 'Mia’s desk · my parents’ house · the children’s room',
    examples: [['Ella’s bike is green.', 'Велосипед Эллы зелёный.'], ['My brother’s room is upstairs.', 'Комната моего брата наверху.'], ['The girls’ bags are here.', 'Сумки девочек здесь.']],
    quiz: [
      ['«Это телефон Оливера». This is ___ phone.', ['Olivers', 'Oliver’s', 'Olivers’'], 'Oliver’s', 'К имени одного владельца добавляем ’s.'],
      ['«Дом моих родителей». My ___ house.', ['parent’s', 'parents’s', 'parents’'], 'parents’', 'Parents оканчивается на s во множественном числе. После s нужен только апостроф.'],
      ['«Детские игрушки». The ___ toys.', ['children’s', 'childrens’', 'childs'], 'children’s', 'Children — множественное число без конечной s. Добавляем ’s.']
    ]
  },
  {
    id: 'some-any', title: 'Some и any', hint: 'Как говорить о неопределённом количестве',
    rule: 'С существительными во множественном числе и с неисчисляемыми словами для неопределённого количества часто используют some в утверждениях. В отрицании и в нейтральном вопросе обычно ставят any. В предложении угощения или просьбе часто встречается some.',
    pattern: 'some apples · not any milk · Would you like some tea?',
    examples: [['There is some milk in the fridge.', 'В холодильнике есть молоко.'], ['Have we got any stamps?', 'У нас есть марки?'], ['Could I have some water, please?', 'Можно мне воды, пожалуйста?']],
    quiz: [
      ['«Я купила немного сыра». I bought ___ cheese.', ['a', 'some', 'an'], 'some', 'Cheese в значении продукта неисчисляемое. Для некоторого количества подходит some.'],
      ['«В вазе совсем нет цветов». There aren’t ___ flowers in the vase.', ['any', 'a', 'an'], 'any', 'В отрицании с flowers используем any.'],
      ['Предложи гостю немного чая. Would you like ___ tea?', ['many', 'some', 'an'], 'some', 'В предложении угощения естественно использовать some.']
    ]
  }
];

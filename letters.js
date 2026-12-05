/* =======================================================================
   ПИСЬМА
   -----------------------------------------------------------------------
   Единственный файл, который нужно править, добавляя новые письма.

   Поля (все необязательны, кроме country и text):
     country   — код страны, две латинские буквы.
     city      — город (рус.).         city_en      — город (англ.)
     author    — от кого (рус.).       author_en    — от кого (англ.)
     date      — дата словами (рус.).  date_en      — дата словами (англ.)
     title     — заголовок (рус.).     title_en     — заголовок (англ.)
     text      — текст письма (рус.).  text_en      — текст письма (англ.)
     audio     — необязательно: { src: "audio/файл.wav", title: "...", title_en: "..." }
     media     — необязательно: галерея фото, массив
                 { src: "media/файл.jpg", caption: "...", caption_en: "..." }

   Если какого-то _en поля нет — при переключении на English покажется
   русский вариант (ничего не ломается, просто не переведено).

   Несколько писем из одной страны — несколько блоков с тем же country.
   ======================================================================= */

window.LETTERS = [

  {
    country: "GE",
    city: "Тбилиси", city_en: "Tbilisi",
    author: "Нино", author_en: "Nino",
    date: "28 декабря", date_en: "December 28",
    title: "Здесь зима пахнет мандаринами",
    title_en: "Here, winter smells like tangerines",
    text: `Привет из Тбилиси.

У нас зима не такая, как ты думаешь. Снега почти нет, зато весь декабрь на улицах продают мандарины — ящиками, из багажников старых «жигулей», с лотков у метро. Пахнет так, что идёшь и улыбаешься без причины.

Вчера мы с бабушкой делали гозинаки. Она насыпала грецкие орехи прямо в мёд и сказала: «Не мешай, пусть само». Я мешала. Оно не простило.

Слушай, а ты помнишь, как мы в детстве ждали двенадцати, чтобы загадать? Я до сих пор так делаю. Только теперь загадываю не «велосипед», а чтобы все были на месте — ты, мама, все наши.

Пусть у тебя в новом году будет тихо и тепло.`,
    text_en: `Hello from Tbilisi.

Our winter isn't what you'd expect. Barely any snow, but all through December the streets are full of tangerines — sold by the crate, out of old car trunks, from little stalls by the metro. The smell alone makes you smile for no reason.

Yesterday grandma and I made gozinaki. She poured the walnuts straight into the honey and said, "Don't stir, let it be." I stirred. It did not forgive me.

Do you remember how, as kids, we used to wait for midnight to make a wish? I still do. Except now I don't wish for a bicycle — I wish for everyone to be exactly where they should be. You, mom, all of us.

May your new year be quiet and warm.`
  },

  {
    country: "PT",
    city: "Лиссабон", city_en: "Lisbon",
    author: "Томаш", author_en: "Tomás",
    date: "24 декабря", date_en: "December 24",
    title: "Рождество у океана",
    title_en: "Christmas by the ocean",
    text: `У нас тут +16 и ветер с Атлантики, поэтому ёлку мы ставим на балконе, чтобы её не унесло вместе с гирляндой.

Главное блюдо — треска, bacalhau. Её готовят 365 способами, и бабушка уверяет, что пробовала все. Я подозреваю, что она преувеличивает ровно на 300.

После ужина все идут на площадь смотреть, как зажигают огни. Толпа, дети на плечах, кто-то играет на гитаре, и совершенно незнакомые люди желают тебе boa noite, как родному.

Это, наверное, единственное, чего мне здесь по-настоящему не хватает — чтобы ты стоял рядом и ворчал, что холодно.

Feliz Natal.`,
    text_en: `It's +16°C here with wind off the Atlantic, so we put the tree on the balcony to stop it flying away with the lights.

The main dish is cod — bacalhau. There are supposedly 365 ways to cook it, and grandma swears she's tried them all. I suspect she's exaggerating by exactly 300.

After dinner everyone heads to the square to watch the lights go on. A crowd, kids on shoulders, someone playing guitar, and total strangers wishing you boa noite like you're family.

That's probably the one thing I genuinely miss here — you standing next to me, complaining that it's cold.

Feliz Natal.`
  },

  {
    country: "JP",
    city: "Киото", city_en: "Kyoto",
    author: "Хару", author_en: "Haru",
    date: "31 декабря", date_en: "December 31",
    title: "108 ударов колокола",
    title_en: "108 strikes of the bell",
    text: `Сегодня вечером в храме прозвонят в колокол 108 раз. По-японски это дзёя-но канэ — каждый удар отпускает одно человеческое желание, одну земную привязанность. Сто восемь — и ты свободен.

Мы пойдём втроём, в гору, к маленькому храму без туристов. Возьмём с собой термос и каштаны.

Я долго думала, что загадать, и решила ничего. Просто постою и послушаю. Иногда это и есть самое лучшее желание — чтобы было тихо и можно было слушать.

С Новым годом. Пусть твои 108 ударов прозвучат вовремя.`,
    text_en: `Tonight the temple bell will ring 108 times. In Japanese it's called joya no kane — each strike releases one earthly attachment. A hundred and eight, and you're free.

The three of us are walking up the hill, to a small temple with no tourists. We're bringing a thermos and chestnuts.

I thought for a long time about what to wish for, and decided on nothing. I'll just stand there and listen. Sometimes that's the best wish of all — for it to be quiet enough to listen.

Happy New Year. May your 108 strikes land right on time.`
  },

  {
    country: "BR",
    city: "Салвадор", city_en: "Salvador",
    author: "Изадора", author_en: "Isadora",
    date: "1 января", date_en: "January 1",
    title: "Всё белое, кроме моря",
    title_en: "Everything white, except the sea",
    text: `У нас Новый год — это пляж. Все надевают белое, потому что белый цвет приносит мир, и идут к воде.

В полночь мы заходим в море по колено и прыгаем через семь волн. Семь волн — семь желаний. Считать надо вслух и не сбиваться, иначе не считается. Я каждый год сбиваюсь на пятой.

В этом году волны были огромные, и мы все были мокрые и счастливые, и кто-то запускал фейерверки прямо с песка.

Желаю тебе моря. Не обязательно тёплого — просто чтобы было куда смотреть, когда тесно.`,
    text_en: `For us, New Year's is the beach. Everyone wears white, because white brings peace, and we all walk down to the water.

At midnight we wade in knee-deep and jump over seven waves. Seven waves, seven wishes. You have to count out loud and not lose track, or it doesn't count. I lose track on the fifth one, every single year.

This year the waves were huge, and we were all soaked and happy, and someone was setting off fireworks right from the sand.

I wish you a sea of your own. It doesn't have to be warm — just something to look at when things feel small.`
  },

  {
    country: "FR",
    city: "Париж", city_en: "Paris",
    author: "Камий", author_en: "Camille",
    date: "24 декабря", date_en: "December 24",
    title: "Граф всё ещё мстит по вечерам",
    title_en: "The Count is still plotting his revenge",
    text: `В этом году у нас дома не ёлка, а целый ритуал: мама каждый сочельник ставит саундтрек к «Графу Монте-Кристо», и весь вечер мы готовим под скрипки и месть Эдмона Дантеса.

Улицы завалены каштанами и мандариновой коркой, витрины на Больших бульварах сияют так, что хочется идти пешком, а не на метро.

Послушай, под каким треком мы готовим в этом году — положила его прямо сюда, в конверт.

Joyeux Noël.`,
    text_en: `This year our tree isn't really a tree, it's a whole ritual: every Christmas Eve mom puts on the Count of Monte Cristo soundtrack, and we cook all evening to violins and Edmond Dantès' revenge.

The streets are covered in roasted chestnuts and tangerine peel, and the shop windows on the Grands Boulevards are so bright you want to walk instead of taking the metro.

Have a listen to what we're cooking to this year — I tucked it right into the envelope.

Joyeux Noël.`,
    audio: { src: "audio/france.wav", title: "«Граф Монте-Кристо» — саундтрек", title_en: "The Count of Monte Cristo — soundtrack" }
  },

  {
    country: "CN",
    city: "Пекин", city_en: "Beijing",
    author: "Мэйлин", author_en: "Meilin",
    date: "30 декабря", date_en: "December 30",
    title: "Фонари и один навязчивый мотив",
    title_en: "Lanterns, and one song stuck in my head",
    text: `Весь квартал развесил красные фонари, а у соседей снизу на балконе уже неделю горит гирлянда в форме дракона.

Я третий день хожу с одной песней в голове — не могу выгнать. Решила просто отправить её тебе, пусть теперь поживёт у тебя.

С наступающим — пусть новый год будет таким же ярким, как эти фонари.`,
    text_en: `The whole block is hung with red lanterns, and the neighbors downstairs have had a dragon-shaped garland glowing on their balcony for a week now.

I've had one song stuck in my head for three days straight — can't shake it. So I'm just sending it to you, let it live in your head for a while instead.

Happy almost-new-year — may this one be just as bright as these lanterns.`,
    audio: { src: "audio/china.wav", title: "WayV — Phantom", title_en: "WayV — Phantom" }
  },

  {
    country: "KR",
    city: "Сеул", city_en: "Seoul",
    author: "Джиу", author_en: "Jiu",
    date: "1 января", date_en: "January 1",
    title: "Холодное утро и тёплый чай",
    title_en: "A cold morning and warm tea",
    text: `Первого января у нас принято идти встречать рассвет — на крышу, на мост, куда угодно, лишь бы было видно горизонт. В этом году было минус восемь и ужасно красиво.

По дороге домой слушали одну и ту же песню на повторе — она как будто специально написана под такое утро. Отправляю её тебе вместе с письмом.

Пусть этот год начнётся для тебя так же тихо и ясно, как сегодняшнее утро.`,
    text_en: `On January 1st it's tradition here to go watch the sunrise — on a rooftop, a bridge, anywhere with a clear horizon. This year it was minus eight and unbelievably beautiful.

On the way back we had one song on repeat — it felt like it was written for exactly this kind of morning. Sending it along with the letter.

May your year start as quietly and clearly as this morning did.`,
    audio: { src: "audio/korea.wav", title: "TXT — Frost", title_en: "TXT — Frost" }
  },

  {
    country: "FI",
    city: "Рованиеми, Лапландия", city_en: "Rovaniemi, Lapland",
    author: "Санта-Клаус", author_en: "Santa Claus",
    date: "24 декабря", date_en: "December 24",
    title: "Извините, что не впустили вас в Финляндию",
    title_en: "Sorry we didn't let you into Finland",
    text: `Дорогой друг,

мне очень неловко, но так уж вышло: в этом году пограничный олень был особенно строг, и вас в Финляндию не пустили. Я узнал об этом слишком поздно, чтобы что-то исправить, — а то лично проводил бы вас через Полярный круг.

Чтобы хоть немного загладить вину, я сходил на лёд к соседям — у нас тут целая компания тюленей, которые считают себя почётными жителями Лапландии (формально это неправда, но спорить с ними бесполезно). Посмотрите на них вместо себя — обещаю, следующей зимой пустим без очереди.

С любовью и лёгким чувством вины,
Санта`,
    text_en: `Dear friend,

I feel quite embarrassed, but here is what happened: this year the border reindeer was unusually strict, and you were not let into Finland. I found out too late to fix it — otherwise I would have walked you across the Arctic Circle myself.

To make it up to you, at least a little, I went down to the ice to see the neighbours — we have a whole company of seals here who consider themselves honorary residents of Lapland (technically untrue, but arguing with them is pointless). Look at them instead of seeing the place yourself — I promise, next winter you are in without the queue.

With love and a little guilt,
Santa`,
    media: [
      { src: "media/seal-1.jpg", caption: "Матиас следит за очередью на границе", caption_en: "Matias, keeping an eye on the border queue" },
      { src: "media/seal-2.jpg", caption: "Увэ официально никого не впускает", caption_en: "Uwe, officially letting no one through" },
      { src: "media/seal-3.jpg", caption: "Санна греется вместо вас", caption_en: "Sanna, warming up in your place" },
      { src: "media/seal-4.jpg", caption: "Трио на вахте — молчаливое вето", caption_en: "The trio on duty, a silent veto" }
    ]
  }

];

/* -----------------------------------------------------------------------
   Коды стран (самые частые):
   RU Россия  BY Беларусь  KZ Казахстан  UA Украина  PL Польша
   DE Германия  FR Франция  IT Италия  ES Испания  PT Португалия
   GB Британия  NL Нидерланды  CH Швейцария  AT Австрия  SE Швеция
   NO Норвегия  DK Дания  FI Финляндия  CZ Чехия  GR Греция
   TR Турция  GE Грузия  AM Армения  RS Сербия  US США  CA Канада
   MX Мексика  BR Бразилия  AR Аргентина  CL Чили  IL Израиль
   AE ОАЭ  IN Индия  CN Китай  JP Япония  KR Корея  TH Таиланд
   VN Вьетнам  ID Индонезия  AU Австралия  ZA ЮАР  EG Египет
   Полный список: ISO 3166-1 alpha-2 (en.wikipedia.org/wiki/ISO_3166-1_alpha-2)
   ----------------------------------------------------------------------- */

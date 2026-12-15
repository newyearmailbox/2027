/* =======================================================================
   ПИСЬМА
   -----------------------------------------------------------------------
   Единственный файл, который нужно править, добавляя новые письма.

   Поля: country — код страны (обязательно, от него зависит точка на карте)
         city / city_en, author / author_en,
         title / title_en, text / text_en
         audio — { src: "audio/файл.wav", title: "..." }
         media — [ { src: "media/файл.jpg", caption: "..." } ]

   Собрано из ответов Google Формы, 08–15 декабря 2026.
   ======================================================================= */

window.LETTERS = [

  {
    country: "CN",
    audio: { src: "audio/silent-night.mp3", title: "Тихая ночь", title_en: "Silent Night" },
    author: "wulongcha", author_en: "wulongcha",
    title: "Новогодние пожелания",
    title_en: "New Year wishes",
    media: [
      { src: "media/kitay-1.jpg", caption: "Фото из письма", caption_en: "Photo from the letter" },
      { src: "media/kitay-2.jpg", caption: "Фото из письма", caption_en: "Photo from the letter" }
    ],
    text: `Привет, Женя! Заранее поздравляю тебя с Новым годом! Самое главное — будь здоровым, безопасным и счастливым. Ты однажды сказал, что больше всего хочешь счастья, и моё новогоднее желание — чтобы мы все были счастливы.

Я по-настоящему стала твоей поклонницей, когда впервые встретила тебя в Шэньчжэне. На льду ты выглядел таким сосредоточенным, и это меня очень сильно привлекло. Ты замечательно относишься к подаркам и болельщикам! После этого я начала следить за твоими новостями. Мне было очень грустно, когда я узнала, что ты не сможешь выступить на Кубке Финляндии, но я верю, что впереди светлое будущее. В свой первый сезон возвращения ты выступаешь так ярко. Я знаю, что это только первый шаг твоего возвращения на международные соревнования, и впереди тебя ждёт ещё много света.

С Новым годом, Женя! Пусть в твоём сердце всегда будет спокойствие и счастье.

原文 / по-китайски:

向你问好，zhenya，提前祝你新年快乐，最最重要的是，要身体健康平安幸福。你说过最想要的是幸福，我的新年愿望就是我们所有人都能幸福。

我真正的开始成为你的粉丝是我在深圳第一次见到你的时候，冰场上的你看起来神态非常集中专注，那深深地吸引了我。你对待礼物和粉丝的态度也非常棒！于是我开始关注你的动向，得知你未能参加芬兰杯之后我难过了很久，但我相信曙光就在眼前，解禁的第一个赛季你的表现就这么亮眼，我相信这只是你重回国际赛的第一步，以后一定会有更多的光明就在眼前！新年快乐，zhenya！愿你常常能保持内心的平静和幸福。`
    ,text_en: `Hi Zhenya! Happy New Year in advance! The most important thing is to be healthy, safe and happy. You once said that what you want most of all is happiness, and my New Year wish is that all of us be happy.

I truly became your fan when I first met you in Shenzhen. On the ice you looked so focused, and it drew me in very strongly. You treat gifts and fans wonderfully! After that I started following your news. I was very sad when I learned that you would not be able to compete at the Finlandia Trophy, but I believe that a bright future lies ahead. In your first season back you are performing so brightly. I know that this is only the first step of your return to international competition, and much light still lies ahead of you.

Happy New Year, Zhenya! May your heart always hold calm and happiness.

Original in Chinese:

向你问好，zhenya，提前祝你新年快乐，最最重要的是，要身体健康平安幸福。你说过最想要的是幸福，我的新年愿望就是我们所有人都能幸福。

我真正的开始成为你的粉丝是我在深圳第一次见到你的时候，冰场上的你看起来神态非常集中专注，那深深地吸引了我。你对待礼物和粉丝的态度也非常棒！于是我开始关注你的动向，得知你未能参加芬兰杯之后我难过了很久，但我相信曙光就在眼前，解禁的第一个赛季你的表现就这么亮眼，我相信这只是你重回国际赛的第一步，以后一定会有更多的光明就在眼前！新年快乐，zhenya！愿你常常能保持内心的平静和幸福。`
  },

  {
    country: "CN",
    audio: { src: "audio/jingle-bells.mp3", title: "Джингл беллз", title_en: "Jingle Bells" },
    city: "Чунцин", city_en: "Chongqing",
    author: "Peter", author_en: "Peter",
    title: "Четыре года с Пекина",
    title_en: "Four years since Beijing",
    text: `Дорогой Женя!

Я узнал о тебе на Олимпийских играх в Пекине в 2022 году. Прошло уже четыре года, и я очень рад, что ты продолжаешь кататься и делаешь это потрясающе! Очень жаль, что ты не смог приехать сюда, в Чунцин, на финал Гран-при, но я уверен, что у нас ещё будет много возможностей встретиться! Желаю тебе здоровья и счастья в 2027 году и прекрасных сезонов фигурного катания в ближайшем будущем!

С уважением, Peter (Китай)`
    ,text_en: `Dear Zhenya, I got to know about you since 2022 Beijing Olympic Winter Games. It’s been four years now and I’m so glad that you’re still skating and doing a fantastic job! It’s such a pity that you could not make it here to Chongqing for GPF, but I’m sure we still have lots of chances to meet! Wish you healthy and happy in 2027 and may you have wonderful skating seasons in the near future!

From, Peter (China)

PS: The letter is in English. I would so grateful if you may translate it into Russian.`
  },

  {
    country: "CN",
    audio: { src: "audio/o-tannenbaum.mp3", title: "О ёлочка", title_en: "O Christmas Tree" },
    city: "Баотоу", city_en: "Baotou",
    author: "任益澜", author_en: "Ren Yilan",
    title: "Плюшевый тюлень на льду",
    title_en: "The plush seal on the ice",
    media: [
      { src: "media/baotou-1.jpg", caption: "Открытка из письма", caption_en: "Postcard from the letter" },
      { src: "media/baotou-2.jpg", caption: "После проката, с подарками", caption_en: "After the skate, with the gifts" },
      { src: "media/baotou-3.jpg", caption: "Тот самый тюлень", caption_en: "That very seal" }
    ],
    text: `Дорогой Женя, с Новым годом!

昭昭如愿，岁岁安澜。🏮🎆
May every wish be bright and clear; May every year be calm and serene.

Я знаю вас ещё с Пекинской Олимпиады, но что интересно — впервые увидела ваши соревнования вживую только в прошлом году — на Кубке Китая в Шэньчжэне. Спасибо за вашу стойкость и труд, благодаря которым я смогла своими глазами увидеть прекрасного и великолепного «Графа Монте-Кристо»! Плюшевого тюленя, которого я бросила на лёд, к счастью, подобрали именно вы — это стало самым радостным и прекрасным воспоминанием в моём трудном году. Как бы мне хотелось снова увидеть Вас на международных соревнованиях!

Желаю вам в новом году ещё большего счастья и успехов. Вы один из лучших людей, которых я когда-либо встречала: вы стойкий, трудолюбивый, умный и очень добрый — это обязательно принесёт вам желанное счастье, радость и победы.`
    ,text_en: `Dear Zhenya, happy New Year!

昭昭如愿，岁岁安澜。🎕🎆
May every wish be bright and clear; May every year be calm and serene.

I have known you since the Beijing Olympics, but what is interesting is that I saw your competitions live for the first time only last year — at the Cup of China in Shenzhen. Thank you for your resilience and your work, thanks to which I was able to see with my own eyes the beautiful and magnificent Count of Monte Cristo! The plush seal that I threw onto the ice was, fortunately, picked up by you — it became the most joyful and wonderful memory of my difficult year. How I would love to see you at international competitions again!

I wish you even more happiness and success in the new year. You are one of the best people I have ever met: you are resilient, hardworking, intelligent and very kind — this will certainly bring you the happiness, the joy and the victories you wish for.`
  },

  {
    country: "RU",
    audio: { src: "audio/o-holy-night.mp3", title: "О, святая ночь", title_en: "O Holy Night" },
    city: "Курск", city_en: "Kursk",
    author: "Маша", author_en: "Masha",
    title: "Даже в самый тёмный день",
    title_en: "Even on the darkest day",
    text: `Дорогой Женя! Пусть в Новом году в твоей жизни будет как можно больше радостных и солнечных дней, но даже в самый трудный и темный день помни, как много людей, для которых ты являешься светом. Как ты вкладываешься в то, чем занимаешься, как отдаешь этому всего себя, как своим примером учишь нас быть сильнее, лучше, упорнее, – это дорогого стоит. Твой путь уникальный, и только ты сможешь его пройти.

Никогда не останавливайся, верь в себя и свои силы, верь в то, что твоим мечтам суждено сбыться! Помимо спорта, пусть в твоей жизни будет хватать времени на самое главное: настоящее, искреннее и очень личное.

Пожалуйста, продолжай радовать нас каждым своим выходом на лед! Мы держим за тебя кулачки и знаем, что впереди только лучшее. Будь счастлив!`
    ,text_en: `Dear Zhenya! May the new year bring as many joyful and sunny days into your life as possible, but even on the hardest and darkest day remember how many people you are a light for. The way you put yourself into what you do, the way you give all of yourself to it, the way you teach us by your example to be stronger, better, more persistent — that is worth a great deal. Your path is unique, and only you can walk it.

Never stop, believe in yourself and in your strength, believe that your dreams are meant to come true! Besides sport, may your life have enough time for what matters most: the real, the sincere and the very personal.

Please keep delighting us with every appearance on the ice! We keep our fingers crossed for you and we know that only the best lies ahead. Be happy!`
  },

  {
    country: "CN",
    audio: { src: "audio/deck-the-halls.mp3", title: "Украшайте залы", title_en: "Deck the Halls" },
    author: "Lucy Jing", author_en: "Lucy Jing",
    title: "Роман о графе-вампире",
    title_en: "A novel about a vampire Earl",
    text: `Дорогой Евгений!

Я впервые пишу письмо человеку, с которым познакомилась по телевизору. Какой новый опыт!

Хочу просто сказать тебе, что после того, как я увидела твои программы на этапе Гран-при в Китае, я была глубоко тронута. Я подумала, что мне нужно что-то сделать, чтобы запомнить это, и решила написать роман о графе-вампире, которого назвала в твою честь — Евгений Семененко.

Пожалуйста, не пойми меня неправильно. Эта история не про Дракулу. На самом деле я не смотрела ни одного фильма о нём. Конечно, я знаю некоторые легенды о нём из интернета, и в какой-то мере они могли повлиять на мою историю. Но поверь мне, это совершенно новая история.

Вот она. В первой жизни, во время тайного жертвоприношения, после семи дней пыток Катя, первая любовь графа, истекла кровью, и граф стал вампиром, выпив её кровь. В нескольких следующих жизнях он пытался вернуть Катю в её перерождениях. Поначалу он просто хотел вернуть Катю, но постепенно, после встречи с шестью девушками — некоторые из них были похожи на Катю внешне, некоторые нет, — он передумал. Он понял, что любил каждую из них, несмотря на разную внешность и характер. В этой жизни — кто она была, ту он и любил. Он гнался не за мёртвыми, а за живыми. Однако граф решил стать наблюдателем, потому что все шесть девушек не помнили всё целиком, хотя все они что-то видели во сне. Они считали сны иллюзией и ничего не делали, чтобы докопаться до источника. Они сдались и выбрали жить в реальности. Бедному графу пришлось раз за разом принимать разочарование, пока он не встретил седьмую.

Итак, я начала писать в середине ноября. Думала, что закончу к концу месяца, но не смогла из-за работы. Сейчас готовы 12 глав, и я планирую завершить на трёх. Потом потрачу около одной-двух недель на вычитку всей истории. Надеюсь, может быть, в декабре мы увидим финал.

Я всегда думаю о том, что ты сказал в одном из прошлых интервью: «Чем труднее выбранный путь, тем больше ты получаешь». Это действительно очень меня поддерживает.

В общем, я просто хочу поблагодарить тебя за всё, что ты мне даёшь: хорошее настроение, решимость стать лучше и многое другое.

Надеюсь увидеть тебя на пьедестале чемпионата Европы по фигурному катанию.

Пусть цветы расцветают у твоих ног, и Бог знает, как ты хорош!`
    ,text_en: `Dear Evgeny,

It is the first time that I wrote a letter to someone I got known from TV. What new experience!

I just want to tell you that after I watched your programs at CoC, I was deeply touched. I guessed I need to do sth to remember this, so I decided to write a novel about a vampire Earl, who was named after you, Evgeny Semenenko.

Please don’t get misunderstood. The story is not Dracula. Actually, I haven’t seen any movies about the man. Of course, I know some legends of him from Internet, and to some extent, they may bring some effect to my story. But believe in me, it is totally a new story.

Here is the story. In the first life, in a secret sacrifice, after seven days of torture, Katya, the Earl ‘s first love, blooded out and the Earl was turned into a vampire by drinking her blood. In the several next lifes, he tried to find back Katya from her reborn ones. At beginning, he just wanted Katya back, but slowly, after meeting total 6 girls, some of them resembled Katya in appearance, some were not, he changed his mind. He realized the he loved each ones despite their different looking or temper. In this life, who she was, who he loved. He wasn’t chasing the dead, but the living ones. However, the Earl chose to be an observer, because all the 6 girls didn’t recall the whole memories, although they all dreamed sth. They thought the dreams were illusions and didn’t do anything to dig the source. They gave up and chose to live in the reality. The poor Earl had to accept disappointment again and again until he met the 7th.

Well, I started writing in the middle of November. I thought I could finish it at the end the month, but I failed due to my work. By now, 12 chapters were finished, and I planed to end in 3. Then I will spend about 1 or 2 weeks to review the whole story. Hopefully, maybe December, we could see the end.

I always think about what you said in a former interview. “The harder the way you chose is, the more you gain.” It really encourages me a lot.

Any way, I just want to thank you for all the things you bring to me, good mood, determination to be a better women, etc.

Hope see you on the victory stand of the European Figure Skating Championships.

May flowers bloom in your footsteps and God knows how good you are!`
  },

  {
    country: "UA",
    audio: { src: "audio/carol-of-the-bells.mp3", title: "Щедрик", title_en: "Carol of the Bells" },
    city: "Тернополь", city_en: "Ternopil",
    title: "Debes ergo potes",
    title_en: "Debes ergo potes",
    text: `Женя, привет!

Прежде всего, хочу поздравить тебя с наступающим Новым годом! Желаю, чтобы 2027 год стал для тебя по-настоящему счастливым, принёс много радостных моментов, новых возможностей, ярких выступлений и, конечно же, побед!

Знаешь, я довольно давно за тобой наблюдаю, и за это время ты стал для меня гораздо большим, чем просто любимым фигуристом. Ты стал моим главным кумиром и человеком, благодаря которому я сама полюбила фигурное катание ещё сильнее. Наверное, сложно передать словами, насколько сильно меня вдохновляет то, что ты делаешь на льду. Твои программы, выступления, твоя работа и отношение к своему делу — всё это вызывает огромное восхищение.

Иногда даже не задумываешься, какое влияние может оказать человек, которого ты, никогда лично не встречал. Но благодаря тебе у меня появилось ещё больше любви к этому прекрасному виду спорта, ещё больше интереса к соревнованиям и желания следить за фигурным катанием.

Я искренне хочу пожелать тебе никогда не терять веру в себя, даже в самые непростые моменты. Пусть все трудности становятся лишь ступеньками к чему-то большему, пусть здоровье не подводит, а рядом всегда будут люди, которые поддержат и помогут. Желаю тебе кататься с удовольствием, чувствовать уверенность на каждом старте и однажды достичь всего, о чём ты мечтаешь.

И ещё хочу пожелать, чтобы ты как можно чаще слышал аплодисменты, видел счастливые лица болельщиков и понимал, что всё то, что ты делаешь, действительно кому-то очень важно.

Наостанок хочу залишити тобі одну фразу, яка, як я пам’ятаю, тобі подобається: «Debes ergo potes». І нехай вона й надалі нагадує тобі, що ти здатний на набагато більше, ніж іноді здається.

Поздравляю с новым годом из Тернополя!`
    ,text_en: `Zhenya, hello!

First of all, I want to congratulate you on the coming New Year! I wish that 2027 becomes truly happy for you, brings many joyful moments, new opportunities, bright performances and, of course, victories!

You know, I have been following you for quite a long time, and over this time you have become much more to me than just a favourite figure skater. You have become my main idol and the person thanks to whom I myself fell in love with figure skating even more. It is probably hard to put into words how strongly what you do on the ice inspires me. Your programmes, your performances, your work and your attitude to what you do — all of it evokes enormous admiration.

Sometimes you do not even think about what influence a person you have never met in person can have. But thanks to you I have gained even more love for this beautiful sport, even more interest in competitions and a desire to follow figure skating.

I sincerely want to wish you never to lose faith in yourself, even in the hardest moments. May all difficulties become merely steps towards something greater, may your health never fail you, and may there always be people beside you who will support and help. I wish you to skate with pleasure, to feel confident at every start and one day to achieve everything you dream of.

And I also want to wish that you hear applause as often as possible, see the happy faces of fans and understand that everything you do really matters very much to someone.

Finally, I want to leave you one phrase which, as I remember, you like: «Debes ergo potes». And may it keep reminding you that you are capable of far more than it sometimes seems.

Happy New Year from Ternopil!`
  },

  {
    country: "RU",
    audio: { src: "audio/joy-to-the-world.mp3", title: "Радуйся, мир", title_en: "Joy to the World" },
    city: "Пушкин", city_en: "Pushkin",
    author: "Софья", author_en: "Sofia",
    title: "Теперь смотрят всей семьёй",
    title_en: "Now the whole family watches",
    text: `Дорогой Женя!

С наступающими праздниками тебя – Новым годом и Рождеством! Пусть все твои мечты исполняются, рядом всегда будут близкие люди и хорошие друзья, а фигурное катание приносит настоящее удовольствие. Спасибо за те потрясающие эмоции, которые ты даришь своими прокатами. Именно благодаря тебе мужское одиночное после Олимпийских игр 2022 полюбила не только я, но и вся моя семья. Теперь родственники из других городов даже звонят чаще – спрашивают, пойду ли я смотреть соревнования здесь, в Питере) Ты – наша мотивация, гордость и пример для подражания, а твои успехи и вправду делают всех болельщиков счастливее. Очень любим тебя, поддерживаем, невероятно ценим и всегда ждëм на льду!`
    ,text_en: `Dear Zhenya!

Happy coming holidays — New Year and Christmas! May all your dreams come true, may close people and good friends always be beside you, and may figure skating bring you real pleasure. Thank you for the amazing emotions you give with your performances. It is precisely thanks to you that after the 2022 Olympics not only I, but my whole family fell in love with men's singles. Now relatives from other cities even call more often — they ask whether I will go to watch the competitions here, in St Petersburg) You are our motivation, our pride and our example to follow, and your successes truly make all fans happier. We love you very much, we support you, we appreciate you incredibly and we always wait for you on the ice!`
  },

  {
    country: "CN",
    audio: { src: "audio/the-first-noel.mp3", title: "Первое Рождество", title_en: "The First Noel" },
    author: "酵母粉", author_en: "Yeast Powder",
    title: "Я бросила на лёд Hwang Choon",
    title_en: "I threw Hwang Choon onto the ice",
    text: `Дорогой Женя!

Прежде всего, поздравляю тебя с Новым годом! Желаю, чтобы всё складывалось удачно и чтобы у тебя всё было хорошо!

Впервые я узнала о тебе во время зимних Олимпийских игр в Пекине. Тогда ты казался мне ещё совсем юным и неопытным спортсменом. Твои приземления выглядели довольно необычно и даже заставляли меня замирать от волнения! Но, несмотря на то что ты вышел на лёд в качестве запасного участника, тебе удалось показать свой лучший результат!

Позже я постепенно начала следить за твоими выступлениями на соревнованиях в Китае. Я наблюдала, как твоя техника становилась всё более зрелой и стабильной, как ты шаг за шагом рос и в итоге стал чемпионом Китая. За всё это время у меня появилось ощущение, будто я росла вместе с тобой. Сейчас, когда я смотрю на тебя на льду, ты уже производишь впечатление очень уверенного и опытного спортсмена. Теперь я даже не переживаю за твои приземления, хахахаха!

Есть ещё одна очень забавная вещь: когда-то ты выступал под музыку K-pop. Тогда я подумала, что ты очень интересный и живой человек. А потом неожиданно и сама стала поклонницей TXT. Мне кажется, это такое удивительное совпадение! Иногда я даже думаю, что, будь я фигуристкой, я бы тоже, наверное, выбрала K-pop для своей соревновательной программы. Ты сделал то, что мне самой очень хотелось бы сделать! Хаха!

В прошлом месяце у меня наконец появилась возможность приехать в Шэньчжэнь на Гран-при. Для меня это был по-настоящему очень-очень важный день.

Я с детства живу на юге Китая, поэтому зимние виды спорта всегда казались мне чем-то довольно далёким. К тому же фигурное катание — достаточно редкий вид спорта среди людей вокруг меня. Четыре года назад, когда я ещё училась в школе, я совершенно не могла представить, что спустя несколько лет специально приеду на соревнования по фигурному катанию.

Но ты — один из спортсменов, за которыми я слежу дольше всего и которых люблю больше всего. Увидеть тебя снова на международной арене, да ещё и в месте, куда я действительно могу приехать, — такая возможность показалась мне слишком ценной, чтобы её упустить. Поэтому я и приехала!

Это был первый раз в моей жизни, когда я смотрела соревнования по фигурному катанию вживую, и первый раз, когда я увидела спортсмена, которым восхищаюсь уже столько лет, своими глазами. А ещё я впервые приняла участие в акции с бросанием игрушек на лёд! Я бросила туда одного Hwang Choon, хахаха! Даже сейчас, когда я вспоминаю тот день, я чувствую себя очень счастливой. Благодаря тебе я набралась смелости открыть для себя совершенно незнакомый мне мир и получила опыт, о котором раньше даже не могла мечтать.

Огромное тебе спасибо!

В последнее время я переживаю довольно неопределённый период в своей жизни. Я не очень понимаю, что ждёт меня в будущем, и часто не знаю, в каком направлении мне стоит двигаться. Но когда я думаю о том, как тебе удаётся совмещать учёбу и тренировки, постоянно бросать себе вызов на льду и при этом иметь столько ярких и интересных увлечений, я понимаю, что именно к такому образу жизни мне самой хотелось бы стремиться! Учиться на врача — это действительно невероятно круто, я очень тебе завидую! Мне тоже нужно стараться ещё больше!

Надеюсь, в будущем у меня будет ещё много возможностей увидеть твои выступления. Желаю тебе всегда оставаться здоровым, продолжать кататься с удовольствием и находить радость во всём, что ты любишь.

Не знаю, когда мы увидимся в следующий раз, но буду ждать возможности снова встретить тебя на трибунах.

Спасибо тебе за эти особенные воспоминания и за то, что стал для меня одной из небольших причин продолжать открывать для себя мир.

Желаю тебе удачи во всём и всегда быть счастливым!`
    ,text_en: `Dear Zhenya!

First of all, happy New Year! I wish that everything works out well for you and that all is well with you!

I first learned about you during the Winter Olympics in Beijing. Back then you seemed to me still a very young and inexperienced athlete. Your jumps looked rather unusual and even made me hold my breath with worry! But despite the fact that you went out on the ice as a substitute, you managed to show your best result!

Later I gradually began following your performances at competitions in China. I watched your technique become more and more mature and stable, how you grew step by step and eventually became the champion of China. All that time I had a feeling as if I had grown up together with you. Now, when I look at you on the ice, you already give the impression of a very confident and experienced athlete. Now I do not even worry about your jumps, hahahaha!

There is another very funny thing: at some point you performed to K-pop music. Back then I thought that you are a very interesting and lively person. And then unexpectedly I myself became a fan of TXT. It seems to me such an amazing coincidence! Sometimes I even think that if I were a figure skater, I would probably also choose K-pop for my competitive programme. You did what I myself really wanted to do! Haha!

Last month I finally had the opportunity to come to Shenzhen for the Grand Prix. For me it was a truly very, very important day.

I have lived in the south of China since childhood, so winter sports always seemed something quite distant to me. Besides, figure skating is a rather rare sport among the people around me. Four years ago, when I was still at school, I could not at all imagine that a few years later I would come specially to a figure skating competition.

But you are one of the athletes whom I have followed the longest and love the most. To see you again on an international arena, and moreover in a place where I could actually come — such an opportunity seemed to me too valuable to let it go. That is why I came!

It was the first time in my life that I watched a figure skating competition live, and the first time that I saw with my own eyes an athlete whom I have admired for so many years. And it was also the first time I took part in the toy-throwing campaign! I threw one Hwang Choon there, hahaha! Even now, when I remember that day, I feel very happy. Thanks to you I found the courage to open up for myself a completely unfamiliar world and gained an experience I could not even dream of before.

Huge thanks to you!

Lately I have been going through a rather uncertain period in my life. I do not quite understand what awaits me in the future, and I often do not know in which direction I should move. But when I think about how you manage to combine studies and training, constantly challenge yourself on the ice and at the same time have so many bright and interesting hobbies, I understand that this is exactly the kind of life I would like to strive for! Studying to be a doctor is really incredibly cool, I am very envious of you! I also need to try even harder!

I hope that in the future I will have many more opportunities to see your performances. I wish you always to stay healthy, to keep skating with pleasure and to find joy in everything you love.

I do not know when we will see each other next time, but I will wait for the opportunity to meet you in the stands again.

Thank you for these special memories and for becoming one of the small reasons for me to keep opening up the world for myself.

I wish you success in everything and always to be happy!`
  },

  {
    country: "RU",
    audio: { src: "audio/we-wish-you.mp3", title: "Весёлого Рождества", title_en: "We Wish You a Merry Christmas" },
    city: "Москва", city_en: "Moscow",
    author: "Камила", author_en: "Kamila",
    title: "Не клоун и не Дракула",
    title_en: "Not a clown, not Dracula",
    text: `Женя, спасибо тебе огромное за то, что радуешь нас своим катанием!! Каждым своим прокатом ты вселяешь какое-то невероятное количество вдохновения и энергии!! Я восхищаюсь тем, как ты совмещаешь спортивную карьеру с таким сложным обучением в медицинском - ты словно робот, а не человек! Смотря на тебя, у меня появляется столько мотивации для развития в разных направлениях - не описать словами! Уверена, для многих ты - пример для подражания!

То, что ты вытворяешь на льду - ну это просто космос!!! Каждый образ настолько точно передан, что моментами забывается, что это Женя Семененко, а не печальный клоун или кровожадный Граф Дракула! Я считаю, ты всегда в прайме!!!

С НОВЫМ ГОДОМ!!! ☃️❄️⛸️

Желаю кататься столько, сколько ты сам пожелаешь, чтобы травмы всегда обходили тебя стороной, чтобы в каждом дне был повод улыбаться!!! Желаю как можно больше международных стартов! Несмотря на всю ситуацию, ты оставался сильным не только физически, но и духом! Каждый год внутри страны ты только прогрессировал, не давая ни на минуту усомниться в том, кто сильнейший спортсмен нашей сборной! Ты вернулся на международку сильнее, мощнее, грациознее, и я не могу не гордиться тобой! Побед тебе!!! 🙏🏼

И самое главное - пусть у близких тебе людей всё будет замечательно!`
    ,text_en: `Zhenya, huge thanks to you for delighting us with your skating!! With every performance you instil some incredible amount of inspiration and energy!! I admire how you combine a sports career with such difficult medical studies — you are like a robot, not a human! Looking at you, I get so much motivation to develop in different directions — it cannot be described in words! I am sure that for many you are an example to follow!

What you create on the ice — well, that is simply space!!! Every image is conveyed so precisely that at moments one forgets that this is Zhenya Semenenko and not a sad clown or a bloodthirsty Count Dracula! I think you are always at your prime!!!

HAPPY NEW YEAR!!! ☃️❄️⛸️

I wish you to skate as much as you yourself wish, that injuries always pass you by, that every day there is a reason to smile!!! I wish you as many international starts as possible! Despite the whole situation, you remained strong not only physically but also in spirit! Every year within the country you only progressed, not giving anyone a single minute to doubt who is the strongest athlete of our team! You returned to the international stage, and I cannot help but be proud of you! Victories to you!!! 🙏🏼

And the most important thing — may everything be wonderful for the people who are close to you!`
  },

  {
    country: "RU",
    audio: { src: "audio/hark-the-herald.mp3", title: "Славьте все, ангелы", title_en: "Hark! The Herald Angels Sing" },
    city: "Липецк", city_en: "Lipetsk",
    author: "Ангелина", author_en: "Angelina",
    title: "Граф фигурки",
    title_en: "The Count of figure skating",
    text: `Дорогой Женя!

Грядёт Новый год. В преддверии этого прекрасного праздника хочется сказать Тебе огромное спасибо за подаренные эмоции, прекрасные прокаты, за настроение и позитив... 🙏🏻🥹 Пожалуй, так я не волновалась и не переживала ещё никогда. Твоё творчество в прошедшем году было как никогда необычно и уникально. С нетерпением жду демонстрацию ещё неоткрытых программ. 🤩

Буквально через несколько дней стартует чемпионат страны. Пусть прокаты будут кристально чистыми, в нервы - железными. Всё получится! 🖤

С наступающим, граф фигурки. 😻🫂`
    ,text_en: `Dear Zhenya!

New Year is coming. On the eve of this wonderful holiday I want to say a huge thank you to you for the emotions you have given, for the beautiful performances, for the mood and the positivity... 🙏🏼🥹 Perhaps I have never been so worried and anxious before. Your work in the past year was more unusual and unique than ever. I await with impatience the demonstration of programmes that have not been shown yet. 🤩

Literally in a few days the national championship starts. May your performances be crystal clean and your nerves of iron. Everything will work out! 🖤

Happy coming year, Count of Figure Skating. 😻🫂`
  },

  {
    country: "RU",
    audio: { src: "audio/o-come-all-ye-faithful.mp3", title: "Придите, верные", title_en: "O Come All Ye Faithful" },
    city: "Санкт-Петербург", city_en: "Saint Petersburg",
    author: "Лиза", author_en: "Liza",
    title: "Не перегореть и остаться собой",
    title_en: "Don’t burn out, stay yourself",
    text: `Дорогой Евгений!

Спасибо Вам за то, что делаете этот мир лучше, мотивированнее и прекраснее! Смотря на Вас многие меняются в лучшую сторону: Ваш выбор программ мотивирует знакомиться с новыми литературными произведениями, Ваш образ жизни можно считать образцом для подражания! Огромная благодарность Вам и большая просьба не перегореть и всегда оставаться верным себе!`
    ,text_en: `Dear Evgeny!

Thank you for making this world better, more motivating and more beautiful! Looking at you, many people change for the better: your choice of programmes motivates them to get acquainted with new literary works, your way of life can be considered an example to follow! Enormous gratitude to you and a big request — do not burn out and always stay true to yourself!`
  },

  {
    country: "RU",
    audio: { src: "audio/angels-we-have-heard.mp3", title: "Ангелы в вышине", title_en: "Angels We Have Heard on High" },
    title: "Будет только лучше",
    title_en: "It will only get better",
    text: `Евгений, поздравляю Вас с Новым годом! 🎉

Хочу пожелать Вам оставаться таким же сильным и смелым. Человеком, способным преодолевать многое, который также вдохновляет всех своих болельщиков. Спасибо Вам за Ваш труд и усердие! Мы стараемся брать с Вас пример. 😌

Пусть в Новом году все будет радостно, ярко и весело. Пусть появятся новые воспоминания, к которым всегда захочется возвращаться. Воспоминания, которые долгие годы будут дарить Вам улыбку. 🙂

Вы уже так многого добились в этом сезоне, а будет только лучше, ведь Вы все преодолеете! А мы всегда с Вами!

У Вас самые чудесные программы, которые помогают нам насладиться красотой фигурного катания. Благодаря таким спортсменам как Вы, болельщики всегда получают удовольствие от этого искусства на льду!

Бесконечно поддерживаем Вас!
Удачи Вам! 🫶🦭`
    ,text_en: `Evgeny, happy New Year to you! 🎉

I want to wish you to remain as strong and brave as you are. A person capable of overcoming a great deal, who also inspires all of his fans. Thank you for your work and your diligence! We try to follow your example. 😌

May everything in the new year be joyful, bright and merry. May new memories appear, the kind one always wants to return to. Memories that will bring you a smile for many years. 🙂)

You have already achieved so much this season, and it will only get better, because you always get pleasure from this art on the ice!

We support you endlessly!
Good luck to you! 🫶🦭`
  },

  {
    country: "RU",
    audio: { src: "audio/god-rest-ye.mp3", title: "Даруйте радость", title_en: "God Rest Ye Merry Gentlemen" },
    city: "Томск", city_en: "Tomsk",
    author: "Маргарита", author_en: "Margarita",
    title: "Перемены только к лучшему",
    title_en: "Only changes for the better",
    text: `Дорогой Женя! Поздравляю с наступающим Новым годом, и хочу пожелать тебе, может, немного банальных, но таких важных вещей: здоровья, удачи, как можно больше счастливых моментов и перемен только к лучшему.

Ты — невероятно талантливый, сильный человек, пусть все у тебя складывается замечательно, в спорте и других твоих делах. Спасибо большое за твой труд, самоотдачу и невероятную красоту, которую ты даришь зрителям. Ты заслуживаешь самых высоких наград и я надеюсь, что все сложится так, как должно быть.`
    ,text_en: `Dear Zhenya! Happy New Year, and I want to wish you, perhaps, somewhat banal but such important things: health, luck, as many happy moments as possible and changes only for the better.

You are an incredibly talented, strong person, may everything work out wonderfully for you, in sport and in your other affairs. Thank you very much for your work, for your dedication and for the incredible beauty that you give to the audience. You deserve the highest awards and I hope that everything will turn out the way it should.`
  },

  {
    country: "CN",
    audio: { src: "audio/silent-night.mp3", title: "Тихая ночь", title_en: "Silent Night" },
    city: "Чунцин", city_en: "Chongqing",
    author: "shunli", author_en: "shunli",
    title: "Холод, который стал очарованием",
    title_en: "The cold that became charm",
    text: `Дорогой Женя!

В этом году я была очень рада, что благодаря тебе полюбила фигурное катание и начала следить за ним. Раньше, работая реабилитологом у фигуристов, я ощущала только холод этого вида спорта (правда, очень холодно!). В этом году, посмотрев твои соревнования на Cup of China, я сразу влюбилась в уникальное художественное очарование фигурного катания! Я начала искать твои будущие и прошлые соревнования. Мне нравится не только твоё фигурное катание, но я также восхищаюсь тем, что ты, будучи студентом-медиком, умеешь находить баланс при такой тяжёлой учёбе. Ты действительно молодец, потрясающий и замечательный!

Этот год, возможно, был немного неудачным, но давай просто хорошо проживать каждый момент настоящего и чувствовать счастье здесь и сейчас! Я часто тоже очень тревожусь и сожалею, но этого я не могу изменить; единственное, что мы действительно можем контролировать, — это настоящее. Я надеюсь, что мы оба сможем наслаждаться настоящим и проживать каждый день так, как нам нравится!

Женя, я очень надеюсь, что ты сможешь приехать в Китай — неважно, на соревнования или в путешествие, мы будем очень рады тебе (я могу вызваться гидом, хахаха)! Соревнования этого года я смотрела онлайн; постараюсь в следующий раз увидеть тебя вживую!

Скоро Рождество. Желаю тебе здоровья и счастья, чтобы всё, что ты хочешь сделать, постепенно исполнилось. Искренне желаю тебе всего самого хорошего!`
    ,text_en: `Dear Zhenya!

This year I was very glad that thanks to you I fell in love with figure skating and started following it. Before, working as a rehabilitation specialist with figure skaters, I felt only the cold of this sport (really, very cold!). This year, having watched your competitions at the Cup of China, I immediately fell in love with the unique artistic charm of figure skating! I started looking for your future and past competitions. I like not only your figure skating, but I also admire the fact that you, being a medical student, know how to find balance with such difficult studies. You are truly great, amazing and wonderful!

This year may have been a little unsuccessful, but let us simply live every moment of the present well and feel happiness here and now! I often get very anxious and regret things too, but I cannot change that; the only thing we can really control is the present. I hope that both of us will be able to enjoy the present and live every day the way we like!

Zhenya, I very much hope that you will be able to come to China — whether for a competition or as a traveller, we will be very glad to see you (I can be your guide, hahaha!). I watched this year's competitions online; I will try to see you live next time!

Christmas is coming soon. I wish you health and happiness, that everything you want to do gradually comes true. I sincerely wish you all the very best!`
  },

  {
    country: "RU",
    audio: { src: "audio/jingle-bells.mp3", title: "Джингл беллз", title_en: "Jingle Bells" },
    city: "Уфа", city_en: "Ufa",
    author: "Алиса", author_en: "Alisa",
    title: "Желание просто быть и жить дальше",
    title_en: "The wish to simply be, and to keep living",
    media: [
      { src: "media/alisa-1.jpg", caption: "Коллаж от Алисы", caption_en: "Collage by Alisa" }
    ],
    text: `Женя, спасибо тебе за всё, что ты делаешь! Спасибо, что объединяешь вокруг себя такое количество потрясающих людей.

Спасибо, что даришь желание просто быть и жить дальше.`
    ,text_en: `Zhenya, thank you for everything you do! Thank you for bringing together around you such a number of amazing people.

Thank you for giving the desire simply to be and to live on.`
  },

  {
    country: "RU",
    audio: { src: "audio/o-tannenbaum.mp3", title: "О ёлочка", title_en: "O Christmas Tree" },
    city: "Магнитогорск", city_en: "Magnitogorsk",
    author: "Мария", author_en: "Maria",
    title: "Пусть лёд будет добрым",
    title_en: "May the ice be kind",
    text: `Женя, привет! ⛸️🩵

Пишу тебе из заснеженного уральского города. ❄️ Хочу сказать тебе спасибо за твоё упорство. За то, что ты не сдаёшься, борешься и всегда идёшь до конца, несмотря ни на что. Это невероятная сила и профессионализм в каждом твоём движении!!!!! 💪

Твои прокаты — это отдельная магия. Каждый из них запоминается, каждый оставляет след. Спасибо за ту красоту, которую ты даришь на льду. 🤩🤩🤩🤩🤩

Знаешь, иногда один твой прокат может изменить чей-то день. Сделать его светлее, теплее, радостнее. Спасибо за эти эмоции, которые ты даришь, даже не зная об этом ☺️

В Новом году я желаю тебе крепкого здоровья, большого счастья и достижения новых высот. Пусть будет ещё много-много побед и радости от каждого дня. Пусть лёд будет добрым, а сердце — спокойным. Пусть и в этот раз Челябинск (да и в целом Уральский регион) принесёт удачу и незабываемые эмоции и ощущения 🥇😁

С наступающими новогодними праздниками тебя и твоих близких!!!!! 🎄🎅🎉`
    ,text_en: `Zhenya, hello! ⛸️🩵

I am writing to you from a snowy Ural city. ❄️ I want to say thank you for your perseverance. For the fact that you do not give up, you fight and always go through to the end, no matter what. That is incredible strength and professionalism in your every movement!!!!! 💪

Your performances are a separate magic. Each of them is remembered, each leaves a trace. Thank you for the beauty you give on the ice. 🤩🤩🤩🤩🤩

You know, sometimes one of your performances can change someone's day. Make it brighter, warmer, more joyful. Thank you for these emotions that you give, even without knowing about it ☺️

In the new year I wish you strong health, great happiness and reaching new heights. May there be many, many more victories and joy from every day. May the ice be kind and your heart calm. May this time too Chelyabinsk (and the whole Ural region in general) bring you luck and unforgettable emotions and feelings 🥇😁

Happy coming New Year holidays to you and your close ones!!!!! 🎄🎅🎉`
  },

  {
    country: "RU",
    audio: { src: "audio/o-holy-night.mp3", title: "О, святая ночь", title_en: "O Holy Night" },
    city: "Вологда", city_en: "Vologda",
    author: "Настя", author_en: "Nastya",
    title: "Вдох-выдох, всё получится",
    title_en: "Breathe in, breathe out — it will work out",
    text: `Женя, с наступающим новым годом тебя!

Являюсь твоей поклонницей с 2022 года и... каждый раз, когда смотрю твои выступления, испытываю те же эмоции, что и в первый раз. Сколько же сил нужно вкладывать в каждое движение в программе. И ты выкладываешься на все 100%. Это невероятно!

Хочется сказать тебе спасибо. За твои крутые идеи к программам, которые всегда разные, но в каждый образ ты передаёшь идеально! А также за то, что мотивируешь. Когда у меня что-то не получается или вовсе всё валится из рук от усталости, то смотрю на тебя и думаю: «Вдох-выдох, всё получится. Главное — не опустить руки и всё будет хорошо».

С Новым годом! Крепкого здоровья, счастья, успехов и всего-всего самого наилучшего! Пусть все твои мечты сбываются! Всего тебе доброго!

新年快乐！愿一切都好! ✨`
    ,text_en: `Zhenya, happy coming new year to you!

I have been your fan since 2022 and... every time I watch your performances, I feel the same emotions as I did the first time. How much strength one has to put into every movement in a programme. And you give it your all, 100%. That is incredible!

I want to say thank you. For your cool ideas for programmes, which are always different, but in every image you convey... And also for motivating. When something does not work out for me or everything falls apart from tiredness, I look at you and think: «Breathe in, breathe out, everything will work out. The main thing is not to give up and everything will be fine».

Happy New Year! Strong health, happiness, success and all the very best! May all your dreams come true! All the best to you!

新年快乐！愿一切都好！✨`
  },

  {
    country: "RU",
    audio: { src: "audio/deck-the-halls.mp3", title: "Украшайте залы", title_en: "Deck the Halls" },
    city: "Новосибирск", city_en: "Novosibirsk",
    author: "Ольга", author_en: "Olga",
    title: "Улыбка Вам так к лицу",
    title_en: "A smile suits you so well",
    text: `Уважаемый Евгений!

Примите искренние поздравления с Новым годом!

Благодарю Вас за Ваше мастерство и невероятный артистизм на льду. Каждый Ваш образ — это целая история, рассказанная языком движения, и это по-настоящему завораживает. Спасибо, что делитесь своим талантом и дарите зрителям сильные эмоции.

От всей души желаю Вам, чтобы в наступающем году у Вас всегда хватало времени на отдых и восстановление. Пусть здоровье остаётся крепким, а вдохновение — бесконечным. Пусть все цели достигаются, а впереди ждёт только радость от любимого дела.

Всего Вам самого наилучшего! Будьте счастливы! И пусть в Вашей жизни будет много поводов для улыбок, ведь улыбка Вам так к лицу!`
    ,text_en: `Dear Evgeny!

Please accept my sincere congratulations on the New Year!

Thank you for your mastery and your incredible artistry on the ice. Each of your images is a whole story told in the language of movement, and it is truly fascinating. Thank you for sharing your talent and giving the audience strong emotions.

From the bottom of my heart I wish you that in the coming year you always have enough time for rest and recovery. May your health stay strong and your inspiration endless. May all your goals be reached, and may only joy from what you love lie ahead.

All the very best to you! Be happy! And may there be many reasons for smiles in your life, because a smile suits you so well!`
  },

  {
    country: "RU",
    audio: { src: "audio/carol-of-the-bells.mp3", title: "Щедрик", title_en: "Carol of the Bells" },
    city: "Москва", city_en: "Moscow",
    author: "Яся", author_en: "Yasya",
    title: "Мы всей семьёй болеем за тебя",
    title_en: "The whole family is rooting for you",
    text: `Женя, с Новым годом!

Хочется пожелать тебе новых побед, достижения всех поставленных целей как в спорте, так и в учёбе!

Мы всей семьёй болеем за тебя, смотрим все соревнования, в которых ты участвуешь, а однажды мы смогли приехать в Челябинск на финал Гран-при.

Спасибо тебе за те эмоции, которые ты даришь нам каждый раз, выходя на лёд. Мы очень любим тебя, верим в тебя и всегда поддерживаем!

Счастливого Нового года!`
    ,text_en: `Zhenya, happy New Year!

I want to wish you new victories and the achievement of all the goals you have set, both in sport and in your studies!

The whole family is rooting for you, we watch every competition you take part in, and once we were even able to come to Chelyabinsk for the Grand Prix final.

Thank you for the emotions you give us every time you step on the ice. We love you very much, we believe in you and we always support you!

Happy New Year!`
  },

  {
    country: "RU",
    audio: { src: "audio/joy-to-the-world.mp3", title: "Радуйся, мир", title_en: "Joy to the World" },
    title: "Нирвана, Гладиатор, Дракула",
    title_en: "Nirvana, the Gladiator, Dracula",
    text: `Женя, поздравляю с наступающим Новым годом! 🎄🎄🎄

Хочется пожелать в Новом году больше радостных событий, счастливых моментов, и удачи во всём — и в спорте, и в жизни!

Огромное спасибо за то, что ты делаешь на льду, за уникальное чувство музыки и желание донести её видение до зрителей! Это превращает все твои программы в искусство, и программы этого года останутся в памяти болельщиков надолго — и взрывная Нирвана, мужественный Гладиатор, и таинственный Дракула, и героический Монте-Кристо! Хочется пожелать, чтобы не только русские болельщики, но и болельщики во всём мире имели возможность чаще наслаждаться твоими программами!

От себя хочу поблагодарить за то, что вернул любовь к фигурному катанию, интерес к соревнованиям. Долгое время ни за кого не болела, пока не увидела твою короткую программу под «What is it about her» и прекрасную, эмоциональную дорожку в ней. И до сих пор твои программы, твой эмоциональный, душевный вклад в них удивляют! Настолько точно и тонко передана музыка, создан образ — будь то Граф Монте-Кристо или кей-поп, Нирвана или Клоун. Все образы разные, но в программах всегда есть твой авторский взгляд на них. И это очень трогает душу любого болельщика.`
    ,text_en: `Zhenya, congratulations on the coming New Year! 🎄🎄🎄

I want to wish you more joyful events, happy moments and good luck in everything — both in sport and in life!

Huge thanks for what you do on the ice, for your unique feeling for music and for the desire to bring your vision of it to the audience! It turns all your programmes into art, and this year's programmes will stay in the memory of fans for a long time — the explosive Nirvana, the courageous Gladiator, the mysterious Dracula and the heroic Monte Cristo! I want to wish that not only Russian fans, but fans all over the world have the opportunity to enjoy your programmes more often!

Personally, I want to thank you for bringing back the love of figure skating, the interest in competitions. For a long time I did not root for anyone until I saw your short programme to «What is it about her» and the beautiful, emotional step sequence in it. And to this day your programmes, your emotional, heartfelt contribution to them amaze me! The music is conveyed so precisely and subtly, an image is created — be it the Count of Monte Cristo or K-pop, Nirvana or the Clown. All the images are different, but in your programmes there is always your own authorial view of them. And that touches the soul of any fan.`
  },

  {
    country: "RU",
    audio: { src: "audio/the-first-noel.mp3", title: "Первое Рождество", title_en: "The First Noel" },
    city: "Подольск", city_en: "Podolsk",
    author: "Полина", author_en: "Polina",
    title: "Действуй, твори, мечтай!",
    title_en: "Act, create, dream!",
    text: `Дорогой Женя!

Хотелось бы от всей души поздравить тебя и твоих близких с наступающим новым годом 🌟☃️ Крепчайшего здоровья, нескончаемого вдохновения, успехов во всём, что для тебя важно!

Пусть окружают только верные люди, твои люди, которые всегда будут рядом, несмотря ни на что. Смело оставляй всё негативное позади, не отчаивайся, не сомневайся в себе. Это очень важно не только в спорте, но и в жизни! Пусть всё складывается наилучшим образом. Действуй, твори, мечтай! А мы будем тихо верить в тебя и поддерживать 😌🦭

Спасибо за то, что сам того не осознавая, вдохновляешь десятки-сотни людей, и меня в том числе. Спасибо за доказательство того, что невозможное, конечно же, при определённых усилиях, может оказаться возможным 🥹 Ещё раз с наступающим и всего наилучшего ❄️🫶☺️

PS Удачи на Чемпионате России 🍀`
    ,text_en: `Dear Zhenya!

I would like to congratulate you and your close ones from the bottom of my heart on the coming new year 🌟☃️ The strongest health, endless inspiration, success in everything that matters to you!

May you be surrounded only by loyal people, your people, who will always be there no matter what. Boldly leave everything negative behind, do not despair, do not doubt yourself. This is very important not only in sport but also in life! May everything work out in the best possible way. Act, create, dream! And we will quietly believe in you and support you 😌🦭

Thank you for, without even realising it, inspiring dozens and hundreds of people, including me. Thank you for proving that the impossible can, of course with certain effort, turn out to be possible 🥹 Once again, happy coming year and all the very best ❄️🫶☺️

PS Good luck at the Russian Championships 🍀`
  },

  {
    country: "FI",
    audio: { src: "audio/we-wish-you.mp3", title: "Весёлого Рождества", title_en: "We Wish You a Merry Christmas" },
    city: "Лапландия", city_en: "Lapland",
    author: "Санта Клаус", author_en: "Santa Claus",
    title: "Нерпы из Балтийского моря",
    title_en: "Seals from the Baltic Sea",
    media: [
      { src: "media/santa-3.jpg", caption: "Детёныш нерпы в снегу", caption_en: "A seal pup in the snow" },
      { src: "media/santa-2.jpg", caption: "Привет от нерпы", caption_en: "A hello from the seal" },
      { src: "media/santa-1.jpg", caption: "Нерпа на морском берегу", caption_en: "A seal on the seashore" },
      { src: "media/santa-4.jpg", caption: "Три нерпы у воды", caption_en: "Three seals by the water" }
    ],
    text: `Привет, Женя!

Это Санта Клаус из морозной резиденции в Лапландии. Так бывает, что олени могут быть не только у меня в упряжке, но ещё и где-то в других странах.

Дедушке Санте очень жаль, что Финляндия лишила себя такого искусства в твоём лице, в твоих программах. Чтобы как-то загладить этот инцидент, я хотел бы показать тебе своих друзей — нерп из Балтийского моря. Пускай они приносят тебе радость и счастье, и много хороших эмоций.

Надеюсь, что твоё самое заветное желание будет исполнено! Я постараюсь ;)`
    ,text_en: `Hello, Zhenya!

This is Santa Claus from the frosty residence in Lapland. It does happen that reindeer can be not only in my team, but also somewhere in other countries.

Grandfather Santa is very sorry that Finland has deprived itself of such art in your person, in your programmes. To somehow make up for this incident, I would like to show you my friends — the ringed seals from the Baltic Sea. May they bring you joy and happiness, and many good emotions.

I hope that your most cherished wish will be fulfilled! I will do my best ;)`
  }

];

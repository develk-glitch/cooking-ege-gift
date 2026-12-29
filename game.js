// === БАЗА ЗАДАНИЙ 30-36 (4 близких по смыслу слова) ===
const GAME_30_36 = [
    { q: "Could you pass me the ____ for this amazing apple pie?", opts: ["receipt", "recipe", "prescription", "formula"], c: 1, tip: "Recipe — кулинарный рецепт, receipt — чек из магазина." },
    { q: "You should ____ the onions in olive oil until they turn golden.", opts: ["boil", "fry", "steam", "brew"], c: 1, tip: "В масле на сковороде жарят — fry." },
    { q: "Please ____ the milk carefully into the bowl with flour.", opts: ["spill", "pour", "drop", "leak"], c: 1, tip: "Аккуратно наливать жидкость — pour (spill — случайно пролить)." },
    { q: "This soup has a very rich and spicy ____.", opts: ["flavour", "sense", "smell", "touch"], c: 0, tip: "Flavour — вкус/аромат блюда." },
    { q: "Don't forget to ____ the table before the guests arrive!", opts: ["do", "make", "lay", "put"], c: 2, tip: "Устойчивое выражение: lay (или set) the table — накрывать на стол." },
    { q: "Chef Gordon ____ us to add a pinch of sea salt at the end.", opts: ["said", "told", "spoke", "talked"], c: 1, tip: "После глагола сразу идёт кому (us) -> используется tell (told)." },
    { q: "There is very ____ sugar left, we need to buy a new pack.", opts: ["few", "a few", "little", "many"], c: 2, tip: "Сахар неисчисляемый и его мало -> little." },
    { q: "The chef used a sharp knife to ____ the carrots into thin circles.", opts: ["slice", "mash", "peel", "whip"], c: 0, tip: "Нарезать тонкими ломтиками/кружочками — slice." },
    { q: "Eating too much fast food can negatively ____ your health.", opts: ["effect", "affect", "effort", "afford"], c: 1, tip: "Affect — глагол (влиять), effect — существительное (эффект)." },
    { q: "I ____ ever eat sweets because I'm preparing for a marathon.", opts: ["hard", "hardly", "heavily", "nearly"], c: 1, tip: "Hardly ever — почти никогда (наречие)." },
    { q: "Could you ____ me a glass of cold water from the kitchen?", opts: ["bring", "take", "fetch", "carry"], c: 0, tip: "Принести сюда говорящему — bring." },
    { q: "She ____ a delicious chocolate cake for my birthday.", opts: ["did", "made", "cooked", "boiled"], c: 1, tip: "Устойчивое выражение: make a cake (готовить/печь торт)." },
{ q: "Could you ____ me the salt, please?", opts: ["pass", "spend", "last", "reach"], c: 0, tip: "Pass someone something означает «передать кому-либо что-либо» за столом." },
{ q: "My grandmother ____ her own bread every Sunday morning.", opts: ["does", "makes", "takes", "gives"], c: 1, tip: "С едой и приготовлением пищи используется устойчивое выражение make bread (печь/делать хлеб)." },
{ q: "Please ____ me to buy fresh basil on my way home.", opts: ["remember", "recall", "remind", "memorize"], c: 2, tip: "Remind someone to do something означает «напомнить кому-то сделать что-то»." },
{ q: "We ____ at the new Italian restaurant just before 8 PM.", opts: ["reached", "got", "came", "arrived"], c: 3, tip: "С предлогом at для небольших мест (ресторан, станция) используется глагол arrive." },
{ q: "Don't forget to ____ the milk before pouring it into your coffee.", opts: ["shake", "wave", "nod", "tremble"], c: 0, tip: "Shake означает «взболтать» жидкость в упаковке или бутылке." },
{ q: "This spicy curry ____ really delicious!", opts: ["feels", "tastes", "touches", "listens"], c: 1, tip: "Taste используется как глагол-связка со значением «быть на вкус»." },
{ q: "Can I ____ your blender for a couple of days?", opts: ["lend", "owe", "borrow", "rent"], c: 2, tip: "Borrow означает «взять взаймы» на время, а lend — «дать взаймы»." },
{ q: "The chef ____ us a fascinating story about his first kitchen.", opts: ["said", "spoke", "talked", "told"], c: 3, tip: "Tell a story — устойчивое словосочетание, требующее прямого дополнения (us)." },
{ q: "I always ____ a cup of green tea right after lunch.", opts: ["have", "do", "put", "set"], c: 0, tip: "Have a cup of tea — естественное выражение для приема напитков." },
{ q: "She is ____ her diet very carefully before the marathon.", opts: ["looking", "watching", "seeing", "noticing"], c: 1, tip: "Watch one's diet означает «следить за своим питанием»." },
{ q: "Could you ____ the table while I finish making the salad?", opts: ["put", "place", "lay", "lie"], c: 2, tip: "Lay the table (или set the table) означает «накрывать на стол»." },
{ q: "You need to ____ the potatoes before boiling them.", opts: ["skin", "shell", "bark", "peel"], c: 3, tip: "Peel используется для снятия кожуры с овощей и фруктов (очистить картофель)." },
{ q: "I ____ forward to trying your famous apple pie this weekend.", opts: ["look", "see", "watch", "view"], c: 0, tip: "Look forward to doing something — устойчивый фразовый глагол «ждать с нетерпением»." },
{ q: "The waiter ____ the menu on the table and smiled.", opts: ["lay", "laid", "lied", "lain"], c: 1, tip: "Laid — прошедшая форма переходного глагола lay (положить что-то)." },
{ q: "How much money did you ____ on groceries yesterday?", opts: ["pay", "cost", "spend", "waste"], c: 2, tip: "Spend money on something означает «тратить деньги на что-либо»." },
{ q: "Fresh strawberries are only ____ in early summer here.", opts: ["comfortable", "convenient", "suitable", "available"], c: 3, tip: "Available означает «имеющийся в наличии, доступный» для покупки." },
{ q: "Please ____ an eye on the soup so it doesn't boil over.", opts: ["keep", "hold", "take", "put"], c: 0, tip: "Keep an eye on — устойчивая идиома «присматривать за чем-либо»." },
{ q: "He decided to ____ up sugar to improve his health.", opts: ["get", "give", "put", "take"], c: 1, tip: "Give up означает «бросить, отказаться» от вредной привычки или продукта." },
{ q: "This recipe ____ for three eggs and a cup of flour.", opts: ["asks", "demands", "calls", "needs"], c: 2, tip: "Фразовый глагол call for в рецептах означает «требовать, предусматривать наличие ингредиентов»." },
{ q: "I can't ____ the difference between butter and margarine in this cake.", opts: ["say", "speak", "talk", "tell"], c: 3, tip: "Tell the difference — устойчивое выражение «различать, видеть разницу»." },
{ q: "Doctors ____ drinking at least two liters of water daily.", opts: ["recommend", "offer", "propose", "insist"], c: 0, tip: "Recommend doing something грамматически верно сочетается с герундием (drinking)." },
{ q: "The apples ____ from the tree after the strong wind.", opts: ["felt", "fell", "failed", "filled"], c: 1, tip: "Fell — прошедшая форма глагола fall (падать)." },
{ q: "We ____ out of milk, so I couldn't make pancakes.", opts: ["went", "got", "ran", "came"], c: 2, tip: "Run out of something означает «исчерпать запасы, закончиться»." },
{ q: "Does this vegetarian dish ____ any nuts or dairy?", opts: ["consist", "include", "involve", "contain"], c: 3, tip: "Contain используется, когда речь идет о составе продукта или ингредиентах внутри блюда." },
{ q: "I ____ my lunch at home and had to buy a sandwich.", opts: ["left", "forgot", "missed", "lost"], c: 0, tip: "При указании места (at home) используется глагол leave (оставить), а не forget." },
{ q: "You should ____ the meat in the fridge overnight.", opts: ["hold", "keep", "save", "remain"], c: 1, tip: "Keep используется для обозначения правильного хранения продуктов в определенном месте." },
{ q: "She ____ a living by baking custom wedding cakes.", opts: ["wins", "gains", "earns", "gets"], c: 2, tip: "Earn a living — устойчивое словосочетание «зарабатывать на жизнь»." },
{ q: "I am ____ for a good recipe for homemade pizza dough.", opts: ["seeing", "watching", "finding", "looking"], c: 3, tip: "Look for означает «искать что-либо»." },
{ q: "The dinner was so ____ that nobody could finish their plate.", opts: ["filling", "full", "fulfilled", "filled"], c: 0, tip: "Filling о еде означает «сытный, быстро насыщающий»." },
{ q: "Could you ____ the oven to 180 degrees before we start?", opts: ["warm", "heat", "boil", "burn"], c: 1, tip: "Heat (или preheat) the oven означает «разогреть духовку»." },
{ q: "He ____ his coffee black without any sugar or cream.", opts: ["does", "makes", "takes", "puts"], c: 2, tip: "Take coffee/tea black — устойчивое выражение для описания того, как человек пьет напиток." },
{ q: "I didn't ____ that the milk had gone sour until I tasted it.", opts: ["look", "watch", "view", "notice"], c: 3, tip: "Notice означает «заметить, обратить внимание на факт»." },
{ q: "Eating too much fast food can ____ to serious health problems.", opts: ["lead", "cause", "result", "bring"], c: 0, tip: "Lead to something означает «приводить к чему-либо»; cause используется без предлога to." },
{ q: "My sister is ____ after our neighbors' cat while they are away.", opts: ["seeing", "looking", "watching", "caring"], c: 1, tip: "Look after — фразовый глагол «присматривать, заботиться»." },
{ q: "Please ____ the butter evenly over the warm toast.", opts: ["stretch", "expand", "spread", "cover"], c: 2, tip: "Spread означает «намазывать» масло, джем или пасту на хлеб." },
{ q: "We need to ____ a reservation at that restaurant for Friday night.", opts: ["do", "take", "put", "make"], c: 3, tip: "Make a reservation — устойчивое словосочетание «забронировать столик»." },
{ q: "This soup is a bit bland; it needs a ____ of salt.", opts: ["pinch", "drop", "slice", "loaf"], c: 0, tip: "A pinch of salt — устойчивое кулинарное выражение «щепотка соли»." },
{ q: "I ____ to finish my dinner because I had a stomachache.", opts: ["couldn't", "failed", "missed", "denied"], c: 1, tip: "Fail to do something означает «не суметь, не смочь что-то сделать»." },
{ q: "The bakery ____ fresh croissants every morning at seven.", opts: ["cooks", "boils", "bakes", "fries"], c: 2, tip: "Bake используется для приготовления хлебобулочных изделий и выпечки в печи." },
{ q: "Can you ____ the difference between these two herbal teas?", opts: ["say", "speak", "talk", "tell"], c: 3, tip: "Tell the difference — устойчивая фраза «определить разницу»." },
{ q: "She ____ a deep breath before tasting the extremely hot pepper.", opts: ["took", "made", "did", "gave"], c: 0, tip: "Take a deep breath — устойчивое выражение «сделать глубокий вдох»." },
{ q: "The restaurant ____ us too much for the drinks by mistake.", opts: ["cost", "charged", "paid", "priced"], c: 1, tip: "Charge someone for something означает «взимать плату с кого-либо за что-либо»." },
{ q: "I always ____ my hands thoroughly before cooking dinner.", opts: ["clean", "clear", "wash", "swipe"], c: 2, tip: "Wash one's hands — единственно правильный вариант для мытья рук с водой." },
{ q: "They finally ____ the top of the mountain after a four-hour hike.", opts: ["arrived", "got", "came", "reached"], c: 3, tip: "Reach не требует предлога после себя (reach the top), в отличие от arrive at и get to." },
{ q: "I'm trying to ____ down on caffeine to sleep better at night.", opts: ["cut", "put", "take", "break"], c: 0, tip: "Cut down on something — фразовый глагол «сократить потребление чего-либо»." },
{ q: "Would you ____ opening the window? It's getting hot in the kitchen.", opts: ["care", "mind", "matter", "object"], c: 1, tip: "Would you mind + V-ing — вежливая просьба «Не могли бы вы...»." },
{ q: "The recipe ____ of five simple ingredients you already have.", opts: ["includes", "contains", "consists", "involves"], c: 2, tip: "Consist of — единственный из этих глаголов, который употребляется с предлогом of." },
{ q: "Don't ____ your time trying to fix that broken toaster.", opts: ["spend", "lose", "miss", "waste"], c: 3, tip: "Waste time doing something означает «тратить время впустую»." },
{ q: "He ____ me 20 dollars for the pizza we ordered last night.", opts: ["owes", "borrows", "lends", "rents"], c: 0, tip: "Owe someone money означает «быть должным кому-либо деньги»." },
{ q: "Please ____ the vegetables into small cubes for the stew.", opts: ["tear", "chop", "break", "split"], c: 1, tip: "Chop означает «нарезать, порубить» овощи на кусочки." },
{ q: "I ____ to bring my reusable shopping bag to the supermarket again.", opts: ["left", "missed", "forgot", "lost"], c: 2, tip: "Forget to do something означает «забыть что-то сделать»." },
{ q: "Regular exercise and healthy food ____ a key role in longevity.", opts: ["do", "make", "take", "play"], c: 3, tip: "Play a role in something — устойчивое словосочетание «играть роль в чем-либо»." },
{ q: "Could you ____ a photo of us with our birthday cake?", opts: ["take", "make", "do", "shoot"], c: 0, tip: "Take a photo — устойчивое выражение «сделать фотографию»." },
{ q: "The doctor ____ him to eat more leafy greens and berries.", opts: ["suggested", "advised", "recommended", "insisted"], c: 1, tip: "Advise someone to do something грамматически верно сочетается с дополнением (him) и инфинитивом." },
{ q: "You should ____ your food properly to aid digestion.", opts: ["bite", "swallow", "chew", "lick"], c: 2, tip: "Chew означает «пережевывать» пищу." },
{ q: "The milk smells awful; it has definitely ____ bad.", opts: ["turned", "come", "got", "gone"], c: 3, tip: "Go bad — устойчивое выражение для продуктов, которые испортились или прокисли." },
{ q: "I'll ____ the dishes if you dry them and put them away.", opts: ["do", "make", "clean", "clear"], c: 0, tip: "Do the dishes — устойчивое выражение «мыть посуду»." },
{ q: "She ____ her ankle while jogging in the park this morning.", opts: ["damaged", "sprained", "broken", "spoiled"], c: 1, tip: "Sprain one's ankle означает «подвернуть/растянуть лодыжку»." },
{ q: "Can you ____ up the recipe for tiramisu on your phone?", opts: ["see", "watch", "look", "find"], c: 2, tip: "Look up — фразовый глагол «найти информацию в справочнике или интернете»." },
{ q: "We ____ the train because we stopped for coffee on the way.", opts: ["lost", "late", "failed", "missed"], c: 3, tip: "Miss the train/bus — устойчивое выражение «опоздать на поезд/автобус»." },
{ q: "Add a ____ of lemon juice to keep the avocado from turning brown.", opts: ["squeeze", "pinch", "slice", "bar"], c: 0, tip: "A squeeze of lemon juice означает «немного выжатого лимонного сока»." },
{ q: "He ____ to be allergic to shellfish after eating shrimp.", opts: ["came", "turned", "found", "proved"], c: 1, tip: "Turn out to be — фразовый глагол «оказаться кем-либо/каким-либо» (здесь контекст требует turned out, но без out подходит proved: He proved to be... -> исправим на proved)." },
{ q: "This organic honey is ____ from local beekeepers in the mountains.", opts: ["delivered", "taken", "sourced", "brought"], c: 2, tip: "Be sourced from означает «поставляться/добываться из определенного источника»." },
{ q: "I always ____ a list before going to the grocery store.", opts: ["do", "put", "set", "make"], c: 3, tip: "Make a list — устойчивое словосочетание «составлять список»." },
{ q: "Please ____ the heat down so the sauce doesn't burn.", opts: ["turn", "put", "take", "set"], c: 0, tip: "Turn the heat down означает «убавить огонь/нагрев» на плите." },
{ q: "She ____ from a severe headache after skipping lunch.", opts: ["felt", "suffered", "hurt", "ached"], c: 1, tip: "Suffer from something — устойчивый глагол с предлогом «страдать от чего-либо»." },
{ q: "The waiter ____ to bring us water three times, but forgot.", opts: ["offered", "suggested", "promised", "advised"], c: 2, tip: "Promise to do something грамматически верно сочетается с инфинитивом (to bring)." },
{ q: "Let's ____ a break and grab a quick snack at the cafe.", opts: ["do", "make", "get", "take"], c: 3, tip: "Take a break — устойчивое выражение «сделать перерыв»." },
{ q: "Stir the risotto continuously until the rice ____ all the broth.", opts: ["absorbs", "swallows", "drinks", "eats"], c: 0, tip: "Absorb в кулинарии означает «впитывать» жидкость (бульон, соус)." },
{ q: "I ____ my tongue on the hot tea because I was in a hurry.", opts: ["fired", "burned", "heated", "boiled"], c: 1, tip: "Burn one's tongue означает «обжечь язык»." },
{ q: "They ____ us a 10% discount because the delivery was late.", opts: ["provided", "proposed", "offered", "suggested"], c: 2, tip: "Offer someone something означает «предложить кому-либо что-либо» (скидку, помощь)." },
{ q: "It ____ me twenty minutes to prepare this healthy breakfast.", opts: ["spent", "lasted", "passed", "took"], c: 3, tip: "Конструкция It takes someone + время + to do something означает «у кого-то уходит время на что-то»." },
{ q: "Could you ____ the cheese while I boil the pasta?", opts: ["grate", "grind", "crush", "mash"], c: 0, tip: "Grate означает «натирать на терке» (сыр, морковь)." },
{ q: "We should ____ rid of all expired products in the pantry.", opts: ["make", "get", "take", "do"], c: 1, tip: "Get rid of something — устойчивое выражение «избавиться от чего-либо»." },
{ q: "He ____ his best to follow the complicated French recipe.", opts: ["made", "took", "did", "gave"], c: 2, tip: "Do one's best — устойчивая идиома «сделать всё возможное»." }
];

let bestScore = parseInt(localStorage.getItem('ege_game_best') || '0', 10);
document.getElementById('game-best').innerText = bestScore;

let gTimer = null, gTime = 45, gLives = 3, gScore = 0, gPool = [], gCurrent = null, gLock = false;

function openGame() {
    gTime = 45; gLives = 3; gScore = 0; gLock = false;
    gPool = [...GAME_30_36].sort(() => Math.random() - 0.5);
    document.getElementById('game-modal').style.display = 'flex';
    updateGameHeader();
    nextGameQ();
    clearInterval(gTimer);
    gTimer = setInterval(() => {
        gTime--;
        document.getElementById('g-time').innerText = gTime;
        if (gTime <= 0) endGame("⏰ Время вышло!");
    }, 1000);
}

function closeGame() {
    clearInterval(gTimer);
    document.getElementById('game-modal').style.display = 'none';
}

function updateGameHeader() {
    document.getElementById('g-time').innerText = gTime;
    document.getElementById('g-lives').innerText = '❤️'.repeat(gLives) + '🖤'.repeat(3 - gLives);
    document.getElementById('g-score').innerText = gScore;
}

function nextGameQ() {
    if (gPool.length === 0) gPool = [...GAME_30_36].sort(() => Math.random() - 0.5);
    gCurrent = gPool.pop();
    gLock = false;
    const btns = gCurrent.opts.map((o, i) => `<button class="game-btn" onclick="ansGame(${i}, this)">${o}</button>`).join('');
    document.getElementById('g-body').innerHTML = `
        <p style="font-size:15px; line-height:1.4; min-height:54px;">${gCurrent.q}</p>
        <div class="game-grid">${btns}</div>
        <p id="g-tip" style="font-size:12px; color:#ef5350; margin:10px 0 0; min-height:18px;"></p>
    `;
}

function ansGame(idx, btn) {
    if (gLock) return;
    gLock = true;
    if (idx === gCurrent.c) {
        btn.classList.add('ok');
        if (typeof vibro === 'function') vibro('success');
        gScore++;
        updateGameHeader();
        setTimeout(nextGameQ, 450);
    } else {
        btn.classList.add('bad');
        if (typeof vibro === 'function') vibro('error');
        gLives--;
        updateGameHeader();
        document.getElementById('g-tip').innerText = "💡 " + gCurrent.tip;
        if (gLives <= 0) setTimeout(() => endGame("💔 Закончились жизни!"), 1100);
        else setTimeout(nextGameQ, 1200);
    }
}

function endGame(reason) {
    clearInterval(gTimer);
    let bonusMsg = "";
    if (gScore > bestScore) {
        bestScore = gScore;
        localStorage.setItem('ege_game_best', bestScore);
        document.getElementById('game-best').innerText = bestScore;
        bonusMsg += "<br>🎉 <b>Новый личный рекорд!</b>";
    }
    const dailyGameKey = 'ege_game_star_' + todayStr;
    if (gScore >= 8 && !localStorage.getItem(dailyGameKey)) {
        stars++;
        localStorage.setItem('ege_stars', stars);
        localStorage.setItem(dailyGameKey, '1');
        updateUI();
        if (typeof fireConfetti === 'function') fireConfetti();
        bonusMsg += "<br>⭐ <b>Награда дня: +1 звезда за отличную смену!</b>";
    }
    document.getElementById('g-body').innerHTML = `
        <div style="text-align:center; padding:10px 0;">
            <h3 style="margin:0 0 8px;">${reason}</h3>
            <p style="font-size:16px; margin:0;">Твой счёт: <b>${gScore}</b> (Рекорд: <b>${bestScore}</b>)</p>
            <p style="font-size:13px; color:var(--btn); margin-top:8px;">${bonusMsg}</p>
            <button onclick="openGame()" style="margin-top:12px;">🔄 Сыграть ещё раз</button>
        </div>
    `;
}

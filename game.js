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
    { q: "She ____ a delicious chocolate cake for my birthday.", opts: ["did", "made", "cooked", "boiled"], c: 1, tip: "Устойчивое выражение: make a cake (готовить/печь торт)." }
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

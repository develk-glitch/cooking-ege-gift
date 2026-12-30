const DEV_PIN = "1234";
const ACCESS_CODE = "18102025"; // <-- ВПИШИТЕ СЮДА ВАШ СЕКРЕТНЫЙ КОД

if (localStorage.getItem('ege_unlocked') === '1') {
    document.getElementById('lock-screen').style.display = 'none';
}

function checkAccess() {
    const val = document.getElementById('access-input').value.trim().toLowerCase();
    if (val === ACCESS_CODE.toLowerCase()) {
        localStorage.setItem('ege_unlocked', '1');
        document.getElementById('lock-screen').style.display = 'none';
    } else {
        alert("❌ Неверный код! Доступ на кухню закрыт.");
    }
}

if (window.Telegram && window.Telegram.WebApp) window.Telegram.WebApp.expand();
function vibro(type) {
    if (window.Telegram && window.Telegram.WebApp && window.Telegram.WebApp.HapticFeedback) {
        window.Telegram.WebApp.HapticFeedback.notificationOccurred(type); // 'success' или 'error'
    }
}

function fireConfetti() {
    const emojis = ['🎉', '⭐', '🔥', '👨‍🍳', '✨', '🏆'];
    for (let i = 0; i < 28; i++) {
        const el = document.createElement('div');
        el.className = 'confetti';
        el.innerText = emojis[Math.floor(Math.random() * emojis.length)];
        el.style.left = Math.random() * 95 + 'vw';
        el.style.animationDelay = (Math.random() * 0.6) + 's';
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 3000);
    }
}


let userName = localStorage.getItem('ege_user_name') || '';
let userBday = localStorage.getItem('ege_user_bday') || '';

if (!localStorage.getItem('ege_welcomed')) {
    document.getElementById('welcome-modal').style.display = 'flex';
}

function saveWelcome() {
    const nameInput = document.getElementById('reg-name').value.trim();
    const bdayInput = document.getElementById('reg-bday').value;
    if (nameInput) {
        userName = nameInput;
        localStorage.setItem('ege_user_name', userName);
    }
    if (bdayInput) {
        userBday = bdayInput;
        localStorage.setItem('ege_user_bday', userBday);
    }
    localStorage.setItem('ege_welcomed', '1');
    document.getElementById('welcome-modal').style.display = 'none';
    checkBirthday();
}


function chefSay(emoji, text) {
    document.getElementById('chef-ava').innerText = emoji;
    document.getElementById('chef-msg').innerText = text;
}

const goodPhrases = [
    "Brilliant! Это блюдо заслуживает 100 баллов на ЕГЭ!",
    "Delicious! Идеальная подача и ни одной ошибки!",
    "Spot on! Ты справляешься быстрее, чем закипает вода для пасты!"
];

let dayOffset = parseInt(localStorage.getItem('ege_day_offset') || '0', 10);
function getSimDate(offsetDays = 0) {
    const d = new Date(); d.setDate(d.getDate() + dayOffset + offsetDays);
    return d.toLocaleDateString('en-CA');
}

const todayStr = getSimDate(0);
const yestStr = getSimDate(-1);

let stars = parseInt(localStorage.getItem('ege_stars') || '0', 10);
let streak = parseInt(localStorage.getItem('ege_streak') || '0', 10);
let freezes = parseInt(localStorage.getItem('ege_freezes') || '0', 10);
let hasGold = localStorage.getItem('ege_has_gold') === '1';
let lastDate = localStorage.getItem('ege_last_date') || '';
let solvedIds = JSON.parse(localStorage.getItem('ege_solved_ids') || '[]');
let favIds = JSON.parse(localStorage.getItem('ege_fav_ids') || '[]');
let todayIds = JSON.parse(localStorage.getItem('ege_today_ids_' + todayStr) || 'null');
let todayDone = JSON.parse(localStorage.getItem('ege_today_done_' + todayStr) || '[]');

function toUtcDays(ymd) {
    const [y, m, d] = ymd.split('-').map(Number);
    return Math.floor(Date.UTC(y, m - 1, d) / 86400000);
}

if (lastDate && lastDate !== todayStr) {
    const diffDays = toUtcDays(todayStr) - toUtcDays(lastDate);
    const missedDays = diffDays - 1; // Сколько полных дней пропущено

    if (missedDays > 0) {
        if (freezes >= missedDays) {
            freezes -= missedDays;
            localStorage.setItem('ege_freezes', freezes);
            let hist = JSON.parse(localStorage.getItem('ege_history') || '[]');
            for (let m = missedDays; m >= 1; m--) {
                const missedStr = getSimDate(-m);
                hist.push({ date: missedStr.slice(5), time: '❄️', mins: 720, frozen: true });
            }
            if (hist.length > 7) hist = hist.slice(-7);
            localStorage.setItem('ege_history', JSON.stringify(hist));
            lastDate = yestStr;
            localStorage.setItem('ege_last_date', lastDate);
            chefSay("❄️", `Заморозка спасла твой ударный режим (списано ❄️: ${missedDays})!`);
        } else {
            streak = 0;
            lastDate = '';
            localStorage.setItem('ege_streak', 0);
            localStorage.setItem('ege_last_date', '');
            chefSay("😱", "Oh no! День пропущен без заморозки — ударный режим сгорел до 0!");
        }
    }
}


function getFreshTasks(count, excludeIds = []) {
    const categories = ['Английский', 'Общество', 'Русский'];
    let picked = [];
    const shuffledCats = [...categories].sort(() => Math.random() - 0.5);

    for (let i = 0; i < count; i++) {
        const cat = shuffledCats[i % shuffledCats.length];
        let catPool = TASKS_DB.filter(t => 
            t.tag.includes(cat) && 
            !solvedIds.includes(t.id) && 
            !excludeIds.includes(t.id) && 
            !picked.includes(t.id)
        );

        // Если по этому предмету вопросы закончились — начинаем новый круг только для него
        if (catPool.length === 0) {
            const catAllIds = TASKS_DB.filter(t => t.tag.includes(cat)).map(t => t.id);
            solvedIds = solvedIds.filter(id => !catAllIds.includes(id));
            localStorage.setItem('ege_solved_ids', JSON.stringify(solvedIds));
            catPool = TASKS_DB.filter(t => 
                t.tag.includes(cat) && 
                !excludeIds.includes(t.id) && 
                !picked.includes(t.id)
            );
        }

        if (catPool.length > 0) {
            const randomTask = catPool[Math.floor(Math.random() * catPool.length)];
            picked.push(randomTask.id);
        }
    }
    // С шансом 20% заменяем одну карточку на редкую секретную по физике
    if (Math.random() < 0.10 ) {
        let secPool = TASKS_DB.filter(t => t.secret && !solvedIds.includes(t.id) && !excludeIds.includes(t.id));
        if (secPool.length > 0 && picked.length > 0) {
            const randSec = secPool[Math.floor(Math.random() * secPool.length)];
            picked[Math.floor(Math.random() * picked.length)] = randSec.id;
        }
    }

    return picked;
}
if (!todayIds || todayIds.length === 0) {
    todayIds = getFreshTasks(DAILY_LIMIT);
    localStorage.setItem('ege_today_ids_' + todayStr, JSON.stringify(todayIds));
}

function updateUI() {
    document.getElementById('stars-cnt').innerText = stars;
    document.getElementById('streak-cnt').innerText = streak;
    document.getElementById('freeze-cnt').innerText = freezes;
    document.getElementById('done-cnt').innerText = todayDone.length;
    document.getElementById('lim-cnt').innerText = todayIds.length;
    document.getElementById('p-fill').style.width = (todayDone.length / todayIds.length * 100) + '%';
    document.getElementById('dev-date').innerText = todayStr + (dayOffset ? ` (+${dayOffset} дн.)` : '');
    if (hasGold) {
        document.getElementById('btn-gold').style.display = 'flex';
        document.querySelector('.chef-name').innerText = "Шеф Кирик ⭐⭐⭐ (Мишлен)";
    }
}

function toggleFav(id) {
    if (favIds.includes(id)) favIds = favIds.filter(f => f !== id); else favIds.push(id);
    localStorage.setItem('ege_fav_ids', JSON.stringify(favIds));
    drawToday(); drawFavs();
}

function markDone(id) {
    if (!todayDone.includes(id)) {
        todayDone.push(id); localStorage.setItem('ege_today_done_' + todayStr, JSON.stringify(todayDone));
        if (!solvedIds.includes(id)) { solvedIds.push(id); localStorage.setItem('ege_solved_ids', JSON.stringify(solvedIds)); }
                const taskObj = TASKS_DB.find(t => t.id === id);
        const reward = (taskObj && taskObj.secret) ? 2 : 1;
        stars += reward; localStorage.setItem('ege_stars', stars);

        chefSay("🤩", goodPhrases[Math.floor(Math.random() * goodPhrases.length)]);
        if (todayDone.length >= todayIds.length && lastDate !== todayStr) {
            streak++; lastDate = todayStr;
            localStorage.setItem('ege_streak', streak); localStorage.setItem('ege_last_date', todayStr);
            const now = new Date();
            const timeStr = now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
            const mins = now.getHours() * 60 + now.getMinutes();
            let hist = JSON.parse(localStorage.getItem('ege_history') || '[]');
            hist.push({ date: todayStr.slice(5), time: timeStr, mins: mins, frozen: false });
            if (hist.length > 7) hist = hist.slice(-7);
            localStorage.setItem('ege_history', JSON.stringify(hist));
            chefSay("🔥", "Смена окончена! Ударный режим продлен — загляни в Магазин!");
            fireConfetti();
        }
               updateUI(); drawShop(); drawAchievements();
    }
}

function renderTaskCard(id, prefix, isSolvedMode) {
    const item = TASKS_DB.find(t => t.id === id);
    if (!item) return '';
    const heart = favIds.includes(id) ? '❤️' : '🤍';
    const top = `<div class="card-top"><span class="tag" style="margin:0;">${item.tag}</span><span class="fav-btn" onclick="toggleFav(${id})">${heart}</span></div>`;
    const ansText = item.type === 'eng' ? item.a : item.opts[item.c];
    const cardClass = item.secret ? 'card secret' : 'card';
    const starBadge = item.secret ? '+2 ⭐ (Бонус за физику!)' : '+1 ⭐';

    if (item.type === 'eng') {
        return `<div class="${cardClass}">${top}<p>${item.q}</p><input id="${prefix}-in-${id}" placeholder="Ваш ответ..." value="${isSolvedMode ? item.a : ''}"><button onclick="chkEng(${id}, '${prefix}')">Проверить</button><div id="${prefix}-ex-${id}" class="exp" style="display:${isSolvedMode ? 'block' : 'none'}"><b>${starBadge} • Ответ: ${ansText}</b><br>${item.e}</div></div>`;
    } else {
        const btns = item.opts.map((o, oi) => `<button class="opt ${isSolvedMode && oi === item.c ? 'correct' : ''}" onclick="chkSoc(${id},${oi},this,'${prefix}')">${o}</button>`).join('');
        return `<div class="${cardClass}">${top}<p>${item.q}</p>${btns}<div id="${prefix}-ex-${id}" class="exp" style="display:${isSolvedMode ? 'block' : 'none'}"><b>${starBadge} • Ответ: ${ansText}</b><br>${item.e}</div></div>`;
    }
}

function drawToday() { document.getElementById('today-box').innerHTML = todayIds.map(id => renderTaskCard(id, 'tod', todayDone.includes(id))).join(''); }
function drawFavs() {
    const box = document.getElementById('fav-box');
    box.innerHTML = favIds.length === 0 ? `<div class="card" style="text-align:center; color:var(--hint);"><p>Пока пусто! Нажимай 🤍 на карточках, чтобы сохранять важные правила.</p></div>` : favIds.map(id => renderTaskCard(id, 'fav', false)).join('');
}

function chkEng(id, prefix) {
    const item = TASKS_DB.find(t => t.id === id);
    if (document.getElementById(`${prefix}-in-${id}`).value.trim().toLowerCase() === item.a.toLowerCase()) {
        document.getElementById(`${prefix}-ex-${id}`).style.display = 'block';
        vibro('success');
        if (prefix === 'tod') markDone(id);
        else chefSay("🤩", "Отличное повторение! Всё верно!");
    } else {
        vibro('error');
        chefSay("😤", "It's RAW! Подсказка от Шефа Кирика: " + item.h);
    }
}

function chkSoc(id, oi, btn, prefix) {
    const item = TASKS_DB.find(t => t.id === id);
    if (oi === item.c) {
        btn.classList.add('correct');
        vibro('success');
        document.getElementById(`${prefix}-ex-${id}`).style.display = 'block';
        if (prefix === 'tod') markDone(id);
        else chefSay("🤩", "Супер! Правило усвоено на 100%!");
    } else {
        btn.classList.add('wrong');
        vibro('error');
        chefSay("🤨", item.h ? "Осторожно, подгорает! " + item.h : "Не тот ингредиент! Подумай еще раз.");
    }
}


function go(id, el) {
    document.querySelectorAll('.sec').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.getElementById('sec-' + id).classList.add('active'); el.classList.add('active');
}

function openStats() {
    const hist = JSON.parse(localStorage.getItem('ege_history') || '[]');
    const box = document.getElementById('chart-box');
    box.innerHTML = hist.length === 0 ? '<p style="font-size:13px; color:var(--hint); margin:auto;">Пока пусто! Выполни норму на сегодня, чтобы появилась первая отметка.</p>' : hist.map(h => {
        const pct = h.frozen ? 50 : Math.max(12, Math.round((h.mins / 1440) * 100));
        return `<div class="chart-col"><span class="chart-time">${h.time}</span><div class="chart-bar ${h.frozen ? 'frozen' : ''}" style="height:${pct}%"></div><span class="chart-day">${h.date}</span></div>`;
    }).join('');

    // Автоматический отсчет до расписания ЕГЭ
        const now = new Date(todayStr);
    let yr = now.getFullYear();
    if (now.getMonth() > 5 || (now.getMonth() === 5 && now.getDate() > 4)) yr++;

    const target = new Date(yr, 5, 4); // 4 июня — старт ЕГЭ (русский язык)
    const diff = Math.ceil((target - now) / 86400000);
    
       const statusText = diff > 0 
        ? `⏳ До старта ЕГЭ (русский язык, 4 июня): <b style="color:var(--btn);">${diff} дн.</b>` 
        : (diff === 0 ? `🔥 Старт ЕГЭ (русский язык) уже <b>сегодня!</b>` : `✅ Основной период ЕГЭ уже стартовал!`);


    document.getElementById('ege-dates').innerHTML = `<div style="text-align:center;">${statusText}</div>`;
    document.getElementById('stats-modal').style.display = 'flex';
}
function checkBirthday() {
    if (userName) {
        chefSay("👨‍🍳", `Welcome, ${userName}! Надень фартук — сегодня готовим идеальные баллы!`);
    }
    if (todayStr.slice(5) === '01-01') {
        document.body.className = 'theme-ny ' + (curFont || '');
        const greetName = userName ? `, ${userName}` : '';
        chefSay("🎄", `С Новым годом${greetName}! Пусть этот год принесёт лёгкие КИМы и заветные 100 баллов!`);
        if (typeof fireConfetti === 'function') fireConfetti();
    }
    if (userBday && userBday.slice(5) === todayStr.slice(5)) {
        document.body.className = 'theme-bday ' + (curFont || '');
        const greetName = userName ? `, ${userName}` : '';
        chefSay("🥳", `Happy Birthday${greetName}! Весь ресторан поздравляет тебя! Держи +5 праздничных звёзд ⭐!`);
        
        const bdayKey = 'ege_bday_gift_' + todayStr.slice(0, 4);
        if (!localStorage.getItem(bdayKey)) {
            stars += 5;
            localStorage.setItem('ege_stars', stars);
            localStorage.setItem(bdayKey, '1');
            updateUI();
            if (typeof fireConfetti === 'function') fireConfetti();
        }
    }
}







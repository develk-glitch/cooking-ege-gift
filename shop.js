// === НАСТРОЙКА ЦЕН МАГАЗИНА ===
const PRICES = {
    freeze: 10,   // Цена заморозки стрика
    extra: 6,     // Цена доп. сета (+3 задания)
    gold: 25      // Цена темы "Золотой Мишлен"
};

let extraBought = localStorage.getItem('ege_extra_' + todayStr) === '1';

function drawShop() {
    const box = document.getElementById('shop-box');
    if (!box) return;
    box.innerHTML = `
        <div class="shop-item">
            <div class="shop-top"><span>❄️ Заморозка стрика</span><span>${PRICES.freeze} ⭐</span></div>
            <p class="shop-desc">Спасёт ударный режим, если пропустишь 1 день. Можно копить в запас (1 день = 1 заморозка).</p>
            <button onclick="buyFreeze()" ${stars < PRICES.freeze ? 'style="opacity:0.5"' : ''}>Купить заморозку (${PRICES.freeze} ⭐)</button>
        </div>
        <div class="shop-item">
            <div class="shop-top"><span>➕ Дополнительный сет (+3 задания)</span><span>${PRICES.extra} ⭐</span></div>
            <p class="shop-desc">Добавит ещё 3 свежих вопроса на сегодня. Доступно 1 раз в день.</p>
            ${extraBought 
                ? `<button disabled style="opacity:0.5; cursor:default;">✅ Уже куплено сегодня</button>`
                : `<button onclick="buyExtraTasks()" ${stars < PRICES.extra ? 'style="opacity:0.5"' : ''}>Добавить 3 задания (${PRICES.extra} ⭐)</button>`}
        </div>
        <div class="shop-item" style="border: 1px solid rgba(212,175,55,0.4);">
            <div class="shop-top"><span>👑 Тема «Золотой Мишлен»</span><span>${PRICES.gold} ⭐</span></div>
            <p class="shop-desc">Роскошное королевское оформление кухни, золотой градиент и элитный статус для Шефа Кирика.</p>
            ${hasGold 
                ? `<button onclick="setTheme('theme-gold')" style="background:#66bb6a; color:#fff;">✅ Куплено (Включить)</button>`
                : `<button onclick="buyGold()" ${stars < PRICES.gold ? 'style="opacity:0.5"' : ''}>Разблокировать (${PRICES.gold} ⭐)</button>`}
        </div>
    `;
}

function buyFreeze() {
    if (stars < PRICES.freeze) return alert(`Не хватает звёзд! Нужно ${PRICES.freeze} ⭐`);
    stars -= PRICES.freeze; freezes++;
    localStorage.setItem('ege_stars', stars); localStorage.setItem('ege_freezes', freezes);
    chefSay("❄️", "Заморозка в холодильнике! Теперь твой ударный режим под защитой.");
    updateUI(); drawShop();
}

function buyExtraTasks() {
    if (extraBought) return;
    if (stars < PRICES.extra) return alert(`Не хватает звёзд! Нужно ${PRICES.extra} ⭐`);
    const extra = getFreshTasks(3, todayIds);
    if (extra.length === 0) return alert("В базе пока закончились новые задания!");
    stars -= PRICES.extra; extraBought = true;
    todayIds = todayIds.concat(extra);
    localStorage.setItem('ege_stars', stars);
    localStorage.setItem('ege_extra_' + todayStr, '1');
    localStorage.setItem('ege_today_ids_' + todayStr, JSON.stringify(todayIds));
    chefSay("🔥", "Добавил ещё 3 свежих задания в сегодняшнюю смену!");
    updateUI(); drawToday(); drawShop();
}

function buyGold() {
    if (stars < PRICES.gold) return alert(`Не хватает звёзд! Нужно ${PRICES.gold} ⭐`);
    stars -= PRICES.gold; hasGold = true;
    localStorage.setItem('ege_stars', stars); localStorage.setItem('ege_has_gold', '1');
    setTheme('theme-gold');
    chefSay("👑", "Magnifique! Теперь наша кухня сияет золотом Мишлен!");
    updateUI(); drawShop(); drawAchievements();
}

let chefTaps = 0;
function tapChef() { if (++chefTaps >= 5) { chefTaps = 0; if (prompt("Введите код разработчика:") === DEV_PIN) document.getElementById('dev-panel').style.display = 'block'; } }
function devNextDay() { localStorage.setItem('ege_day_offset', dayOffset + 1); location.reload(); }
function devAddStar() { stars++; localStorage.setItem('ege_stars', stars); updateUI(); drawShop(); drawAchievements(); }
function devReset() { if (confirm("Точно очистить весь прогресс?")) { localStorage.clear(); location.reload(); } }

let curTheme = localStorage.getItem('ege_theme') || '';
let curFont = localStorage.getItem('ege_font') || '';
function applyStyle() { document.body.className = [curTheme, curFont].filter(Boolean).join(' '); }
function setTheme(t) { curTheme = t; localStorage.setItem('ege_theme', t); applyStyle(); }
function setFont(f) { curFont = f; localStorage.setItem('ege_font', f); applyStyle(); }

function drawAchievements() {
    const totalSolved = solvedIds.length;
    const list = [
        { icon: "🔥", title: "Неделя на кухне", desc: "Поддерживать ударный режим 7 дней подряд", ok: streak >= 7, prog: `${Math.min(streak, 7)}/7 дн.`, img: "f6cf0e20-f98e-490d-be0b-83be707a5cc6.jpg" },
        { icon: "📚", title: "Знаток рецептов ЕГЭ", desc: "Решить 15 разных заданий", ok: totalSolved >= 15, prog: `${Math.min(totalSolved, 15)}/15`, img: "3e4ad7d3-10bc-47d7-b9f4-69aa133a6345.jpg" },
        { icon: "⭐", title: "Звёздный су-шеф", desc: "Накопить 20 звёзд на балансе", ok: stars >= 20, prog: `${Math.min(stars, 20)}/20 ⭐`, img: "d3538cbf-51cb-43df-ad18-7fffda5d79ca.jpg" },
        { icon: "👑", title: "Легенда Мишлен", desc: "Открыть золотую тему оформления", ok: hasGold, prog: hasGold ? "Открыто" : "Закрыто", img: "fa2bb23c-5532-4204-b93a-8bfc44f815ef.jpg" }
    ];

    const box = document.getElementById('ach-box');
    if (!box) return;
    box.innerHTML = list.map((a, idx) => `
        <div class="ach-item ${a.ok ? 'unlocked' : ''}" ${a.ok ? `onclick="openAch(${idx})" style="cursor:pointer;"` : ''}>
            <div class="ach-icon">${a.ok ? a.icon : '🔒'}</div>
            <div style="flex:1;">
                <div style="display:flex; justify-content:space-between; font-weight:bold; font-size:14px;">
                    <span>${a.title}</span>
                    <span style="font-size:12px; color:var(--btn);">${a.ok ? '🖼️ Открыть' : a.prog}</span>
                </div>
                <p style="margin:3px 0 0; font-size:12px; color:var(--hint);">${a.desc}</p>
            </div>
        </div>
    `).join('');
    window.currentAchList = list;
}

function openAch(idx) {
    const item = window.currentAchList[idx];
    if (!item || !item.ok) return;
    document.getElementById('ach-modal-title').innerText = item.icon + ' ' + item.title;
    document.getElementById('ach-modal-img').src = item.img;
    document.getElementById('ach-modal-desc').innerText = item.desc;
    document.getElementById('ach-modal').style.display = 'flex';
}
function exportSave() {
    const data = {};
    for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith('ege_')) {
            data[k] = localStorage.getItem(k);
        }
    }
    const code = btoa(unescape(encodeURIComponent(JSON.stringify(data))));
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(() => {
            alert("✅ Код сохранения скопирован в буфер обмена! Отправь его себе в «Избранное» в Telegram.");
        }).catch(() => {
            prompt("Скопируй этот код вручную и сохрани в надёжном месте:", code);
        });
    } else {
        prompt("Скопируй этот код вручную и сохрани в надёжном месте:", code);
    }
}

function importSave() {
    const code = prompt("Вставь сюда ранее скопированный код сохранения:");
    if (!code) return;
    try {
        const jsonStr = decodeURIComponent(escape(atob(code.trim())));
        const data = JSON.parse(jsonStr);
        if (typeof data !== 'object' || !data) throw new Error();
        
        // Очищаем старые данные приложения и записываем сохранённые
        Object.keys(localStorage).forEach(k => { if (k.startsWith('ege_')) localStorage.removeItem(k); });
        Object.keys(data).forEach(k => localStorage.setItem(k, data[k]));
        
        alert("🎉 Прогресс успешно восстановлен! Страница сейчас обновится.");
        location.reload();
    } catch (e) {
        alert("❌ Неверный или повреждённый код сохранения. Проверь, что он скопирован целиком.");
    }
}

applyStyle(); checkBirthday(); updateUI(); drawToday(); drawFavs(); drawShop(); drawAchievements();





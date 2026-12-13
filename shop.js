// === НАСТРОЙКА ЦЕН МАГАЗИНА (МЕНЯЙТЕ ЦИФРЫ ЗДЕСЬ) ===
const PRICES = {
    freeze: 10,   // Цена заморозки стрика
    extra: 6,     // Цена доп. сета (+3 задания)
    gold: 50      // Цена темы "Золотой Мишлен"
};

let extraBought = localStorage.getItem('ege_extra_' + todayStr) === '1';

function drawShop() {
    const box = document.getElementById('shop-box');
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
    updateUI(); drawShop();
}

let chefTaps = 0;
function tapChef() { if (++chefTaps >= 5) { chefTaps = 0; if (prompt("Введите код разработчика:") === DEV_PIN) document.getElementById('dev-panel').style.display = 'block'; } }
function devNextDay() { localStorage.setItem('ege_day_offset', dayOffset + 1); location.reload(); }
function devAddStar() { stars++; localStorage.setItem('ege_stars', stars); updateUI(); drawShop(); }
function devReset() { if (confirm("Точно очистить весь прогресс?")) { localStorage.clear(); location.reload(); } }

let curTheme = localStorage.getItem('ege_theme') || '';
let curFont = localStorage.getItem('ege_font') || '';
function applyStyle() { document.body.className = [curTheme, curFont].filter(Boolean).join(' '); }
function setTheme(t) { curTheme = t; localStorage.setItem('ege_theme', t); applyStyle(); }
function setFont(f) { curFont = f; localStorage.setItem('ege_font', f); applyStyle(); }

applyStyle(); updateUI(); drawToday(); drawFavs(); drawShop();


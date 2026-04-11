// =============================================
// SUGARY HERO - Main Game Logic
// =============================================

let gameState = {
    hero: {
        charId: localStorage.getItem('charId') || 'hero_boy',
        name: localStorage.getItem('heroName') || 'البطل',
        level: parseInt(localStorage.getItem('heroLevel') || '1'),
        xp: parseInt(localStorage.getItem('heroXP') || '0'),
        gems: parseInt(localStorage.getItem('heroGems') || '10')
    }
};

// =============================================
// Initialize UI on every page
// =============================================
document.addEventListener('DOMContentLoaded', () => {
    updateUI();
});

function updateUI() {
    const elGems = document.getElementById('userGems');
    const elXP   = document.getElementById('userXP');
    const elName = document.getElementById('dashName');
    const elLevel= document.getElementById('dashLevel');
    const elXPBar= document.getElementById('xpBar');
    const elXPTxt= document.getElementById('userXPText');

    if (elGems)  elGems.textContent  = gameState.hero.gems;
    if (elXP)    elXP.textContent    = gameState.hero.xp;
    if (elXPTxt) elXPTxt.textContent = gameState.hero.xp;
    if (elName)  elName.textContent  = gameState.hero.name;
    if (elLevel) elLevel.textContent = 'مستوى ' + gameState.hero.level;

    if (elXPBar) {
        const xpInLevel = gameState.hero.xp % 200;
        elXPBar.style.width = ((xpInLevel / 200) * 100) + '%';
    }
}

// =============================================
// Character creation (creator.html)
// =============================================
function selectHero(emoji, el) {
    // Legacy emoji support - now use selectCharacter in creator.html
    localStorage.setItem('heroEmoji', emoji);
    gameState.hero.charId = emoji;
    const preview = document.getElementById('heroPreview');
    if (preview) preview.textContent = emoji;
    document.querySelectorAll('.style-item').forEach(i => i.classList.remove('active'));
    el.classList.add('active');
}

function finishCreation() {
    const nameInput = document.getElementById('heroNameInput');
    const name = nameInput ? (nameInput.value.trim() || 'البطل') : 'البطل';
    localStorage.setItem('heroName', name);
    gameState.hero.name = name;
    window.location.href = 'dashboard.html';
}

// =============================================
// XP & Level System
// =============================================
function addXP(amount) {
    gameState.hero.xp += amount;
    localStorage.setItem('heroXP', gameState.hero.xp);

    // Level up: every 200 XP = 1 level
    const newLevel = Math.floor(gameState.hero.xp / 200) + 1;
    if (newLevel > gameState.hero.level) {
        gameState.hero.level = newLevel;
        localStorage.setItem('heroLevel', newLevel);
        // Level up celebration (delay to not clash with reward)
        setTimeout(() => {
            showReward('🎊', 'ترقية مستوى! 🆙', 'وصلت إلى المستوى ' + newLevel + '! أنت تتقدم بسرعة!');
        }, 2500);
    }

    updateUI();
}

function addGems(amount) {
    gameState.hero.gems += amount;
    localStorage.setItem('heroGems', gameState.hero.gems);
    updateUI();
}

// =============================================
// Sugar Check (sugar-input.html)
// =============================================
function checkSugar() {
    const input = document.getElementById('sugarValue');
    const val   = parseInt(input ? input.value : 0);

    if (!val || isNaN(val) || val < 20 || val > 600) {
        const inputEl = document.getElementById('sugarValue');
        if (inputEl) { inputEl.style.borderColor = 'red'; setTimeout(() => inputEl.style.borderColor = '', 2000); }
        return;
    }

    saveReading(val);

    if (val > 180) {
        localStorage.setItem('lastSugar', val);
        localStorage.setItem('monsterType', 'high');
        window.location.href = 'monster.html';
    } else if (val < 70) {
        localStorage.setItem('lastSugar', val);
        localStorage.setItem('monsterType', 'low');
        window.location.href = 'monster.html';
    } else {
        addXP(30);
        showReward('🌟', 'قراءة ممتازة! 🎉',
            'سكرك في المستوى المثالي (' + val + ' م/د). حصلت على +30 XP!');
    }
}

function saveReading(val) {
    const readings = JSON.parse(localStorage.getItem('sugarReadings') || '[]');
    readings.unshift({
        value: val,
        time: new Date().toLocaleString('ar-SA'),
        status: val > 180 ? 'high' : val < 70 ? 'low' : 'normal'
    });
    if (readings.length > 30) readings.splice(30);
    localStorage.setItem('sugarReadings', JSON.stringify(readings));
}

// =============================================
// Monster Page (monster.html)
// =============================================
function initMonsterPage() {
    const type  = localStorage.getItem('monsterType');
    const val   = localStorage.getItem('lastSugar');
    const emoji = document.getElementById('monsterEmoji');
    const name  = document.getElementById('monsterName');
    const msg   = document.getElementById('monsterMsg');
    if (!type || !emoji) return;

    if (type === 'high') {
        emoji.textContent = '👹';
        if (name) name.textContent = 'وحش الارتفاع!';
        if (msg)  msg.textContent  = 'السكر مرتفع (' + val + '). اتبع الخطوات لنهزمه!';
    } else {
        emoji.textContent = '🥶';
        if (name) name.textContent = 'وحش الانخفاض!';
        if (msg)  msg.textContent  = 'السكر منخفض (' + val + '). تحتاج وجبة خفيفة بسرعة!';
    }
}

function defeatMonster() {
    addXP(100);
    addGems(5);
    let d = parseInt(localStorage.getItem('monstersDefeated') || '0');
    d++;
    localStorage.setItem('monstersDefeated', d);
    showReward('⚔️', 'انتصرت! 🎉', 'هزمت الوحش وحصلت على +100 XP و +5 💎!');
}

// =============================================
// Task Toggle (tasks.html legacy)
// =============================================
function toggleTask(el) {
    if (el.classList.contains('done')) return;
    el.classList.add('done');
    const check = el.querySelector('.task-check');
    if (check) check.textContent = '✅';
    const xp = parseInt(el.dataset.xp || '20');
    addXP(xp);
    let t = parseInt(localStorage.getItem('tasksCompleted') || '0');
    t++;
    localStorage.setItem('tasksCompleted', t);
    showReward('⭐', 'مهمة مكتملة! 🎊', 'حصلت على +' + xp + ' نقطة خبرة!');
}

// =============================================
// Reward Modal
// =============================================
function showReward(emoji, title, text) {
    const modal = document.getElementById('rewardModal');
    if (modal) {
        const emojiEl = modal.querySelector('.reward-emoji');
        const titleEl = document.getElementById('rewardTitle');
        const textEl  = document.getElementById('rewardText');
        if (emojiEl) emojiEl.textContent = emoji;
        if (titleEl) titleEl.textContent = title;
        if (textEl)  textEl.textContent  = text;
        modal.classList.add('active');
    }
}

function closeModal() {
    const modal = document.getElementById('rewardModal');
    if (modal) modal.classList.remove('active');
}

// Close modal on overlay click
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('rewardModal');
    if (modal) modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
});

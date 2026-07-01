// ===================================================
// 🔐 1- شاشة التحميل - الرمز 2/7
// ===================================================
const PASSWORD = '2/7';

document.getElementById('unlockBtn').addEventListener('click', function() {
    const input = document.getElementById('passwordInput').value;
    const error = document.getElementById('passwordError');
    
    if (input === PASSWORD) {
        document.getElementById('loadingScreen').classList.add('hidden');
        document.getElementById('letterScreen').classList.remove('hidden');
        error.classList.remove('show');
        startTypingEffect();
    } else {
        error.classList.add('show');
        setTimeout(() => error.classList.remove('show'), 3000);
    }
});

document.getElementById('passwordInput').addEventListener('keydown', function(e) {
    if (e.key === 'Enter') document.getElementById('unlockBtn').click();
});

// ===================================================
// 🎵 تشغيل الأغنية
// ===================================================
function playBackgroundMusic() {
    const audio = document.getElementById('backgroundMusic');
    if (audio) {
        audio.volume = 0.3;
        audio.play().catch(function(error) {
            console.log('تشغيل الأغنية:', error);
        });
    }
}

// ===================================================
// ✍️ 2- تأثير الكتابة (الرسالة الأولى)
// ===================================================
const FULL_MESSAGE = `الكلام ده ليكي يا 𝑀𝑎𝑙𝑜𝑘𝑎 

انتي عارفة اي أجمل حاجة حصلتلي في الدنيا دي يا كوكي❤️؟ 

من أول يوم شوفتك فيه وأنا عارف إنك هتبقي كل حياتي 💫 
كل يوم بيعدي معاكي يبقى أحلى من اللي قبليه 
كل عيد ميلاد وأنا جنبك... 

النهارده يوم مميز لأنه يوم ميلاد أغلى إنسانة في حياتي 
عشان اليوم ده اتولد فيه انسانة مختلفة مميزة عسولة قمورة اسمها ملك
ده يوم ما ربنا أنعم عليا بوجودك في الدنيا دي

عايز أقولك حاجات كتير، بس الكلام قليل عليكي... 
انتي مش بس حبيبتي، انتي الفرحة اللي بشوفها 
انتي الأمان اللي بحس بيه 
انتي السبب اللي يخليني أحب الحياة وأعيشها بجد ✨ 

فاكرة كل الضحكات والذكريات الحلوة؟
كل لحظة معاكي محفورة في قلبي...
وكل سنة بتعدي بتزيد حبي ليكي أكتر وأكتر 🌹 

النهارده في عيد ميلادك عايز أقولك حاجة... مش بس بحبك
لا ... أنا بموت فيكي 💕 
انتي القمر اللي بينور سمايا
انتي الحلم اللي بحلم بيه كل يوم، انتي كل حاجة حلوة في حياتي 

كل سنة وأنتي بخير... وكل أعياد ميلادك الجاية نعيشها مع بعض 💞
بحبك يا لولو من قلبي … 𝐻𝑎𝑝𝑝𝑦 𝐵𝑖𝑟𝑡ℎ𝑑𝑎𝑦  يا نور عيني 🫶🏼♥`;

let typedMessageElem = document.getElementById('typedMessage');
let startBtn = document.getElementById('startBtn');
let typingInterval = null;
let charIndex = 0;
let isTypingStarted = false;

function startTypingEffect() {
    const envelope = document.getElementById('envelopeIcon');
    const paper = document.getElementById('letterPaper');
    
    const startTyping = () => {
        if (isTypingStarted) return;
        isTypingStarted = true;
        
        startBtn.classList.remove('hidden');
        
        if (typingInterval) return;
        typedMessageElem.textContent = '';
        charIndex = 0;
        typingInterval = setInterval(() => {
            if (charIndex < FULL_MESSAGE.length) {
                typedMessageElem.textContent += FULL_MESSAGE[charIndex];
                charIndex++;
                const lines = document.getElementById('notebookLines');
                lines.scrollTop = lines.scrollHeight;
            } else {
                clearInterval(typingInterval);
                typingInterval = null;
                document.querySelector('.cursor-blink').style.display = 'none';
            }
        }, 50);
    };

    envelope.addEventListener('click', startTyping);
    paper.addEventListener('click', startTyping);
}

// ===================================================
// ▶️ 3- Start
// ===================================================
startBtn.addEventListener('click', function() {
    document.getElementById('letterScreen').classList.add('hidden');
    document.getElementById('mainScreen').classList.remove('hidden');
    startCounter();
    playBackgroundMusic();
});

// ===================================================
// ⏱️ 4- عداد الأيام
// ===================================================
function startCounter() {
    const startDate = new Date(2026, 4, 8);
    
    function updateCounter() {
        const now = new Date();
        const diffMs = now - startDate;
        if (diffMs < 0) {
            document.getElementById('monthsCount').textContent = '0';
            document.getElementById('daysCount').textContent = '0';
            document.getElementById('hoursCount').textContent = '0';
            document.getElementById('minutesCount').textContent = '0';
            document.getElementById('secondsCount').textContent = '0';
            return;
        }
        
        const seconds = Math.floor(diffMs / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);
        const months = Math.floor(days / 30.44);
        
        document.getElementById('monthsCount').textContent = months;
        document.getElementById('daysCount').textContent = days % 30;
        document.getElementById('hoursCount').textContent = hours % 24;
        document.getElementById('minutesCount').textContent = minutes % 60;
        document.getElementById('secondsCount').textContent = seconds % 60;
    }
    
    updateCounter();
    setInterval(updateCounter, 1000);
}

// ===================================================
// ✍️ 5- تأثير الكتابة للرسالة الجديدة
// ===================================================
const FULL_MESSAGE2 = `كل سنة وانت طيبة

مهما اقولك بحبك مش هوفيكي بحقك

احلى حد يكبر سنة

بعشقك يعيوني 💗`;

let typedMessage2Elem = document.getElementById('typedMessage2');
let typingInterval2 = null;
let charIndex2 = 0;
let isTypingStarted2 = false;

function startTypingEffect2() {
    if (isTypingStarted2) return;
    isTypingStarted2 = true;

    if (typingInterval2) return;
    typedMessage2Elem.textContent = '';
    charIndex2 = 0;
    typingInterval2 = setInterval(() => {
        if (charIndex2 < FULL_MESSAGE2.length) {
            typedMessage2Elem.textContent += FULL_MESSAGE2[charIndex2];
            charIndex2++;
            const lines = document.getElementById('messageLines');
            if (lines) lines.scrollTop = lines.scrollHeight;
        } else {
            clearInterval(typingInterval2);
            typingInterval2 = null;
            document.querySelector('.cursor-blink2').style.display = 'none';
            document.getElementById('smartBtn').classList.remove('hidden');
        }
    }, 80);
}

// ===================================================
// 💗 زرار "اللي بعدووو 😂💗" → يودي للمترجم
// ===================================================
document.getElementById('smartBtn').addEventListener('click', function() {
    window.location.href = 'test/test.html';
});

// ===================================================
// 💓 فتح وإغلاق شاشة الرسالة
// ===================================================
function openMessageScreen() {
    document.getElementById('mainScreen').classList.add('hidden');
    document.getElementById('messageScreen').classList.remove('hidden');
    document.getElementById('smartBtn').classList.add('hidden');
    isTypingStarted2 = false;
    if (typingInterval2) {
        clearInterval(typingInterval2);
        typingInterval2 = null;
    }
    document.querySelector('.cursor-blink2').style.display = 'inline-block';
    setTimeout(startTypingEffect2, 300);
}

function closeMessageScreen() {
    document.getElementById('messageScreen').classList.add('hidden');
    document.getElementById('mainScreen').classList.remove('hidden');
    isTypingStarted2 = false;
    if (typingInterval2) {
        clearInterval(typingInterval2);
        typingInterval2 = null;
    }
    document.querySelector('.cursor-blink2').style.display = 'inline-block';
    document.getElementById('smartBtn').classList.add('hidden');
}

document.getElementById('openMessageBtn').addEventListener('click', openMessageScreen);
document.getElementById('backFromMessageBtn').addEventListener('click', closeMessageScreen);

// ===================================================
// 🎆 بداية
// ===================================================
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('loadingScreen').classList.remove('hidden');
    document.getElementById('letterScreen').classList.add('hidden');
    document.getElementById('mainScreen').classList.add('hidden');
    document.getElementById('messageScreen').classList.add('hidden');
});

document.querySelectorAll('.heart-decoration, .logo-sub').forEach(el => {
    el.addEventListener('click', function() {
        this.style.transform = 'scale(1.3)';
        setTimeout(() => this.style.transform = 'scale(1)', 300);
    });
});
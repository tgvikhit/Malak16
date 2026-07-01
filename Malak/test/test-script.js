// ===================================================
// 🌍 مترجم الحب - بحبك بس + تعطيل الزرار أثناء الترجمة
// ===================================================

console.log('💗 مترجم الحب بدأ تشغيله!');

const loveInput = document.getElementById('loveInput');
const translateBtn = document.getElementById('translateBtn');
const resultDiv = document.getElementById('translationResult');

// ===================================================
// 🎵 تشغيل الأغنية بعد أول تفاعل من المستخدم (Netlify Fix)
// ===================================================

const audio = new Audio('../assets/new-song.mp3');
audio.loop = true;
audio.volume = 0.3;

document.addEventListener('click', function playOnFirstClick() {
    audio.play().catch(function(error) {
        console.log('⚠️ الأغنية متشغلتش:', error);
    });
    document.removeEventListener('click', playOnFirstClick);
    console.log('🎵 الأغنية اشتغلت بعد أول تفاعل');
}, { once: true });

console.log('🎵 الأغنية جاهزة للتشغيل بعد أول تفاعل');

// ===================================================
// 🌍 الترجمة (بحبك بس)
// ===================================================

const translations = {
    'en': '💓I love you',
    'fr': '💓Je t\'aime',
    'es': '💓Te quiero',
    'de': '💓Ich liebe dich',
    'it': '💓Ti amo',
    'pt': '💓Eu te amo',
    'ru': '💓Я тебя люблю',
    'ja': '💓愛してる',
    'ko': '💓사랑해요',
    'zh': '💓我爱你',
    'hi': '💓मैं तुमसे प्यार करता हूँ',
    'tr': '💓Seni seviyorum',
    'nl': '💓Ik hou van jou',
    'el': '💓Σε αγαπώ',
    'sw': '💓Nakupenda',
    'th': '💓ผมรักคุณ',
    'vi': '💓Anh yêu em',
    'ur': '💓میں تم سے محبت کرتا ہوں',
    'id': '💓Aku mencintaimu',
    'ms': '💓Saya cinta awak',
    'fa': '💓من تو را دوست دارم'
};

const languageNames = {
    'en': '🇬🇧 الإنجليزية',
    'fr': '🇫🇷 الفرنسية',
    'es': '🇪🇸 الإسبانية',
    'de': '🇩🇪 الألمانية',
    'it': '🇮🇹 الإيطالية',
    'pt': '🇵🇹 البرتغالية',
    'ru': '🇷🇺 الروسية',
    'ja': '🇯🇵 اليابانية',
    'ko': '🇰🇷 الكورية',
    'zh': '🇨🇳 الصينية',
    'hi': '🇮🇳 الهندية',
    'tr': '🇹🇷 التركية',
    'nl': '🇳🇱 الهولندية',
    'el': '🇬🇷 اليونانية',
    'sw': '🇰🇪 السواحيلية',
    'th': '🇹🇭 التايلاندية',
    'vi': '🇻🇳 الفيتنامية',
    'ur': '🇵🇰 الأردية',
    'id': '🇮🇩 الإندونيسية',
    'ms': '🇲🇾 الملايوية',
    'fa': '🇮🇷 الفارسية'
};

let isTranslating = false;
let translationInterval = null;
let currentIndex = 0;
const langKeys = Object.keys(languageNames);

if (translateBtn) {
    translateBtn.addEventListener('click', function() {
        const input = loveInput.value.trim();
        console.log('📝 النص المدخل:', input);
        
        if (!input) {
            resultDiv.innerHTML = `<div class="translation-item" style="color:#6B2A3A; justify-content:center;">❌ اكتبي "بحبك" يا روحي 💕</div>`;
            return;
        }

        if (input !== 'بحبك') {
            resultDiv.innerHTML = `<div class="translation-item" style="color:#6B2A3A; justify-content:center;">❌ اكتبي "بحبك" بس يا روحي 💕</div>`;
            return;
        }

        if (isTranslating) {
            console.warn('⏳ الترجمة لسه شغالة... استني');
            return;
        }

        translateBtn.disabled = true;
        translateBtn.style.opacity = '0.5';
        translateBtn.style.cursor = 'not-allowed';
        translateBtn.textContent = '⏳ جاري الترجمة...';

        currentIndex = 0;
        resultDiv.innerHTML = '';
        isTranslating = true;

        showTranslation(input, currentIndex);
        currentIndex++;

        translationInterval = setInterval(() => {
            if (currentIndex >= langKeys.length) {
                clearInterval(translationInterval);
                isTranslating = false;
                
                setTimeout(() => {
                    resultDiv.innerHTML = '';
                }, 1000);
                
                setTimeout(() => {
                    resultDiv.innerHTML = `
                        <div class="translation-heart">💗 كل اللغات بتقول "${input}" 💗</div>
                    `;
                    console.log('🎉 انتهت الترجمة!');
                    
                    translateBtn.disabled = false;
                    translateBtn.style.opacity = '1';
                    translateBtn.style.cursor = 'pointer';
                    translateBtn.textContent = '🔊 ترجمة';
                }, 2000);
                
                return;
            }

            showTranslation(input, currentIndex);
            currentIndex++;
        }, 800);
    });
}

function showTranslation(word, index) {
    const key = langKeys[index];
    const flag = languageNames[key].split(' ')[0];
    const name = languageNames[key].split(' ').slice(1).join(' ');
    
    let translated = translations[key];
    if (!translated) {
        translated = word;
    }
    
    resultDiv.innerHTML = `
        <div class="translation-item" style="justify-content:center; padding:15px 0;">
            <span style="font-size:1.2rem; margin-left:8px;">${flag}</span>
            <span style="color:rgba(74,26,40,0.5); font-size:0.9rem; margin-left:8px;">${name}</span>
            <span class="translated" style="font-weight:700; font-size:1.1rem;">${translated}</span>
        </div>
    `;
    
    console.log(`✅ ${name}: ${translated}`);
}

if (loveInput) {
    loveInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            console.log('⏎ تم الضغط على Enter');
            translateBtn.click();
        }
    });
}

console.log('✅ مترجم الحب جاهز! اكتبي "بحبك" بس واضغطي ترجمة');
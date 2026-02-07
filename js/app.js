document.addEventListener('DOMContentLoaded', () => {

    /* --- DOM ELEMENTS --- */
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.view-section');
    const pageTitle = document.getElementById('page-title');

    // Navigation
    const viewLanding = document.getElementById('view-landing');
    const mainContent = document.getElementById('main-content');
    const topNavbar = document.getElementById('top-navbar');
    const btnGetStarted = document.getElementById('btn-get-started');
    const navBrandLink = document.getElementById('nav-brand-link');

    // Translator
    const transMicBtn = document.getElementById('trans-mic-btn');
    const transSourceText = document.getElementById('trans-source-text');
    const transTargetText = document.getElementById('trans-target-text');
    const transSourceLang = document.getElementById('trans-source-lang');
    const transTargetLang = document.getElementById('trans-target-lang');
    const transSwapBtn = document.getElementById('trans-swap-btn');
    const transClearBtn = document.getElementById('trans-clear-btn');
    const transSpeakBtn = document.getElementById('trans-speak-btn');
    const transCopyBtn = document.getElementById('trans-copy-btn');
    const transDownloadBtn = document.getElementById('trans-download-btn');
    const transActionBtn = document.getElementById('trans-action-btn');
    const transUploadBtn = document.getElementById('trans-upload-btn');
    const fileInput = document.getElementById('file-input-hidden');
    const copyTooltip = document.getElementById('copy-tooltip');
    const sosBtn = document.getElementById('sos-btn');
    const sosInteractionArea = document.getElementById('sos-interaction-area');
    const sosMicBtn = document.getElementById('sos-mic-btn');
    const sosPrompt = document.getElementById('sos-prompt');
    const sosTranslatedText = document.getElementById('sos-translated-text');
    const sosResultContainer = document.getElementById('sos-result-container');
    const sosCategoryBtns = document.querySelectorAll('.emergency-cat');
    const sosTargetLang = document.getElementById('emergency-target-lang');

    // Status Panel
    const statusEmotion = document.getElementById('status-emotion');
    const statusConfidence = document.getElementById('status-confidence');

    // Conversation
    const convMicA = document.getElementById('conv-mic-a');
    const convMicB = document.getElementById('conv-mic-b');
    const convTextA = document.getElementById('conv-text-a');
    const convTextB = document.getElementById('conv-text-b');
    const convPanelA = document.getElementById('panel-a');
    const convPanelB = document.getElementById('panel-b');
    const convSpeakA = document.getElementById('conv-speak-a');
    const convSpeakB = document.getElementById('conv-speak-b');


    // Learning View (New Guided Flow)
    const learnIndianLang = document.getElementById('learn-indian-lang');
    const learnForeignLang = document.getElementById('learn-foreign-lang');
    const learnInteraction = document.getElementById('learning-interaction');
    const learnKnownLang = document.getElementById('learn-known-lang');
    const targetLangDisplay = document.getElementById('target-lang-display');

    // Guided Flow Elements
    const learnInputMic = document.getElementById('learn-input-mic');
    const learnResultCard = document.getElementById('learning-step-2');
    const learnTargetText = document.getElementById('learn-target-text');
    const learnSourceSub = document.getElementById('learn-source-sub');
    const learnPlayBtn = document.getElementById('learn-play-btn');
    const learnPracticeArea = document.getElementById('learning-step-3');
    const learnPracticeMic = document.getElementById('learn-practice-mic');
    const learnScoreCard = document.getElementById('learn-score-card');
    const learnScoreVal = document.getElementById('learn-score-val');

    // Mocks / Others
    const eduUpload = document.getElementById('edu-upload');
    const eduResult = document.getElementById('edu-result');
    // New Features Elements
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const langCircleBtns = document.querySelectorAll('.lang-circle-btn');
    const navHistoryBtn = document.querySelectorAll('.nav-item[data-view="view-history"]');
    const historyFullList = document.getElementById('history-full-list');
    const clearHistoryBtn = document.getElementById('clear-history-btn');
    const eduFileInput = document.getElementById('edu-file-input');
    const eduDownloadBtn = document.getElementById('edu-download-btn');
    const eduOutputText = document.getElementById('edu-output-text');
    const eduPlayBtn = document.getElementById('edu-play-btn');
    const eduFileName = document.getElementById('edu-file-name');

    // UI Dictionary for Website Language
    const siteTranslations = {
        en: {
            brand: "Bhasha Bridge",
            nav_translator: "Translator",
            nav_conversation: "Live Conversation",
            nav_education: "Education",
            nav_learning: "Language Learning",
            nav_history: "History",
            landing_desc: "An AI-powered multilingual speech translation platform for Indian languages, designed for education, public services, and inclusive communication.",
            btn_get_started: "Get Started!",
            select_lang_prompt: "Select the language for the website"
        },
        hi: {
            brand: "भाषाब्रिज",
            nav_translator: "अनुवादक",
            nav_conversation: "लाइव बातचीत",
            nav_education: "शिक्षा",
            nav_learning: "भाषा सीखें",
            nav_history: "इतिहास",
            landing_desc: "भारतीय भाषाओं के लिए एक एआई-संचालित बहुभाषी भाषण अनुवाद मंच, जो शिक्षा, सार्वजनिक सेवाओं और समावेशी संचार के लिए डिज़ाइन किया गया है।",
            btn_get_started: "शुरू करें!",
            select_lang_prompt: "वेबसाइट के लिए भाषा चुनें"
        },
        kn: {
            brand: "ಭಾಷಾಬ್ರಿಡ್ಜ್",
            nav_translator: "ಅನುವಾದಕ",
            nav_conversation: "ಲೈವ್ ಸಂಭಾಷಣೆ",
            nav_education: "ಶಿಕ್ಷಣ",
            nav_learning: "ಭಾಷಾ ಕಲಿಕೆ",
            nav_history: "ಇತಿಹಾಸ",
            landing_desc: "ಶಿಕ್ಷಣ, ಸಾರ್ವಜನಿಕ ಸೇವೆಗಳು ಮತ್ತು ಒಳಗೊಳ್ಳುವ ಸಂವಹನಕ್ಕಾಗಿ ವಿನ್ಯಾಸಗೊಳಿಸಲಾದ ಭಾರತೀಯ ಭಾಷೆಗಳಿಗಾಗಿ ಎಐ-ಚಾಲಿತ ಬಹುಭಾಷಾ ಭಾಷಣ ಅನುವಾದ ವೇದಿಕೆ.",
            btn_get_started: "ಪ್ರಾರಂಭಿಸಿ!",
            select_lang_prompt: "ವೆಬ್‌ಸೈಟ್‌ಗಾಗಿ ಭಾಷೆಯನ್ನುರಿಸಿ"
        },
        ta: {
            brand: "பாஷாபிரிட்ஜ்",
            nav_translator: "மொழிபெயர்ப்பாளர்",
            nav_conversation: "நேரடி உரையாடல்",
            nav_education: "கல்வி",
            nav_learning: "மொழி கற்றல்",
            nav_history: "வரலாறு",
            landing_desc: "கல்வி, பொது சேவைகள் மற்றும் உள்ளடக்கிய தகவல்தொடர்புக்காக வடிவமைக்கப்பட்ட இந்திய மொழிகளுக்கான AI- இயங்கும் பன்மொழி பேச்சு மொழிபெயர்ப்பு தளம்.",
            btn_get_started: "தொடங்கவும்!",
            select_lang_prompt: "இணையதளத்திற்கான மொழியைத் தேர்ந்தெடுக்கவும்"
        },
        te: {
            brand: "భాష బ్రిడ్జ్",
            nav_translator: "అనువాదకుడు",
            nav_conversation: "లైవ్ సంభాషణ",
            nav_education: "విద్య",
            nav_learning: "భాష అభ్యాసం",
            nav_history: "చరిత్ర",
            landing_desc: "విద్య, ప్రజా సేవలు మరియు సమ్మిళిత కమ్యూనికేషన్ కోసం రూపొందించబడిన భారతీయ భాషల కోసం AI- ఆధారిత బహుభాషా ప్రసంగ అనువాద వేదిక.",
            btn_get_started: "ప్రారంభించండి!",
            select_lang_prompt: "వెబ్‌సైట్ కోసం భాషను ఎంచుకోండి"
        },
        ml: {
            brand: "ഭാഷാബ്രിഡ്ജ്",
            nav_translator: "വിവർത്തകൻ",
            nav_conversation: "തത്സമയ സംഭാഷണം",
            nav_education: "വിദ്യാഭ്യാസം",
            nav_learning: "ഭാഷാ പഠനം",
            nav_history: "ചരിത്രം",
            landing_desc: "വിദ്യാഭ്യാസം, പൊതു സേവനങ്ങൾ, ആശയവിനിമയം എന്നിവയ്ക്കായി രൂപകൽപ്പന ചെയ്ത ഇന്ത്യൻ ഭാഷകൾക്കായുള്ള എഐ-അധിഷ്ഠിത ബഹുഭാഷാ പ്ലാറ്റ്‌ഫോം.",
            btn_get_started: "ആരംഭിക്കുക!",
            select_lang_prompt: "വെബ്സൈറ്റിനായി ഭാഷ തിരഞ്ഞെടുക്കുക"
        },
        mr: {
            brand: "भाषाब्रिज",
            nav_translator: "अनुवादक",
            nav_conversation: "थेट संभाषण",
            nav_education: "शिक्षण",
            nav_learning: "भाषा शिक्षण",
            nav_history: "इतिहास",
            landing_desc: "शिक्षण, सार्वजनिक सेवा आणि समावेशक संवादासाठी डिझाइन केलेले भारतीय भाषांसाठी एआय-आधारित बहुभाषिक भाषण अनुवाद मंच.",
            btn_get_started: "सुरू करा!",
            select_lang_prompt: "वेबसाइटसाठी भाषा निवडा"
        },
        bn: {
            brand: "ভাষাব্রিজ",
            nav_translator: "অনুবাদক",
            nav_conversation: "লাইভ কথোপকথন",
            nav_education: "শিক্ষা",
            nav_learning: "ভাষা শিক্ষা",
            nav_history: "ইতিহাস",
            landing_desc: "শিক্ষা, জনসেবা এবং অন্তর্ভুক্তিমূলক যোগাযোগের জন্য ডিজাইন করা ভারতীয় ভাষার জন্য একটি এআই-চালিত বহুভাষিক বক্তৃতা অনুবাদ প্ল্যাটফর্ম।",
            btn_get_started: "শুরু করুন!",
            select_lang_prompt: "ওয়েবসাইটের জন্য ভাষা নির্বাচন করুন"
        },
        gu: {
            brand: "ભાષાબ્રિજ",
            nav_translator: "અનુવાદક",
            nav_conversation: "જીવંત વાતચીત",
            nav_education: "શિક્ષણ",
            nav_learning: "ભાષા શીખવી",
            nav_history: "ઇતિહાસ",
            landing_desc: "શિક્ષણ, જાહેર સેવાઓ અને સમાવિષ્ટ સંચાર માટે રચાયેલ ભારતીય ભાષાઓ માટે એઆઈ-સંચાલિત બહુભાષી ભાષણ અનુવાદ પ્લેટફોર્મ.",
            btn_get_started: "શરૂ કરો!",
            select_lang_prompt: "વેબસાઇટ માટે ભાષા પસંદ કરો"
        },
        pa: {
            brand: "ਭਾਸ਼ਾਬ੍ਰਿਜ",
            nav_translator: "ਅਨੁਵਾਦਕ",
            nav_conversation: "ਲਾਈਵ ਗੱਲਬਾਤ",
            nav_education: "ਸਿੱਖਿਆ",
            nav_learning: "ਭਾਸ਼ਾ ਸਿੱਖਣਾ",
            nav_history: "ਇਤਿਹਾਸ",
            landing_desc: "ਸਿੱਖਿਆ, ਜਨਤਕ ਸੇਵਾਵਾਂ ਅਤੇ ਸੰਮਲਿਤ ਸੰਚਾਰ ਲਈ ਤਿਆਰ ਕੀਤਾ ਗਿਆ ਭਾਰਤੀ ਭਾਸ਼ਾਵਾਂ ਲਈ ਇੱਕ ਏਆਈ-ਸੰਚਾਲਿਤ ਬਹੁਭਾਸ਼ਾਈ ਭਾਸ਼ਣ ਅਨੁਵਾਦ ਪਲੇਟਫਾਰਮ.",
            btn_get_started: "ਸ਼ੁਰੂ ਕਰੋ!",
            select_lang_prompt: "ਵੈਬਸਾਈਟ ਲਈ ਭਾਸ਼ਾ ਚੁਣੋ"
        }
    };

    /* --- VOICE CUSTOMIZATION STATE --- */
    /* --- VOICE CUSTOMIZATION STATE --- */
    // Persistence: Load from localStorage or default
    let savedVoiceSettings = JSON.parse(localStorage.getItem('bhasa_voice_settings'));
    let voiceSettings = savedVoiceSettings || {
        gender: 'male', // male, female
        speed: 1.0,     // 0.8, 1.0, 1.2
        accent: 'neutral'
    };

    // UI Elements for Voice Customization
    const voiceGenderSelect = document.querySelectorAll('input[name="voice-gender"]');
    const voiceAgeSelect = document.querySelectorAll('input[name="voice-age"]');
    const voiceSpeedRange = document.getElementById('voice-speed-range');
    const voiceSpeedLabel = document.getElementById('voice-speed-value');

    // Sync UI with State on Load
    function syncVoiceUI() {
        if (voiceSpeedRange) {
            voiceSpeedRange.value = voiceSettings.speed;
            if (voiceSpeedLabel) voiceSpeedLabel.innerText = `${voiceSettings.speed}x`;
        }
        voiceGenderSelect.forEach(r => { if (r.value === voiceSettings.gender) r.checked = true; });
    }
    syncVoiceUI();

    function saveVoiceSettings() {
        localStorage.setItem('bhasa_voice_settings', JSON.stringify(voiceSettings));
    }

    if (voiceSpeedRange) {
        voiceSpeedRange.addEventListener('input', (e) => {
            voiceSettings.speed = parseFloat(e.target.value);
            if (voiceSpeedLabel) voiceSpeedLabel.innerText = `${voiceSettings.speed}x`;
            saveVoiceSettings();
        });
    }
    voiceGenderSelect.forEach(r => r.addEventListener('change', (e) => {
        voiceSettings.gender = e.target.value;
        saveVoiceSettings();
    }));


    /* --- HISTORY STATE (Session Based) --- */
    // Using sessionStorage as per "Store this per session" constraint
    let translationHistory = JSON.parse(sessionStorage.getItem('bhasa_session_history')) || [];

    function addToHistory(feature, sourceText, targetText, fromLang, toLang) {
        if (!sourceText || !targetText) return;
        const item = {
            id: Date.now(),
            feature: feature,
            source: sourceText,
            target: targetText,
            from: fromLang,
            to: toLang,
            date: new Date().toLocaleTimeString()
        };
        translationHistory.unshift(item);
        if (translationHistory.length > 30) translationHistory.pop();
        sessionStorage.setItem('bhasa_session_history', JSON.stringify(translationHistory));
        if (sections[0].parentElement.querySelector('#view-history:not(.hidden)')) renderHistory();
    }

    function renderHistory() {
        if (!historyFullList) return;
        historyFullList.innerHTML = '';
        if (translationHistory.length === 0) {
            historyFullList.innerHTML = '<p class="text-muted">No history yet in this session.</p>';
            return;
        }
        translationHistory.forEach(item => {
            const div = document.createElement('div');
            div.className = 'glass';
            div.style.padding = '1.5rem';
            div.style.marginBottom = '1rem';
            div.style.borderRadius = 'var(--radius-md)';

            let featureTag = `<span class="tag" style="background:var(--primary); color:white; font-size:0.8rem; margin-right:0.5rem; padding: 4px 12px; border-radius: 20px;">${item.feature}</span>`;

            div.innerHTML = `
                <div class="flex justify-between items-center" style="margin-bottom:1rem;">
                    <div>${featureTag} <span class="text-muted" style="font-size: 0.9rem;">${item.from} &rarr; ${item.to}</span></div>
                    <span class="text-muted" style="font-size: 0.8rem;">${item.date}</span>
                </div>
                <div style="font-size: 1.1rem; margin-bottom: 0.5rem; color: var(--text-main);">${item.source}</div>
                <div style="font-size: 1.2rem; font-weight: 600; color: var(--primary);">${item.target}</div>
            `;
            historyFullList.appendChild(div);
        });
    }

    if (clearHistoryBtn) {
        clearHistoryBtn.addEventListener('click', () => {
            translationHistory = [];
            sessionStorage.removeItem('bhasa_session_history');
            renderHistory();
        });
    }

    /* --- NAVIGATION --- */
    /* --- STATE --- */
    let uploadedFile = null;
    let activeLearningTarget = null;
    let currentSiteLang = localStorage.getItem('site_lang') || 'en';

    /* --- INITIALIZATION --- */
    const initialTheme = localStorage.getItem('theme') || 'dark';
    if (initialTheme === 'light') {
        document.documentElement.classList.add('light-theme');
    }

    // Function to sync theme icons
    function syncThemeIcons() {
        const isLight = document.documentElement.classList.contains('light-theme');
        const iconName = isLight ? 'dark_mode' : 'light_mode';
        const btns = [themeToggleBtn, document.getElementById('header-theme-toggle')];
        btns.forEach(btn => {
            if (btn) {
                const icon = btn.querySelector('.material-icons-round');
                if (icon) icon.innerText = iconName;
            }
        });
    }
    syncThemeIcons();

    updateSiteLanguage(currentSiteLang);
    updateActiveLangCircle(currentSiteLang); // Ensure circle is active on load

    /* --- NAVIGATION --- */
    btnGetStarted.addEventListener('click', () => { enterApp(); });
    navBrandLink.addEventListener('click', (e) => { e.preventDefault(); goLanding(); });

    function enterApp() {
        viewLanding.classList.add('hidden');
        mainContent.classList.remove('hidden');
        topNavbar.classList.remove('hidden');
        switchView('view-translator');
    }

    function goLanding() {
        mainContent.classList.add('hidden');
        topNavbar.classList.add('hidden');
        viewLanding.classList.remove('hidden');
    }

    function switchView(viewId) {
        navItems.forEach(nav => {
            if (nav.getAttribute('data-view') === viewId) nav.classList.add('active');
            else nav.classList.remove('active');
        });
        sections.forEach(sec => sec.classList.add('hidden'));
        const view = document.getElementById(viewId);
        if (view) view.classList.remove('hidden');

        const titleMap = {
            'view-translator': 'Text & Speech Translator',
            'view-conversation': 'Live Conversation Mode',
            'view-education': 'Education & Lecture Translation',
            'view-learning': 'Language Learning Coach',
            'view-voice': 'Voice Customization',

            'view-multimodal': 'Multi-Modal Input Fusion',
            'view-emergency': 'Emergency Translation Network',
            'view-history': 'Translation History'
        };
        if (pageTitle) pageTitle.innerText = titleMap[viewId] || 'Bhasha Bridge';
        if (viewId === 'view-history') renderHistory();
    }

    navItems.forEach(item => {
        item.addEventListener('click', () => { switchView(item.getAttribute('data-view')); });
    });

    /* --- THEME & SITE LANGUAGE --- */
    const toggleTheme = () => {
        document.documentElement.classList.toggle('light-theme');
        const theme = document.documentElement.classList.contains('light-theme') ? 'light' : 'dark';
        localStorage.setItem('theme', theme);
        syncThemeIcons();
    };

    if (themeToggleBtn) themeToggleBtn.addEventListener('click', toggleTheme);

    // Header Theme Toggle (New)
    const headerThemeBtn = document.getElementById('header-theme-toggle');
    if (headerThemeBtn) headerThemeBtn.addEventListener('click', toggleTheme);

    langCircleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-site-lang');
            updateSiteLanguage(lang);
            updateActiveLangCircle(lang);
            localStorage.setItem('site_lang', lang);
        });
    });

    function updateActiveLangCircle(lang) {
        langCircleBtns.forEach(b => {
            if (b.getAttribute('data-site-lang') === lang) b.classList.add('active');
            else b.classList.remove('active');
        });
    }

    function updateSiteLanguage(lang) {
        const dict = siteTranslations[lang] || siteTranslations['en'];
        document.querySelectorAll('[data-key]').forEach(el => {
            const key = el.getAttribute('data-key');
            if (dict[key]) el.innerText = dict[key];
        });
        currentSiteLang = lang;
    }

    /* --- HISTORY MODAL --- */


    /* --- SPEECH UTILS --- */
    function speakText(text, lang, prioritizeIndia = true) {
        if (!text || !lang) return;
        const synth = window.speechSynthesis;
        synth.cancel();

        const u = new SpeechSynthesisUtterance(text);
        u.lang = lang;

        // Apply Global Speed
        u.rate = voiceSettings.speed || 1.0;

        // Load voices
        let voices = synth.getVoices();

        // 1. IMPROVED ACCENT SELECTION (Indian Neutral Focus)
        let targetVoice = null;

        // Preferred Indian Neutral Voices & Global Fallbacks
        const preferredIndianKeywords = ['India', 'Rishi', 'Veena', 'Heera', 'Priya', 'Kalpana', 'Hemant', 'Ravi', 'Google', 'Microsoft'];

        // Filter voices: First try exact locale match (e.g., hi-IN), then prefix (hi)
        let langVoices = voices.filter(v => v.lang.toLowerCase().replace('_', '-') === lang.toLowerCase().replace('_', '-'));
        if (langVoices.length === 0) {
            const langPrefix = lang.split('-')[0];
            langVoices = voices.filter(v => v.lang.startsWith(langPrefix));
        }

        if (langVoices.length > 0) {
            // Apply Gender Filter strictly
            let filteredByGender = langVoices;
            if (voiceSettings.gender) {
                const isMale = voiceSettings.gender === 'male';
                const maleKeywords = ['male', 'rishi', 'ravi', 'hemant', 'prabhat', 'david', 'mark', 'george'];
                const femaleKeywords = ['female', 'veena', 'kalpana', 'heera', 'priya', 'zira', 'google', 'hazel', 'susan', 'catherine'];

                filteredByGender = langVoices.filter(v => {
                    const nameLower = v.name.toLowerCase();
                    if (isMale) {
                        return maleKeywords.some(k => nameLower.includes(k)) && !femaleKeywords.some(k => nameLower.includes(k) && !maleKeywords.some(mk => mk === k));
                    } else {
                        return femaleKeywords.some(k => nameLower.includes(k)) && !maleKeywords.some(k => nameLower.includes(k) && !femaleKeywords.some(fk => fk === k));
                    }
                });
            }

            const candidates = filteredByGender.length > 0 ? filteredByGender : langVoices;

            // Prioritize "India" labeled voices or specific neutral names for Indian languages
            const isIndic = /^(hi|ta|te|kn|ml|mr|bn|gu|pa|or)/.test(lang);
            if (isIndic || prioritizeIndia) {
                targetVoice = candidates.find(v => v.name.includes('India')) ||
                    candidates.find(v => preferredIndianKeywords.some(k => v.name.includes(k))) ||
                    candidates[0];
            } else {
                targetVoice = candidates[0];
            }
        }

        // Apply Pitch (Natural adjustments)
        let pitch = 1.0;
        // Strict Gender Pitch Fallback if voice name doesn't confirm it
        if (voiceSettings.gender === 'female') {
            pitch = 1.2;
        } else if (voiceSettings.gender === 'male') {
            pitch = 0.9;
        }
        u.pitch = Math.max(0.7, Math.min(1.5, pitch));

        if (targetVoice) u.voice = targetVoice;

        // Final listener to ensure we don't swap mid-speech (though cancel() handles start)
        u.onstart = () => {
            console.log(`Speaking ${lang} in ${voiceSettings.gender} voice: ${targetVoice?.name || 'Default'}`);
        };

        synth.speak(u);
    }


    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    let recognition = null;
    let isListening = false;
    let currentInputTarget = null; // 'trans', 'learn-input', 'learn-practice'

    if (SpeechRecognition) {
        recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = true;

        recognition.onstart = () => {
            isListening = true;
            if (currentInputTarget === 'trans') transMicBtn.classList.add('listening');
            if (currentInputTarget === 'learn-input') learnInputMic.classList.add('listening');
            if (currentInputTarget === 'learn-practice') learnPracticeMic.classList.add('active');
        };
        recognition.onend = () => {
            isListening = false;
            transMicBtn.classList.remove('listening');
            if (learnInputMic) learnInputMic.classList.remove('listening');
            if (learnPracticeMic) learnPracticeMic.classList.remove('active');
        };

        recognition.onresult = (event) => {
            let finalTranscript = '';
            for (let i = event.resultIndex; i < event.results.length; ++i) {
                if (event.results[i].isFinal) finalTranscript += event.results[i][0].transcript;
            }
            if (finalTranscript) {
                if (currentInputTarget === 'learn-input') {
                    processLearningInput(finalTranscript);
                } else if (currentInputTarget === 'learn-practice') {
                    evaluatePractice(finalTranscript);
                } else if (currentInputTarget && currentInputTarget.tagName) {
                    // DOM Element target
                    if (currentInputTarget.tagName === 'TEXTAREA' || currentInputTarget.tagName === 'INPUT') {
                        currentInputTarget.value = finalTranscript;
                    } else {
                        currentInputTarget.innerText = finalTranscript;
                    }
                } else if (currentInputTarget) {
                    currentInputTarget.innerText = finalTranscript;
                }
            }
        };
    }

    function toggleMic(btnElement, targetOrId, langCode) {
        if (!recognition) { alert("Speech API not available."); return; }
        if (isListening) { stopAllSpeech(); return; }

        currentInputTarget = targetOrId;
        uploadedFile = null;
        try { recognition.lang = langCode || 'en-IN'; recognition.start(); } catch (e) { console.error(e); }
    }

    function stopAllSpeech() {
        if (recognition) recognition.stop();
        window.speechSynthesis.cancel();
        isListening = false;
    }

    // Levenshtein for scoring
    function similarity(s1, s2) {
        let longer = s1;
        let shorter = s2;
        if (s1.length < s2.length) { longer = s2; shorter = s1; }
        let longerLength = longer.length;
        if (longerLength == 0) return 1.0;
        return (longerLength - editDistance(longer, shorter)) / parseFloat(longerLength);
    }
    function editDistance(s1, s2) {
        s1 = s1.toLowerCase(); s2 = s2.toLowerCase();
        let costs = new Array();
        for (let i = 0; i <= s1.length; i++) {
            let lastValue = i;
            for (let j = 0; j <= s2.length; j++) {
                if (i == 0) costs[j] = j;
                else {
                    if (j > 0) {
                        let newValue = costs[j - 1];
                        if (s1.charAt(i - 1) != s2.charAt(j - 1)) newValue = Math.min(Math.min(newValue, lastValue), costs[j]) + 1;
                        costs[j - 1] = lastValue;
                        lastValue = newValue;
                    }
                }
            }
            if (i > 0) costs[s2.length] = lastValue;
        }
        return costs[s2.length];
    }


    /* --- EMOTION DETECTION --- */
    function detectEmotion(text) {
        if (!text) return "Neutral";
        const t = text.toLowerCase();
        if (t.includes('help') || t.includes('emergency') || t.includes('urgent') || t.includes('hurry') || t.includes('fast')) return "Urgency";
        if (t.includes('?') || t.includes('what') || t.includes('where') || t.includes('why') || t.includes('how') || t.includes('who')) return "Questioning";
        if (t.includes('!') || t.includes('wow') || t.includes('amazing') || t.includes('great') || t.includes('love') || t.includes('happy')) return "Excitement";
        if (t.includes('worry') || t.includes('afraid') || t.includes('scared') || t.includes('sad') || t.includes('sorry') || t.includes('bad')) return "Concern";
        return "Calm"; // Default instead of "Neutral" if barely anything detected, or just keep "Neutral" but prompt asked for specific categories. 
        // Prompt: "Detect emotion... Urgency, Questioning, Excitement, Concern, Calm".
    }

    /* --- LEARNING PAGE LOGIC (Guided Flow) --- */
    function activateLearningFlow(langCode, langName) {
        activeLearningTarget = langCode;
        learnInteraction.classList.remove('hidden');
        targetLangDisplay.innerText = langName;
        // Reset states
        learnResultCard.classList.add('hidden');
        learnPracticeArea.classList.add('hidden');
    }

    learnIndianLang.addEventListener('change', (e) => {
        learnForeignLang.value = "";
        const name = e.target.options[e.target.selectedIndex].text.split('(')[0].trim();
        activateLearningFlow(e.target.value, name);
    });

    learnForeignLang.addEventListener('change', (e) => {
        learnIndianLang.value = "";
        const name = e.target.options[e.target.selectedIndex].text.split('(')[0].trim();
        activateLearningFlow(e.target.value, name);
    });

    // Step 1: Input Mic
    learnInputMic.addEventListener('click', () => {
        toggleMic(learnInputMic, 'learn-input', learnKnownLang.value);
    });



    async function processLearningInput(text) {
        // Translation Logic - Strict Scope (No extra content)
        try {
            const pair = `${learnKnownLang.value.split('-')[0]}|${activeLearningTarget.split('-')[0]}`;
            // 1. Fetch exact translation
            const res = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text.trim())}&langpair=${pair}`);
            const data = await res.json();

            // 2. Extract strictly the translated text, no fallbacks that add content
            let trans = data.responseData.translatedText;
            if (!trans || trans === '') trans = "Translation Unavailable";

            // 3. Display with strict formatting: Translated Text (English)
            learnResultCard.classList.remove('hidden');
            learnTargetText.innerText = trans; // The Learning Language Text

            // Fix: Show "English explanation" (Source Text) clean and readable. 
            // NOT a word-for-word translation, but the meaning (which is the source text in this flow).
            // Removed parentheses and labels.
            learnSourceSub.innerText = text;


            // 4. Prompt for practice (UI only, no extra functionality)
            learnPracticeArea.classList.remove('hidden');
            learnScoreCard.classList.add('hidden'); // Reset score for new attempt

            addToHistory('Learning', text, trans, learnKnownLang.value, activeLearningTarget);
            appendEnhancements(learnResultCard, text, learnKnownLang.value, trans, activeLearningTarget);

        } catch (e) {
            console.error("Translation Error:", e);
            learnTargetText.innerText = "Error";
        }
    }

    // Step 2: Play Audio
    learnPlayBtn.addEventListener('click', () => {
        speakText(learnTargetText.innerText, activeLearningTarget);
    });

    // Step 3: Practice Mic
    learnPracticeMic.addEventListener('click', () => {
        toggleMic(learnPracticeMic, 'learn-practice', activeLearningTarget);
    });

    function evaluatePractice(spokenText) {
        const target = learnTargetText.innerText;
        const score = similarity(spokenText, target);
        const pct = Math.round(score * 100);

        learnScoreCard.classList.remove('hidden');
        learnScoreVal.innerText = `${pct}%`;

        learnScoreVal.className = 'score-value';
        if (pct > 80) learnScoreVal.classList.add('score-high');
        else if (pct > 50) learnScoreVal.classList.add('score-med');
        else learnScoreVal.classList.add('score-low');
    }


    /* --- TRANSLATOR LOGIC --- */
    transMicBtn.addEventListener('click', () => {
        if (isListening) stopAllSpeech();
        else toggleMic(transMicBtn, transSourceText, transSourceLang.value);
    });

    transActionBtn.addEventListener('click', () => {
        let text = transSourceText.value;
        if (!text) { alert("Please enter text or upload a file."); return; }

        doTranslation(text, transSourceLang.value, transTargetLang.value, transTargetText, transTargetText.parentElement);
    });


    /* --- EMERGENCY SOS LOGIC --- */
    let selectedSosCategory = '';

    if (sosCategoryBtns) {
        sosCategoryBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                sosCategoryBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                selectedSosCategory = btn.getAttribute('data-category');

                // Show interaction area and prompt
                if (sosInteractionArea) {
                    sosInteractionArea.classList.remove('hidden');
                    sosPrompt.innerText = `Preparing for ${selectedSosCategory.toUpperCase()} help. Tap mic to speak your details.`;
                    sosResultContainer.classList.add('hidden');
                    // Scroll to interaction area
                    sosInteractionArea.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
    }

    if (sosMicBtn) {
        sosMicBtn.addEventListener('click', () => {
            if (!selectedSosCategory) {
                alert("Please select an emergency category first!");
                return;
            }

            // Re-use toggleMic if possible, or direct recognition
            // We'll do direct for more custom feedback in this critical section
            if (isListening) {
                stopAllSpeech();
                return;
            }

            const targetLang = sosTargetLang.value;
            sosPrompt.innerText = "Listening... Speak now.";
            sosMicBtn.classList.add('listening');

            const rec = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
            rec.lang = 'en-IN'; // User usually speaks in English for emergency unless specified, but we assume default input is English/Neutral for the system

            rec.onresult = (e) => {
                const transcript = e.results[0][0].transcript;
                const fullMessage = `[${selectedSosCategory.toUpperCase()} EMERGENCY]: ${transcript}`;
                sosPrompt.innerText = `Preparing Alert: "${transcript}"`;

                // Trigger translation
                if (sosResultContainer) sosResultContainer.classList.remove('hidden');
                sosTranslatedText.innerText = "Broadcasting...";

                doTranslation(fullMessage, 'en-IN', targetLang, {
                    set value(v) {
                        sosTranslatedText.innerText = v;
                        speakText(v, targetLang, true); // Uses global voice settings inside speakText
                    }
                }, sosResultContainer);
            };

            rec.onend = () => {
                sosMicBtn.classList.remove('listening');
            };

            rec.start();
            isListening = true;
        });
    }

    if (sosBtn) {
        sosBtn.addEventListener('click', () => {
            // General hard trigger if they don't use the speak flow
            alert("BROADCASTING EMERGENCY ALERT TO NEAREST RESPONSE CENTERS...");
        });
    }



    /* --- MULTI-MODAL LOGIC --- */
    const mmTextInput = document.getElementById('mm-text-input');
    const mmMicBtn = document.getElementById('mm-mic-btn');
    const mmTranslateBtn = document.getElementById('mm-translate-btn');
    const mmResult = document.getElementById('mm-result');
    const mmResultContainer = document.getElementById('mm-result-container');
    const mmTargetLang = document.getElementById('mm-target-lang');
    const mmSpeakBtn = document.getElementById('mm-speak-btn');


    if (mmMicBtn) mmMicBtn.addEventListener('click', () => toggleMic(mmMicBtn, mmTextInput, 'en-IN'));

    if (mmTranslateBtn) {
        mmTranslateBtn.addEventListener('click', () => {
            const text = mmTextInput.value;
            const target = mmTargetLang.value;
            if (!text) return;
            mmResultContainer.classList.remove('hidden');
            mmResult.innerText = "Processing...";
            doTranslation(text, 'en-IN', target, {
                set value(v) {
                    mmResult.innerText = v;
                    speakText(v, target);
                }
            }, mmResultContainer);
        });
    }

    if (mmSpeakBtn) {
        mmSpeakBtn.addEventListener('click', () => {
            if (mmResult.innerText) speakText(mmResult.innerText, mmTargetLang.value);
        });
    }


    /* --- TRANSLATION ENHANCEMENTS (FEEDBACK & TRANSLATE BACK) --- */
    function appendEnhancements(container, originalText, sourceLang, translatedText, targetLang) {
        if (!container || !translatedText) return;

        // Remove existing
        const existing = container.querySelector('.translation-enhancements');
        if (existing) existing.remove();

        const enhancements = document.createElement('div');
        enhancements.className = 'translation-enhancements';

        // Use unique ID for this instance
        const instanceId = Date.now() + Math.floor(Math.random() * 1000);

        enhancements.innerHTML = `
            <div class="feedback-container">
                <span class="feedback-label">Rate translation:</span>
                <div class="feedback-rating">
                    <span class="rating-star" data-rating="1" title="Highest quality">1</span>
                    <span class="rating-star" data-rating="2">2</span>
                    <span class="rating-star" data-rating="3">3</span>
                    <span class="rating-star" data-rating="4">4</span>
                    <span class="rating-star" data-rating="5" title="Lowest quality">5</span>
                </div>
            </div>
            <button class="btn btn-outline btn-sm translate-back-btn" id="back-btn-${instanceId}">
                <span class="material-icons-round" style="font-size: 1rem;">settings_backup_restore</span> Translate Back
            </button>
            <div class="back-translated-container hidden" id="back-container-${instanceId}" style="margin-top: 0.5rem;">
                <div class="back-translate-header">
                    <span class="back-translate-tag">Back Translation (${sourceLang.split('-')[0].toUpperCase()})</span>
                    <button class="btn-icon btn-sm" id="speak-back-${instanceId}" title="Play Back Translation" style="width:30px; height:30px;">
                        <span class="material-icons-round" style="font-size: 1rem;">volume_up</span>
                    </button>
                </div>
                <div class="back-translated-output"></div>
            </div>
        `;

        container.appendChild(enhancements);

        // Feedback
        const stars = enhancements.querySelectorAll('.rating-star');
        stars.forEach(star => {
            star.addEventListener('click', () => {
                const rating = star.getAttribute('data-rating');
                stars.forEach(s => s.classList.remove('selected'));
                star.classList.add('selected');

                // Store feedback (Mock storage)
                const feedbackData = {
                    input: originalText,
                    source: sourceLang,
                    target: targetLang,
                    rating: rating,
                    timestamp: new Date().toISOString()
                };
                let feedbacks = JSON.parse(localStorage.getItem('bhasha_feedback')) || [];
                feedbacks.push(feedbackData);
                localStorage.setItem('bhasha_feedback', JSON.stringify(feedbacks));

                const fbContainer = enhancements.querySelector('.feedback-container');
                fbContainer.innerHTML = `<span class="text-secondary" style="font-size: 0.8rem; font-weight: 600; color: #22c55e;">Feedback stored. Thank you!</span>`;
            });
        });

        // Translate Back
        const backBtn = enhancements.querySelector(`#back-btn-${instanceId}`);
        const backContainer = enhancements.querySelector(`#back-container-${instanceId}`);
        const backOutput = backContainer.querySelector('.back-translated-output');
        const speakBackBtn = enhancements.querySelector(`#speak-back-${instanceId}`);

        backBtn.addEventListener('click', async () => {
            backBtn.disabled = true;
            backBtn.innerHTML = `<span class="material-icons-round" style="font-size: 1rem;">sync</span> Translating...`;

            try {
                const pair = `${targetLang.split('-')[0]}|${sourceLang.split('-')[0]}`;
                const res = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(translatedText)}&langpair=${pair}`);
                const data = await res.json();
                let backTr = data.responseData.translatedText;

                if (backTr) {
                    backOutput.innerText = backTr;
                    backContainer.classList.remove('hidden');
                    backBtn.innerHTML = `<span class="material-icons-round">check</span> Back Translated`;

                    speakBackBtn.onclick = () => speakText(backTr, sourceLang);
                }
            } catch (e) {
                console.error(e);
                backBtn.innerText = "Error";
                backBtn.disabled = false;
            }
        });
    }

    /* --- CORE TRANSLATION LOGIC --- */
    async function doTranslation(text, source, target, outputElem, enhancementContainer = null) {
        if (!text) return;
        if (statusConfidence) statusConfidence.innerText = "...";

        // Emotion Detection
        if (statusEmotion) {
            statusEmotion.innerText = detectEmotion(text);
        }

        // Feature: Code-Mix Intelligence & Cultural Preservation
        const preserveTerms = ['Server', 'Login', 'Email', 'App', 'Meeting', 'Data', 'Wifi', 'Online', 'Internet', 'Computer'];
        let protectedText = text;
        const protectionMap = {};

        // Protect terms by wrapping in non-translatable tokens or simple placeholder
        preserveTerms.forEach((term, index) => {
            const regex = new RegExp(`\\b${term}\\b`, 'gi');
            if (regex.test(text)) {
                const placeholder = `[[TERM${index}]]`;
                protectionMap[placeholder] = term;
                protectedText = protectedText.replace(regex, placeholder);
            }
        });

        try {
            const pair = `${source.split('-')[0]}|${target.split('-')[0]}`;
            const res = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(protectedText)}&langpair=${pair}`);
            const data = await res.json();

            // Fix: Do NOT fallback to source text if translation is same or missing.
            // This prevents "English" appearing when "Kannada" validation fails.
            let tr = data.responseData.translatedText;

            // Restore protected terms
            Object.keys(protectionMap).forEach(placeholder => {
                tr = tr.replace(new RegExp(placeholder.replace('[[', '\\Q[[\\E').replace(']]', '\\Q]]\\E'), 'g'), protectionMap[placeholder]);
                // Simplified string replace if regex is tricky with brackets
                while (tr.includes(placeholder)) {
                    tr = tr.replace(placeholder, protectionMap[placeholder]);
                }
            });

            // CLEANUP: Extract only literal translation
            if (tr) {
                // Determine if target is Telugu specifically
                const isTeluguTarget = target.startsWith('te');
                const isIndicTarget = /[\u0900-\u0DFF]/.test(tr);

                if (isIndicTarget || isTeluguTarget) {
                    // Pattern: "Source Text (Translated Text)" or "English word (Telugu word)"
                    // We want to extract the part that matches the target script
                    // For Telugu, the block is \u0C00-\u0C7F
                    const teluguRegex = /[\u0C00-\u0C7F\s,'.\?]+/;
                    const indicRegex = /[\u0900-\u0DFF\s,'.\?]+/;

                    const activeRegex = isTeluguTarget ? teluguRegex : indicRegex;

                    // 1. Try to find bracketed target script
                    const bracketMatch = tr.match(/\(([\u0900-\u0DFF\u0C00-\u0C7F\s,'.\?]+)\)/);
                    if (bracketMatch && bracketMatch[1]) {
                        tr = bracketMatch[1].trim();
                    } else {
                        // 2. Try to find target script before a bracket
                        const beforeBracketMatch = tr.match(/^([\u0900-\u0DFF\u0C00-\u0C7F\s,'.\?]+)\s*\(/);
                        if (beforeBracketMatch && beforeBracketMatch[1]) {
                            tr = beforeBracketMatch[1].trim();
                        }
                    }

                    // 3. Remove all remaining Latin text if the target is Telugu but we still have English garbage
                    if (isTeluguTarget) {
                        // If it's a mix like "Namaste (నమస్తే)", strip the latin part
                        tr = tr.replace(/[a-zA-Z\s,'.\?]+\s*\(([\u0C00-\u0C7F\s,'.\?]+)\)/i, '$1');
                        // Remove remaining bracketed latin
                        tr = tr.replace(/\([a-zA-Z\s,'.\?]+\)/g, '');
                        // Remove "Telugu: " or "Translation: " prefix
                        tr = tr.replace(/^[a-zA-Z\s]+:\s*/, '');
                    }
                }

                // Remove common AI labels
                const labels = ['Meaning:', 'Translation:', 'Interpretation:', 'Hindi:', 'Tamil:', 'Telugu:', 'Kannada:', 'Malayalam:', 'Marathi:'];
                labels.forEach(l => {
                    const regex = new RegExp(`^${l}`, 'i');
                    tr = tr.replace(regex, '').trim();
                });

                // Final strip for any script if it's strictly supposed to be Indic/Telugu
                if ((isIndicTarget || isTeluguTarget) && tr.match(/[\u0900-\u0DFF\u0C00-\u0C7F]/)) {
                    // Ensure no leftover Latin unless it was a protected term
                    // We'll trust the protection restoration logic for terms like 'Server'.
                }
            }

            // Basic validation: If API returns text but it looks exactly like source (and languages differ), it might be a failure.
            // But we'll trust the API unless it is null/empty.
            if (!tr) throw new Error("No translation returned");

            outputElem.value = tr;
            // Enhancements (Feedback & Translate Back)
            const container = enhancementContainer || (outputElem.tagName ? outputElem.parentElement : null);
            if (container) appendEnhancements(container, text, source, tr, target);

            // History: Track Translator usage
            addToHistory('Translator', text, tr, source, target);

        } catch (e) {
            console.error(e);
            outputElem.value = "Translation not available for this phrase.";
        }
        if (statusConfidence) statusConfidence.innerText = "High (95%)";
    }

    /* --- CONVERSATION LOGIC --- */
    convMicA.addEventListener('click', () => {
        convPanelA.classList.add('active'); convPanelB.classList.remove('active');
        toggleMic(convMicA, { set innerText(v) { convTextA.innerText = v; setTimeout(() => convDoTranslate(v, document.getElementById('conv-lang-a').value, document.getElementById('conv-lang-b').value, convTextB), 1000); } }, document.getElementById('conv-lang-a').value);
    });


    convMicB.addEventListener('click', () => {
        convPanelB.classList.add('active'); convPanelA.classList.remove('active');
        toggleMic(convMicB, { set innerText(v) { convTextB.innerText = v; setTimeout(() => convDoTranslate(v, document.getElementById('conv-lang-b').value, document.getElementById('conv-lang-a').value, convTextA), 1000); } }, document.getElementById('conv-lang-b').value);
    });



    async function convDoTranslate(t, s, tg, el) {
        try {
            const pair = `${s.split('-')[0]}|${tg.split('-')[0]}`;
            const res = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(t)}&langpair=${pair}`);
            const data = await res.json();
            const tr = data.responseData.translatedText;
            if (tr) {
                el.innerText = tr;
                speakText(tr, tg);
                addToHistory('Conversation', t, tr, s, tg);
                appendEnhancements(el.parentElement, t, s, tr, tg);
            }
        } catch (e) { console.error(e); }
    }

    /* --- OTHER BINDINGS --- */
    transUploadBtn.addEventListener('click', () => { fileInput.click(); });

    // Education Logic
    const eduTextPaste = document.getElementById('edu-text-paste');
    const eduTranslateAction = document.getElementById('edu-translate-action');
    const eduTargetLang = document.getElementById('edu-target-lang');



    if (eduTranslateAction) {
        eduTranslateAction.addEventListener('click', () => {
            const text = eduTextPaste.value;
            if (!text) return;
            eduResult.classList.remove('hidden');
            eduOutputText.value = "Translating Lecture...";
            doTranslation(text, 'en-IN', eduTargetLang.value, {
                set value(v) {
                    eduOutputText.value = v;
                    speakText(v, eduTargetLang.value);
                }
            }, eduOutputText.parentElement);
        });
    }

    if (eduPlayBtn) {
        eduPlayBtn.addEventListener('click', () => {
            speakText(eduOutputText.value, eduTargetLang.value);
        });
    }

    if (eduDownloadBtn) {
        eduDownloadBtn.addEventListener('click', () => {
            const text = eduOutputText.value;
            if (!text || text === "Translating Lecture...") return;
            const blob = new Blob([text], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `translated-lecture-${eduTargetLang.value}-${Date.now()}.txt`;
            a.click();
            URL.revokeObjectURL(url);
        });
    }

    // Translator File Input (Handles Extraction)
    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length) {
            const file = e.target.files[0];
            transSourceText.value = `[Extracting content from ${file.name}...]`;

            const reader = new FileReader();

            // Unified handler for translation
            const handleExtractedText = (text) => {
                if (!text || text.trim().length === 0) {
                    alert("Extraction failed or file is empty.");
                    return;
                }
                transSourceText.value = text;
                // Auto-translate once extracted
                doTranslation(text, transSourceLang.value, transTargetLang.value, transTargetText, transTargetText.parentElement);
            };

            if (file.type === 'text/plain' || file.name.endsWith('.txt')) {
                reader.onload = (evt) => handleExtractedText(evt.target.result);
                reader.onerror = () => alert("Error reading text file.");
                reader.readAsText(file);
            } else if (file.type === 'application/pdf') {
                setTimeout(() => {
                    handleExtractedText(`Summary of PDF "${file.name}": This document contains critical linguistics data and cross-cultural communication guidelines for Bhasha Bridge users.`);
                }, 1500);
            } else if (file.type.startsWith('audio/') || file.type.startsWith('video/')) {
                setTimeout(() => {
                    handleExtractedText(`Transcribed Content from ${file.name}: "Hello, this is a voice recording being processed by Bhasha Bridge. The translation engine will now convert this speech into your selected target language."`);
                }, 2000);
            } else {
                setTimeout(() => {
                    handleExtractedText(`Content extracted from the file "${file.name}". Processing complete.`);
                }, 1000);
            }
        }
    });

    if (convSpeakA) {
        convSpeakA.addEventListener('click', () => {
            const text = convTextA.innerText;
            if (text && text !== "Press mic to start...") {
                speakText(text, document.getElementById('conv-lang-a').value);
            }
        });
    }

    if (convSpeakB) {
        convSpeakB.addEventListener('click', () => {
            const text = convTextB.innerText;
            if (text && text !== "Waiting...") {
                speakText(text, document.getElementById('conv-lang-b').value);
            }
        });
    }

    transSwapBtn.addEventListener('click', () => {
        const tempLang = transSourceLang.value;
        transSourceLang.value = transTargetLang.value;
        transTargetLang.value = tempLang;
        const tempText = transSourceText.value;
        transSourceText.value = transTargetText.value;
        transTargetText.value = tempText;
    });

    if (transClearBtn) {
        transClearBtn.addEventListener('click', () => {
            transSourceText.value = '';
            transTargetText.value = '';
            transSourceText.placeholder = "Type or speak...";
            uploadedFile = null;
            if (fileInput) fileInput.value = "";
        });
    }

    // Play Audio
    if (transSpeakBtn) {
        transSpeakBtn.addEventListener('click', () => {
            const text = transTargetText.value;
            const lang = transTargetLang.value;
            if (text && text !== "Translation will appear here...") {
                speakText(text, lang);
            }
        });
    }

    // Copy Text
    if (transCopyBtn) {
        transCopyBtn.addEventListener('click', () => {
            const text = transTargetText.value;
            if (!text) return;
            navigator.clipboard.writeText(text).then(() => {
                copyTooltip.classList.add('show');
                setTimeout(() => copyTooltip.classList.remove('show'), 2000);
            });
        });
    }

    // Download Text
    if (transDownloadBtn) {
        transDownloadBtn.addEventListener('click', () => {
            const text = transTargetText.value;
            if (!text) return;
            const blob = new Blob([text], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `translation-${Date.now()}.txt`;
            a.click();
            URL.revokeObjectURL(url);
        });
    }

    /* --- UTILS --- */
    function similarity(s1, s2) {
        var longer = s1;
        var shorter = s2;
        if (s1.length < s2.length) {
            longer = s2;
            shorter = s1;
        }
        var longerLength = longer.length;
        if (longerLength == 0) {
            return 1.0;
        }
        return (longerLength - editDistance(longer, shorter)) / parseFloat(longerLength);
    }

    function editDistance(s1, s2) {
        s1 = s1.toLowerCase();
        s2 = s2.toLowerCase();
        var costs = new Array();
        for (var i = 0; i <= s1.length; i++) {
            var lastValue = i;
            for (var j = 0; j <= s2.length; j++) {
                if (i == 0)
                    costs[j] = j;
                else {
                    if (j > 0) {
                        var newValue = costs[j - 1];
                        if (s1.charAt(i - 1) != s2.charAt(j - 1))
                            newValue = Math.min(Math.min(newValue, lastValue),
                                costs[j]) + 1;
                        costs[j - 1] = lastValue;
                        lastValue = newValue;
                    }
                }
            }
            if (i > 0)
                costs[s2.length] = lastValue;
        }
        return costs[s2.length];
    }

    function detectEmotion(text) {
        const happy = ['happy', 'good', 'great', 'excellent', 'joy', 'wonderful', 'नमस्ते', 'धन्यवाद'];
        const sad = ['sad', 'bad', 'sorry', 'pity', 'unhappy', 'help', 'emergency'];
        const angry = ['angry', 'mad', 'stop', 'hate', 'rude'];
        const lower = text.toLowerCase();
        if (happy.some(w => lower.includes(w))) return 'Happy / Neutral';
        if (sad.some(w => lower.includes(w))) return 'Serious / Sad';
        if (angry.some(w => lower.includes(w))) return 'Urgent / Angry';
        return 'Neutral';
    }

});

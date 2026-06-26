/* ═══════════════════════════════════════════════════════════
   LingoVault — App Logic
   Interactive Language Learner with Offline Sync
   ═══════════════════════════════════════════════════════════ */

// ── Database (Spanish, French, German) ─────────────────────────
const db = {
    // 🇪🇸 SPANISH
    es: {
        voiceCode: 'es-ES',
        vocab: [
            { id: 'es_v1', target: 'El sol', translation: 'The sun', category: 'Noun', example: 'El sol brilla hoy.', exampleTranslation: 'The sun is shining today.' },
            { id: 'es_v2', target: 'La manzana', translation: 'The apple', category: 'Noun', example: 'Me gusta comer una manzana roja.', exampleTranslation: 'I like to eat a red apple.' },
            { id: 'es_v3', target: 'Correr', translation: 'To run', category: 'Verb', example: 'Ella puede correr muy rápido.', exampleTranslation: 'She can run very fast.' },
            { id: 'es_v4', target: 'Hermoso', translation: 'Beautiful', category: 'Adjective', example: 'Es un día hermoso hoy.', exampleTranslation: 'It is a beautiful day today.' },
            { id: 'es_v5', target: 'El libro', translation: 'The book', category: 'Noun', example: 'Estoy leyendo un libro interesante.', exampleTranslation: 'I am reading an interesting book.' }
        ],
        phrases: [
            { id: 'es_p1', target: '¿Cómo estás?', translation: 'How are you?', category: 'Greeting', example: 'Hola, ¿cómo estás hoy?', exampleTranslation: 'Hello, how are you today?' },
            { id: 'es_p2', target: 'Muchas gracias', translation: 'Thank you very much', category: 'Polite', example: 'Muchas gracias por la ayuda.', exampleTranslation: 'Thank you very much for the help.' },
            { id: 'es_p3', target: '¿Dónde está el baño?', translation: 'Where is the bathroom?', category: 'Travel', example: 'Disculpe, ¿dónde está el baño?', exampleTranslation: 'Excuse me, where is the bathroom?' },
            { id: 'es_p4', target: '¡Buen provecho!', translation: 'Enjoy your meal!', category: 'Dining', example: '¡Buen provecho a todos!', exampleTranslation: 'Enjoy your meal everyone!' },
            { id: 'es_p5', target: 'Mucho gusto', translation: 'Nice to meet you', category: 'Greeting', example: 'Hola, me llamo Juan. Mucho gusto.', exampleTranslation: 'Hello, my name is Juan. Nice to meet you.' }
        ],
        grammar: [
            { id: 'es_g1', target: 'Yo tengo / Tú tienes', translation: 'I have / You have (Tener)', category: 'Verb Conjugation', example: 'Yo tengo un perro, ¿tú tienes uno?', exampleTranslation: 'I have a dog, do you have one?' },
            { id: 'es_g2', target: 'Ser vs. Estar', translation: 'Permanent vs. Temporary state of Being', category: 'Verbs', example: 'Yo soy de España, pero estoy en Londres hoy.', exampleTranslation: 'I am from Spain, but I am in London today.' },
            { id: 'es_g3', target: 'Los artículos masculinos', translation: 'Masculine articles (el, los)', category: 'Articles', example: 'El carro es azul, los carros son nuevos.', exampleTranslation: 'The car is blue, the cars are new.' },
            { id: 'es_g4', target: 'Los artículos femeninos', translation: 'Feminine articles (la, las)', category: 'Articles', example: 'La casa es grande, las casas son antiguas.', exampleTranslation: 'The house is big, the houses are old.' },
            { id: 'es_g5', target: 'Me gusta / Nos gusta', translation: 'I like / We like', category: 'Verbs', example: 'Me gusta la música, nos gusta bailar.', exampleTranslation: 'I like music, we like to dance.' }
        ]
    },
    // 🇫🇷 FRENCH
    fr: {
        voiceCode: 'fr-FR',
        vocab: [
            { id: 'fr_v1', target: 'Le soleil', translation: 'The sun', category: 'Noun', example: 'Le soleil brille aujourd\'hui.', exampleTranslation: 'The sun is shining today.' },
            { id: 'fr_v2', target: 'La pomme', translation: 'The apple', category: 'Noun', example: 'J\'aime manger une pomme rouge.', exampleTranslation: 'I like to eat a red apple.' },
            { id: 'fr_v3', target: 'Courir', translation: 'To run', category: 'Verb', example: 'Elle peut courir très vite.', exampleTranslation: 'She can run very fast.' },
            { id: 'fr_v4', target: 'Beau / Belle', translation: 'Beautiful', category: 'Adjective', example: 'C\'est une belle journée.', exampleTranslation: 'It is a beautiful day.' },
            { id: 'fr_v5', target: 'Le livre', translation: 'The book', category: 'Noun', example: 'Je lis un livre intéressant.', exampleTranslation: 'I am reading an interesting book.' }
        ],
        phrases: [
            { id: 'fr_p1', target: 'Comment ça va ?', translation: 'How is it going?', category: 'Greeting', example: 'Salut ! Comment ça va ?', exampleTranslation: 'Hi! How is it going?' },
            { id: 'fr_p2', target: 'Merci beaucoup', translation: 'Thank you very much', category: 'Polite', example: 'Merci beaucoup pour votre aide.', exampleTranslation: 'Thank you very much for your help.' },
            { id: 'fr_p3', target: 'Où sont les toilettes ?', translation: 'Where are the toilets?', category: 'Travel', example: 'Excusez-moi, où sont les toilettes ?', exampleTranslation: 'Excuse me, where are the toilets?' },
            { id: 'fr_p4', target: 'Bon appétit !', translation: 'Enjoy your meal!', category: 'Dining', example: 'Bon appétit à tous !', exampleTranslation: 'Enjoy your meal everyone!' },
            { id: 'fr_p5', target: 'Enchanté', translation: 'Nice to meet you', category: 'Greeting', example: 'Je m\'appelle Pierre. Enchanté.', exampleTranslation: 'My name is Pierre. Nice to meet you.' }
        ],
        grammar: [
            { id: 'fr_g1', target: 'J\'ai / Tu as', translation: 'I have / You have (Avoir)', category: 'Verb Conjugation', example: 'J\'ai un chien, tu as un chat.', exampleTranslation: 'I have a dog, you have a cat.' },
            { id: 'fr_g2', target: 'Je suis / Tu es', translation: 'I am / You are (Être)', category: 'Verb Conjugation', example: 'Je suis fatigué, tu es en retard.', exampleTranslation: 'I am tired, you are late.' },
            { id: 'fr_g3', target: 'Articles définis', translation: 'Definite articles (le, la, les)', category: 'Articles', example: 'Le chat, la table, les livres.', exampleTranslation: 'The cat, the table, the books.' },
            { id: 'fr_g4', target: 'Articles indéfinis', translation: 'Indefinite articles (un, une, des)', category: 'Articles', example: 'Un homme, une femme, des enfants.', exampleTranslation: 'A man, a woman, some children.' },
            { id: 'fr_g5', target: 'Est-ce que... ?', translation: 'Is it that... ? (Question formation)', category: 'Questions', example: 'Est-ce que tu aimes le café ?', exampleTranslation: 'Do you like coffee?' }
        ]
    },
    // 🇩🇪 GERMAN
    de: {
        voiceCode: 'de-DE',
        vocab: [
            { id: 'de_v1', target: 'Die Sonne', translation: 'The sun', category: 'Noun', example: 'Die Sonne scheint heute.', exampleTranslation: 'The sun is shining today.' },
            { id: 'de_v2', target: 'Der Apfel', translation: 'The apple', category: 'Noun', example: 'Ich esse gerne einen roten Apfel.', exampleTranslation: 'I like to eat a red apple.' },
            { id: 'de_v3', target: 'Laufen', translation: 'To run / walk', category: 'Verb', example: 'Sie kann sehr schnell laufen.', exampleTranslation: 'She can run very fast.' },
            { id: 'de_v4', target: 'Schön', translation: 'Beautiful', category: 'Adjective', example: 'Es ist ein schöner Tag heute.', exampleTranslation: 'It is a beautiful day today.' },
            { id: 'de_v5', target: 'Das Buch', translation: 'The book', category: 'Noun', example: 'Ich lese ein interessantes Buch.', exampleTranslation: 'I am reading an interesting book.' }
        ],
        phrases: [
            { id: 'de_p1', target: 'Wie geht es dir?', translation: 'How are you?', category: 'Greeting', example: 'Hallo, wie geht es dir heute?', exampleTranslation: 'Hello, how are you today?' },
            { id: 'de_p2', target: 'Vielen Dank', translation: 'Thank you very much', category: 'Polite', example: 'Vielen Dank für das Geschenk.', exampleTranslation: 'Thank you very much for the gift.' },
            { id: 'de_p3', target: 'Wo ist die Toilette?', translation: 'Where is the bathroom?', category: 'Travel', example: 'Entschuldigung, wo ist die Toilette?', exampleTranslation: 'Excuse me, where is the toilet?' },
            { id: 'de_p4', target: 'Guten Appetit!', translation: 'Enjoy your meal!', category: 'Dining', example: 'Guten Appetit an alle!', exampleTranslation: 'Enjoy your meal everyone!' },
            { id: 'de_p5', target: 'Freut mich', translation: 'Nice to meet you', category: 'Greeting', example: 'Ich heiße Max. Freut mich.', exampleTranslation: 'My name is Max. Nice to meet you.' }
        ],
        grammar: [
            { id: 'de_g1', target: 'Ich habe / Du hast', translation: 'I have / You have (Haben)', category: 'Verb Conjugation', example: 'Ich habe ein Auto, du hast ein Fahrrad.', exampleTranslation: 'I have a car, you have a bicycle.' },
            { id: 'de_g2', target: 'Ich bin / Du bist', translation: 'I am / You are (Sein)', category: 'Verb Conjugation', example: 'Ich bin müde, du bist pünktlich.', exampleTranslation: 'I am tired, you are on time.' },
            { id: 'de_g3', target: 'Die vier Fälle', translation: 'The four cases (Nominative, Accusative, Dative, Genitive)', category: 'Cases', example: 'Der Hund (Nom), den Hund (Akk), dem Hund (Dat).', exampleTranslation: 'The dog (subject), the dog (direct object), to the dog.' },
            { id: 'de_g4', target: 'Die Artikel (der, die, das)', translation: 'Genders (Masculine, Feminine, Neuter)', category: 'Articles', example: 'Der Mann, die Frau, das Kind.', exampleTranslation: 'The man, the woman, the child.' },
            { id: 'de_g5', target: 'Modalverben (können, müssen)', translation: 'Modal verbs (can, must)', category: 'Verbs', example: 'Ich kann Deutsch sprechen, ich muss lernen.', exampleTranslation: 'I can speak German, I must learn.' }
        ]
    }
};

// ── State ─────────────────────────────────────────────────────
let activeLang = 'es';
let activeCategory = 'vocab';
let activeCardIdx = 0;

// User learning data
let progress = JSON.parse(localStorage.getItem('lingoProgress')) || {
    streak: 0,
    lastActiveDate: null,
    learnedIds: [],
    quizzesCount: 0,
    totalQuizScore: 0,
    totalQuizQuestions: 0
};

// Active Quiz state
let quizCategory = '';
let quizQuestions = [];
let quizCurrentIdx = 0;
let quizScore = 0;
let answeredCorrectly = false;

// ── DOM Elements ──────────────────────────────────────────────
const app                  = document.getElementById('app');
const splashScreen         = document.getElementById('splash-screen');

const languageSelect       = document.getElementById('language-select');
const headerTitle          = document.getElementById('header-title');
const headerTagline        = document.getElementById('header-tagline');

// Views
const learnView            = document.getElementById('learn-view');
const quizView             = document.getElementById('quiz-view');
const progressView         = document.getElementById('progress-view');

// Nav buttons
const navLearn             = document.getElementById('nav-learn');
const navQuiz              = document.getElementById('nav-quiz');
const navProgress          = document.getElementById('nav-progress');

// Flashcard Elements
const categoryTabs         = document.querySelectorAll('.category-tab');
const flashcard            = document.getElementById('flashcard');
const cardTag              = document.getElementById('card-tag');
const cardWordFront        = document.getElementById('card-word-front');
const cardWordBack         = document.getElementById('card-word-back');
const cardTranslation      = document.getElementById('card-translation');
const cardExample          = document.getElementById('card-example');
const cardExampleTrans     = document.getElementById('card-example-translation');

const prevCardBtn          = document.getElementById('prev-card-btn');
const nextCardBtn          = document.getElementById('next-card-btn');
const speakBtn             = document.getElementById('speak-btn');
const markLearnedBtn       = document.getElementById('mark-learned-btn');

// Quiz Elements
const quizSetup            = document.getElementById('quiz-setup');
const quizActive           = document.getElementById('quiz-active');
const quizResults          = document.getElementById('quiz-results');
const quizStartBtns        = document.querySelectorAll('.quiz-start-btn');
const quizProgressFill     = document.getElementById('quiz-progress-fill');
const quizQuestionNumber   = document.getElementById('quiz-question-number');
const quizScoreBadge       = document.getElementById('quiz-score-badge');
const quizTarget           = document.getElementById('quiz-target');
const quizOptions          = document.getElementById('quiz-options');
const quizNextQuestion     = document.getElementById('quiz-next-question');
const resultsScore         = document.getElementById('results-score');
const resultsTotal         = document.getElementById('results-total');
const streakAwardBox       = document.getElementById('streak-award-box');
const quizFinishBtn        = document.getElementById('quiz-finish-btn');

// Stats Elements
const statStreak           = document.getElementById('stat-streak');
const statLearnedCount     = document.getElementById('stat-learned-count');
const statQuizzes          = document.getElementById('stat-quizzes');
const statAvgScore         = document.getElementById('stat-avg-score');
const learnedList          = document.getElementById('learned-list');
const resetProgressBtn     = document.getElementById('reset-progress-btn');

const toast                = document.getElementById('toast');

// ── Initialize App ────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    // Load local storage language if exists
    const storedLang = localStorage.getItem('lingoLang');
    if (storedLang) {
        activeLang = storedLang;
        languageSelect.value = activeLang;
    }

    checkStreak();
    updateStatsDashboard();

    // Show main interface
    setTimeout(() => {
        app.classList.remove('hidden');
        renderCard();
    }, 800);

    setTimeout(() => {
        splashScreen.style.display = 'none';
    }, 2800);
});

// ── Tab Navigation ────────────────────────────────────────────
navLearn.addEventListener('click', () => switchTab('learn'));
navQuiz.addEventListener('click', () => switchTab('quiz'));
navProgress.addEventListener('click', () => switchTab('progress'));

function switchTab(tabName) {
    [navLearn, navQuiz, navProgress].forEach(btn => btn.classList.remove('active'));
    [learnView, quizView, progressView].forEach(view => view.classList.add('hidden'));

    if (tabName === 'learn') {
        navLearn.classList.add('active');
        learnView.classList.remove('hidden');
        headerTitle.textContent = "LingoVault";
        headerTagline.textContent = "Learn & Practice";
        renderCard();
    } else if (tabName === 'quiz') {
        navQuiz.classList.add('active');
        quizView.classList.remove('hidden');
        headerTitle.textContent = "Practice Quiz";
        headerTagline.textContent = "Test your skills";
        showQuizSetup();
    } else if (tabName === 'progress') {
        navProgress.classList.add('active');
        progressView.classList.remove('hidden');
        headerTitle.textContent = "My Progress";
        headerTagline.textContent = "Learning statistics";
        updateStatsDashboard();
    }
}

// ── Language Selector ─────────────────────────────────────────
languageSelect.addEventListener('change', (e) => {
    activeLang = e.target.value;
    localStorage.setItem('lingoLang', activeLang);
    activeCardIdx = 0;
    
    // Reset flashcard state
    flashcard.classList.remove('flipped');
    
    // Refresh content based on new language
    if (!learnView.classList.contains('hidden')) {
        renderCard();
    } else if (!quizView.classList.contains('hidden')) {
        showQuizSetup();
    } else if (!progressView.classList.contains('hidden')) {
        updateStatsDashboard();
    }

    showToast(`Switched to ${languageSelect.options[languageSelect.selectedIndex].text.split(' ')[0]}`);
});

// ── Learn: Flashcard Category Tabs ────────────────────────────
categoryTabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
        categoryTabs.forEach(t => t.classList.remove('active'));
        e.target.classList.add('active');
        activeCategory = e.target.getAttribute('data-category');
        activeCardIdx = 0;
        flashcard.classList.remove('flipped');
        renderCard();
    });
});

// Flip card on tap
flashcard.addEventListener('click', () => {
    flashcard.classList.toggle('flipped');
});

// Render flashcard
function renderCard() {
    const list = db[activeLang][activeCategory];
    if (!list || list.length === 0) return;

    const item = list[activeCardIdx];
    
    // Update card face content
    cardTag.textContent = item.category;
    cardWordFront.textContent = item.target;
    cardWordBack.textContent = item.target;
    cardTranslation.textContent = item.translation;
    cardExample.textContent = item.example;
    cardExampleTrans.textContent = item.exampleTranslation;

    // Check learned status
    if (progress.learnedIds.includes(item.id)) {
        markLearnedBtn.classList.add('learned');
    } else {
        markLearnedBtn.classList.remove('learned');
    }
}

// Next / Previous buttons
prevCardBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const list = db[activeLang][activeCategory];
    activeCardIdx = (activeCardIdx - 1 + list.length) % list.length;
    flashcard.classList.remove('flipped');
    setTimeout(renderCard, 100);
});

nextCardBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const list = db[activeLang][activeCategory];
    activeCardIdx = (activeCardIdx + 1) % list.length;
    flashcard.classList.remove('flipped');
    setTimeout(renderCard, 100);
});

// Speak Pronunciation Button
speakBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const list = db[activeLang][activeCategory];
    const item = list[activeCardIdx];
    const voiceCode = db[activeLang].voiceCode;

    if ('speechSynthesis' in window) {
        // Cancel any active speak processes
        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(item.target);
        utterance.lang = voiceCode;
        
        // Find suitable voice if possible
        const voices = window.speechSynthesis.getVoices();
        const voice = voices.find(v => v.lang.includes(voiceCode));
        if (voice) utterance.voice = voice;

        window.speechSynthesis.speak(utterance);
        showToast('🔊 Speaking...');
    } else {
        showToast('❌ Audio not supported');
    }
});

// Mark word as learned
markLearnedBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const list = db[activeLang][activeCategory];
    const item = list[activeCardIdx];

    const idx = progress.learnedIds.indexOf(item.id);
    if (idx === -1) {
        progress.learnedIds.push(item.id);
        markLearnedBtn.classList.add('learned');
        showToast('✅ Marked as learned!');
        updateStreak();
    } else {
        progress.learnedIds.splice(idx, 1);
        markLearnedBtn.classList.remove('learned');
        showToast('Removed from learned');
    }

    saveProgressToStorage();
});

// ── Quiz Logic ────────────────────────────────────────────────
quizStartBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const category = btn.getAttribute('data-category');
        startQuiz(category);
    });
});

function showQuizSetup() {
    quizSetup.classList.remove('hidden');
    quizActive.classList.add('hidden');
    quizResults.classList.add('hidden');
}

function startQuiz(category) {
    quizCategory = category;
    
    // Pool all items for the category in selected language
    const itemPool = db[activeLang][category];
    if (!itemPool || itemPool.length < 3) {
        showToast("Add more cards to start a quiz!");
        return;
    }

    // Shuffle pool and slice 5 questions (or total length)
    quizQuestions = shuffle([...itemPool]).slice(0, 5);
    quizCurrentIdx = 0;
    quizScore = 0;

    // Show active quiz view
    quizSetup.classList.add('hidden');
    quizActive.classList.remove('hidden');
    quizResults.classList.add('hidden');

    loadQuestion();
}

function loadQuestion() {
    quizNextQuestion.classList.add('hidden');
    
    // Set question progress bar
    const progressPercent = ((quizCurrentIdx) / quizQuestions.length) * 100;
    quizProgressFill.style.width = `${progressPercent}%`;

    quizQuestionNumber.textContent = `Question ${quizCurrentIdx + 1} of ${quizQuestions.length}`;
    quizScoreBadge.textContent = `Score: ${quizScore}`;

    const currentItem = quizQuestions[quizCurrentIdx];
    quizTarget.textContent = currentItem.target;

    // Generate option list (1 correct, 3 wrong from pool)
    const options = [currentItem.translation];
    
    // Pull other random translations
    const otherTranslations = db[activeLang][quizCategory]
        .filter(item => item.id !== currentItem.id)
        .map(item => item.translation);

    const shuffledOthers = shuffle(otherTranslations);
    
    // Push unique incorrect answers until we have 4 options
    for (let t of shuffledOthers) {
        if (options.length >= 4) break;
        if (!options.includes(t)) {
            options.push(t);
        }
    }

    // If pool is small, duplicate options just in case
    while (options.length < 4) {
        options.push("Wrong option " + options.length);
    }

    // Shuffle the final 4 options
    const finalOptions = shuffle(options);

    // Render options
    quizOptions.innerHTML = '';
    finalOptions.forEach(optText => {
        const optBtn = document.createElement('button');
        optBtn.className = 'quiz-option';
        optBtn.textContent = optText;
        optBtn.addEventListener('click', () => checkAnswer(optBtn, optText, currentItem.translation));
        quizOptions.appendChild(optBtn);
    });
}

function checkAnswer(selectedBtn, selectedText, correctText) {
    const allOptions = quizOptions.querySelectorAll('.quiz-option');
    allOptions.forEach(opt => opt.classList.add('disabled'));

    if (selectedText === correctText) {
        selectedBtn.classList.add('correct');
        quizScore++;
        quizScoreBadge.textContent = `Score: ${quizScore}`;
        showToast('⭐ Correct!');
    } else {
        selectedBtn.classList.add('wrong');
        
        // Highlight correct option
        allOptions.forEach(opt => {
            if (opt.textContent === correctText) {
                opt.classList.add('correct');
            }
        });
        showToast('❌ Incorrect');
    }

    quizNextQuestion.classList.remove('hidden');
}

quizNextQuestion.addEventListener('click', () => {
    quizCurrentIdx++;
    if (quizCurrentIdx < quizQuestions.length) {
        loadQuestion();
    } else {
        showQuizResults();
    }
});

function showQuizResults() {
    quizActive.classList.add('hidden');
    quizResults.classList.remove('hidden');

    resultsScore.textContent = quizScore;
    resultsTotal.textContent = quizQuestions.length;

    // Save quiz results
    progress.quizzesCount++;
    progress.totalQuizScore += quizScore;
    progress.totalQuizQuestions += quizQuestions.length;
    
    updateStreak();
    saveProgressToStorage();
}

quizFinishBtn.addEventListener('click', () => {
    showQuizSetup();
});

// Helper: Shuffle array
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// ── Progress: Stats & List Management ────────────────────────
function updateStatsDashboard() {
    statStreak.textContent = `${progress.streak} ${progress.streak === 1 ? 'Day' : 'Days'}`;
    statLearnedCount.textContent = progress.learnedIds.length;
    statQuizzes.textContent = progress.quizzesCount;

    const avg = progress.totalQuizQuestions > 0 
        ? Math.round((progress.totalQuizScore / progress.totalQuizQuestions) * 100) 
        : 0;
    statAvgScore.textContent = `${avg}%`;

    // Render list of learned words
    renderLearnedList();
}

function renderLearnedList() {
    learnedList.innerHTML = '';
    
    // Find all items matches learnedIds across all languages and categories
    const learnedItems = [];
    Object.keys(db).forEach(langKey => {
        const langData = db[langKey];
        ['vocab', 'phrases', 'grammar'].forEach(catKey => {
            const list = langData[catKey];
            list.forEach(item => {
                if (progress.learnedIds.includes(item.id)) {
                    learnedItems.push({
                        ...item,
                        langName: langKey === 'es' ? 'Spanish' : langKey === 'fr' ? 'French' : 'German',
                        langFlag: langKey === 'es' ? '🇪🇸' : langKey === 'fr' ? '🇫🇷' : '🇩🇪'
                    });
                }
            });
        });
    });

    if (learnedItems.length === 0) {
        learnedList.innerHTML = `
            <div class="no-saved-quotes" style="padding: 30px 20px;">
                <p class="empty-title" style="font-size: 15px;">No words learned yet</p>
                <p class="empty-desc" style="font-size: 12px;">Flip cards in Learn tab and click the checkmark to add them here.</p>
            </div>
        `;
        return;
    }

    learnedItems.forEach(item => {
        const div = document.createElement('div');
        div.className = 'learned-item';
        div.innerHTML = `
            <div class="learned-info">
                <span class="learned-word">${item.target} ${item.langFlag}</span>
                <span class="learned-trans">${item.translation} (${item.category})</span>
            </div>
            <button class="unlearn-btn" data-id="${item.id}" aria-label="Unlearn word">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
        `;

        div.querySelector('.unlearn-btn').addEventListener('click', (e) => {
            const id = e.currentTarget.getAttribute('data-id');
            const idx = progress.learnedIds.indexOf(id);
            if (idx !== -1) {
                progress.learnedIds.splice(idx, 1);
                saveProgressToStorage();
                updateStatsDashboard();
                showToast('Removed word from learned');
            }
        });

        learnedList.appendChild(div);
    });
}

// Reset all progress
resetProgressBtn.addEventListener('click', () => {
    if (confirm('Are you sure you want to reset all your learning statistics, streak, and learned words? This cannot be undone.')) {
        progress = {
            streak: 0,
            lastActiveDate: null,
            learnedIds: [],
            quizzesCount: 0,
            totalQuizScore: 0,
            totalQuizQuestions: 0
        };
        saveProgressToStorage();
        updateStatsDashboard();
        showToast('🧹 Progress reset successfully');
    }
});

// ── Daily Streak Handlers ─────────────────────────────────────
function checkStreak() {
    if (!progress.lastActiveDate) return;

    const today = new Date().toDateString();
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    const lastActive = new Date(progress.lastActiveDate).toDateString();

    if (lastActive !== today && lastActive !== yesterday) {
        // Streak lost
        progress.streak = 0;
        saveProgressToStorage();
    }
}

function updateStreak() {
    const today = new Date().toDateString();
    
    if (progress.lastActiveDate) {
        const lastActive = new Date(progress.lastActiveDate).toDateString();
        
        if (lastActive === today) return; // Already logged/learned today
        
        const yesterday = new Date(Date.now() - 86400000).toDateString();
        if (lastActive === yesterday) {
            progress.streak++;
        } else {
            progress.streak = 1;
        }
    } else {
        progress.streak = 1;
    }
    
    progress.lastActiveDate = new Date().getTime();
    saveProgressToStorage();
}

function saveProgressToStorage() {
    localStorage.setItem('lingoProgress', JSON.stringify(progress));
}

// ── Toast Notification ────────────────────────────────────────
function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2200);
}

// ── Service Worker Registration ───────────────────────────────
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js').catch(() => {});
    });
}

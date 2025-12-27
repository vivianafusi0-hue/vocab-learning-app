/* ========================================
   VocabLearn - Application JavaScript
   ======================================== */

// ========================================
// Vocabulary Data
// ========================================
const vocabulary = {
    unit1: {
        id: 'unit1',
        title: 'People at Work',
        titleIT: 'Persone al Lavoro',
        icon: '👨‍💼',
        gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        words: [
            { en: 'teacher', it: 'insegnante', emoji: '👩‍🏫' },
            { en: 'vet', it: 'veterinario', emoji: '🐕‍🦺', image: 'images/vet.png' },
            { en: 'bus driver', it: 'conducente di autobus', emoji: '👨‍✈️', image: 'images/bus_driver.png' },
            { en: 'doctor', it: 'dottore', emoji: '👨‍⚕️' },
            { en: 'chef', it: 'cuoco', emoji: '👨‍🍳' },
            { en: 'factory worker', it: 'operaio', emoji: '👷' },
            { en: 'waiter', it: 'cameriere', emoji: '🍽️', image: 'images/waiter.png' },
            { en: 'clerk', it: 'impiegato', emoji: '👨‍💼' },
            { en: 'farmer', it: 'contadino', emoji: '👨‍🌾' },
            { en: 'engineer', it: 'ingegnere', emoji: '⚙️', image: 'images/engineer.png' },
            { en: 'actor', it: 'attore', emoji: '🎭' },
            { en: 'police officer', it: 'poliziotto', emoji: '👮' }
        ]
    },
    unit2: {
        id: 'unit2',
        title: 'Actions',
        titleIT: 'Azioni',
        icon: '🏃',
        gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        words: [
            { en: 'crying', it: 'piangere', emoji: '😢' },
            { en: 'laughing', it: 'ridere', emoji: '😂' },
            { en: 'standing', it: 'stare in piedi', emoji: '🧍' },
            { en: 'sitting', it: 'stare seduto', emoji: '🧘' },
            { en: 'walking', it: 'camminare', emoji: '🚶' },
            { en: 'running', it: 'correre', emoji: '🏃' },
            { en: 'playing', it: 'giocare', emoji: '🎮', image: 'images/playing.png' },
            { en: 'dancing', it: 'ballare', emoji: '💃' },
            { en: 'talking', it: 'parlare', emoji: '🗣️' },
            { en: 'sleeping', it: 'dormire', emoji: '😴' }
        ]
    },
    unit3: {
        id: 'unit3',
        title: 'Modern Gadgets',
        titleIT: 'Dispositivi Moderni',
        icon: '📱',
        gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        words: [
            { en: 'laptop', it: 'computer portatile', emoji: '💻' },
            { en: 'phone', it: 'telefono', emoji: '📱' },
            { en: 'watch', it: 'orologio', emoji: '⌚' },
            { en: 'headphones', it: 'cuffie', emoji: '🎧' },
            { en: 'tablet', it: 'tablet', emoji: '📋', image: 'images/tablet.png' },
            { en: 'TV', it: 'televisore', emoji: '🖥️' },
            { en: 'GPS', it: 'navigatore satellitare', emoji: '🗺️' },
            { en: 'camera', it: 'macchina fotografica', emoji: '📷' },
            { en: 'printer', it: 'stampante', emoji: '🖨️' },
            { en: 'controller', it: 'telecomando', emoji: '🎮' }
        ]
    },
    unit4: {
        id: 'unit4',
        title: 'Faster and Slower',
        titleIT: 'Più Veloce e Più Lento',
        icon: '⚡',
        gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        words: [
            { en: 'young', it: 'giovane', emoji: '👶' },
            { en: 'old', it: 'vecchio', emoji: '👴' },
            { en: 'strong', it: 'forte', emoji: '💪' },
            { en: 'weak', it: 'debole', emoji: '🥀' },
            { en: 'short', it: 'basso', emoji: '🐁' },
            { en: 'tall', it: 'alto', emoji: '🦒' },
            { en: 'heavy', it: 'pesante', emoji: '🐘' },
            { en: 'light', it: 'leggero', emoji: '🪶' },
            { en: 'slow', it: 'lento', emoji: '🐢' },
            { en: 'fast', it: 'veloce', emoji: '⚡' },
            { en: 'expensive', it: 'caro', emoji: '💰' },
            { en: 'cheap', it: 'economico', emoji: '💵' }
        ]
    },
    unit5: {
        id: 'unit5',
        title: 'Around Town',
        titleIT: 'In Città',
        icon: '🏙️',
        gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
        words: [
            { en: 'museum', it: 'museo', emoji: '🏛️' },
            { en: 'bank', it: 'banca', emoji: '🏦' },
            { en: 'supermarket', it: 'supermercato', emoji: '🛒' },
            { en: 'train station', it: 'stazione ferroviaria', emoji: '🚂' },
            { en: 'stadium', it: 'stadio', emoji: '🏟️' },
            { en: 'post office', it: 'ufficio postale', emoji: '📮' },
            { en: 'hospital', it: 'ospedale', emoji: '🏥' },
            { en: 'hotel', it: 'albergo', emoji: '🏨' },
            { en: 'library', it: 'biblioteca', emoji: '📚' },
            { en: 'police station', it: 'stazione di polizia', emoji: '🚔' },
            { en: 'petrol station', it: 'benzinaio', emoji: '⛽' },
            { en: 'factory', it: 'fabbrica', emoji: '🏭' }
        ]
    }
};

// ========================================
// Application State
// ========================================
const state = {
    currentSection: 'home',
    currentUnit: null,
    currentWordIndex: 0,

    // Game state
    gameActive: false,
    gameUnit: 'all',
    gameWords: [],
    currentQuestion: 0,
    totalQuestions: 10,
    score: 0,
    streak: 0,
    correctAnswers: 0,
    currentCorrectWord: null,
    selectedCorrectCount: 0,  // Track how many correct answers selected (need 2)
    hasSelectedWrong: false   // Track if user selected a wrong answer
};

// ========================================
// DOM Elements
// ========================================
const elements = {
    // Navigation
    navBtns: document.querySelectorAll('.nav-btn'),

    // Sections
    homeSection: document.getElementById('home-section'),
    learnSection: document.getElementById('learn-section'),
    gameSection: document.getElementById('game-section'),

    // Home
    startLearn: document.getElementById('start-learn'),
    startGame: document.getElementById('start-game'),

    // Learn - Unit Selector
    unitSelector: document.getElementById('unit-selector'),
    unitGrid: document.getElementById('unit-grid'),

    // Learn - Vocab Cards
    vocabContainer: document.getElementById('vocab-container'),
    backToUnits: document.getElementById('back-to-units'),
    currentUnitTitle: document.getElementById('current-unit-title'),
    vocabImage: document.getElementById('vocab-image'),
    wordEn: document.getElementById('word-en'),
    wordIt: document.getElementById('word-it'),
    prevWord: document.getElementById('prev-word'),
    nextWord: document.getElementById('next-word'),
    currentIndex: document.getElementById('current-index'),
    totalWords: document.getElementById('total-words'),
    progressFill: document.getElementById('progress-fill'),

    // Game - Start
    gameStart: document.getElementById('game-start'),
    gameUnitSelect: document.getElementById('game-unit-select'),
    startGameBtn: document.getElementById('start-game-btn'),

    // Game - Play
    gamePlay: document.getElementById('game-play'),
    scoreEl: document.getElementById('score'),
    streakEl: document.getElementById('streak'),
    quitGame: document.getElementById('quit-game'),
    questionNum: document.getElementById('question-num'),
    totalQuestionsEl: document.getElementById('total-questions'),
    gameImage: document.getElementById('game-image'),
    optionsGrid: document.getElementById('options-grid'),
    feedbackOverlay: document.getElementById('feedback-overlay'),
    feedbackIcon: document.getElementById('feedback-icon'),
    feedbackText: document.getElementById('feedback-text'),
    correctAnswer: document.getElementById('correct-answer'),

    // Game - Results
    gameResults: document.getElementById('game-results'),
    finalScore: document.getElementById('final-score'),
    correctCount: document.getElementById('correct-count'),
    accuracy: document.getElementById('accuracy'),
    resultsMessage: document.getElementById('results-message'),
    playAgain: document.getElementById('play-again'),
    goLearn: document.getElementById('go-learn')
};

// ========================================
// Navigation Functions
// ========================================
function switchSection(sectionName) {
    state.currentSection = sectionName;

    // Update nav buttons
    elements.navBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.section === sectionName);
    });

    // Update sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });

    const targetSection = document.getElementById(`${sectionName}-section`);
    if (targetSection) {
        targetSection.classList.add('active');
    }

    // Reset learn section to unit selector
    if (sectionName === 'learn') {
        showUnitSelector();
    }

    // Reset game to start screen
    if (sectionName === 'game') {
        showGameStart();
    }

    // Display stats when switching to stats section
    if (sectionName === 'stats') {
        displayStats();
    }
}

// ========================================
// Learn Section Functions
// ========================================
function initUnitGrid() {
    elements.unitGrid.innerHTML = '';

    Object.values(vocabulary).forEach(unit => {
        const card = document.createElement('div');
        card.className = 'unit-card';
        card.innerHTML = `
            <div class="unit-icon">${unit.icon}</div>
            <h3 class="unit-name">${unit.title}</h3>
            <p class="unit-name-it">${unit.titleIT}</p>
            <span class="unit-count">${unit.words.length} parole</span>
        `;
        card.addEventListener('click', () => loadUnit(unit.id));
        elements.unitGrid.appendChild(card);
    });
}

function showUnitSelector() {
    elements.unitSelector.classList.remove('hidden');
    elements.vocabContainer.classList.add('hidden');
    state.currentUnit = null;
    state.currentWordIndex = 0;
}

function loadUnit(unitId) {
    state.currentUnit = vocabulary[unitId];
    state.currentWordIndex = 0;

    elements.unitSelector.classList.add('hidden');
    elements.vocabContainer.classList.remove('hidden');

    elements.currentUnitTitle.textContent = `${state.currentUnit.icon} ${state.currentUnit.title} - ${state.currentUnit.titleIT}`;
    elements.totalWords.textContent = state.currentUnit.words.length;

    updateVocabCard();
}

function updateVocabCard() {
    const word = state.currentUnit.words[state.currentWordIndex];

    // Update image - use real image if available, otherwise emoji
    if (word.image) {
        elements.vocabImage.innerHTML = `<img src="${word.image}" alt="${word.en}" style="width: 100%; height: 100%; object-fit: contain;">`;
    } else if (word.imageData) {
        elements.vocabImage.innerHTML = `<img src="${word.imageData}" alt="${word.en}" style="width: 100%; height: 100%; object-fit: contain;">`;
    } else {
        elements.vocabImage.innerHTML = `<span class="image-placeholder">${word.emoji}</span>`;
    }

    // Update words
    elements.wordEn.textContent = word.en;
    elements.wordIt.textContent = word.it;

    // Update progress
    elements.currentIndex.textContent = state.currentWordIndex + 1;
    const progress = ((state.currentWordIndex + 1) / state.currentUnit.words.length) * 100;
    elements.progressFill.style.width = `${progress}%`;

    // Update nav buttons
    elements.prevWord.disabled = state.currentWordIndex === 0;
    elements.nextWord.disabled = state.currentWordIndex === state.currentUnit.words.length - 1;

    // Add animation
    const card = document.querySelector('.vocab-card');
    card.style.animation = 'none';
    card.offsetHeight; // Trigger reflow
    card.style.animation = 'fadeIn 0.3s ease';
}

function nextWord() {
    if (state.currentWordIndex < state.currentUnit.words.length - 1) {
        state.currentWordIndex++;
        updateVocabCard();
    }
}

function prevWord() {
    if (state.currentWordIndex > 0) {
        state.currentWordIndex--;
        updateVocabCard();
    }
}

// ========================================
// Game Section Functions
// ========================================
function initGameUnitSelect() {
    elements.gameUnitSelect.innerHTML = '<option value="all">Tutte le unità / All units</option>';

    Object.values(vocabulary).forEach(unit => {
        const option = document.createElement('option');
        option.value = unit.id;
        option.textContent = `${unit.icon} ${unit.title}`;
        elements.gameUnitSelect.appendChild(option);
    });
}

function showGameStart() {
    elements.gameStart.classList.remove('hidden');
    elements.gamePlay.classList.add('hidden');
    elements.gameResults.classList.add('hidden');
    state.gameActive = false;
}

function startGame() {
    state.gameUnit = elements.gameUnitSelect.value;
    state.gameActive = true;
    state.currentQuestion = 0;
    state.score = 0;
    state.streak = 0;
    state.correctAnswers = 0;

    // Get words for the game
    if (state.gameUnit === 'all') {
        state.gameWords = Object.values(vocabulary).flatMap(unit =>
            unit.words.map(word => ({ ...word, unitId: unit.id }))
        );
    } else {
        state.gameWords = vocabulary[state.gameUnit].words.map(word => ({
            ...word,
            unitId: state.gameUnit
        }));
    }

    // Shuffle and limit
    state.gameWords = shuffleArray(state.gameWords).slice(0, state.totalQuestions);

    // Show game play screen
    elements.gameStart.classList.add('hidden');
    elements.gamePlay.classList.remove('hidden');
    elements.gameResults.classList.add('hidden');

    elements.totalQuestionsEl.textContent = state.gameWords.length;

    loadNextQuestion();
}

function loadNextQuestion() {
    if (state.currentQuestion >= state.gameWords.length) {
        endGame();
        return;
    }

    const word = state.gameWords[state.currentQuestion];
    state.currentCorrectWord = word;
    state.selectedCorrectCount = 0;  // Reset for new question
    state.hasSelectedWrong = false;  // Reset for new question

    // Update UI
    elements.questionNum.textContent = state.currentQuestion + 1;

    // Use real image if available, otherwise emoji
    if (word.image) {
        elements.gameImage.innerHTML = `<img src="${word.image}" alt="?" style="width: 100%; height: 100%; object-fit: contain;">`;
    } else if (word.imageData) {
        elements.gameImage.innerHTML = `<img src="${word.imageData}" alt="?" style="width: 100%; height: 100%; object-fit: contain;">`;
    } else {
        elements.gameImage.innerHTML = `<span class="image-placeholder">${word.emoji}</span>`;
    }

    // Generate options
    const options = generateOptions(word);
    elements.optionsGrid.innerHTML = '';

    options.forEach(option => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = option.text;
        btn.dataset.isCorrect = option.isCorrect;
        btn.dataset.lang = option.lang;
        btn.addEventListener('click', () => checkAnswer(btn, option));
        elements.optionsGrid.appendChild(btn);
    });

    // Update score display
    elements.scoreEl.textContent = state.score;
    elements.streakEl.textContent = state.streak;
}

function generateOptions(correctWord) {
    const options = [];
    const numOptions = 6;

    // Add BOTH correct answers - English AND Italian
    options.push({
        text: correctWord.en,
        isCorrect: true,
        lang: 'en'
    });
    options.push({
        text: correctWord.it,
        isCorrect: true,
        lang: 'it'
    });

    // Get all other words for distractors
    let allWords = Object.values(vocabulary).flatMap(unit => unit.words);
    allWords = allWords.filter(w => w.en !== correctWord.en);
    allWords = shuffleArray(allWords);

    // Add distractors (mix of EN and IT) - need 4 more to reach 6 total
    for (let i = 0; options.length < numOptions && i < allWords.length; i++) {
        const lang = Math.random() > 0.5 ? 'en' : 'it';
        const text = allWords[i][lang];

        // Avoid duplicates
        if (!options.some(o => o.text.toLowerCase() === text.toLowerCase())) {
            options.push({
                text: text,
                isCorrect: false,
                lang: lang
            });
        }
    }

    return shuffleArray(options);
}


function checkAnswer(btn, option) {
    // If button already selected, ignore
    if (btn.disabled) return;

    const isCorrect = option.isCorrect;

    if (isCorrect) {
        // Mark this button as selected correct
        btn.classList.add('correct');
        btn.disabled = true;
        state.selectedCorrectCount++;
        state.score += 5; // 5 points per correct answer (10 total for both)

        // Check if both correct answers have been selected
        if (state.selectedCorrectCount >= 2) {
            // Disable all remaining buttons
            document.querySelectorAll('.option-btn').forEach(b => {
                b.disabled = true;
            });

            state.correctAnswers++;
            state.streak++;

            // Streak bonus
            if (state.streak >= 3) {
                state.score += 5;
            }

            elements.scoreEl.textContent = state.score;
            elements.streakEl.textContent = state.streak;

            showFeedback(true);
        } else {
            // First correct answer - update score display and wait for second
            elements.scoreEl.textContent = state.score;

            // Show a hint that they need to find the other translation
            const lang = option.lang === 'en' ? 'italiano' : 'inglese';
            showMiniHint(`✓ Corretto! Ora trova la parola in ${lang}!`);
        }
    } else {
        // Wrong answer
        btn.classList.add('incorrect');
        btn.disabled = true;
        state.hasSelectedWrong = true;
        state.streak = 0;
        state.score = Math.max(0, state.score - 3); // Small penalty

        elements.scoreEl.textContent = state.score;
        elements.streakEl.textContent = state.streak;

        // Don't end the question - let them keep trying
        showMiniHint('❌ Sbagliato! Riprova!');
    }
}

// Mini hint that disappears quickly
function showMiniHint(message) {
    // Create or get hint element
    let hint = document.getElementById('mini-hint');
    if (!hint) {
        hint = document.createElement('div');
        hint.id = 'mini-hint';
        hint.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: rgba(0,0,0,0.8);
            color: white;
            padding: 12px 24px;
            border-radius: 30px;
            font-size: 1rem;
            font-weight: 600;
            z-index: 1000;
            animation: fadeInOut 2s ease forwards;
        `;
        document.body.appendChild(hint);

        // Add animation style if not exists
        if (!document.getElementById('hint-style')) {
            const style = document.createElement('style');
            style.id = 'hint-style';
            style.textContent = `
                @keyframes fadeInOut {
                    0% { opacity: 0; transform: translateX(-50%) translateY(-10px); }
                    15% { opacity: 1; transform: translateX(-50%) translateY(0); }
                    85% { opacity: 1; transform: translateX(-50%) translateY(0); }
                    100% { opacity: 0; transform: translateX(-50%) translateY(-10px); }
                }
            `;
            document.head.appendChild(style);
        }
    }

    hint.textContent = message;
    hint.style.animation = 'none';
    hint.offsetHeight; // Trigger reflow
    hint.style.animation = 'fadeInOut 2s ease forwards';
}

function showFeedback(isCorrect) {
    elements.feedbackOverlay.classList.remove('hidden');

    if (isCorrect) {
        elements.feedbackIcon.textContent = '✓';
        elements.feedbackIcon.className = 'feedback-icon success';
        elements.feedbackText.textContent = getRandomPhrase(true);
        elements.correctAnswer.classList.add('hidden');
    } else {
        elements.feedbackIcon.textContent = '✗';
        elements.feedbackIcon.className = 'feedback-icon error';
        elements.feedbackText.textContent = getRandomPhrase(false);
        elements.correctAnswer.textContent = `${state.currentCorrectWord.en} = ${state.currentCorrectWord.it}`;
        elements.correctAnswer.classList.remove('hidden');
    }

    // Auto-proceed after delay
    setTimeout(() => {
        elements.feedbackOverlay.classList.add('hidden');
        state.currentQuestion++;
        loadNextQuestion();
    }, isCorrect ? 1000 : 2000);
}

function getRandomPhrase(isCorrect) {
    const correctPhrases = [
        'Corretto! ✨',
        'Ottimo! 🎉',
        'Bravo! 👏',
        'Perfetto! 💫',
        'Esatto! 🌟',
        'Correct! ✅',
        'Great! 🙌'
    ];

    const incorrectPhrases = [
        'Riprova! 💪',
        'Non è corretto 😔',
        'Ops! 🙈',
        'Try again! 📚',
        'Sbagliato 😅'
    ];

    const phrases = isCorrect ? correctPhrases : incorrectPhrases;
    return phrases[Math.floor(Math.random() * phrases.length)];
}

function endGame() {
    state.gameActive = false;

    elements.gamePlay.classList.add('hidden');
    elements.gameResults.classList.remove('hidden');

    const accuracy = Math.round((state.correctAnswers / state.gameWords.length) * 100);

    elements.finalScore.textContent = state.score;
    elements.correctCount.textContent = state.correctAnswers;
    elements.accuracy.textContent = `${accuracy}%`;

    // Generate message based on performance
    let message;
    if (accuracy >= 90) {
        message = '🏆 Fantastico! Sei un campione! / Amazing! You\'re a champion!';
    } else if (accuracy >= 70) {
        message = '🌟 Ottimo lavoro! / Great job!';
    } else if (accuracy >= 50) {
        message = '👍 Bene! Continua a esercitarti! / Good! Keep practicing!';
    } else {
        message = '📚 Studia ancora un po\' e riprova! / Study more and try again!';
    }

    elements.resultsMessage.textContent = message;

    // Save statistics
    updateStatsAfterGame();
    displayQuickStats();
}

function quitGame() {
    showGameStart();
}

// ========================================
// Utility Functions
// ========================================
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// ========================================
// Keyboard Navigation
// ========================================
document.addEventListener('keydown', (e) => {
    if (state.currentSection === 'learn' && state.currentUnit) {
        if (e.key === 'ArrowRight' || e.key === ' ') {
            e.preventDefault();
            nextWord();
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            prevWord();
        } else if (e.key === 'Escape') {
            showUnitSelector();
        }
    }
});

// ========================================
// Touch/Swipe Support for Vocab Cards
// ========================================
let touchStartX = 0;
let touchEndX = 0;

document.querySelector('.vocab-card')?.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

document.querySelector('.vocab-card')?.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const threshold = 50;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > threshold) {
        if (diff > 0) {
            nextWord(); // Swipe left = next
        } else {
            prevWord(); // Swipe right = previous
        }
    }
}

// ========================================
// Statistics System
// ========================================
const stats = {
    gamesPlayed: 0,
    totalScore: 0,
    correctAnswers: 0,
    totalQuestions: 0,
    unitStats: {},
    gameHistory: []
};

function loadStats() {
    const saved = localStorage.getItem('vocablearn_stats');
    if (saved) {
        const parsed = JSON.parse(saved);
        Object.assign(stats, parsed);
    }
}

function saveStats() {
    localStorage.setItem('vocablearn_stats', JSON.stringify(stats));
}

function updateStatsAfterGame() {
    stats.gamesPlayed++;
    stats.totalScore += state.score;
    stats.correctAnswers += state.correctAnswers;
    stats.totalQuestions += state.gameWords.length;

    // Add to history
    stats.gameHistory.unshift({
        date: new Date().toLocaleDateString('it-IT'),
        score: state.score,
        correct: state.correctAnswers,
        total: state.gameWords.length,
        accuracy: Math.round((state.correctAnswers / state.gameWords.length) * 100)
    });

    // Keep only last 10 games
    if (stats.gameHistory.length > 10) {
        stats.gameHistory = stats.gameHistory.slice(0, 10);
    }

    saveStats();
}

function displayStats() {
    document.getElementById('stat-games-played').textContent = stats.gamesPlayed;
    document.getElementById('stat-total-score').textContent = stats.totalScore;
    document.getElementById('stat-correct-answers').textContent = stats.correctAnswers;

    const accuracy = stats.totalQuestions > 0
        ? Math.round((stats.correctAnswers / stats.totalQuestions) * 100)
        : 0;
    document.getElementById('stat-accuracy').textContent = accuracy + '%';

    // Display unit stats
    const unitStatsEl = document.getElementById('unit-stats');
    unitStatsEl.innerHTML = '';

    Object.values(vocabulary).forEach(unit => {
        const wordsCount = unit.words.length;
        const row = document.createElement('div');
        row.className = 'unit-stat-row';
        row.innerHTML = `
            <span class="unit-stat-name">${unit.icon} ${unit.title}</span>
            <div class="unit-stat-bar">
                <div class="unit-stat-fill" style="width: 100%"></div>
            </div>
            <span class="unit-stat-value">${wordsCount} parole</span>
        `;
        unitStatsEl.appendChild(row);
    });

    // Display history
    const historyEl = document.getElementById('history-list');
    if (stats.gameHistory.length === 0) {
        historyEl.innerHTML = '<p class="no-history">Nessuna partita ancora. Inizia a giocare!</p>';
    } else {
        historyEl.innerHTML = stats.gameHistory.map(game => `
            <div class="history-item">
                <span class="history-date">${game.date}</span>
                <span class="history-score">${game.score} pt</span>
                <span class="history-accuracy">${game.accuracy}%</span>
            </div>
        `).join('');
    }
}

function displayQuickStats() {
    const quickStats = document.getElementById('quick-stats');
    if (stats.gamesPlayed > 0) {
        const avgScore = Math.round(stats.totalScore / stats.gamesPlayed);
        quickStats.innerHTML = `
            <div class="quick-stat">
                <div class="quick-stat-value">${stats.gamesPlayed}</div>
                <div class="quick-stat-label">Partite</div>
            </div>
            <div class="quick-stat">
                <div class="quick-stat-value">${avgScore}</div>
                <div class="quick-stat-label">Media punti</div>
            </div>
            <div class="quick-stat">
                <div class="quick-stat-value">${stats.correctAnswers}</div>
                <div class="quick-stat-label">Risposte OK</div>
            </div>
        `;
    }
}

function resetStats() {
    if (confirm('Sei sicuro di voler cancellare tutte le statistiche?')) {
        stats.gamesPlayed = 0;
        stats.totalScore = 0;
        stats.correctAnswers = 0;
        stats.totalQuestions = 0;
        stats.unitStats = {};
        stats.gameHistory = [];
        saveStats();
        displayStats();
        displayQuickStats();
        showMiniHint('✓ Statistiche resettate!');
    }
}

// ========================================
// Teacher Mode - Custom Vocabulary
// ========================================
let customUnits = [];
let customWords = [];

function loadCustomData() {
    const savedUnits = localStorage.getItem('vocablearn_custom_units');
    const savedWords = localStorage.getItem('vocablearn_custom_words');

    if (savedUnits) customUnits = JSON.parse(savedUnits);
    if (savedWords) customWords = JSON.parse(savedWords);

    // Merge custom units into vocabulary
    customUnits.forEach(unit => {
        vocabulary[unit.id] = unit;
    });

    // Merge custom words into existing units
    customWords.forEach(word => {
        if (vocabulary[word.unitId]) {
            // Check if word already exists
            const exists = vocabulary[word.unitId].words.some(w => w.en === word.en);
            if (!exists) {
                vocabulary[word.unitId].words.push(word);
            }
        }
    });
}

function saveCustomData() {
    localStorage.setItem('vocablearn_custom_units', JSON.stringify(customUnits));
    localStorage.setItem('vocablearn_custom_words', JSON.stringify(customWords));
}

function initTeacherMode() {
    // Populate unit select in teacher form
    updateTeacherUnitSelect();

    // Teacher tabs
    document.querySelectorAll('.teacher-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.teacher-tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.teacher-panel').forEach(p => p.classList.remove('active'));

            tab.classList.add('active');
            document.getElementById(`${tab.dataset.tab}-panel`).classList.add('active');
        });
    });

    // Add word form
    document.getElementById('add-word-form').addEventListener('submit', handleAddWord);

    // Add unit form
    document.getElementById('add-unit-form').addEventListener('submit', handleAddUnit);

    // Image preview
    document.getElementById('word-image').addEventListener('change', handleImagePreview);

    // Export/Import
    document.getElementById('export-data').addEventListener('click', exportData);
    document.getElementById('import-data').addEventListener('click', () => {
        document.getElementById('import-file').click();
    });
    document.getElementById('import-file').addEventListener('change', importData);

    // Reset stats
    document.getElementById('reset-stats').addEventListener('click', resetStats);

    // Display custom items
    displayCustomItems();
}

function updateTeacherUnitSelect() {
    const select = document.getElementById('word-unit');
    select.innerHTML = '';

    Object.values(vocabulary).forEach(unit => {
        const option = document.createElement('option');
        option.value = unit.id;
        option.textContent = `${unit.icon} ${unit.title}`;
        select.appendChild(option);
    });
}

function handleAddWord(e) {
    e.preventDefault();

    const unitId = document.getElementById('word-unit').value;
    const en = document.getElementById('word-english').value.trim();
    const it = document.getElementById('word-italian').value.trim();
    const emoji = document.getElementById('word-emoji').value.trim() || '📝';
    const imageInput = document.getElementById('word-image');

    const newWord = {
        en,
        it,
        emoji,
        unitId,
        isCustom: true
    };

    // Handle image
    if (imageInput.files && imageInput.files[0]) {
        const reader = new FileReader();
        reader.onload = function (e) {
            newWord.imageData = e.target.result;
            addWordToVocabulary(newWord);
        };
        reader.readAsDataURL(imageInput.files[0]);
    } else {
        addWordToVocabulary(newWord);
    }
}

function addWordToVocabulary(word) {
    // Add to vocabulary
    if (vocabulary[word.unitId]) {
        vocabulary[word.unitId].words.push(word);
    }

    // Save to custom words
    customWords.push(word);
    saveCustomData();

    // Reset form
    document.getElementById('add-word-form').reset();
    document.getElementById('image-preview').innerHTML = '';

    // Refresh UI
    initUnitGrid();
    initGameUnitSelect();
    displayCustomItems();

    showMiniHint(`✓ Parola "${word.en}" aggiunta!`);
}

function handleAddUnit(e) {
    e.preventDefault();

    const titleEN = document.getElementById('unit-title-en').value.trim();
    const titleIT = document.getElementById('unit-title-it').value.trim();
    const icon = document.getElementById('unit-icon').value.trim();

    const unitId = 'custom_' + Date.now();

    const newUnit = {
        id: unitId,
        title: titleEN,
        titleIT: titleIT,
        icon: icon,
        gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        words: [],
        isCustom: true
    };

    // Add to vocabulary
    vocabulary[unitId] = newUnit;

    // Save to custom units
    customUnits.push(newUnit);
    saveCustomData();

    // Reset form
    document.getElementById('add-unit-form').reset();

    // Refresh UI
    initUnitGrid();
    initGameUnitSelect();
    updateTeacherUnitSelect();
    displayCustomItems();

    showMiniHint(`✓ Unità "${titleEN}" creata!`);
}

function handleImagePreview(e) {
    const preview = document.getElementById('image-preview');
    const file = e.target.files[0];

    if (file) {
        const reader = new FileReader();
        reader.onload = function (e) {
            preview.innerHTML = `<img src="${e.target.result}" alt="Preview">`;
        };
        reader.readAsDataURL(file);
    } else {
        preview.innerHTML = '';
    }
}

function displayCustomItems() {
    // Display custom units
    const unitsList = document.getElementById('custom-units-list');
    if (customUnits.length === 0) {
        unitsList.innerHTML = '<p class="no-items">Nessuna unità personalizzata ancora.</p>';
    } else {
        unitsList.innerHTML = customUnits.map(unit => `
            <div class="custom-item">
                <div class="custom-item-info">
                    <div class="custom-item-title">${unit.icon} ${unit.title}</div>
                    <div class="custom-item-subtitle">${unit.titleIT}</div>
                </div>
                <button class="delete-btn" onclick="deleteCustomUnit('${unit.id}')">🗑️</button>
            </div>
        `).join('');
    }

    // Display custom words
    const wordsList = document.getElementById('custom-words-list');
    if (customWords.length === 0) {
        wordsList.innerHTML = '<p class="no-items">Nessuna parola personalizzata ancora.</p>';
    } else {
        wordsList.innerHTML = customWords.map((word, index) => `
            <div class="custom-item">
                <div class="custom-item-info">
                    <div class="custom-item-title">${word.emoji} ${word.en}</div>
                    <div class="custom-item-subtitle">${word.it}</div>
                </div>
                <button class="delete-btn" onclick="deleteCustomWord(${index})">🗑️</button>
            </div>
        `).join('');
    }
}

function deleteCustomUnit(unitId) {
    if (confirm('Eliminare questa unità?')) {
        customUnits = customUnits.filter(u => u.id !== unitId);
        delete vocabulary[unitId];
        saveCustomData();
        initUnitGrid();
        initGameUnitSelect();
        updateTeacherUnitSelect();
        displayCustomItems();
        showMiniHint('✓ Unità eliminata!');
    }
}

function deleteCustomWord(index) {
    if (confirm('Eliminare questa parola?')) {
        const word = customWords[index];

        // Remove from vocabulary
        if (vocabulary[word.unitId]) {
            vocabulary[word.unitId].words = vocabulary[word.unitId].words.filter(
                w => w.en !== word.en || w.it !== word.it
            );
        }

        customWords.splice(index, 1);
        saveCustomData();
        initUnitGrid();
        displayCustomItems();
        showMiniHint('✓ Parola eliminata!');
    }
}

function exportData() {
    const data = {
        customUnits,
        customWords,
        stats,
        exportDate: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = `vocablearn_export_${new Date().toISOString().split('T')[0]}.json`;
    a.click();

    URL.revokeObjectURL(url);
    showMiniHint('✓ Dati esportati!');
}

function importData(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (e) {
        try {
            const data = JSON.parse(e.target.result);

            if (data.customUnits) {
                customUnits = data.customUnits;
                data.customUnits.forEach(unit => {
                    vocabulary[unit.id] = unit;
                });
            }

            if (data.customWords) {
                customWords = data.customWords;
                data.customWords.forEach(word => {
                    if (vocabulary[word.unitId]) {
                        const exists = vocabulary[word.unitId].words.some(w => w.en === word.en);
                        if (!exists) {
                            vocabulary[word.unitId].words.push(word);
                        }
                    }
                });
            }

            if (data.stats) {
                Object.assign(stats, data.stats);
                saveStats();
            }

            saveCustomData();
            initUnitGrid();
            initGameUnitSelect();
            updateTeacherUnitSelect();
            displayCustomItems();
            displayStats();
            displayQuickStats();

            showMiniHint('✓ Dati importati con successo!');
        } catch (error) {
            alert('Errore durante l\'importazione: file non valido');
        }
    };
    reader.readAsText(file);

    // Reset input
    e.target.value = '';
}

// ========================================
// Event Listeners
// ========================================
function initEventListeners() {
    // Navigation
    elements.navBtns.forEach(btn => {
        btn.addEventListener('click', () => switchSection(btn.dataset.section));
    });

    // Home buttons
    elements.startLearn.addEventListener('click', () => switchSection('learn'));
    elements.startGame.addEventListener('click', () => switchSection('game'));

    // Learn section
    elements.backToUnits.addEventListener('click', showUnitSelector);
    elements.prevWord.addEventListener('click', prevWord);
    elements.nextWord.addEventListener('click', nextWord);

    // Game section
    elements.startGameBtn.addEventListener('click', startGame);
    elements.quitGame.addEventListener('click', quitGame);
    elements.playAgain.addEventListener('click', startGame);
    elements.goLearn.addEventListener('click', () => switchSection('learn'));
}

// ========================================
// Initialize App
// ========================================
function init() {
    loadStats();
    loadCustomData();
    initUnitGrid();
    initGameUnitSelect();
    initEventListeners();
    initTeacherMode();
    displayQuickStats();

    console.log('VocabLearn App initialized! 📚');
}

// Start the app when DOM is ready
document.addEventListener('DOMContentLoaded', init);

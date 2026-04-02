// === STATE ===
let selectedDuration = null;
let currentWorkout = [];
let currentRound = 0;
let currentExerciseIndex = 0;
let totalRounds = 0;
let timerInterval = null;
let timeRemaining = 0;
let isWorkPhase = true;
let isTimerRunning = false;
let workTime = 40;
let restTime = 20;
let autoContinue = false;
let activeEquipment = new Set(['bodyweight', 'kettlebell', 'elastic', 'chair']);

// === EQUIPMENT TOGGLE ===
function toggleEquipment(el) {
    const cat = el.dataset.category;
    // Don't allow deselecting all - must keep at least one
    if (el.classList.contains('active') && activeEquipment.size <= 1) return;

    el.classList.toggle('active');
    if (el.classList.contains('active')) {
        activeEquipment.add(cat);
    } else {
        activeEquipment.delete(cat);
    }
}

// === AUDIO ===
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playBeep(frequency, duration, times) {
    let i = 0;
    function beepOnce() {
        if (i >= times) return;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.frequency.value = frequency;
        gain.gain.value = 0.3;
        osc.start();
        osc.stop(audioCtx.currentTime + duration / 1000);
        i++;
        if (i < times) setTimeout(beepOnce, duration + 100);
    }
    beepOnce();
}

function playWorkBeep() {
    playBeep(880, 150, 3);
}

function playRestBeep() {
    playBeep(440, 300, 2);
}

function playCompleteBeep() {
    playBeep(1200, 200, 5);
}

function playCountdownBeep() {
    playBeep(660, 100, 1);
}

function playStartupSound() {
    // Rising power-up sound
    const notes = [330, 440, 554, 659, 880];
    notes.forEach((freq, i) => {
        setTimeout(() => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.frequency.value = freq;
            gain.gain.value = 0.2;
            gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.2);
            osc.start();
            osc.stop(audioCtx.currentTime + 0.2);
        }, i * 100);
    });
}

// === VOICE (Text-to-Speech) ===
function speak(text) {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'pt-BR';
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;
    // Try to pick a Portuguese voice
    const voices = window.speechSynthesis.getVoices();
    const ptVoice = voices.find(v => v.lang.startsWith('pt'));
    if (ptVoice) utterance.voice = ptVoice;
    window.speechSynthesis.speak(utterance);
}

function announceExercise(name, reps) {
    speak(`${name}. ${reps}`);
}

function announceRest() {
    speak('Descanse');
}

function announceRound(num) {
    speak(`Round ${num}`);
}

function announceComplete() {
    speak('Treino completo! Parabéns!');
}

// === DURATION SELECTION ===
function selectDuration(minutes) {
    selectedDuration = minutes;
    document.querySelectorAll('.btn-duration').forEach(btn => {
        btn.classList.toggle('selected', parseInt(btn.dataset.duration) === minutes);
    });
}

// === WORKOUT GENERATION ===
function shuffleArray(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function generateWorkout() {
    if (!selectedDuration) {
        document.querySelectorAll('.btn-duration').forEach(btn => {
            btn.style.animation = 'pulse 0.5s';
            setTimeout(() => btn.style.animation = '', 500);
        });
        return;
    }

    // Resume audio context on user gesture
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }

    totalRounds = selectedDuration === 16 ? 4 : 8;
    const exercisesPerRound = 4;

    // Build workout: each round has 4 exercises, mix active categories
    currentWorkout = [];
    const categories = [...activeEquipment];

    for (let r = 0; r < totalRounds; r++) {
        const roundExercises = [];
        // Fill 4 exercises per round, cycling through active categories
        for (let c = 0; c < exercisesPerRound; c++) {
            const cat = categories[c % categories.length];
            const catExercises = EXERCISES.filter(e => e.category === cat);
            const available = catExercises.filter(e =>
                !roundExercises.some(re => re.name === e.name)
            );
            const shuffled = shuffleArray(available.length ? available : catExercises);
            roundExercises.push({ ...shuffled[0] });
        }
        // Shuffle exercise order within the round
        currentWorkout.push(shuffleArray(roundExercises));
    }

    currentRound = 0;
    currentExerciseIndex = 0;

    // Setup UI
    const workoutName = WORKOUT_NAMES[Math.floor(Math.random() * WORKOUT_NAMES.length)];
    document.getElementById('workout-title').textContent = workoutName;
    document.getElementById('workout-duration-badge').textContent = selectedDuration + ' min';

    showScreen('screen-workout');
    playStartupSound();
    setTimeout(() => announceRound(1), 600);
    loadRound();
}

// === SCREEN NAVIGATION ===
function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

function goHome() {
    stopTimer();
    currentWorkout = [];
    currentRound = 0;
    currentExerciseIndex = 0;
    showScreen('screen-home');
}

// === ROUND & EXERCISE LOADING ===
function loadRound() {
    if (currentRound >= totalRounds) {
        workoutComplete();
        return;
    }

    const round = currentWorkout[currentRound];
    currentExerciseIndex = 0;

    // Update progress
    const progress = ((currentRound) / totalRounds) * 100;
    document.getElementById('progress-fill').style.width = progress + '%';
    document.getElementById('progress-text').textContent =
        `Round ${currentRound + 1}/${totalRounds}`;
    document.getElementById('round-title').textContent =
        `Round ${currentRound + 1} - Exercícios`;

    // Build exercise list
    const list = document.getElementById('exercise-list');
    list.innerHTML = '';
    round.forEach((ex, i) => {
        const li = document.createElement('li');
        li.id = `ex-item-${i}`;
        li.innerHTML = `
            <span class="exercise-number">${i + 1}</span>
            <div class="exercise-info">
                <div class="exercise-info-name">${ex.name}</div>
                <div class="exercise-info-reps">${ex.reps} · ${ex.label}</div>
            </div>
        `;
        list.appendChild(li);
    });

    loadExercise();
}

function loadExercise() {
    const round = currentWorkout[currentRound];
    if (currentExerciseIndex >= round.length) {
        // Round complete, next round
        currentRound++;
        loadRound();
        return;
    }

    const ex = round[currentExerciseIndex];

    // Update card
    document.getElementById('exercise-name').textContent = ex.name;
    document.getElementById('exercise-reps').textContent = ex.reps;

    const badge = document.getElementById('exercise-type-badge');
    badge.textContent = ex.label;
    badge.className = 'exercise-type-badge';
    if (ex.category === 'kettlebell') badge.classList.add('kettlebell');
    else if (ex.category === 'elastic') badge.classList.add('elastic');
    else if (ex.category === 'chair') badge.classList.add('chair');

    // Instructions
    const instrList = document.getElementById('instructions-list');
    instrList.innerHTML = '';
    ex.instructions.forEach(step => {
        const li = document.createElement('li');
        li.textContent = step;
        instrList.appendChild(li);
    });
    document.getElementById('exercise-instructions').classList.add('hidden');

    // Animate card
    const card = document.getElementById('exercise-card');
    card.style.animation = 'none';
    card.offsetHeight; // trigger reflow
    card.style.animation = 'slideIn 0.3s ease';

    // Update list highlighting
    const round2 = currentWorkout[currentRound];
    round2.forEach((_, i) => {
        const li = document.getElementById(`ex-item-${i}`);
        if (!li) return;
        li.className = '';
        if (i < currentExerciseIndex) li.classList.add('done');
        else if (i === currentExerciseIndex) li.classList.add('current');
    });

    // Announce exercise by voice
    announceExercise(ex.name, ex.reps);

    // Setup timer for work phase
    isWorkPhase = true;
    timeRemaining = workTime;
    updateTimerDisplay();

    // Auto-continue if timer was already running, otherwise wait for user
    if (isTimerRunning) {
        // Timer is running from previous exercise, keep it going
        clearInterval(timerInterval);
        timerInterval = null;
        isTimerRunning = false;
        startTimer();
    } else if (autoContinue) {
        // Auto-start after rest phase
        autoContinue = false;
        startTimer();
    }
}

function toggleInstructions() {
    const instr = document.getElementById('exercise-instructions');
    instr.classList.toggle('hidden');
}

// === TIMER ===
function updateTimerDisplay() {
    const mins = Math.floor(timeRemaining / 60);
    const secs = timeRemaining % 60;
    const display = document.getElementById('timer-display');
    display.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

    const label = document.getElementById('timer-label');
    if (isWorkPhase) {
        display.classList.remove('rest');
        label.classList.remove('rest');
        label.textContent = 'TRABALHO';
    } else {
        display.classList.add('rest');
        label.classList.add('rest');
        label.textContent = 'DESCANSO';
    }

    // Pulse animation for last 3 seconds
    if (timeRemaining <= 3 && timeRemaining > 0) {
        display.classList.add('pulse');
    } else {
        display.classList.remove('pulse');
    }
}

function toggleTimer() {
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }

    if (isTimerRunning) {
        stopTimer();
    } else {
        startTimer();
    }
}

function startTimer() {
    isTimerRunning = true;
    document.getElementById('btn-play').innerHTML = '&#9646;&#9646;';

    timerInterval = setInterval(() => {
        timeRemaining--;

        if (timeRemaining <= 3 && timeRemaining > 0) {
            playCountdownBeep();
        }

        if (timeRemaining <= 0) {
            if (isWorkPhase) {
                // Work phase ended, start rest
                playRestBeep();
                announceRest();
                isWorkPhase = false;
                timeRemaining = restTime;
            } else {
                // Rest phase ended, next exercise - auto-continue
                playWorkBeep();
                autoContinue = true;
                currentExerciseIndex++;
                // Announce new round if starting a new one
                const round = currentWorkout[currentRound];
                if (currentExerciseIndex >= round.length && currentRound + 1 < totalRounds) {
                    setTimeout(() => announceRound(currentRound + 2), 300);
                }
                loadExercise();
                return;
            }
        }

        updateTimerDisplay();
    }, 1000);
}

function stopTimer() {
    isTimerRunning = false;
    clearInterval(timerInterval);
    timerInterval = null;
    document.getElementById('btn-play').innerHTML = '&#9654;';
}

function skipExercise() {
    stopTimer();
    currentExerciseIndex++;
    loadExercise();
}

// === WORKOUT COMPLETE ===
function workoutComplete() {
    stopTimer();
    playCompleteBeep();
    setTimeout(() => announceComplete(), 500);

    const totalExercises = currentWorkout.reduce((sum, r) => sum + r.length, 0);
    document.getElementById('complete-stats').textContent =
        `${totalRounds} rounds · ${totalExercises} exercícios · ${selectedDuration} minutos`;

    // Full progress
    document.getElementById('progress-fill').style.width = '100%';

    showScreen('screen-complete');
}

// === INIT ===
// Pre-load voices for TTS
if ('speechSynthesis' in window) {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
}

// Pre-select 16 min
selectDuration(16);

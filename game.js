// ==========================================
// REFEREE DECISION CHALLENGE - MUAY THAI
// ==========================================

const questions = [

    {
        image: "media/q01.png",
        question: "คุณจะตัดสินเหตุการณ์นี้อย่างไร?",
        options: ["ฟาวล์", "ไม่ฟาวล์"],
        correct: 1,
        explanation: "พิจารณาจากลักษณะการปะทะ ตำแหน่งของร่างกาย และการกระทำของนักมวยในจังหวะดังกล่าว"
    },

    {
        image: "media/q02.png",
        question: "คุณจะตัดสินเหตุการณ์นี้อย่างไร?",
        options: ["ฟาวล์", "ไม่ฟาวล์"],
        correct: 1,
        explanation: "ผู้ตัดสินต้องพิจารณาเทคนิคที่ใช้และตำแหน่งของการปะทะว่าขัดต่อกติกาหรือไม่"
    },

    {
        image: "media/q03.png",
        question: "คุณจะตัดสินเหตุการณ์นี้อย่างไร?",
        options: ["ฟาวล์", "ไม่ฟาวล์"],
        correct: 1,
        explanation: "จับคอ/ล็อกคอแล้ว ตีเข่า ได้ แต่ต้องพิจารณาว่าการกระทำดังกล่าวเป็นไปตามกติกาหรือไม่"
    },

    {
        image: "media/q04.png",
        question: "คุณจะตัดสินเหตุการณ์นี้อย่างไร?",
        options: ["ฟาวล์", "ไม่ฟาวล์"],
        correct: 1,
        explanation: "การตัดสินต้องพิจารณาจากเหตุการณ์จริง ณ จุดสัมผัสและพฤติกรรมของนักมวย"
    },

    {
        image: "media/q05.png",
        question: "คุณจะตัดสินเหตุการณ์นี้อย่างไร?",
        options: ["ฟาวล์", "ไม่ฟาวล์"],
        correct: 0,
        explanation: "ผู้ตัดสินต้องตรวจสอบว่าการกระทำดังกล่าวอยู่ในขอบเขตของกติกาหรือไม่"
    },

    {
        image: "media/q06.png",
        question: "คุณจะตัดสินเหตุการณ์นี้อย่างไร?",
        options: ["ฟาวล์", "ไม่ฟาวล์"],
        correct: 1,
        explanation: "นักมวยปฏิบัติตามกติกาและไม่มีการกระทำที่ผิดกติกาในจังหวะนั้น"
    },

    {
        image: "media/q07.png",
        question: "มีเรื่องในระหว่างหลังการแข่งขัน คุณจะตัดสินเหตุการณ์นี้อย่างไร?",
        options: ["ฟาวล์", "ไม่ฟาวล์"],
        correct: 0,
        explanation: "ผู้ตัดสินต้องพิจารณาเวลาและสถานการณ์ของการแข่งขันในขณะเกิดเหตุ"
    },

    {
        image: "media/q08.png",
        question: "คุณจะตัดสินเหตุการณ์นี้อย่างไร?",
        options: ["ฟาวล์", "ไม่ฟาวล์"],
        correct: 1,
        explanation: "นักมวยฟื้นตัวอย่างรวดเร็วและไม่มีการกระทำที่ผิดกติกาในจังหวะนั้น"
    },

    {
        image: "media/q09.png",
        question: "คุณจะตัดสินเหตุการณ์นี้อย่างไร?",
        options: ["ฟาวล์", "ไม่ฟาวล์"],
        correct: 0,
        explanation: "ผู้ตัดสินต้องประเมินสถานการณ์อย่างใกล้ชิดและให้การแข่งขันดำเนินต่ออย่างปลอดภัย"
    },

    {
        image: "media/q10.png",
        question: "คุณจะตัดสินเหตุการณ์นี้อย่างไร?",
        options: ["ฟาวล์", "ไม่ฟาวล์"],
        correct: 0,
        explanation: "การตัดสินต้องอาศัยการสังเกตตำแหน่ง การกระทำ และบริบทของเหตุการณ์ทั้งหมด"
    }

];


// ==========================================
// GAME STATE
// ==========================================

let currentQuestion = 0;
let score = 0;
let combo = 0;
let maxCombo = 0;
let hp = 3;
let timeLeft = 5;
let timer = null;
let locked = false;

let userAnswers = [];


// ==========================================
// ELEMENTS
// ==========================================

const image = document.getElementById("questionImage");
const questionText = document.getElementById("questionText");
const questionNumber = document.getElementById("questionNumber");

const timerElement = document.getElementById("timer");
const scoreElement = document.getElementById("score");
const comboElement = document.getElementById("combo");
const hpElement = document.getElementById("hp");

const foulButton = document.getElementById("foulButton");
const cleanButton = document.getElementById("cleanButton");

const feedback = document.getElementById("feedback");


// ==========================================
// START
// ==========================================

if (image) {
    startGame();
}


function startGame() {

    currentQuestion = 0;
    score = 0;
    combo = 0;
    maxCombo = 0;
    hp = 3;
    userAnswers = [];

    updateHUD();
    loadQuestion();
}


// ==========================================
// LOAD QUESTION
// ==========================================

function loadQuestion() {

    clearInterval(timer);

    locked = false;

    removeEffects();

    const q = questions[currentQuestion];

    image.src = q.image;

    questionText.textContent = q.question;

    questionNumber.textContent =
        `DECISION ${String(currentQuestion + 1).padStart(2, "0")} / ${questions.length}`;

    foulButton.textContent = "⚠️  ฟาวล์";
    cleanButton.textContent = "✓  ไม่ฟาวล์";

    timeLeft = 5;

    timerElement.classList.remove("timer-danger");

    updateTimer();

    startTimer();
}


// ==========================================
// TIMER
// ==========================================

function startTimer() {

    timer = setInterval(() => {

        timeLeft -= 0.1;

        if (timeLeft < 0) {
            timeLeft = 0;
        }

        updateTimer();

        if (timeLeft <= 2) {
            timerElement.classList.add("timer-danger");
        }

        if (timeLeft <= 0) {

            clearInterval(timer);

            timeOut();
        }

    }, 100);
}


function updateTimer() {

    timerElement.textContent =
        timeLeft.toFixed(1);
}


// ==========================================
// BUTTONS
// ==========================================

foulButton.addEventListener("click", () => {
    answerQuestion(0);
});

cleanButton.addEventListener("click", () => {
    answerQuestion(1);
});


// ==========================================
// ANSWER
// ==========================================

function answerQuestion(answer) {

    if (locked) return;

    locked = true;

    clearInterval(timer);

    const q = questions[currentQuestion];

    userAnswers.push({
        question: currentQuestion,
        answer: answer,
        correct: answer === q.correct
    });

    if (answer === q.correct) {

        correctAnswer();

    } else {

        wrongAnswer();
    }
}


// ==========================================
// CORRECT
// ==========================================

function correctAnswer() {

    combo++;

    if (combo > maxCombo) {
        maxCombo = combo;
    }

    const baseScore = 100;

    const timeBonus =
        Math.round(timeLeft * 20);

    const comboBonus =
        (combo - 1) * 25;

    const earned =
        baseScore +
        timeBonus +
        comboBonus;

    score += earned;

    updateHUD();

    highlightCorrect();

    showFeedback(
        `✓ ถูกต้อง +${earned}`,
        "correct"
    );

    setTimeout(nextQuestion, 1100);
}


// ==========================================
// WRONG
// ==========================================

function wrongAnswer() {

    hp--;

    combo = 0;

    updateHUD();

    showFeedback(
        "✕ ผิด! HP -1",
        "wrong"
    );

    if (hp <= 0) {

        setTimeout(gameOver, 1100);

        return;
    }

    setTimeout(nextQuestion, 1100);
}


// ==========================================
// TIME OUT
// ==========================================

function timeOut() {

    if (locked) return;

    locked = true;

    hp--;

    combo = 0;

    userAnswers.push({
        question: currentQuestion,
        answer: -1,
        correct: false
    });

    updateHUD();

    showFeedback(
        "⏱ หมดเวลา! HP -1",
        "wrong"
    );

    if (hp <= 0) {

        setTimeout(gameOver, 1100);

        return;
    }

    setTimeout(nextQuestion, 1100);
}


// ==========================================
// NEXT
// ==========================================

function nextQuestion() {

    currentQuestion++;

    if (currentQuestion >= questions.length) {

        finishGame();

        return;
    }

    loadQuestion();
}


// ==========================================
// HUD
// ==========================================

function updateHUD() {

    scoreElement.textContent = score;

    comboElement.textContent =
        `×${combo}`;

    hpElement.textContent =
        "❤️ ".repeat(hp);

    if (hp <= 0) {
        hpElement.textContent = "💔";
    }
}


// ==========================================
// FEEDBACK
// ==========================================

function showFeedback(message, type) {

    feedback.textContent = message;

    feedback.className =
        `feedback show ${type}`;

    setTimeout(() => {

        feedback.classList.remove("show");

    }, 850);
}


// ==========================================
// CORRECT HIGHLIGHT
// ==========================================

function highlightCorrect() {

    const q = questions[currentQuestion];

    if (q.correct === 0) {

        foulButton.classList.add(
            "correct-answer"
        );

    } else {

        cleanButton.classList.add(
            "correct-answer"
        );
    }
}


// ==========================================
// REMOVE EFFECTS
// ==========================================

function removeEffects() {

    foulButton.classList.remove(
        "correct-answer",
        "wrong-answer"
    );

    cleanButton.classList.remove(
        "correct-answer",
        "wrong-answer"
    );
}


// ==========================================
// SAVE RESULT
// ==========================================

function saveResult() {

    const oldHighScore =
        Number(
            localStorage.getItem(
                "muaythaiHighScore"
            )
        ) || 0;

    if (score > oldHighScore) {

        localStorage.setItem(
            "muaythaiHighScore",
            score
        );
    }

    localStorage.setItem(
        "muaythaiLastScore",
        score
    );

    localStorage.setItem(
        "muaythaiMaxCombo",
        maxCombo
    );

    localStorage.setItem(
        "muaythaiAnswers",
        JSON.stringify(userAnswers)
    );
}


// ==========================================
// GAME OVER
// ==========================================

function gameOver() {

    clearInterval(timer);

    saveResult();

    localStorage.setItem(
        "muaythaiGameStatus",
        "gameover"
    );

    window.location.href =
    "replay.html";
}


// ==========================================
// FINISH
// ==========================================

function finishGame() {

    clearInterval(timer);

    saveResult();

    localStorage.setItem(
        "muaythaiGameStatus",
        "completed"
    );

    window.location.href =
        "replay.html";
}
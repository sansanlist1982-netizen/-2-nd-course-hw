// Вопросы викторины и номера правильных ответов (начиная с 1)
const quiz = [
    {
        question: "Какой цвет небо?",
        options: ["Красный", "Синий", "Зеленый"],
        correctAnswer: 2
    },
    {
        question: "Сколько дней в неделе?",
        options: ["Шесть", "Семь", "Восемь"],
        correctAnswer: 2
    },
    {
        question: "Сколько у человека пальцев на одной руке?",
        options: ["Четыре", "Пять", "Шесть"],
        correctAnswer: 2
    }
];

const quizState = {
    index: 0,
    correct: 0,
    locked: false,
    modal: null,
    timer: null
};

// Открывает викторину и показывает первый вопрос
function runQuiz() {
    quizState.index = 0;
    quizState.correct = 0;
    quizState.locked = false;

    const modal = ensureQuizModal();
    renderQuestion();

    modal.classList.add("quiz-modal--open");
    document.body.classList.add("quiz-open");

    const closeButton = modal.querySelector(".quiz-modal__close");
    if (closeButton) {
        closeButton.focus();
    }
}

// Создаёт окно викторины один раз и переиспользует его
function ensureQuizModal() {
    if (quizState.modal) {
        return quizState.modal;
    }

    const modal = document.createElement("div");
    modal.className = "quiz-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "Простая викторина");

    modal.innerHTML = `
        <div class="quiz-modal__backdrop" data-quiz-close></div>
        <div class="quiz-modal__card">
            <button class="quiz-modal__close" type="button" aria-label="Закрыть викторину" data-quiz-close>&times;</button>
            <p class="quiz-modal__progress"></p>
            <h2 class="quiz-modal__question"></h2>
            <div class="quiz-modal__options"></div>
            <p class="quiz-modal__feedback" aria-live="polite"></p>
            <div class="quiz-modal__actions"></div>
        </div>
    `;

    modal.addEventListener("click", function (event) {
        if (event.target.closest("[data-quiz-close]")) {
            closeQuiz();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (!modal.classList.contains("quiz-modal--open")) {
            return;
        }

        if (event.key === "Escape") {
            closeQuiz();
            return;
        }

        if (!quizState.locked && /^[1-9]$/.test(event.key)) {
            const option = modal.querySelectorAll(".quiz-modal__option")[Number(event.key) - 1];
            if (option) {
                option.click();
            }
        }
    });

    document.body.appendChild(modal);
    quizState.modal = modal;

    return modal;
}

// Показывает текущий вопрос и варианты ответа
function renderQuestion() {
    const modal = quizState.modal;
    const item = quiz[quizState.index];

    modal.querySelector(".quiz-modal__progress").textContent =
        `Вопрос ${quizState.index + 1} из ${quiz.length}`;
    modal.querySelector(".quiz-modal__question").textContent = item.question;
    modal.querySelector(".quiz-modal__feedback").textContent = "";
    modal.querySelector(".quiz-modal__feedback").className = "quiz-modal__feedback";

    const options = modal.querySelector(".quiz-modal__options");
    options.className = "quiz-modal__options";
    options.textContent = "";
    options.hidden = false;

    const actions = modal.querySelector(".quiz-modal__actions");
    actions.textContent = "";
    actions.hidden = true;

    item.options.forEach(function (optionText, optionIndex) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "quiz-modal__option";

        const number = document.createElement("span");
        number.className = "quiz-modal__option-number";
        number.textContent = String(optionIndex + 1);

        const text = document.createElement("span");
        text.className = "quiz-modal__option-text";
        text.textContent = optionText;

        button.appendChild(number);
        button.appendChild(text);

        button.addEventListener("click", function () {
            handleAnswer(optionIndex, button);
        });

        options.appendChild(button);
    });
}

// Проверяет ответ, подсвечивает правильный вариант и переходит дальше
function handleAnswer(optionIndex, button) {
    if (quizState.locked) {
        return;
    }

    quizState.locked = true;

    const modal = quizState.modal;
    const item = quiz[quizState.index];
    const isCorrect = optionIndex + 1 === item.correctAnswer;
    const feedback = modal.querySelector(".quiz-modal__feedback");
    const buttons = modal.querySelectorAll(".quiz-modal__option");

    buttons.forEach(function (option, index) {
        option.disabled = true;

        if (index + 1 === item.correctAnswer) {
            option.classList.add("quiz-modal__option--correct");
        }
    });

    if (isCorrect) {
        quizState.correct += 1;
        button.classList.add("quiz-modal__option--correct");
        feedback.textContent = "Верно!";
        feedback.classList.add("quiz-modal__feedback--correct");
    } else {
        button.classList.add("quiz-modal__option--wrong");
        feedback.textContent = "Неверно. Правильный ответ: " + item.correctAnswer + ". " + item.options[item.correctAnswer - 1];
        feedback.classList.add("quiz-modal__feedback--wrong");
    }

    quizState.timer = setTimeout(function () {
        quizState.index += 1;
        quizState.locked = false;

        if (quizState.index < quiz.length) {
            renderQuestion();
        } else {
            renderResult();
        }
    }, 900);
}

// Показывает итог викторины
function renderResult() {
    const modal = quizState.modal;

    modal.querySelector(".quiz-modal__progress").textContent = "Викторина завершена";
    modal.querySelector(".quiz-modal__question").textContent =
        `Правильных ответов: ${quizState.correct} из ${quiz.length}`;

    const feedback = modal.querySelector(".quiz-modal__feedback");
    feedback.textContent = quizState.correct === quiz.length
        ? "Отличный результат!"
        : "Попробуйте ещё раз, чтобы улучшить счёт.";
    feedback.className = "quiz-modal__feedback";

    const options = modal.querySelector(".quiz-modal__options");
    options.className = "quiz-modal__options";
    options.textContent = "";
    options.hidden = true;

    const actions = modal.querySelector(".quiz-modal__actions");
    actions.textContent = "";
    actions.hidden = false;

    const restart = document.createElement("button");
    restart.type = "button";
    restart.className = "quiz-modal__action quiz-modal__action--primary";
    restart.textContent = "Пройти заново";
    restart.addEventListener("click", function () {
        runQuiz();
    });

    const close = document.createElement("button");
    close.type = "button";
    close.className = "quiz-modal__action";
    close.textContent = "Закрыть";
    close.addEventListener("click", closeQuiz);

    actions.appendChild(restart);
    actions.appendChild(close);
}

// Закрывает викторину
function closeQuiz() {
    clearTimeout(quizState.timer);

    if (quizState.modal) {
        quizState.modal.classList.remove("quiz-modal--open");
    }

    document.body.classList.remove("quiz-open");
}

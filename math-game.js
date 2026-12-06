// Игра «Простая арифметика»

function randomInteger(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Создаёт случайный пример: сложение, вычитание, умножение или деление
function createMathTask() {
    const operators = ["+", "-", "*", "/"];
    const operator = operators[randomInteger(0, operators.length - 1)];

    let a;
    let b;
    let answer;
    let text;

    if (operator === "+") {
        a = randomInteger(1, 50);
        b = randomInteger(1, 50);
        answer = a + b;
        text = `${a} + ${b}`;
    } else if (operator === "-") {
        a = randomInteger(10, 99);
        b = randomInteger(1, a);
        answer = a - b;
        text = `${a} - ${b}`;
    } else if (operator === "*") {
        a = randomInteger(2, 10);
        b = randomInteger(2, 10);
        answer = a * b;
        text = `${a} × ${b}`;
    } else {
        b = randomInteger(2, 10);
        answer = randomInteger(2, 10);
        a = b * answer;
        text = `${a} ÷ ${b}`;
    }

    return { text: text, answer: answer };
}

async function runMathGame() {
    const totalTasks = 5;
    let correctAnswers = 0;
    let answeredTasks = 0;

    await gameSay(`Решите ${totalTasks} примеров. Ответ вводите числом.`, {
        title: "Простая арифметика",
        button: "Начать"
    });

    for (let taskNumber = 1; taskNumber <= totalTasks; taskNumber++) {
        const task = createMathTask();
        const nextButton = taskNumber < totalTasks ? "Следующий пример" : "Показать результат";

        const input = await gameAsk(`Пример ${taskNumber} из ${totalTasks}:\n\n${task.text} =`, {
            title: "Простая арифметика",
            placeholder: "Ответ",
            submitText: "Ответить"
        });

        if (input === null) {
            await gameSay(
                `Игра остановлена. Правильных ответов: ${correctAnswers} из ${answeredTasks}.`,
                { title: "Простая арифметика", button: "Закрыть" }
            );
            return;
        }

        answeredTasks += 1;

        const userAnswer = Number(input.trim().replace(",", "."));

        if (input.trim() === "" || Number.isNaN(userAnswer)) {
            await gameSay(`Это не число. Правильный ответ: ${task.answer}.`, {
                title: "Простая арифметика",
                button: nextButton
            });
            continue;
        }

        if (Math.abs(userAnswer - task.answer) < 1e-9) {
            correctAnswers += 1;
            await gameSay("Верно!", {
                title: "Простая арифметика",
                button: nextButton
            });
        } else {
            await gameSay(`Ошибка. Правильный ответ: ${task.answer}.`, {
                title: "Простая арифметика",
                button: nextButton
            });
        }
    }

    await gameSay(`Готово! Правильных ответов: ${correctAnswers} из ${totalTasks}.`, {
        title: "Простая арифметика",
        button: "Закрыть"
    });
}

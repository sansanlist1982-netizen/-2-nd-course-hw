// Игра «Камень, ножницы, бумага»

const RPS_CHOICES = ["камень", "ножницы", "бумага"];

// Кого побеждает каждый вариант: камень бьёт ножницы, ножницы — бумагу, бумага — камень.
const RPS_BEATS = {
    "камень": "ножницы",
    "ножницы": "бумага",
    "бумага": "камень"
};

// Случайный индекс от 0 до length - 1.
function rpsRandomIndex(length) {
    return Math.floor(Math.random() * length);
}

// Приводит ответ пользователя к варианту из массива или возвращает null.
function rpsNormalizeChoice(answer) {
    const value = String(answer).trim().toLowerCase().replace(/ё/g, "е");

    for (let i = 0; i < RPS_CHOICES.length; i++) {
        if (RPS_CHOICES[i] === value) {
            return RPS_CHOICES[i];
        }
    }

    return null;
}

// Возвращает текст результата для пары выборов.
function rpsGetResult(userChoice, computerChoice) {
    if (userChoice === computerChoice) {
        return `Ничья! У обоих «${userChoice}».`;
    }

    if (RPS_BEATS[userChoice] === computerChoice) {
        return `Вы победили! «${userChoice}» побеждает «${computerChoice}».`;
    }

    return `Вы проиграли. «${computerChoice}» побеждает «${userChoice}».`;
}

async function runRockPaperScissors() {
    const answer = await gameAsk('Ваш выбор: «камень», «ножницы» или «бумага»?', {
        title: "Камень, ножницы, бумага",
        placeholder: "камень / ножницы / бумага",
        submitText: "Играть"
    });

    if (answer === null) {
        return;
    }

    const userChoice = rpsNormalizeChoice(answer);

    if (!userChoice) {
        await gameSay("Такого варианта нет. Введите «камень», «ножницы» или «бумага».", {
            title: "Камень, ножницы, бумага",
            button: "Попробовать снова"
        });
        return;
    }

    const computerChoice = RPS_CHOICES[rpsRandomIndex(RPS_CHOICES.length)];
    const result = rpsGetResult(userChoice, computerChoice);

    await gameSay(
        `Ваш выбор: ${userChoice}\nВыбор компьютера: ${computerChoice}\n\n${result}`,
        { title: "Камень, ножницы, бумага", button: "Закрыть" }
    );
}

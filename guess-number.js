// Игра «Угадай число»

function guessNumberPlural(attempts) {
    const lastTwo = attempts % 100;
    const last = attempts % 10;

    if (lastTwo >= 11 && lastTwo <= 14) {
        return "попыток";
    }
    if (last === 1) {
        return "попытку";
    }
    if (last >= 2 && last <= 4) {
        return "попытки";
    }
    return "попыток";
}

async function runGuessNumber() {
    const secret = Math.floor(Math.random() * 100) + 1;
    let attempts = 0;

    await gameSay("Я загадал число от 1 до 100. Попробуйте угадать!", {
        title: "Угадай число",
        button: "Начать"
    });

    while (true) {
        const input = await gameAsk("Введите число от 1 до 100:", {
            title: "Угадай число",
            placeholder: "1–100",
            submitText: "Проверить"
        });

        if (input === null) {
            await gameSay(`Игра остановлена. Загаданное число: ${secret}.`, {
                title: "Угадай число",
                button: "Закрыть"
            });
            return;
        }

        const guess = Number(input.trim().replace(",", "."));

        if (!Number.isInteger(guess) || guess < 1 || guess > 100) {
            await gameSay("Нужно целое число от 1 до 100. Попробуйте ещё раз.", {
                title: "Угадай число",
                button: "Попробовать снова"
            });
            continue;
        }

        attempts += 1;

        if (guess === secret) {
            await gameSay(
                `Верно! Вы угадали число ${secret} за ${attempts} ${guessNumberPlural(attempts)}.`,
                { title: "Угадай число", button: "Закрыть" }
            );
            return;
        }

        if (guess < secret) {
            await gameSay(`Загаданное число больше ${guess}.`, {
                title: "Угадай число",
                button: "Следующая попытка"
            });
        } else {
            await gameSay(`Загаданное число меньше ${guess}.`, {
                title: "Угадай число",
                button: "Следующая попытка"
            });
        }
    }
}

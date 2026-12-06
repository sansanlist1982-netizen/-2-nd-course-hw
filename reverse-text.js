// Игра «Переверни текст»

async function runReverseText() {
    const input = await gameAsk("Введите текст, который нужно перевернуть:", {
        title: "Переверни текст",
        placeholder: "Ваш текст"
    });

    if (input === null) {
        return;
    }

    const text = input.trim();

    if (!text) {
        await gameSay("Вы не ввели текст. Попробуйте ещё раз.", {
            title: "Переверни текст"
        });
        return;
    }

    const reversed = Array.from(text).reverse().join("");

    await gameSay(`Перевёрнутый текст:\n\n${reversed}`, {
        title: "Переверни текст"
    });
}

// Игра «Генератор случайных цветов»

// Подбирает случайный цвет в формате #RRGGBB
function createRandomColor() {
    const red = Math.floor(Math.random() * 256);
    const green = Math.floor(Math.random() * 256);
    const blue = Math.floor(Math.random() * 256);

    return "#" + [red, green, blue]
        .map(function (channel) {
            return channel.toString(16).padStart(2, "0");
        })
        .join("")
        .toUpperCase();
}

// Красит фон страницы в выбранный цвет
function applyPageBackgroundColor(color) {
    document.body.classList.add("color-game--active");
    document.body.style.backgroundColor = color;
}

async function runColorGenerator() {
    const color = createRandomColor();
    applyPageBackgroundColor(color);

    await gameSay(
        `Фон страницы изменён на случайный цвет ${color}.\nНажмите «Играть!» ещё раз, чтобы сменить цвет.`,
        {
            title: "Генератор случайных цветов",
            button: "Закрыть"
        }
    );
}

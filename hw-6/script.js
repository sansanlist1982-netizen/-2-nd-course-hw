// ========== ЗАДАНИЯ НА РАБОТУ СО СТРОКАМИ, ЧИСЛАМИ И ДАТАМИ ==========

// Задание 1: преобразовать строку 'js' в верхний регистр
function runTask1() {
    const result = 'js'.toUpperCase();

    console.log(result);
    alert(`'js' → '${result}'`);
}

// Задание 2: вернуть элементы массива, начинающиеся с заданной строки (без учёта регистра)
function filterByPrefix(items, prefix) {
    const lowerPrefix = prefix.toLowerCase();

    return items.filter(function (item) {
        return item.toLowerCase().startsWith(lowerPrefix);
    });
}

function runTask2() {
    const words = ['JavaScript', 'java', 'Python', 'JAVA', 'j', 'TypeScript'];
    const result = filterByPrefix(words, 'ja');

    console.log('Массив:', words);
    console.log("Элементы, начинающиеся с 'ja':", result);

    alert(
        'Массив: ' + words.join(', ') +
        "\nНачинаются с 'ja': " + result.join(', ')
    );
}

// Задание 3: округлить число 32.58884
function runTask3() {
    const number = 32.58884;

    const down = Math.floor(number);
    const up = Math.ceil(number);
    const nearest = Math.round(number);

    console.log('Исходное число:', number);
    console.log('До меньшего целого:', down);
    console.log('До большего целого:', up);
    console.log('До ближайшего целого:', nearest);

    alert(
        'Число: ' + number +
        '\nДо меньшего целого: ' + down +
        '\nДо большего целого: ' + up +
        '\nДо ближайшего целого: ' + nearest
    );
}

// Задание 4: минимальное и максимальное значения
function runTask4() {
    const numbers = [52, 53, 49, 77, 21, 32];

    const min = Math.min(...numbers);
    const max = Math.max(...numbers);

    console.log('Числа:', numbers.join(', '));
    console.log('Минимальное:', min);
    console.log('Максимальное:', max);

    alert('Числа: ' + numbers.join(', ') + '\nМинимум: ' + min + '\nМаксимум: ' + max);
}

// Задание 5: случайное число от 1 до 10
function showRandomNumber() {
    const number = Math.floor(Math.random() * 10) + 1;

    console.log('Случайное число от 1 до 10:', number);

    return number;
}

function runTask5() {
    const number = showRandomNumber();

    alert('Случайное число от 1 до 10: ' + number);
}

// Задание 6: массив случайных чисел от 0 до числа, длина — половина числа
function getRandomArray(number) {
    const length = Math.floor(number / 2);
    const result = [];

    for (let i = 0; i < length; i++) {
        result.push(Math.floor(Math.random() * (number + 1)));
    }

    return result;
}

function runTask6() {
    const number = 10;
    const result = getRandomArray(number);

    console.log('Число:', number);
    console.log('Массив случайных чисел:', result);

    alert('Число: ' + number + '\nМассив: [' + result.join(', ') + ']');
}

// Задание 7: случайное целое число в заданном диапазоне
function getRandomInRange(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function runTask7() {
    const min = 5;
    const max = 15;
    const result = getRandomInRange(min, max);

    console.log('Диапазон:', min, '—', max);
    console.log('Случайное число:', result);

    alert('Случайное число от ' + min + ' до ' + max + ': ' + result);
}

// Задание 8: вывести текущую дату
function runTask8() {
    const today = new Date();

    console.log('Текущая дата:', today);
    console.log('Текущая дата (ru-RU):', today.toLocaleDateString('ru-RU'));

    alert('Текущая дата: ' + today.toLocaleDateString('ru-RU'));
}

// Задание 9: дата через 73 дня после текущей
function runTask9() {
    const currentDate = new Date();

    currentDate.setDate(currentDate.getDate() + 73);

    console.log('Дата через 73 дня:', currentDate);

    alert('Дата через 73 дня: ' + currentDate.toLocaleDateString('ru-RU'));
}

// Задание 10: форматирование даты на русском
function formatDate(date) {
    const months = [
        'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
        'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'
    ];
    const weekdays = [
        'воскресенье', 'понедельник', 'вторник', 'среда',
        'четверг', 'пятница', 'суббота'
    ];

    const day = date.getDate();
    const month = months[date.getMonth()];
    const year = date.getFullYear();
    const weekday = weekdays[date.getDay()];

    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');

    return `Дата: ${day} ${month} ${year} — это ${weekday}.\nВремя: ${hours}:${minutes}:${seconds}`;
}

function runTask10() {
    const formatted = formatDate(new Date());

    console.log(formatted);
    alert(formatted);
}

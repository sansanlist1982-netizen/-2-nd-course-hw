// ========== ЗАДАНИЯ НА СОРТИРОВКУ, ФИЛЬТРАЦИЮ И ТАЙМЕРЫ ==========

// Задание 1: отсортировать массив people по возрастанию возраста
function runTask1() {
    const people = [
        { name: 'Глеб', age: 29 },
        { name: 'Анна', age: 17 },
        { name: 'Олег', age: 7 },
        { name: 'Оксана', age: 47 }
    ];

    // Колбэк sort получает два элемента и возвращает разницу их возраста:
    // меньше нуля — первый раньше второго, больше нуля — наоборот.
    people.sort(function (a, b) {
        return a.age - b.age;
    });

    console.log(people);

    alert(people.map(function (person) {
        return person.name + ' — ' + person.age;
    }).join('\n'));
}

// Задание 2: своя реализация метода filter

// Правило: число положительное
function isPositive(number) {
    return number > 0;
}

// Правило: человек мужского пола
function isMale(person) {
    return person.gender === 'male';
}

// Возвращает новый массив из элементов, для которых ruleFunction вернула true
function filter(array, ruleFunction) {
    const result = [];

    for (let i = 0; i < array.length; i++) {
        if (ruleFunction(array[i])) {
            result.push(array[i]);
        }
    }

    return result;
}

function runTask2() {
    console.log(filter([3, -4, 1, 9], isPositive));

    const people = [
        { name: 'Глеб', gender: 'male' },
        { name: 'Анна', gender: 'female' },
        { name: 'Олег', gender: 'male' },
        { name: 'Оксана', gender: 'female' }
    ];

    console.log(filter(people, isMale));

    alert('Результат в консоли (F12):\n' +
        'Положительные: ' + filter([3, -4, 1, 9], isPositive).join(', ') + '\n' +
        'Мужчины: ' + filter(people, isMale).map(function (person) {
            return person.name;
        }).join(', '));
}

// Задание 3: каждые 3 секунды выводить текущую дату в течение 30 секунд
let dateIntervalId = null;

function runTask3() {
    if (dateIntervalId !== null) {
        clearInterval(dateIntervalId);
    }

    console.log('Старт: ' + new Date().toLocaleString('ru-RU'));

    dateIntervalId = setInterval(function () {
        console.log(new Date().toLocaleString('ru-RU'));
    }, 3000);

    setTimeout(function () {
        clearInterval(dateIntervalId);
        dateIntervalId = null;
        console.log('30 секунд прошло');
    }, 30000);

    alert('Дата будет выводиться в консоль каждые 3 секунды в течение 30 секунд.');
}

// Задание 4: вызвать колбэк через 1 секунду
function runTask4() {
    function delayForSecond(callback) {
        setTimeout(callback, 1000);
    }

    delayForSecond(function () {
        console.log('Привет, Глеб!');
    });

    alert('Приветствие появится в консоли через 1 секунду.');
}

// Задание 5: sayHi должна вызываться внутри delayForSecond, а не сразу

// Функция delayForSecond через 1 секунду пишет в консоль
// «Прошла одна секунда», а затем вызывает переданный колбэк
function delayForSecond(cb) {
    setTimeout(() => {
        console.log('Прошла одна секунда');
        if (cb) { cb(); }
    }, 1000)
}

// Функция sayHi выводит в консоль приветствие для указанного имени
function sayHi(name) {
    console.log(`Привет, ${name}!`);
}

// Код выше менять нельзя

function runTask5() {
    // Было: delayForSecond(sayHi('Глеб')) — sayHi вызывалась сразу.
    // Стало: передаём функцию, которая вызовет sayHi уже внутри delayForSecond.
    delayForSecond(() => sayHi('Глеб'));

    alert('Сначала «Прошла одна секунда», затем «Привет, Глеб!» — через 1 секунду.');
}

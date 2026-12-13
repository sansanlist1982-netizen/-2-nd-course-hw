// ========== ДОМАШНЕЕ ЗАДАНИЕ 8: РАБОТА С DOM ==========

// ---------- Задание 1. Скрытие и показ текста ----------
const toggleTitle = document.querySelector('#toggle-title');
const toggleBtn = document.querySelector('#toggle-btn');

toggleBtn.addEventListener('click', function () {
  if (toggleTitle.hidden) {
    toggleTitle.hidden = false;
    toggleBtn.textContent = 'Скрыть';
  } else {
    toggleTitle.hidden = true;
    toggleBtn.textContent = 'Показать';
  }
});

// ---------- Задание 2. Изменение стиля элемента ----------
const colorText = document.querySelector('#color-text');
const colorBtn = document.querySelector('#color-btn');

colorBtn.addEventListener('click', function () {
  colorText.style.color = 'blue';
});

// ---------- Задание 3. Динамическое изменение текста ----------
const changeTitle = document.querySelector('#text-title');
const changeBtn = document.querySelector('#text-btn');

changeBtn.addEventListener('click', function () {
  changeTitle.textContent = 'Привет, мир!';
});

// ---------- Задание 4. Поиск и изменение элементов по классу ----------
const task4 = document.querySelector('#task-4');
const classBtn = document.querySelector('#class-btn');

classBtn.addEventListener('click', function () {
  const items = task4.querySelectorAll('.description');

  items.forEach(function (item) {
    item.textContent = 'Измененный текст';
  });
});

// ---------- Задание 5. Работа с querySelectorAll ----------
const task5 = document.querySelector('#task-5');
const allBtn = document.querySelector('#all-btn');

allBtn.addEventListener('click', function () {
  const items = task5.querySelectorAll('.description');

  items.forEach(function (item) {
    item.textContent = 'Новый текст';
  });
});

// ---------- Задание 6. Добавление нового элемента в DOM ----------
const addBtn = document.querySelector('#add-btn');

addBtn.addEventListener('click', function () {
  const paragraph = document.createElement('p');
  paragraph.className = 'hw-appended';
  paragraph.textContent = 'Новый абзац';
  document.body.appendChild(paragraph);
});

// ---------- Задание 7. Удаление элемента ----------
const task7 = document.querySelector('#task-7');
const removeBtn = document.querySelector('#remove-btn');

removeBtn.addEventListener('click', function () {
  const firstDescription = task7.querySelector('.description');

  if (firstDescription) {
    firstDescription.remove();
  } else {
    alert('Все абзацы с классом description уже удалены.');
  }
});

// 1. Кнопка змінює колір фону
const colorBtn = document.getElementById('colorBtn');
const clickCounter = document.getElementById('clickCounter');
let count = 0;

colorBtn.addEventListener('click', () => {
  const randomColor = '#' + Math.floor(Math.random() * 16777215).toString(16);
  document.body.style.backgroundColor = randomColor;
  count++;
  clickCounter.textContent = 'Натиснень: ' + count;
});

// 2. Додає текст у список при Enter
const textInput = document.getElementById('textInput');
const textList = document.getElementById('textList');

textInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    if (textInput.value.trim() !== '') {
      const li = document.createElement('li');
      li.textContent = textInput.value;
      textList.appendChild(li);
      textInput.value = '';
    }
  }
});

// 3. Зображення змінюється при наведенні
const hoverImg = document.getElementById('hoverImg');
const originalSrc = hoverImg.src;
const altSrc = hoverImg.dataset.alt;

hoverImg.addEventListener('mouseover', () => {
  hoverImg.src = altSrc;
});
hoverImg.addEventListener('mouseout', () => {
  hoverImg.src = originalSrc;
});

// 4. Форма
const myForm = document.getElementById('myForm');
const formInput = document.getElementById('formInput');
const formMessage = document.getElementById('formMessage');

myForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (formInput.value.trim() === '') {
    formMessage.textContent = 'Будь ласка, заповніть поле!';
    document.body.style.backgroundColor = ''; // скинути
  } else {
    formMessage.textContent = '';
    document.body.style.backgroundColor = 'lightgreen';
  }
});

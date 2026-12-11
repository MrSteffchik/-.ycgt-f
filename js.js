const themeToggle = document.getElementById('themeToggle');
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

// Переключение светлой/тёмной темы
themeToggle.addEventListener('click', () => {
  const isLight = document.body.classList.toggle('light');
  themeToggle.textContent = isLight ? '☀️' : '🌙';
});

// Фильтрация карточек проектов
filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');

    const category = button.dataset.filter;
    projectCards.forEach((card) => {
      const matches = category === 'all' || card.dataset.category === category;
      card.classList.toggle('hidden', !matches);
    });
  });
});

// Обработка формы обратной связи
contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();

  formStatus.textContent = `Спасибо, ${name}! Заявка успешно отправлена.`;
  contactForm.reset();
});

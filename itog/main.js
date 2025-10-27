// Анимация навигации при скролле
window.addEventListener('scroll', function() {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 100) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Плавная прокрутка для навигационных ссылок
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Обработка формы обратной связи
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  // Получаем данные формы
  const formData = {
    firstName: document.getElementById('firstName').value,
    lastName: document.getElementById('lastName').value,
    email: document.getElementById('email').value,
    message: document.getElementById('message').value
  };
  
  // В реальном приложении здесь был бы AJAX запрос к серверу
  console.log('Данные формы:', formData);
  
  // Показываем сообщение об успехе
  alert('Спасибо за ваше сообщение! Мы свяжемся с вами в ближайшее время.');
  
  // Очищаем форму
  this.reset();
});

// Анимация появления элементов при скролле
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in');
    }
  });
}, observerOptions);

// Наблюдаем за элементами для анимации
document.addEventListener('DOMContentLoaded', function() {
  const elementsToAnimate = document.querySelectorAll('.feature-card, .testimonial-card, .section-title');
  elementsToAnimate.forEach(element => {
    observer.observe(element);
  });
});

// Автоматическое переключение слайдов (опционально)
let carouselInterval;

function startCarousel() {
  carouselInterval = setInterval(() => {
    const carousel = document.querySelector('#mainCarousel');
    const bsCarousel = new bootstrap.Carousel(carousel);
    bsCarousel.next();
  }, 5000);
}

function stopCarousel() {
  clearInterval(carouselInterval);
}

// Запускаем автоматическое переключение при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
  startCarousel();
  
  // Останавливаем при наведении мыши
  const carousel = document.querySelector('#mainCarousel');
  carousel.addEventListener('mouseenter', stopCarousel);
  carousel.addEventListener('mouseleave', startCarousel);
});

// Подсветка активного пункта меню при скролле
window.addEventListener('scroll', function() {
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  
  let current = '';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (scrollY >= (sectionTop - 200)) {
      current = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});
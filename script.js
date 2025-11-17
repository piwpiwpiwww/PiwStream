document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('loginForm');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const user = document.getElementById('username').value;
      const pass = document.getElementById('password').value;

      if (user === 'piwpiwpiwww' && pass === 'ILoveYou') {
        localStorage.setItem('loggedIn', 'true');
        window.location.href = 'home.html';
      } else {
        alert('Username atau password salah!');
      }
    });
  }

  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      localStorage.removeItem('loggedIn');
      window.location.href = 'index.html';
    });
  }

  if ((window.location.pathname.includes('home.html') || window.location.pathname.includes('video.html'))
      && !localStorage.getItem('loggedIn')) {
    window.location.href = 'index.html';
  }
});

const slider = document.querySelector('.slider-wrapper');
const slides = document.querySelectorAll('.slide');
const prevBtn = document.querySelector('.slider-btn.prev');
const nextBtn = document.querySelector('.slider-btn.next');

let index = 0;

function showSlide(n) {
  if (n >= slides.length) index = 0;
  else if (n < 0) index = slides.length - 1;
  else index = n;
  slider.style.transform = `translateX(${-index * 100}%)`;
}

nextBtn.addEventListener('click', () => showSlide(index + 1));
prevBtn.addEventListener('click', () => showSlide(index - 1));

// Auto slide tiap 5 detik
setInterval(() => showSlide(index + 1), 5000);

import './styles/style.scss';

document.addEventListener("DOMContentLoaded", () => {
  const burgerMenu = document.querySelector('.burger-menu');
  const mobileNav = document.querySelector('.nav--mobile');

  burgerMenu.addEventListener('click', () => {
    mobileNav.classList.toggle('active');
    burgerMenu.classList.toggle('active');
  });
});

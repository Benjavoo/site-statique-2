const navbar = document.querySelector('.navbar');

navbar.addEventListener('click', (e) => {
  if (e.target === navbar) {
    navbar.classList.toggle('active');
  }
});
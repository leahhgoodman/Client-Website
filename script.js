const menuButton = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

function closeMenu() {
  navLinks.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}

menuButton.hidden = false;
menuButton.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', closeMenu);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuButton.focus();
  }
});

const filters = document.querySelector('.filters');
const filterButtons = filters.querySelectorAll('button');
const cards = document.querySelectorAll('[data-occasions]');
const giftStatus = document.getElementById('gift-status');

filters.hidden = false;
filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach(option => {
      option.setAttribute('aria-pressed', String(option === button));
    });

    let shown = 0;
    cards.forEach(card => {
      const matches = filter === 'all' || card.dataset.occasions.split(' ').includes(filter);
      card.hidden = !matches;
      if (matches) shown += 1;
    });
    giftStatus.textContent = shown === 1 ? 'Showing 1 gift idea.' : `Showing ${shown} gift ideas.`;
  });
});

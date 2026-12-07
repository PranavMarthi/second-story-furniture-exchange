const scrollButtons = document.querySelectorAll('[data-scroll-to]');
scrollButtons.forEach((button) => button.addEventListener('click', () => {
  document.getElementById(button.dataset.scrollTo)?.scrollIntoView({ behavior: 'smooth' });
}));

const categories = document.querySelectorAll('.category');
const cards = document.querySelectorAll('.listing-card');
categories.forEach((category) => category.addEventListener('click', () => {
  categories.forEach((item) => item.classList.remove('active'));
  category.classList.add('active');
  const selected = category.dataset.category;
  cards.forEach((card) => { card.hidden = selected !== 'all' && card.dataset.category !== selected; });
}));

document.querySelectorAll('.save-button').forEach((button) => button.addEventListener('click', () => {
  button.classList.toggle('saved');
  button.textContent = button.classList.contains('saved') ? '♥' : '♡';
}));

document.getElementById('filterButton').addEventListener('click', () => {
  document.querySelector('.category-row').scrollIntoView({ behavior: 'smooth', block: 'center' });
});

document.getElementById('loadMore').addEventListener('click', (event) => {
  event.currentTarget.textContent = 'More pieces coming soon';
});

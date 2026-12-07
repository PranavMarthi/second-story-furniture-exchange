const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const toast = (message) => { const node = $('#toast'); node.textContent = message; node.classList.add('show'); window.clearTimeout(window.toastTimer); window.toastTimer = window.setTimeout(() => node.classList.remove('show'), 2400); };

$$('[data-scroll-to]').forEach((button) => button.addEventListener('click', () => { document.getElementById(button.dataset.scrollTo)?.scrollIntoView({ behavior: 'smooth' }); $('#mobileNav').classList.remove('open'); }));
$('.announcement-close').addEventListener('click', () => $('.announcement').remove());
$('#menuButton').addEventListener('click', () => $('#mobileNav').classList.toggle('open'));
$('#locationButton').addEventListener('click', () => toast('More cities are coming soon.'));

const categories = $$('.category');
const cards = $$('.listing-card');
function updateListings() {
  const selected = $('.category.active').dataset.category;
  const query = $('#searchInput').value.trim().toLowerCase();
  let visible = 0;
  cards.forEach((card) => { const matchesCategory = selected === 'all' || card.dataset.category === selected; const matchesSearch = !query || card.dataset.name.toLowerCase().includes(query); card.hidden = !(matchesCategory && matchesSearch); if (!card.hidden) visible += 1; });
  $('#emptyState').hidden = visible > 0;
}
categories.forEach((category) => category.addEventListener('click', () => { categories.forEach((item) => item.classList.remove('active')); category.classList.add('active'); updateListings(); }));
$('#searchInput').addEventListener('input', updateListings);
$('#filterButton').addEventListener('click', () => { $('#searchInput').focus(); toast('Search or choose a category to refine the exchange.'); });

$$('.save-button').forEach((button) => button.addEventListener('click', (event) => { event.stopPropagation(); button.classList.toggle('saved'); button.textContent = button.classList.contains('saved') ? '♥' : '♡'; toast(button.classList.contains('saved') ? 'Saved to your finds.' : 'Removed from your finds.'); }));
$$('.listing-card').forEach((card) => card.addEventListener('click', () => { const title = card.dataset.name; const price = card.querySelector('strong').textContent; const image = card.querySelector('img').src; $('#modalContent').innerHTML = `<img class="modal-image" src="${image}" alt="${title}" /><p class="eyebrow">Featured find · ${card.querySelector('p').textContent}</p><h2 id="modalTitle">${title}</h2><p>A well-loved piece with plenty of life left in it. Message the owner to ask a question or arrange a good handoff.</p><button class="primary-button" id="modalAction">Ask about this piece · ${price} <span>↗</span></button>`; $('#modalBackdrop').hidden = false; $('#modalAction').addEventListener('click', () => { $('#modalBackdrop').hidden = true; toast('Message flow coming next — this piece is bookmarked for you.'); }); }));
$('#modalClose').addEventListener('click', () => $('#modalBackdrop').hidden = true);
$('#modalBackdrop').addEventListener('click', (event) => { if (event.target === $('#modalBackdrop')) $('#modalBackdrop').hidden = true; });
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') $('#modalBackdrop').hidden = true; });

$('#startListing').addEventListener('click', () => { $('#modalContent').innerHTML = `<p class="eyebrow">Your next chapter</p><h2 id="modalTitle">Start a listing</h2><form id="listingForm"><input aria-label="Piece name" placeholder="What are you passing on?" required /><textarea aria-label="Piece details" placeholder="Tell us a little about the piece..."></textarea><input aria-label="Price" placeholder="Price · e.g. $180" /><button class="primary-button" type="submit">Preview listing <span>↗</span></button></form>`; $('#modalBackdrop').hidden = false; $('#listingForm').addEventListener('submit', (event) => { event.preventDefault(); $('#modalBackdrop').hidden = true; toast('Lovely. Listing flow saved for the next step.'); }); });

$('#newsletterForm').addEventListener('submit', (event) => { event.preventDefault(); const email = $('#email'); if (!email.validity.valid) return; $('#newsletterMessage').textContent = 'You’re on the list — see you in your inbox.'; $('#newsletterMessage').style.color = 'var(--lime)'; email.value = ''; });
$('#loadMore').addEventListener('click', (event) => { event.currentTarget.textContent = 'You’re all caught up'; toast('That’s everything for now.'); });

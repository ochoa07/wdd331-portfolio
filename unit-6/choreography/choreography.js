const cards = document.querySelector('#cards');
const curves = document.querySelector('#curves');
const loading = document.querySelector('#loading');

const replayButton = document.querySelector('#replay');
const addCardButton = document.querySelector('#add-card');
const stagger = document.querySelector('#stagger');
const slow = document.querySelector('#slow');
const fill = document.querySelector('#fill');

function replay(element) {
  element.classList.remove('play');

  // Let the browser register the reset before starting again.
  void element.offsetWidth;

  element.classList.add('play');
}

function replayCards() {
  cards.classList.toggle('stagger', stagger.checked);
  cards.classList.toggle('slow', slow.checked);
  cards.classList.toggle('no-fill', !fill.checked);
  replay(cards);
}

replayButton.addEventListener('click', replayCards);

addCardButton.addEventListener('click', () => {
  const index = cards.children.length;
  const card = document.createElement('li');

  card.className = 'card';
  card.style.setProperty('--index', index);
  card.textContent = `Card ${index + 1}`;
  cards.append(card);

  addCardButton.textContent = 'Seventh card added';
  replayButton.focus();
  addCardButton.disabled = true;
  replayCards();
});

document.querySelector('#compare').addEventListener('click', () => {
  replay(curves);
});

document.querySelector('#load').addEventListener('click', () => {
  replay(loading);
});
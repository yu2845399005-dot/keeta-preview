const meal = document.querySelector('.meal');
const scroll = meal.querySelector('.meal-scroll');
const mealNav = meal.querySelector('.meal-nav');
scroll.addEventListener('scroll', () => fadeNavigation(mealNav, scroll.scrollTop), { passive: true });
const closeButton = meal.querySelector('.close-meal');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

// The artwork repeats some headings, so each section has its own radio group.
const groups = [
  {
    title: 'Choose Fries Your Way',
    items: [
      ['French Fries', 'fries', 0, true],
      ['French Fries', 'curly', 5],
      ['Potato Wedges', 'curly', 15]
    ]
  },
  {
    title: 'Choose Fries Your Way',
    items: [
      ['Coca cola zero', 'cola', 0, true],
      ['Coca cola', 'cola', 0, true],
      ['Sprite', 'sprite'],
      ['Coca Orange', 'orange'],
      ['Coca Straberry', 'berry'],
      ['Small Water'],
      ['BChill Mango', null, 5],
      ['BChill Strawberry', null, 5],
      ['BChill Passion Fruit', null, 5],
      ['Caramel Milkshake', null, 5],
      ['Chocolate Milkshake', null, 5],
      ['Caramel Milkshake', null, 5],
      ['Strawberry Milkshake', null, 5]
    ]
  },
  {
    title: 'Choose Your FREE Item',
    items: [['French Fries', 'fries', 0, true], ['French Fries', 'curly']]
  },
  { title: 'Apple Pie', items: [['Apple Pie', 'pie']] },
  { title: 'Apple Pie', items: [['Apple Pie', 'pie']] }
];

meal.querySelector('.choices').innerHTML = groups.map(({title, items}, index) => {
  const choices = items.map(([name, image, extra, popular]) => `
    <label class="choice">
      ${image ? `<img src="${previewAsset(`assets/${image}.png`)}" alt="">` : ''}
      <span>${name}${popular ? '<small>Popular</small>' : ''}</span>
      ${extra ? `<b>+<span data-amount="${extra*100}"></span></b>` : ''}
      <input type="radio" name="option-${index}" required>
    </label>
  `).join('');
  return `
    <section class="group" role="group" aria-labelledby="heading-${index}">
      <h3 id="heading-${index}">${title}<span>Required</span></h3>
      <p>Select 1</p>
      ${choices}
    </section>`;
}).join('');

const sections = [...meal.querySelectorAll('.group')];
const presets = meal.querySelectorAll('.presets input');
const next = meal.querySelector('.next');
const [minus, plus] = meal.querySelectorAll('.stepper button');
let quantity = 1;
let editing = null;

function selection() {
  return sections.map(group => [...group.querySelectorAll('input')].findIndex(input => input.checked));
}

function selectedMeal() {
  const choices = selection();
  const preset = [...presets].findIndex(input => input.checked);
  const items = choices.map((choice, index) => groups[index].items[choice]).filter(Boolean);
  // The two quick picks in the KD artwork use 1 KD for the earlier R$10.00.
  const extra = preset === 1 ? 1000 : items.reduce((sum, item) => sum + (item[2] || 0) * 100, 0);
  const description = preset === 0 ? 'French Fries, Coca Cola, Whopper Jr Sandwich, Apple Pie'
    : preset === 1 ? '12 pieces, Cantonese Soup Noodles, Classic Pork Wontons, Apple Pie'
    : items.map(item => item[0]).join(', ');
  return {id: 'meal', choices, preset, description, unit: 1500 + extra, quantity};
}

function updateMeal() {
  const item = selectedMeal();
  meal.querySelectorAll('input').forEach(input => {
    input.dataset.selected = String(input.checked);
  });
  meal.querySelector('.choices').hidden = item.preset === 1;
  sections.forEach((group, index) => {
    const ready = item.choices[index] !== -1;
    group.classList.toggle('ready', ready);
    setMotionContent(group.querySelector('h3 span'), ready ? 'Ready' : 'Required');
    setMotionContent(group.querySelector('p'), ready ? 'Done' : 'Select 1');
  });
  setMotionContent(next, item.preset === 1 || item.choices.every(choice => choice >= 0) ? 'Add to cart' : 'Next');
  minus.disabled = quantity === 1;
  plus.disabled = quantity >= 99;
  meal.querySelector('output').value = quantity;
  setMotionContent(meal.querySelector('.total span'), money(item.unit * quantity));
  setMotionContent(meal.querySelector('.meal-price s'), kd((item.unit + 500) * quantity));
}

function fillMeal(item) {
  quantity = item?.quantity ?? 1;
  presets.forEach((input, index) => { input.checked = item?.preset === index; });
  if (item?.preset >= 0) {
    const rail = meal.querySelector('.presets');
    rail.scrollTo({
      left: item.preset === 0 ? 0 : rail.scrollWidth,
      behavior: meal.open && !reduceMotion.matches ? 'smooth' : 'instant'
    });
  }
  sections.forEach((group, index) => {
    group.querySelectorAll('input').forEach((input, choice) => {
      input.checked = item?.choices?.[index] === choice;
    });
  });
  updateMeal();
}

// Label clicks are forwarded to the input. A second tap on a checked radio
// produces a click without a change event, so handle that case separately.
meal.addEventListener('click', event => {
  const input = event.target;
  if (!input.matches('input[type="radio"][data-selected="true"]')) return;
  input.checked = false;
  if (input.name === 'preset') fillMeal({quantity});
  else updateMeal();
});
meal.addEventListener('change', event => {
  const input = event.target;
  if (input === presets[0]) fillMeal({quantity, preset: 0, choices: [0, 1, 0, 0, 0]});
  else if (input === presets[1]) fillMeal({quantity, preset: 1});
  else {
    presets.forEach(preset => { preset.checked = false; });
    updateMeal();
  }
});
function changeQuantity(delta) {
  quantity += delta;
  updateMeal();
}
minus.addEventListener('click', () => changeQuantity(-1));
plus.addEventListener('click', () => changeQuantity(1));

function showMeal(item = null) {
  editing = item;
  fillMeal(item);
  if (!meal.open) {
    meal.showModal();
    scroll.scrollTop = 0;
    fadeNavigation(mealNav, 0);
    const rail = meal.querySelector('.presets');
    rail.scrollLeft = item?.preset === 1 ? rail.scrollWidth : 0;
  }
  // Commit the offscreen position before starting the entrance transition.
  meal.getBoundingClientRect();
  meal.classList.add('visible');
}

async function hideMeal() {
  meal.classList.remove('visible');
  // A background tab can suspend animation frames before the transition ends.
  const animations = meal.getAnimations().map(animation => animation.finished);
  const timeout = new Promise(resolve => setTimeout(resolve, 400));
  await Promise.race([Promise.allSettled(animations), timeout]);
  if (!meal.classList.contains('visible')) meal.close();
}

closeButton.addEventListener('click', closePage);
meal.addEventListener('cancel', event => {
  event.preventDefault();
  closePage();
});

next.addEventListener('click', () => {
  const missing = sections.find(section => !section.querySelector(':checked'));
  if (!missing || presets[1].checked) {
    addProduct(selectedMeal(), editing);
    closePage();
    return;
  }
  missing.querySelector('input').focus({preventScroll: true});
  missing.scrollIntoView({behavior: reduceMotion.matches ? 'instant' : 'smooth'});
});

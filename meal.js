const meal = document.querySelector('.meal');
const scroll = meal.querySelector('.meal-scroll');
const mealNav = meal.querySelector('.meal-nav');
scroll.addEventListener('scroll', () => fadeNavigation(mealNav, scroll.scrollTop), { passive: true });
const closeButton = meal.querySelector('.close-meal');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

const groups = [
  {
    title: 'Choose your fries',
    items: [
      ['French Fries', 'fries', 0, true],
      ['Curly Fries', 'curly', 1],
      ['Potato Wedges', 'curly', 2]
    ]
  },
  {
    title: 'Choose your drink',
    items: [
      ['Coca Cola Zero', 'cola', 0, true],
      ['Coca Cola', 'cola', 0, true],
      ['Sprite', 'sprite'],
      ['Orange Soda', 'orange'],
      ['Strawberry Soda', 'berry'],
      ['Small Water'],
      ['Mango Cooler', null, 3],
      ['Strawberry Cooler', null, 3],
      ['Passion Fruit Cooler', null, 3],
      ['Caramel Milkshake', null, 3],
      ['Chocolate Milkshake', null, 3],
      ['Vanilla Milkshake', null, 3],
      ['Strawberry Milkshake', null, 3]
    ]
  }
];
const mealPresets = [[0, 1], [1, 6]];
function mealUpgrade(code) {
  return code ? currentPrices().upgrades[code - 1] : 0;
}

function mealUnit(selected) {
  return catalog.meal[1] + groups.reduce((sum, group, index) =>
    sum + mealUpgrade(group.items[selected[index]]?.[2]), 0);
}

function mealDescription(selected) {
  const options = selected.map((choice, index) => groups[index].items[choice]?.[0]).filter(Boolean);
  return ['Classic Cheeseburger', ...options, 'Apple Pie'].join(', ');
}

meal.querySelector('.choices').innerHTML = groups.map(({title, items}, index) => {
  const choices = items.map(([name, image, extra, popular]) => `
    <label class="choice">
      ${image ? `<img src="${previewAsset(`assets/${image}.png`)}" alt="">` : ''}
      <span>${name}${popular ? '<small>Popular</small>' : ''}</span>
      ${extra ? `<b>+<span data-upgrade="${extra}"></span></b>` : ''}
      <input type="radio" name="option-${index}" required>
    </label>
  `).join('');
  return `
    <section class="group" role="group" aria-labelledby="heading-${index}">
      <div class="required-heading">
        <h3 id="heading-${index}">${title}<span>Required</span></h3>
        <p>Select 1</p>
      </div>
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
  const selected = mealPresets[preset] || choices;
  return {id: 'meal', choices: selected.slice(), preset, description: mealDescription(selected), unit: mealUnit(selected), quantity};
}

function updateMeal() {
  const item = selectedMeal();
  meal.querySelectorAll('[data-upgrade]').forEach(label => {
    label.textContent = kd(mealUpgrade(Number(label.dataset.upgrade)));
  });
  meal.querySelectorAll('[data-preset-price]').forEach((label, index) => {
    label.textContent = '+' + kd(mealUnit(mealPresets[index]) - catalog.meal[1]);
  });
  meal.querySelectorAll('input').forEach(input => {
    input.dataset.selected = String(input.checked);
  });
  sections.forEach((group, index) => {
    const ready = item.choices[index] !== -1;
    group.classList.toggle('ready', ready);
    setMotionContent(group.querySelector('h3 span'), ready ? 'Ready' : 'Required');
    setMotionContent(group.querySelector('p'), ready ? 'Done' : 'Select 1');
  });
  setMotionContent(next, item.choices.every(choice => choice >= 0) ? 'Add to cart' : 'Next');
  minus.disabled = quantity === 1;
  plus.disabled = quantity >= 99;
  meal.querySelector('output').value = quantity;
  setMotionContent(meal.querySelector('.total span'), money(item.unit * quantity));
  setMotionContent(meal.querySelector('.meal-price s'), kd(lineListPrice(item) * quantity));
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
      input.checked = (mealPresets[item?.preset] || item?.choices)?.[index] === choice;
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
  if (input.name === 'preset') fillMeal({quantity, preset: [...presets].indexOf(input)});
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
    scroll.style.removeProperty('--required-tail');
    scroll.querySelector('.required-target')?.classList.remove('required-target');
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

// Keep the scroll local to the product dialog, even when a field has focus.
function jumpToRequiredGroup(group) {
  const scroller = group.closest('.meal-scroll');
  const nav = scroller.closest('.meal').querySelector('.meal-nav');
  scroller.querySelector('.required-target')?.classList.remove('required-target');
  group.classList.add('required-target');
  group.querySelector('input, button:not(:disabled)')?.focus({preventScroll: true});

  // Short menus (e.g. cup sizes) need extra scroll range below the last option.
  const start = group.getBoundingClientRect().top;
  const remaining = scroller.lastElementChild.getBoundingClientRect().bottom - start;
  scroller.style.setProperty('--required-tail', remaining + 'px');
  scroller.scrollTo({
    top: scroller.scrollTop + start - nav.getBoundingClientRect().bottom,
    behavior: reduceMotion.matches ? 'instant' : 'smooth'
  });
}

next.addEventListener('click', () => {
  const missing = sections.find(section => !section.querySelector(':checked'));
  if (!missing) {
    addProduct(selectedMeal(), editing);
    closePage();
    return;
  }
  jumpToRequiredGroup(missing);
});

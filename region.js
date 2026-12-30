// The region selector is shared by the store, tab pages and native dialogs.
const regionSwitch = $('.region-switch');
const regionBall = regionSwitch.querySelector('.region-ball');
const regionOptions = regionSwitch.querySelector('.region-options');
const regionChoices = [...regionOptions.querySelectorAll('button')];
let drag = null;
let dock = {side: 'right', fraction: .55};

function showRegionOptions(open) {
  regionOptions.hidden = !open;
  regionBall.setAttribute('aria-expanded', String(open));
}

function applyRegion() {
  document.documentElement.dataset.region = region;
  regionBall.setAttribute('aria-label', '切换地区，当前' + regionChoices.find(button => button.dataset.regionChoice === region).textContent);
  regionChoices.forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.regionChoice === region));
  });
  updateBrowserChrome();
  refreshHomeRegion();
  updateStaticPrices();
  refreshMenuPrices($('.store'));
  if (isGrill() && $('.store').classList.contains('grill-merchant')) updateClubEntry();
  if (extras.open) {
    refreshMenuPrices(extras);
    const labels = extraFilters();
    extras.querySelectorAll('[data-filter]').forEach((button, i) => { button.textContent = labels[i]; });
  }
  if (meal.open) updateMeal();
  $('.product-detail[open]')?.refreshPrices();
  refreshPizzaPrices();
  if (coffeeFlow.open) refreshCoffee();
  if (page && pages[page] && page !== 'review') {
    // Keep the current cart, scroll position and voucher state across a switch.
    if (page === 'checkout') {
      panel.querySelector('.flow-total small').textContent = currency();
      panel.querySelectorAll('.line-price').forEach((node, i) => {
        const item = state.cart[i];
        node.textContent = kd(item.unit * item.quantity);
      });
    }
    render();
  } else {
    updateStore();
    if (page === 'review') {
      const heading = $('.review .saved h2');
      (heading.querySelector('em') || heading).textContent = kd(discount() + memberSaving() || payAmount());
      $('.review-payment span:last-child').textContent = kd(payAmount());
    }
  }
}

regionChoices.forEach(button => button.addEventListener('click', () => {
  showRegionOptions(false);
  if (region !== button.dataset.regionChoice) {
    region = button.dataset.regionChoice;
    sessionStorage.setItem('keeta-region', region);
    if (page === 'weekend' && region === 'HK') openPage('home');
    applyRegion();
    placeRegionSwitch();
  }
  regionBall.focus({preventScroll:true});
}));

// A modal dialog occupies the browser's top layer. Move the button into the
// visible surface so it remains reachable even when the underlying page is inert.
function placeRegionSwitch() {
  const dialogs = $$('dialog.meal[open],dialog.journey[open]');
  const host = dialogs.at(-1) || document.body;
  if (regionSwitch.parentNode !== host) {
    showRegionOptions(false);
    host.append(regionSwitch);
  }
  regionSwitch.dataset.side = dock.side;
  regionSwitch.classList.toggle('in-status-bar', host.matches('.checkout-page, .tracking, .coffee-flow') && !dock.moved);
  regionSwitch.style.setProperty('--dock-y', dock.fraction * 100 + '%');
}
const regionObserver = new MutationObserver(placeRegionSwitch);
$$('dialog.meal,dialog.journey').forEach(dialog => {
  regionObserver.observe(dialog, {attributes:true, attributeFilter:['open'], childList:true});
});
regionBall.addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.button !== 0) return;
  suppressTap = false;
  const bounds = regionSwitch.getBoundingClientRect();
  drag = {x:event.clientX, y:event.clientY, left:bounds.left, top:bounds.top, moved:false};
  regionBall.setPointerCapture(event.pointerId);
});
regionBall.addEventListener('pointermove', event => {
  if (!drag || !event.isPrimary) return;
  const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
  if (!drag.moved && Math.hypot(dx,dy) < 6) return;
  if (!drag.moved) showRegionOptions(false);
  drag.moved = true;
  const bounds = regionSwitch.parentNode === document.body
    ? {left:0,top:0,width:innerWidth,height:innerHeight}
    : regionSwitch.parentNode.getBoundingClientRect();
  const x = drag.left + dx - bounds.left, y = drag.top + dy - bounds.top;
  const size = regionBall.offsetWidth;
  regionSwitch.classList.add('dragging');
  const margin = regionSwitch.parentNode === document.body && innerWidth > 480 && !matchMedia('(pointer:coarse)').matches
    ? (innerWidth-480)/2 : 0;
  regionSwitch.style.left = Math.max(margin,Math.min(bounds.width-size-margin,x))+'px';
  regionSwitch.style.top = Math.max(0,Math.min(bounds.height-size,y))+'px';
  dock.side = x + size/2 < bounds.width/2 ? 'left' : 'right';
  dock.moved = true;
  dock.fraction = Math.min(1, Math.max(0,(y+size/2) / bounds.height));
});
let suppressTap = false;
function finishRegionDrag() {
  if (!drag) return;
  suppressTap = drag.moved;
  drag = null;
  regionSwitch.classList.remove('dragging');
  regionSwitch.style.removeProperty('left');
  regionSwitch.style.removeProperty('top');
  placeRegionSwitch();
}
regionBall.addEventListener('pointerup',finishRegionDrag);
regionBall.addEventListener('pointercancel',finishRegionDrag);
regionBall.addEventListener('click', event => {
  if (suppressTap && event.detail) {
    suppressTap = false;
    return;
  }
  showRegionOptions(regionOptions.hidden);
});
document.addEventListener('pointerdown', event => {
  if (!regionSwitch.contains(event.target)) showRegionOptions(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !regionOptions.hidden) {
    event.preventDefault();
    event.stopPropagation();
    showRegionOptions(false);
    regionBall.focus({preventScroll:true});
  }
}, true);
placeRegionSwitch();
applyRegion();

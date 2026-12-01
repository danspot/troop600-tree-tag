// Keep both guides readable without JavaScript; enhance them into keyboard-accessible tabs.
const picker = document.querySelector('.phone-picker');
const tabs = [...picker.querySelectorAll('.phone-tab')];
const panels = tabs.map(tab => document.querySelector(tab.getAttribute('href')));
picker.setAttribute('role', 'tablist');
tabs.forEach((tab, index) => {
  tab.setAttribute('role', 'tab');
  tab.setAttribute('aria-controls', panels[index].id);
  panels[index].setAttribute('role', 'tabpanel');
  panels[index].setAttribute('aria-labelledby', tab.id);
  panels[index].tabIndex = 0;
});

function selectPhone(index, focus = false) {
  tabs.forEach((tab, current) => {
    const selected = current === index;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    panels[current].hidden = !selected;
  });
  if (focus) tabs[index].focus();
}

function initialPhone() {
  if (location.hash === '#android') return 1;
  if (location.hash === '#iphone') return 0;
  return /Android/i.test(navigator.userAgent) ? 1 : 0;
}

selectPhone(initialPhone());
tabs.forEach((tab, index) => {
  tab.addEventListener('click', event => {
    event.preventDefault();
    selectPhone(index);
    history.replaceState(null, '', tab.getAttribute('href'));
  });
  tab.addEventListener('keydown', event => {
    let next;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') next = (index + 1) % tabs.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = tabs.length - 1;
    else return;
    event.preventDefault();
    selectPhone(next, true);
    history.replaceState(null, '', tabs[next].getAttribute('href'));
  });
});
window.addEventListener('hashchange', () => {
  if (location.hash === '#iphone' || location.hash === '#android') selectPhone(initialPhone());
});

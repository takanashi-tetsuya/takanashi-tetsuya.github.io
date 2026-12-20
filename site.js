const languages = document.querySelector('.languages');
const translations = [...document.querySelectorAll('[data-en],[data-label]')].map(node => {
  const label = node.hasAttribute('data-label');
  const property = label ? 'ariaLabel' : 'textContent';
  return {node, property, zh: node[property], en: label ? node.dataset.label : node.dataset.en};
});
const feedback = document.querySelector('[role=status]');

function setLanguage(lang) {
  document.documentElement.lang = lang;
  for (const {node, property, zh, en} of translations) {
    node[property] = lang === 'en' ? en : zh;
  }
  for (const option of languages.querySelectorAll('button')) {
    option.setAttribute('aria-pressed', String(option.lang === lang));
  }
  feedback.textContent = '';
}

languages.addEventListener('click', event => {
  const option = event.target.closest('button');
  if (!option) return;
  setLanguage(option.lang);
  try { localStorage.setItem('portfolio.language', option.lang); } catch {}
});
try {
  if (localStorage.getItem('portfolio.language') === 'en') setLanguage('en');
} catch {}

const email = document.querySelector('#email');
let timeout;
document.querySelector('#copy').addEventListener('click', async () => {
  const english = document.documentElement.lang === 'en';
  try {
    await navigator.clipboard.writeText(email.textContent.trim());
    feedback.textContent = english ? 'Copied' : '已複製';
  } catch {
    window.getSelection().selectAllChildren(email);
    feedback.textContent = english ? 'Selected. Copy manually.' : '已選取，請手動複製';
  }
  clearTimeout(timeout);
  timeout = setTimeout(() => { feedback.textContent = ''; }, 2500);
});


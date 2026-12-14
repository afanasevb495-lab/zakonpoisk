// Переключатель темы: по умолчанию как в системе, выбор пользователя запоминается.
const themeButton = document.getElementById('theme');

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  // В тёмной теме показываем солнце, в светлой — полумесяц
  themeButton.textContent = theme === 'dark' ? '☀' : '☾';
  themeButton.ariaLabel = theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему';
}

let saved = null;
try { saved = localStorage.getItem('theme'); } catch {}
applyTheme(saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));

themeButton.onclick = () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  try { localStorage.setItem('theme', next); } catch {}
};

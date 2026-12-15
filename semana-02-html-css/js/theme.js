const htmlElement = document.documentElement;
const themeToggleBtn = document.getElementById('theme-toggle');

// Carrega preferência salva ou usa dark como padrão
const savedTheme = localStorage.getItem('theme') || 'dark';
if (savedTheme === 'dark') {
  htmlElement.classList.add('dark');
} else {
  htmlElement.classList.remove('dark');
}

function updateToggleIcon() {
  if (!themeToggleBtn) return;
  const isDark = htmlElement.classList.contains('dark');
  themeToggleBtn.textContent = isDark ? '☀️' : '🌙';
  themeToggleBtn.setAttribute(
    'aria-label',
    isDark ? 'Mudar para tema claro' : 'Mudar para tema escuro'
  );
}

updateToggleIcon();

if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', () => {
    htmlElement.classList.toggle('dark');
    const currentTheme = htmlElement.classList.contains('dark') ? 'dark' : 'light';
    localStorage.setItem('theme', currentTheme);
    updateToggleIcon();
  });
}
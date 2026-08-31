document.addEventListener('DOMContentLoaded', () => {
  const linkButtons = document.querySelectorAll('.link-btn');
  const themeToggle = document.querySelector('.theme-toggle');
  const themeIcon = themeToggle?.querySelector('i');
  const themeText = themeToggle?.querySelector('span');

  const applyTheme = (isDark) => {
    document.body.classList.toggle('dark-theme', isDark);

    if (themeIcon && themeText) {
      themeIcon.className = isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
      themeText.textContent = isDark ? 'Light' : 'Dark';
      themeToggle.setAttribute('aria-label', isDark ? '라이트 모드로 전환' : '다크 모드로 전환');
    }

    localStorage.setItem('profile-card-theme', isDark ? 'dark' : 'light');
  };

  const savedTheme = localStorage.getItem('profile-card-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(savedTheme ? savedTheme === 'dark' : prefersDark);

  themeToggle?.addEventListener('click', () => {
    const isDark = !document.body.classList.contains('dark-theme');
    applyTheme(isDark);
  });

  linkButtons.forEach((button) => {
    button.addEventListener('click', () => {
      button.style.transform = 'scale(0.98)';
      setTimeout(() => {
        button.style.transform = '';
      }, 150);
    });
  });
});
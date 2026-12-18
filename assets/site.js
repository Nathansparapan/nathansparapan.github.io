(() => {
  const root = document.documentElement;
  const button = document.querySelector('.theme');
  if (!(button instanceof HTMLButtonElement)) return;
  let current = 'dark';
  try { if (localStorage.getItem('portfolio-nathan-tema') === 'light') current = 'light'; } catch {}
  const render = () => {
    root.dataset.theme = current;
    button.textContent = current === 'light' ? '☾' : '☀';
    button.setAttribute('aria-label', current === 'light' ? 'Ativar tema escuro' : 'Ativar tema claro');
  };
  render();
  button.hidden = false;
  button.addEventListener('click', () => {
    current = current === 'light' ? 'dark' : 'light';
    try { localStorage.setItem('portfolio-nathan-tema', current); } catch {}
    render();
  });
})();

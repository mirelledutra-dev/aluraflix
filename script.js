// Dark/Light Mode Toggle
// Gerencia a alternância entre tema escuro e claro, salvando preferência no localStorage

document.addEventListener('DOMContentLoaded', () => {
  const themeToggle = document.getElementById('theme-toggle'); // Botão de alternar tema
  const themeIcon = document.querySelector('.theme-icon'); // Ícone do botão
  const htmlElement = document.documentElement; // Elemento raiz HTML
  
  // Verificar preferência salva ou preferência do sistema
  const savedTheme = localStorage.getItem('theme'); // Pega tema salvo
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches; // Preferência do sistema
  const currentTheme = savedTheme || (prefersDark ? 'dark' : 'light'); // Define tema atual
  
  // Aplicar tema ao carregar a página
  applyTheme(currentTheme);
  
  // Evento de clique no botão de alternar tema
  themeToggle.addEventListener('click', () => {
    const newTheme = htmlElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'; // Alterna tema
    applyTheme(newTheme); // Aplica o novo tema
    localStorage.setItem('theme', newTheme); // Salva preferência
  });
  
  // Função para aplicar tema
  function applyTheme(theme) {
    htmlElement.setAttribute('data-theme', theme); // Define atributo data-theme
    themeIcon.textContent = theme === 'dark' ? '🌙' : '☀️'; // Alterna ícone
    console.log(`Tema alterado para: ${theme}`); // Log para debug
  }
});

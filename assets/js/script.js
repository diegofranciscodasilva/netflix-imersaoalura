/* ========================================
   FUNCIONALIDADE DE DARK MODE E LIGHT MODE
   ======================================== */

// Elemento do botão para alternar tema
const themeToggle = document.getElementById('themeToggle');
// Element do ícone do botão
const themeIcon = document.querySelector('.theme-icon');
// Chave para armazenar preferência no localStorage
const THEME_KEY = 'theme-preference';
// Tema padrão (dark mode)
const DEFAULT_THEME = 'dark';

/**
 * Função para inicializar o tema na página
 * Verifica localStorage ou preferência do sistema
 */
function initializeTheme() {
    // Tenta obter preferência salva do localStorage
    let savedTheme = localStorage.getItem(THEME_KEY);

    // Se não houver preferência salva, verifica preferência do sistema
    if (!savedTheme) {
        // Verifica se o sistema está em modo escuro
        const isSystemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        savedTheme = isSystemDark ? 'dark' : 'light';
    }

    // Aplica o tema
    applyTheme(savedTheme);
}

/**
 * Função para aplicar o tema ao body e atualizar o ícone
 * @param {string} theme - 'dark' ou 'light'
 */
function applyTheme(theme) {
    // Remove classe light-mode se existir
    document.body.classList.remove('light-mode');

    // Se for light mode, adiciona classe ao body
    if (theme === 'light') {
        document.body.classList.add('light-mode');
        // Altera ícone para sol (indicando que é light mode ativo)
        themeIcon.textContent = '☀️';
    } else {
        // Se for dark mode, ícone volta para lua
        themeIcon.textContent = '🌙';
    }

    // Salva preferência no localStorage
    localStorage.setItem(THEME_KEY, theme);
}

/**
 * Função para alternar entre dark mode e light mode
 */
function toggleTheme() {
    // Obtém tema atual
    const isLightMode = document.body.classList.contains('light-mode');

    // Define novo tema baseado no tema atual
    const newTheme = isLightMode ? 'dark' : 'light';

    // Aplica novo tema
    applyTheme(newTheme);
}

/**
 * Event listener para o botão de alternar tema
 */
themeToggle.addEventListener('click', toggleTheme);

// Também permite alternar com Enter/Space quando o botão tem foco
themeToggle.addEventListener('keypress', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        toggleTheme();
    }
});

/**
 * Listener para mudanças de preferência do sistema (dark/light mode)
 * Permite que a página se adapte se o usuário mudar a preferência do sistema
 */
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (event) => {
    // Só reaplica se o usuário não tiver uma preferência salva
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (!savedTheme) {
        const newTheme = event.matches ? 'dark' : 'light';
        applyTheme(newTheme);
    }
});

// Inicializa o tema quando a página carrega
document.addEventListener('DOMContentLoaded', initializeTheme);

// Também tenta inicializar imediatamente (caso o script seja carregado antes do DOM)
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeTheme);
} else {
    initializeTheme();
}

/* ========================================
   FUNCIONALIDADE DE SELEÇÃO DE PERFIL
   ======================================== */

// Chave para armazenar perfil ativo no localStorage
const ACTIVE_PROFILE_KEY = 'activeProfile';

/**
 * Função para inicializar event listeners dos perfis
 * Captura o clique em cada perfil e salva os dados no localStorage
 */
function initializeProfileSelection() {
    // Seleciona todos os elementos com classe 'profile'
    const profiles = document.querySelectorAll('.profile');

    // Adiciona event listener a cada perfil
    profiles.forEach(profile => {
        profile.addEventListener('click', (event) => {
            // Obtém dados do perfil dos atributos data
            const profileName = profile.getAttribute('data-profile-name');
            const profileImage = profile.getAttribute('data-profile-image');

            // Cria objeto com dados do perfil
            const activeProfile = {
                name: profileName,
                image: profileImage
            };

            // Salva perfil ativo no localStorage como JSON
            localStorage.setItem(ACTIVE_PROFILE_KEY, JSON.stringify(activeProfile));
        });
    });
}

// Inicializa seleção de perfis quando o DOM está pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeProfileSelection);
} else {
    initializeProfileSelection();
}

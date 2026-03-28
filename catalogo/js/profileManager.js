/* ========================================
   GERENCIAMENTO DE PERFIL ATIVO
   ======================================== */

// Chave para armazenar perfil ativo no localStorage
const ACTIVE_PROFILE_KEY = 'activeProfile';

// Perfil padrão caso nenhum tenha sido selecionado
const DEFAULT_PROFILE = {
    name: 'Diego',
    image: '../assets/images/face.png'
};

/**
 * Função para converter caminho relativo para caminho correto no contexto de catalogo
 * @param {string} imagePath - Caminho da imagem salvo no localStorage
 * @returns {string} Caminho corrigido para uso em catalogo.html
 */
function convertImagePath(imagePath) {
    // Se o caminho começa com ./ (relativo à raiz do projeto)
    if (imagePath.startsWith('./')) {
        // Remove o ./ e adiciona ../ para subir um nível
        return '../' + imagePath.substring(2);
    }
    // Se o caminho já está em um formato correto, retorna como está
    return imagePath;
}

/**
 * Função para obter o perfil ativo do localStorage
 * @returns {Object} Objeto com nome e imagem do perfil ativo
 */
function getActiveProfile() {
    const stored = localStorage.getItem(ACTIVE_PROFILE_KEY);

    if (stored) {
        try {
            const profile = JSON.parse(stored);
            // Converte o caminho da imagem para funcionar em catalogo.html
            profile.image = convertImagePath(profile.image);
            return profile;
        } catch (error) {
            console.error('Erro ao fazer parse do perfil armazenado:', error);
            return DEFAULT_PROFILE;
        }
    }

    return DEFAULT_PROFILE;
}

/**
 * Função para atualizar a navbar com o perfil ativo
 * Atualiza o nome e a imagem do perfil na navbar
 */
function updateNavbarWithProfile() {
    const profile = getActiveProfile();

    // Seleciona elementos da navbar para atualizar
    const profileNameElements = document.querySelectorAll('.kids-link');
    const profileImageElements = document.querySelectorAll('.profile-icon');

    // Atualiza nome do perfil em todos os elementos
    profileNameElements.forEach(element => {
        element.textContent = profile.name;
    });

    // Atualiza imagem do perfil em todos os elementos
    profileImageElements.forEach(element => {
        element.src = profile.image;
        element.alt = `Perfil de ${profile.name}`;
    });
}

/**
 * Inicializa o perfil na página
 * Chamada quando o DOM está pronto
 */
function initProfile() {
    // Aguarda um pouco para garantir que o DOM está totalmente carregado
    setTimeout(updateNavbarWithProfile, 0);
}

// Inicializa o perfil quando o DOM está pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initProfile);
} else {
    initProfile();
}

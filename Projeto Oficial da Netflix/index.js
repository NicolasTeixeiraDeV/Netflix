document.addEventListener('DOMContentLoaded', () => {
    const profileCards = document.querySelectorAll('.profile-card[data-user]');
    const profileScreen = document.getElementById('profile-screen');
    const browseScreen = document.getElementById('browse-screen');
    const userNameDisplay = document.getElementById('user-name');

    // Função para trocar de tela
    profileCards.forEach(card => {
        card.addEventListener('click', () => {
            const name = card.getAttribute('data-user');
            
            // 1. Esconde Perfis
            profileScreen.classList.remove('active');
            
            // 2. Mostra Filmes
            setTimeout(() => {
                browseScreen.classList.add('active');
                userNameDisplay.innerText = `Olá, ${name}`;
                window.scrollTo(0, 0);
            }, 100);
        });
    });

    // Voltar aos perfis clicando na logo
    document.querySelector('.logo').addEventListener('click', () => {
        browseScreen.classList.remove('active');
        profileScreen.classList.add('active');
    });
});
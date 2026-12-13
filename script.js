const menu = document.querySelector('.menu');
const navMenu = document.querySelector('.nav-menu');

function toggleMenu(open) {
    const isOpen = open ?? !navMenu.classList.contains('ativo');
    menu.classList.toggle('ativo', isOpen);
    navMenu.classList.toggle('ativo', isOpen);
    menu.setAttribute('aria-expanded', String(isOpen));
    menu.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
    document.body.classList.toggle('menu-aberto', isOpen);
}

menu.addEventListener('click', () => toggleMenu());

// fecha o menu ao escolher uma seção (celular)
navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => toggleMenu(false));
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') toggleMenu(false);
});

const btnMenu = document.querySelector('.btn-menu');
const menu = document.querySelector('.sidebar');
const negrito = document.querySelectorAll ('.sidebar a')




btnMenu.addEventListener('click',() => {
    menu.classList.toggle('ativo');
});
negrito.forEach((linkDaVez) =>  {
    linkDaVez.addEventListener('click', () => {
        negrito.forEach(l => l.classList.remove('link-ativo'));
        linkDaVez.classList.add('link-ativo');
    });
});
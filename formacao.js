const menuBurguer = document.getElementById('menuBurguer');
const baseMenu = document.querySelector('.baseMenu');

menuBurguer.addEventListener('click',()=>{
    menuBurguer.classList.toggle('ativo');
    baseMenu.classList.toggle('abrirMenu');
});
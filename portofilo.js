const menuBurguer = document.getElementById('menuBurguer');
const baseMenu = document.querySelector('.baseMenu');

menuBurguer.addEventListener('click',()=>{
    menuBurguer.classList.toggle('ativo');
    baseMenu.classList.toggle('abrirMenu');
});


const projetoOne = document.getElementById('projetoOne');
const projetoTwo = document.getElementById('projetoTwo');

projetoOne.addEventListener('click', ()=>{

   window.open('https://sobre-jvmendes.netlify.app/', '_blank');
});

projetoTwo.addEventListener('click', ()=>{

   window.open('https://agrotempod.netlify.app/', '_blank');
});

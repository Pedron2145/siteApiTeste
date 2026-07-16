const meuModal = document.querySelector('#myModal');
const abrirModal = document.querySelector('#abrirButton');
const fecharModal = document.querySelector('#closeModal');
const modalOverlay = document.querySelector('#modalOverlay')

abrirModal.addEventListener('click', () => {
    meuModal.style.display = 'flex';
    modalOverlay.style.display = 'flex';
});

fecharModal.addEventListener('click', () => {
    meuModal.style.display = 'none';
    modalOverlay.style.display = 'none';
    
});


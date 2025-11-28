const avanca = document.querySelectorAll('.btn-proximo');

avanca.forEach(button => {
    button.addEventListener('click', function () {
        const atual = document.querySelector('.ativo');
        const proximoPasso = 'passo-' + this.getAttribute('data-proximo');
        const destino = document.getElementById(proximoPasso);

        if (!destino) return;

        atual.classList.remove('ativo');
        destino.classList.add('ativo');
    });
});

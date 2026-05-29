var slideAtual = 0;

function mostrarSlide() {
    var slides = document.querySelectorAll('.foto');

    slides.forEach(slide => slide.classList.remove('ativo-foto'));
    slideAtual = (slideAtual + 1) % slides.length;
    slides[slideAtual].classList.add('ativo-foto');
}

document.addEventListener('DOMContentLoaded', function () {
    var slides = document.querySelectorAll('.foto');
    if (slides.length > 0) {
        slides[0].classList.add('ativo-foto');
        setInterval(mostrarSlide, 4000);
    }

    var campoNome = document.getElementById('nome');
    var campoTelefone = document.getElementById('telefone');

    campoNome.addEventListener('input', function (e) {
        e.target.value = e.target.value.replace(/[0-9]/g, '');
    });

    campoTelefone.addEventListener('input', function (e) {
        var valor = e.target.value.replace(/\D/g, '');

        if (valor.length > 11) valor = valor.slice(0, 11);

        if (valor.length <= 10) {
            valor = valor.replace(/^(\d{2})(\d{4})(\d{0,4})/, function (_, ddd, parte1, parte2) {
                if (parte2) return '(' + ddd + ') ' + parte1 + '-' + parte2;
                if (parte1) return '(' + ddd + ') ' + parte1;
                return '(' + ddd;
            });
        } else {
            valor = valor.replace(/^(\d{2})(\d{5})(\d{0,4})/, function (_, ddd, parte1, parte2) {
                if (parte2) return '(' + ddd + ') ' + parte1 + '-' + parte2;
                return '(' + ddd + ') ' + parte1;
            });
        }

        e.target.value = valor;
    });

    campoTelefone.addEventListener('keydown', function (e) {
        var permitidos = ['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab', 'Home', 'End'];
        if (permitidos.includes(e.key)) return;
        if (!/^\d$/.test(e.key)) e.preventDefault();
    });

    campoTelefone.addEventListener('paste', function (e) {
        e.preventDefault();
        var texto = (e.clipboardData || window.clipboardData).getData('text');
        var apenasNumeros = texto.replace(/\D/g, '').slice(0, 11);
        document.execCommand('insertText', false, apenasNumeros);
    });
});

function abrirPopup(tipo) {
    var titulo = document.getElementById('popup-titulo');
    var texto = document.getElementById('popup-texto');
    var link = document.getElementById('popup-link');

    if (tipo === 'vender') {
        titulo.textContent = 'Olá! Vamos vender seu imóvel?';
        texto.textContent = 'Ótimo! Seus dados foram enviados para os nossos corretores, clique abaixo caso queira nos contatar imediatamente!';
        link.href = 'https://wa.me/5551992035646?text=Ol%C3%A1!%20Tenho%20interesse%20em%20vender%20um%20im%C3%B3vel.';
    } else {
        titulo.textContent = 'Olá! Vamos encontrar seu imóvel?';
        texto.textContent = 'Ótimo! Clique abaixo para falar com um de nossos corretores e encontrar o imóvel ideal para você!';
        link.href = 'https://wa.me/5551992035646?text=Ol%C3%A1!%20Tenho%20interesse%20em%20comprar%20um%20im%C3%B3vel.';
    }

    document.getElementById('popup').classList.add('ativo');
    document.getElementById('overlay').classList.add('ativo');
}

function fecharPopup() {
    document.getElementById('popup').classList.remove('ativo');
    document.getElementById('overlay').classList.remove('ativo');
}

document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
        fecharPopup();
    }
})

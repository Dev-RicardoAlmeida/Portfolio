const carrossel = document.querySelector('.carrossel_Projetos_Section');

const itens = document.querySelectorAll('.carrossel_Projetos_Item');

const botaoEsquerda = document.querySelector(
    '#carrossel_Projetos_Section_Navegador_Esquerda'
);

const botaoDireita = document.querySelector(
    '#carrossel_Projetos_Section_Navegador_Direita'
);

const centroInicial = carrossel.getBoundingClientRect().left + carrossel.clientWidth / 2;
let indiceAtual = 0;

itens.forEach((item, indice) => {
    const centroItem = item.getBoundingClientRect().left + item.offsetWidth / 2;
    const centroItemAtual =
        itens[indiceAtual].getBoundingClientRect().left +
        itens[indiceAtual].offsetWidth / 2;

    if (Math.abs(centroItem - centroInicial) < Math.abs(centroItemAtual - centroInicial)) {
        indiceAtual = indice;
    }
});

function navegarCarrossel(direcao) {
    indiceAtual = Math.max(0, Math.min(itens.length - 1, indiceAtual + direcao));

    const item = itens[indiceAtual];
    const deslocamentoDoItem =
        item.getBoundingClientRect().left -
        carrossel.getBoundingClientRect().left +
        carrossel.scrollLeft;
    const posicaoCentralizada =
        deslocamentoDoItem - (carrossel.clientWidth - item.offsetWidth) / 2;

    carrossel.scrollTo({
        left: posicaoCentralizada,
        behavior: 'smooth'
    });

    atualizarBotoesNavegacao();
}

function atualizarBotoesNavegacao() {
    const limiteScroll = carrossel.scrollWidth - carrossel.clientWidth;
    const ultimoItem = itens[itens.length - 1];
    const fimVisivel = carrossel.getBoundingClientRect().right - 16;
    const ultimoItemVisivel = ultimoItem.getBoundingClientRect().right <= fimVisivel;

    botaoEsquerda.disabled = indiceAtual === 0 || carrossel.scrollLeft <= 1;
    botaoDireita.disabled =
        ultimoItemVisivel ||
        indiceAtual === itens.length - 1 ||
        carrossel.scrollLeft >= limiteScroll - 1;
}

carrossel.addEventListener('scroll', atualizarBotoesNavegacao);
atualizarBotoesNavegacao();

botaoEsquerda.addEventListener('click', () => navegarCarrossel(-1));
botaoDireita.addEventListener('click', () => navegarCarrossel(1));
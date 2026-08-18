// Função para alternar entre Claro e Escuro
function alternarTema() {
    document.body.classList.toggle('dark-mode');
}

// Função para aumentar e diminuir a fonte
let tamanhoAtual = 16; // tamanho inicial em pixels

function mudarTamanhoFonte(valor) {
    tamanhoAtual += valor;
    
    // Colocando limites de tamanho (min: 12px, max: 26px)
    if (tamanhoAtual < 12) tamanhoAtual = 12;
    if (tamanhoAtual > 26) tamanhoAtual = 26;

    // Aplica a alteração na variável do CSS (--tamanho-fonte)
    document.documentElement.style.setProperty('--tamanho-fonte', tamanhoAtual + 'px');
}

// Função para mostrar ou esconder o texto extra ao clicar nos links (Tags A)
function mostrarMais(event, idElemento) {
    event.preventDefault(); // Evita que a página suba ao clicar no link
    const elemento = document.getElementById(idElemento);
    
    if (elemento.style.display === "block") {
        elemento.style.display = "none";
        event.target.innerHTML = "➕ Clique aqui para ver mais detalhes";
    } else {
        elemento.style.display = "block";
        event.target.innerHTML = "➖ Ocultar detalhes";
    }
}
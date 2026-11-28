const nomesModelo = { classico: 'Clássico', faixa: 'Faixa', lateral: 'Lateral' };
const nomesTema = { petroleo: 'Petróleo', mostarda: 'Mostarda', grafite: 'Grafite', musgo: 'Musgo' };

const busca = document.getElementById('busca');
const ordenacao = document.getElementById('ordenacao');

const modeloCard = document.getElementById('modelo-card');
const itemNovo = document.querySelector('.item-novo');

let lista = [];

function criarCard(curriculo) {
    const card = modeloCard.content.cloneNode(true);

    card.querySelector('.curriculo-card').dataset.id = curriculo.id;
    card.querySelector('h2').textContent = curriculo.nome;
    card.querySelector('.curriculo-info p').textContent = 'editado em ' + new Date(curriculo.atualizado_em).toLocaleDateString('pt-BR');
    card.querySelector('.curriculo-info span').textContent = nomesModelo[curriculo.modelo] + ' ' + nomesTema[curriculo.tema];
    card.querySelector('.botao-principal').href = 'editor.html?id=' + curriculo.id;

    const item = card.firstElementChild;
    const apagarBtn = card.querySelector('.apagar-btn');

    apagarBtn.addEventListener('click', async () => {
        const confirmou = confirm('Apagar "' + curriculo.nome + '"?');

        if (!confirmou) {
            return;
        }

        const resposta = await fetch('/api/curriculos/' + curriculo.id, { method: 'DELETE' });

        if (resposta.ok) {
            item.remove();

            lista = lista.filter((outro) => {
                return outro.id !== curriculo.id;
            });
        }
    });

    const duplicarBtn = card.querySelector('.duplicar-btn');

    duplicarBtn.addEventListener('click', async () => {
        const resposta = await fetch('/api/curriculos/' + curriculo.id + '/duplicar', { method: 'POST' });

        if (resposta.ok) {
            location.reload();
        }
    });

    itemNovo.before(card);
}

function mostrarCurriculos(curriculos) {
    const cardsAntigos = document.querySelectorAll('.curriculos-lista li:not(.item-novo)');

    cardsAntigos.forEach((cardAntigo) => {
        cardAntigo.remove();
    });

    curriculos.forEach((curriculo) => {
        criarCard(curriculo);
    });
}

function filtrarCurriculos() {
    const filtrada = lista.filter((curriculo) => {
        return curriculo.nome.toLowerCase().includes(busca.value.toLowerCase());
    });

    if (ordenacao.value === 'az') {
        filtrada.sort((a, b) => {
            return a.nome.localeCompare(b.nome);
        });
    }

    mostrarCurriculos(filtrada);
}

async function carregarCurriculos() {
    const resposta = await fetch('/api/curriculos');
    lista = await resposta.json();

    mostrarCurriculos(lista);
}

busca.addEventListener('input', () => {
    filtrarCurriculos();
});

ordenacao.addEventListener('change', () => {
    filtrarCurriculos();
});

carregarCurriculos();
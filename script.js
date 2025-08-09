const form = document.getElementById('form');
const inputNome = document.getElementById('nomeAmigo');
const listaAmigos = document.getElementById('listaAmigos');
const btnSortear = document.getElementById('btnSortear');
const resultado = document.getElementById('resultado');

const amigos = [];

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const nome = inputNome.value.trim();

  if (nome === '') {
    alert('Por favor, insira um nome válido.');
    return;
  }
  if (amigos.includes(nome)) {
    alert('Esse nome já está na lista.');
    inputNome.value = '';
    return;
  }

  amigos.push(nome);
  atualizarLista();
  inputNome.value = '';
  inputNome.focus();

  btnSortear.disabled = amigos.length === 0;
  resultado.textContent = '';
});

btnSortear.addEventListener('click', () => {
  if (amigos.length === 0) return;

  const indiceAleatorio = Math.floor(Math.random() * amigos.length);
  const amigoSorteado = amigos[indiceAleatorio];
  resultado.textContent = `O amigo secreto sorteado é: ${amigoSorteado}`;
});

function atualizarLista() {
  listaAmigos.innerHTML = '';
  amigos.forEach((amigo) => {
    const li = document.createElement('li');
    li.textContent = amigo;
    listaAmigos.appendChild(li);
  });
}

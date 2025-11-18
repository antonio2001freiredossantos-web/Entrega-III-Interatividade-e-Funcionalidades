function mostrarTela(idDaTela) {
  // 1. Pega todas as divs que tem a classe 'conteudo'
  const telas = document.querySelectorAll(".conteudo");

  // 2. Esconde todas elas
  telas.forEach((tela) => {
    tela.classList.add("oculto");
    tela.classList.remove("visivel");
  });

  // 3. Mostra apenas a tela que tem o ID que passamos
  const telaEscolhida = document.getElementById(idDaTela);
  telaEscolhida.classList.remove("oculto");
  telaEscolhida.classList.add("visivel");
}

function mostrarTela(idDaTela) {
  // 1. Pega todas as divs que tem a classe 'conteudo'
  const telas = document.querySelectorAll(".conteudo");

  // 2. Esconde todas elas
  telas.forEach((tela) => {
    tela.classList.add("oculto");
    tela.classList.remove("visivel");
  });

  // 3. Mostra apenas a tela que tem o ID que passamos
  const telaEscolhida = document.getElementById(idDaTela);
  telaEscolhida.classList.remove("oculto");
  telaEscolhida.classList.add("visivel");
}

// Pega o formulário
const formulario = document.getElementById("meuFormulario");

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault(); // Impede o envio para não recarregar a página

  const nome = document.getElementById("campoNome");
  const msgNome = document.getElementById("erroNome");

  let estaValido = true;

  // Verifica NOME
  if (nome.value === "") {
    msgNome.innerText = "O campo nome é obrigatório!";
    nome.classList.add("erro-borda");
    estaValido = false;
  } else {
    msgNome.innerText = "";
    nome.classList.remove("erro-borda");
  }

  // Se tudo estiver certo
  if (estaValido) {
    alert("Sucesso! Formulário preenchido corretamente.");
  }
});

// Dados fictícios (como se viessem de um banco de dados)
const usuarios = [
  { nome: "Ana Silva", email: "ana@email.com" },
  { nome: "Carlos Souza", email: "carlos@email.com" },
  { nome: "Beatriz Lima", email: "bia@email.com" },
];

const lista = document.getElementById("lista-dinamica");

// Para cada usuário, cria o HTML e joga na tela
usuarios.forEach((usuario) => {
  // Criando o template (string HTML)
  const itemHTML = `
        <li>
            <strong>${usuario.nome}</strong> <br>
            <small>${usuario.email}</small>
            <hr>
        </li>
    `;

  // Adiciona ao HTML da lista
  lista.innerHTML += itemHTML;
});

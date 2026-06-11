// =========================
// ELEMENTOS DA PÁGINA
// =========================

const texto_lista = document.querySelector("#text-list");
const botao_add = document.querySelector("#btn-add");
const lista = document.querySelector("#lista-tarefas");
const contador = document.querySelector("#contador");

// =========================
// CONTADOR
// =========================

function atualizarContador() {
  contador.textContent = `Tarefas: ${lista.children.length}`;
}

// =========================
// SALVAR TAREFAS
// =========================

function salvarTarefas() {
  const tarefas = [];

  document.querySelectorAll("#lista-tarefas li").forEach((item) => {
    tarefas.push(item.dataset.tarefa);
  });

  localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

// =========================
// CRIAR TAREFA
// =========================

function criarTarefa(tarefa) {
  const item = document.createElement("li");

  item.textContent = tarefa;

  item.dataset.tarefa = tarefa;

  // Marcar como concluída

  item.addEventListener("click", function () {
    item.classList.toggle("concluida");
  });

  // Botão excluir

  const botaoExcluir = document.createElement("button");

  botaoExcluir.textContent = "❌";

  botaoExcluir.addEventListener("click", function (event) {
    event.stopPropagation();

    item.remove();

    salvarTarefas();

    atualizarContador();
  });

  item.appendChild(botaoExcluir);

  lista.appendChild(item);

  salvarTarefas();

  atualizarContador();
}

// =========================
// CARREGAR TAREFAS
// =========================

function carregarTarefas() {
  const tarefasSalvas = JSON.parse(localStorage.getItem("tarefas")) || [];

  tarefasSalvas.forEach((tarefa) => {
    criarTarefa(tarefa);
  });
}

// =========================
// BOTÃO ADICIONAR
// =========================

botao_add.addEventListener("click", function () {
  const tarefa = texto_lista.value.trim();

  if (tarefa === "") {
    return;
  }

  criarTarefa(tarefa);

  texto_lista.value = "";
});

// =========================
// ENTER
// =========================

texto_lista.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    botao_add.click();
  }
});

// =========================
// INICIAR PÁGINA
// =========================

carregarTarefas();

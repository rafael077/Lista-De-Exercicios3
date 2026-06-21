const { exibirTitulo } = require('./helpers');

function executar() {
  exibirTitulo('12) Lista ligada de tarefas');

  let inicio = null;

  function adicionar(tarefa) {
    const novoNo = { valor: tarefa, proximo: null };

    if (inicio === null) {
      inicio = novoNo;
      return;
    }

    let atual = inicio;
    while (atual.proximo !== null) {
      atual = atual.proximo;
    }
    atual.proximo = novoNo;
  }

  function remover(tarefa) {
    if (inicio === null) {
      return;
    }

    if (inicio.valor === tarefa) {
      inicio = inicio.proximo;
      return;
    }

    let atual = inicio;
    while (atual.proximo !== null && atual.proximo.valor !== tarefa) {
      atual = atual.proximo;
    }

    if (atual.proximo !== null) {
      atual.proximo = atual.proximo.proximo;
    }
  }

  function exibir() {
    const tarefas = [];
    let atual = inicio;
    while (atual !== null) {
      tarefas.push(atual.valor);
      atual = atual.proximo;
    }
    console.log(tarefas.length > 0 ? tarefas.join(' -> ') : 'lista vazia');
  }

  adicionar('Estudar JavaScript');
  adicionar('Fazer exercicios');
  adicionar('Revisar codigo');
  adicionar('Enviar atividades');

  console.log('Antes de remover:');
  exibir();

  remover('Revisar codigo');

  console.log('Depois de remover:');
  exibir();
}

if (require.main === module) {
  executar();
}

module.exports = { executar };
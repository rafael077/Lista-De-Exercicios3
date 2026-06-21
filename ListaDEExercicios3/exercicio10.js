const { exibirTitulo } = require('./helpers');

function executar() {
  exibirTitulo('10) Historico do navegador');

  const historico = [];

  function visitar(pagina) {
    historico.push(pagina);
    console.log(`Visitou: ${pagina}`);
    console.log(`Pagina atual: ${paginaAtual()}`);
  }

  function voltar() {
    if (historico.length > 1) {
      historico.pop();
      console.log(`Voltou para: ${paginaAtual()}`);
    } else {
      console.log('Nao ha pagina anterior para voltar.');
    }
    console.log(`Pagina atual: ${paginaAtual()}`);
  }

  function paginaAtual() {
    return historico[historico.length - 1] ?? 'nenhuma pagina';
  }

  visitar('google.com');
  visitar('youtube.com');
  visitar('github.com');
  visitar('stackoverflow.com');
  voltar();
  voltar();
}

if (require.main === module) {
  executar();
}

module.exports = { executar };
const { exibirTitulo, formatarMoeda } = require('./helpers');

function executar() {
  exibirTitulo('1) Produto');

  const produto = {
    nome: 'Notebook',
    preco: 3500,
    categoria: 'Eletronicos',
    quantidadeEmEstoque: 8,
  };

  for (const chave in produto) {
    console.log(`${chave}: ${produto[chave]}`);
  }

  produto.desconto = 0.1;
  const precoFinal = produto.preco * (1 - produto.desconto);

  console.log(`Desconto: ${produto.desconto * 100}%`);
  console.log(`Preco final: ${formatarMoeda(precoFinal)}`);
}

if (require.main === module) {
  executar();
}

module.exports = { executar };
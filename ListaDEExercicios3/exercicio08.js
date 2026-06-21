const { exibirTitulo, formatarMoeda } = require('./helpers');

function executar() {
  exibirTitulo('8) Valor do estoque');

  const produtos = [
    { nome: 'Caderno', preco: 18.9, quantidade: 12 },
    { nome: 'Lapis', preco: 3.5, quantidade: 40 },
    { nome: 'Caneta', preco: 4.25, quantidade: 25 },
  ];

  let valorTotalGeral = 0;

  produtos.forEach((produto) => {
    const valorProduto = produto.preco * produto.quantidade;
    valorTotalGeral += valorProduto;
    console.log(
      `${produto.nome}: ${formatarMoeda(produto.preco)} x ${produto.quantidade} = ${formatarMoeda(valorProduto)}`
    );
  });

  console.log(`Valor total geral do estoque: ${formatarMoeda(valorTotalGeral)}`);
}

if (require.main === module) {
  executar();
}

module.exports = { executar };
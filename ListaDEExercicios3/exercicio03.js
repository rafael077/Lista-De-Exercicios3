const { exibirTitulo, formatarMoeda } = require('./helpers');

function executar() {
  exibirTitulo('3) Funcionario');

  const funcionario = {
    nome: 'Mariana Souza',
    cargo: 'Analista de Sistemas',
    salario: 6200,
    anosDeExperiencia: 4,
  };

  for (const chave in funcionario) {
    const valor = chave === 'salario' ? formatarMoeda(funcionario[chave]) : funcionario[chave];
    console.log(`${chave}: ${valor}`);
  }

  let percentualBonus = 0;
  if (funcionario.anosDeExperiencia <= 2) {
    percentualBonus = 0.05;
  } else if (funcionario.anosDeExperiencia <= 5) {
    percentualBonus = 0.1;
  } else {
    percentualBonus = 0.15;
  }

  const bonusAnual = funcionario.salario * percentualBonus;
  console.log(`Bonus anual: ${formatarMoeda(bonusAnual)}`);
}

if (require.main === module) {
  executar();
}

module.exports = { executar };
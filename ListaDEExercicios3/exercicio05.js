const { exibirTitulo, formatarMoeda } = require('./helpers');

function executar() {
  exibirTitulo('5) Orcamento mensal');

  const orcamento = {
    alimentacao: { planejado: 1200, gasto: 1150 },
    transporte: { planejado: 400, gasto: 450 },
    lazer: { planejado: 500, gasto: 320 },
    saude: { planejado: 300, gasto: 380 },
  };

  let saldoGeral = 0;

  for (const categoria in orcamento) {
    const { planejado, gasto } = orcamento[categoria];
    const saldo = planejado - gasto;
    saldoGeral += saldo;

    const status = gasto <= planejado ? 'dentro do orcamento' : 'acima do orcamento';
    console.log(
      `${categoria}: planejado ${formatarMoeda(planejado)} | gasto ${formatarMoeda(gasto)} | ${status}`
    );
  }

  console.log(`Saldo geral do mes: ${formatarMoeda(saldoGeral)}`);
}

if (require.main === module) {
  executar();
}

module.exports = { executar };
const { exibirTitulo } = require('./helpers');

function executar(itemParaUsar = 'poção') {
  exibirTitulo('4) Inventario do jogador');

  const inventario = {
    espada: 1,
    poção: 5,
    escudo: 2,
  };

  for (const item in inventario) {
    console.log(`${item}: ${inventario[item]}`);
  }

  console.log(`Item escolhido para usar: ${itemParaUsar}`);

  if (Object.prototype.hasOwnProperty.call(inventario, itemParaUsar)) {
    if (inventario[itemParaUsar] > 0) {
      inventario[itemParaUsar] -= 1;
      console.log(`Quantidade restante de ${itemParaUsar}: ${inventario[itemParaUsar]}`);
    } else {
      console.log('item esgotado');
    }
  } else {
    console.log('item nao encontrado');
  }
}

if (require.main === module) {
  executar(process.argv[2]);
}

module.exports = { executar };
const { executar: executar1 } = require('./exercicio01');
const { executar: executar2 } = require('./exercicio02');
const { executar: executar3 } = require('./exercicio03');
const { executar: executar4 } = require('./exercicio04');
const { executar: executar5 } = require('./exercicio05');
const { executar: executar6 } = require('./exercicio06');
const { executar: executar7 } = require('./exercicio07');
const { executar: executar8 } = require('./exercicio08');
const { executar: executar9 } = require('./exercicio09');
const { executar: executar10 } = require('./exercicio10');
const { executar: executar11 } = require('./exercicio11');
const { executar: executar12 } = require('./exercicio12');

function main() {
  const itemParaUsar = process.argv[2] ?? 'poção';
  const nomeBuscado = process.argv[3] ?? 'Pedro';

  executar1();
  executar2();
  executar3();
  executar4(itemParaUsar);
  executar5();
  executar6();
  executar7();
  executar8();
  executar9(nomeBuscado);
  executar10();
  executar11();
  executar12();
}

if (require.main === module) {
  main();
}

module.exports = { main };

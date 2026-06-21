const { exibirTitulo } = require('./helpers');

function executar(nomeBuscado = 'Pedro') {
  exibirTitulo('9) Agenda de contatos');

  const contatos = [
    { nome: 'Julia', telefone: '(11) 99999-1111', email: 'julia@email.com' },
    { nome: 'Pedro', telefone: '(21) 98888-2222', email: 'pedro@email.com' },
    { nome: 'Marcos', telefone: '(31) 97777-3333', email: 'marcos@email.com' },
  ];

  contatos.forEach((contato) => {
    console.log(`${contato.nome} | ${contato.telefone} | ${contato.email}`);
  });

  console.log(`Busca por: ${nomeBuscado}`);

  let encontrado = null;
  for (const contato of contatos) {
    if (contato.nome.toLowerCase() === nomeBuscado.toLowerCase()) {
      encontrado = contato;
      break;
    }
  }

  if (encontrado) {
    console.log(`Encontrado: ${encontrado.nome} | ${encontrado.telefone} | ${encontrado.email}`);
  } else {
    console.log('nao encontrado');
  }
}

if (require.main === module) {
  executar(process.argv[2]);
}

module.exports = { executar };
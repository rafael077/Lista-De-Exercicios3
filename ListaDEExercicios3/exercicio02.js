const { exibirTitulo } = require('./helpers');

function executar() {
  exibirTitulo('2) Personagens do jogo');

  const personagem1 = {
    nome: 'Aria',
    vida: 120,
    ataque: 35,
    defesa: 18,
  };

  const personagem2 = {
    nome: 'Drako',
    vida: 110,
    ataque: 42,
    defesa: 15,
  };

  const atributos = ['nome', 'vida', 'ataque', 'defesa'];

  console.log('Atributo'.padEnd(15) + personagem1.nome.padEnd(15) + personagem2.nome);
  for (const atributo of atributos) {
    console.log(
      atributo.padEnd(15) +
        String(personagem1[atributo]).padEnd(15) +
        personagem2[atributo]
    );
  }

  const poder1 = personagem1.vida + personagem1.ataque + personagem1.defesa;
  const poder2 = personagem2.vida + personagem2.ataque + personagem2.defesa;

  console.log(`Poder total de ${personagem1.nome}: ${poder1}`);
  console.log(`Poder total de ${personagem2.nome}: ${poder2}`);
  console.log(
    poder1 > poder2
      ? `${personagem1.nome} tem maior poder total.`
      : poder2 > poder1
        ? `${personagem2.nome} tem maior poder total.`
        : 'Os dois personagens tem o mesmo poder total.'
  );
}

if (require.main === module) {
  executar();
}

module.exports = { executar };
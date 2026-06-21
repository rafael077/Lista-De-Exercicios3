const { exibirTitulo, formatarDuracao } = require('./helpers');

function executar() {
  exibirTitulo('6) Lista de musicas');

  const musicas = [
    { titulo: 'Tempo Perdido', artista: 'Legiao Urbana', duracao: 341 },
    { titulo: 'Oceano', artista: 'Djavan', duracao: 284 },
    { titulo: 'Trem-Bala', artista: 'Ana Vilela', duracao: 205 },
  ];

  for (const musica of musicas) {
    console.log(`${musica.artista} — ${musica.titulo} (${formatarDuracao(musica.duracao)})`);
  }

  let duracaoTotal = 0;
  musicas.forEach((musica) => {
    duracaoTotal += musica.duracao;
  });

  console.log(`Duracao total: ${formatarDuracao(duracaoTotal)}`);
}

if (require.main === module) {
  executar();
}

module.exports = { executar };
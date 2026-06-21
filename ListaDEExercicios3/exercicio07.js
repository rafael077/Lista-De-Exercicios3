const { exibirTitulo } = require('./helpers');

function executar() {
  exibirTitulo('7) Alunos e medias');

  const alunos = [
    { nome: 'Ana', nota: 8.4 },
    { nome: 'Bruno', nota: 6.2 },
    { nome: 'Carla', nota: 4.7 },
    { nome: 'Diego', nota: 9.1 },
    { nome: 'Eva', nota: 5.6 },
    { nome: 'Felipe', nota: 3.8 },
  ];

  let somaAprovados = 0;
  let somaReprovados = 0;
  let totalAprovados = 0;
  let totalReprovados = 0;

  for (const aluno of alunos) {
    let situacao = 'Reprovado';
    if (aluno.nota >= 7) {
      situacao = 'Aprovado';
    } else if (aluno.nota >= 5) {
      situacao = 'Recuperacao';
    }

    console.log(`${aluno.nome}: ${aluno.nota.toFixed(1)} - ${situacao}`);
  }

  alunos.forEach((aluno) => {
    if (aluno.nota >= 7) {
      somaAprovados += aluno.nota;
      totalAprovados += 1;
    } else if (aluno.nota < 5) {
      somaReprovados += aluno.nota;
      totalReprovados += 1;
    }
  });

  const mediaAprovados = totalAprovados > 0 ? somaAprovados / totalAprovados : 0;
  const mediaReprovados = totalReprovados > 0 ? somaReprovados / totalReprovados : 0;

  console.log(`Media dos aprovados: ${mediaAprovados.toFixed(2)}`);
  console.log(`Media dos reprovados: ${mediaReprovados.toFixed(2)}`);
}

if (require.main === module) {
  executar();
}

module.exports = { executar };
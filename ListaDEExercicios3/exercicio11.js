const { exibirTitulo } = require('./helpers');

function executar() {
  exibirTitulo('11) Fila da clinica');

  const fila = [];

  function chegarPaciente(nome) {
    fila.push(nome);
    console.log(`Chegou: ${nome}`);
    exibirFila();
  }

  function chamarProximo() {
    const paciente = fila.shift();
    if (paciente) {
      console.log(`Chamando: ${paciente}`);
    } else {
      console.log('Nao ha pacientes na fila.');
    }
    exibirFila();
  }

  function exibirFila() {
    console.log(`Fila atual: ${fila.length > 0 ? fila.join(' -> ') : 'vazia'}`);
  }

  const pacientes = ['Ana', 'Bruno', 'Carlos', 'Daniela', 'Eduardo'];
  pacientes.forEach((paciente) => chegarPaciente(paciente));
  chamarProximo();
  chamarProximo();
  chamarProximo();
}

if (require.main === module) {
  executar();
}

module.exports = { executar };
function formatarMoeda(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function formatarDuracao(segundos) {
  const minutos = Math.floor(segundos / 60);
  const restante = segundos % 60;
  return `${String(minutos).padStart(2, '0')}:${String(restante).padStart(2, '0')}`;
}

function exibirTitulo(titulo) {
  console.log(`\n${'='.repeat(60)}`);
  console.log(titulo);
  console.log('='.repeat(60));
}

module.exports = {
  formatarMoeda,
  formatarDuracao,
  exibirTitulo,
};
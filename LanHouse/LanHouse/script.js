function calcularValor() {
  const valor15min = parseFloat(document.getElementById("valor15min").value);
  const tempoUso = parseInt(document.getElementById("tempoUso").value);
  const TEMPO_FRACAO = 15;

  const numFracoes = Math.ceil(tempoUso / TEMPO_FRACAO);

  const valorTotal = numFracoes * valor15min;

  document.getElementById(
    "resultado"
  ).textContent = `Valor a Pagar R$: ${valorTotal
    .toFixed(2)
    .replace(".", ",")}`;
}

window.onload = calcularValor;

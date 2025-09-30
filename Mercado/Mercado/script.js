function verPromocao() {
  const produto = document.getElementById("produto").value;
  const preco = parseFloat(document.getElementById("preco").value);

  const precoTerceiro = preco / 2;

  const valorTotalPromocao = preco * 2 + precoTerceiro;

  const precoTerceiroFormatado = precoTerceiro.toFixed(2).replace(".", ",");
  const valorTotalPromocaoFormatado = valorTotalPromocao
    .toFixed(2)
    .replace(".", ",");

  document.getElementById(
    "promocaoMsg"
  ).textContent = `${produto} - Promoção: Leve 3 por R$: ${valorTotalPromocaoFormatado}`;

  document.getElementById(
    "descontoMsg"
  ).textContent = `O 3º produto custa apenas R$: ${precoTerceiroFormatado}`;
}
window.onload = verPromocao;

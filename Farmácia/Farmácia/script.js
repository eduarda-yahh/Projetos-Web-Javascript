function mostrarPromocao() {
  const medicamento = document.getElementById("medicamento").value;

  const preco = parseFloat(document.getElementById("preco").value);

  const precoTotal = preco * 2;

  const precoPromocao = Math.floor(precoTotal);

  document.getElementById(
    "tituloPromocao"
  ).textContent = `Promoção de ${medicamento}`;
  document.getElementById(
    "resultado"
  ).textContent = `Leve 2 por apenas R$: ${precoPromocao
    .toFixed(2)
    .replace(".", ",")}`;
}

window.onload = mostrarPromocao;

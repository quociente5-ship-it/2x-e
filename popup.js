document.getElementById("buscar").addEventListener("click", buscar);
document.getElementById("palavra").addEventListener("keydown", e => {
  if (e.key === "Enter") buscar();
});

function buscar() {
  const palavra = document.getElementById("palavra").value.trim().toLowerCase();
  const resultado = document.getElementById("resultado");

  if (!palavra) return;

  resultado.textContent = "Buscando...";

  fetch("https://api.dicionario-aberto.net/word/" + palavra)
    .then(res => res.json())
    .then(data => {
  if (!data || data.length === 0 || !data[0].xml) {
    throw new Error();
  }

  const texto = extrairTexto(data[0].xml);

  const linhas = texto
    .split("\n")
    .map(l => l.trim())
    .filter(l => l.length > 20);

  let html = `<strong class="palavra">${palavra}</strong><br><br>`;

  linhas.forEach((linha, i) => {
    html += `<div class="definicao">${i + 1}. ${linha}</div>`;
  });

  resultado.innerHTML = html;
})

    .catch(() => {
      resultado.innerHTML =
        'Não encontrado.<br><br>' +
        '<a href="https://www.dicio.com.br/' + palavra + '" target="_blank">' +
        'Abrir no Dicio</a>';
    });
}

function extrairTexto(xml) {
  const div = document.createElement("div");
  div.innerHTML = xml;
  return div.textContent.trim();
}

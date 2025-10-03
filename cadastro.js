const form = document.getElementById("formCadastro");
const msgSucesso = document.getElementById("msgSucesso");


let indexParaAtualizar = sessionStorage.getItem("produtoParaAtualizar");
if (indexParaAtualizar !== null) {
  const produtos = JSON.parse(localStorage.getItem("produtos")) || [];
  const produto = produtos[indexParaAtualizar];

  document.getElementById("nome").value = produto.nome;
  document.getElementById("preco").value = produto.preco;
  document.getElementById("categoria").value = produto.categoria;
  document.getElementById("origem").value = produto.origem;
  document.getElementById("lote").value = produto.lote;
  document.getElementById("validade").value = produto.validade;

  const botaoSalvar = document.querySelector("button[type='submit']");
  botaoSalvar.textContent = "Atualizar Produto";
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const produto = {
    nome: document.getElementById("nome").value,
    preco: parseFloat(document.getElementById("preco").value),
    categoria: document.getElementById("categoria").value,
    origem: document.getElementById("origem").value,
    lote: document.getElementById("lote").value,
    validade: document.getElementById("validade").value
  };

  let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

  if (indexParaAtualizar !== null) {
    produtos[indexParaAtualizar] = produto;
    sessionStorage.removeItem("produtoParaAtualizar");
  } else {
    produtos.push(produto);
  }

  localStorage.setItem("produtos", JSON.stringify(produtos));
  form.reset();

  msgSucesso.classList.remove("hidden");
  setTimeout(() => msgSucesso.classList.add("hidden"), 3000);
});

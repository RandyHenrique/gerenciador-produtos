const tabelaProdutos = document.getElementById("tabelaProdutos");

function carregarProdutos() {
  const produtos = JSON.parse(localStorage.getItem("produtos")) || [];
  tabelaProdutos.innerHTML = "";

  if (produtos.length === 0) {
    tabelaProdutos.innerHTML = `<tr>
      <td colspan="7" class="text-center py-4 text-gray-500">
        Nenhum produto cadastrado.
      </td>
    </tr>`;
    return;
  }

  produtos.forEach((produto, index) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td class="border px-4 py-2">${produto.nome}</td>
      <td class="border px-4 py-2">R$ ${parseFloat(produto.preco).toFixed(2)}</td>
      <td class="border px-4 py-2">${produto.categoria}</td>
      <td class="border px-4 py-2">${produto.origem}</td>
      <td class="border px-4 py-2">${produto.lote}</td>
      <td class="border px-4 py-2">${produto.validade}</td>
      <td class="border px-4 py-2 text-center">
        <button onclick="removerProduto(${index})" class="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition">
          Excluir
        </button>
      </td>
    `;
    tabelaProdutos.appendChild(tr);
  });
}

document.addEventListener("DOMContentLoaded", carregarProdutos);

function removerProduto(index) {
  const produtos = JSON.parse(localStorage.getItem("produtos")) || [];
  produtos.splice(index, 1);
  localStorage.setItem("produtos", JSON.stringify(produtos));
  carregarProdutos();
}

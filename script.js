let total = 0;

function adicionarCarrinho(nome, preco, botao) {
    const lista = document.getElementById("listaCarrinho");
    const item = document.createElement("li");

    item.textContent = `${nome} - R$ ${preco.toFixed(2)}`;
    lista.appendChild(item);

    total += preco;
    document.getElementById("total").innerText =
        "Total: R$ " + total.toFixed(2);

    botao.innerText = "✔ Adicionado";
    botao.style.background = "#2e7d32";
}

function scrollParaProdutos() {
    document.getElementById("produtos")
        .scrollIntoView({ behavior: "smooth" });
}
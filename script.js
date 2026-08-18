const telaInicial = document.getElementById("telaInicial");
const segundaTela = document.getElementById("segundaTela");

telaInicial.addEventListener("click", () => {

    telaInicial.style.display = "none";

    segundaTela.style.display = "flex";

});
const fundo = document.getElementById("fundo");

const elementos = [
    "🦄",
    "❤️",
    "🦄",
    "❤️",
    "🦄",
    "❤️",
    "🦄",
    "❤️",
    "🦄",
    "❤️",
    "🦄",
    "❤️"
];

elementos.forEach((emoji) => {

    const elemento = document.createElement("div");

    elemento.classList.add("pixel");

    elemento.textContent = emoji;

    elemento.style.left = Math.random() * 95 + "%";
    elemento.style.top = Math.random() * 90 + "%";

    elemento.style.animationDelay = Math.random() * 3 + "s";

    elemento.style.fontSize =
        (20 + Math.random() * 25) + "px";

    fundo.appendChild(elemento);

});

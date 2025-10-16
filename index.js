document.getElementById("iniciar").addEventListener("click", verificarNomeAntesDeIr);

function verificarNomeAntesDeIr(event) {
    const nome = document.getElementById("username").value.trim();

    if (nome === "") {
        event.preventDefault();
        alert("Por favor, digite seu nome antes de continuar!");
        return;
    }

    localStorage.setItem("nomeUsuario", nome);

    window.location.href = "quiz.html";
}
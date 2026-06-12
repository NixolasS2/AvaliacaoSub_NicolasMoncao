
document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("formContato");

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        document.getElementById("cNome").textContent =
            document.getElementById("nome").value;

        document.getElementById("cEmail").textContent =
            document.getElementById("email").value;

        document.getElementById("cTelefone").textContent =
            document.getElementById("telefone").value;

        document.getElementById("cNascimento").textContent =
            document.getElementById("nascimento").value;

        document.getElementById("cConheceu").textContent =
            document.getElementById("conheceu").value;

        document.getElementById("cMensagem").textContent =
            document.getElementById("mensagem").value;

        document.getElementById("confirmacao").style.display = "block";

        window.scrollTo({
            top: document.getElementById("confirmacao").offsetTop,
            behavior: "smooth"
        });

    });

});
document.getElementById("btnConfirmar").addEventListener("click", function() {

    alert("Dados enviados!");

});
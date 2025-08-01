window.onload = function (e) {

    var txtEmail = document.getElementById("txtEmail");

    txtEmail.focus();

    btnRecuperarSenha.onclick = function (e) {

        e.preventDefault();

        var email = txtEmail.value;

        if (email == "") {
            exibirMensagemErro("Campo E-mail obrigatório.")
        }

        else {
            recuperarSenha(email);
        }
    };

    function exibirMensagemErro(mensagem) {

        var spnErro = document.getElementById("spnErro");

        spnErro.innerText = mensagem;

        spnErro.style.display = "block";

        setTimeout(function () {
            spnErro.style.display = "none";
        }, 5000);
    }

    function recuperarSenha(email) {

        alert("A senha foi recuperada com sucesso para o usuário " + email);
    }
}

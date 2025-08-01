window.onload = function (e) {

    var btn1 = document.getElementById("btn1");

    var txtTexto1 = document.getElementById("caixaTexto1");

    var txtNumero2 = document.getElementById("caixaNumero2");

    var txtNumero3 = document.getElementById("caixaNumero3");

    btn1.onclick = function (e) {

        var texto1 = txtTexto1.value;

        var numero2 = txtNumero2.value;

        var numero3 = txtNumero3.value;

        pagamento(texto1, numero2, numero3);
    }

    function pagamento(texto1, numero2, numero3) {

        var xhr = new XMLHttpRequest();
        xhr.withCredentials = true;

        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {

                var mensagem = this.responseText;

                alert(mensagem);
            }
        });

        xhr.open("GET", "https://localhost:7133/api/aula8/pagamento?nome=" + texto1 + "&valorHora=" + numero2 + "&horasMes=" + numero3);

        xhr.send();
    }
};
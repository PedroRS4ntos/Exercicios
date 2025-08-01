window.onload = function (e) {

    var btn1 = document.getElementById("btn1");

    var txtNumero1 = document.getElementById("caixaNumero1");

    var txtNumero2 = document.getElementById("caixaNumero2");

    btn1.onclick = function (e) {

        var numero1 = txtNumero1.value;

        var numero2 = txtNumero2.value;

        consumo(numero1, numero2);
    }

    function consumo(numero1, numero2) {

        var xhr = new XMLHttpRequest();
        xhr.withCredentials = true;

        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {

                var mensagem = this.responseText;

                alert(mensagem);
            }
        });

        xhr.open("GET", "https://localhost:7133/api/aula8/consumo?distanciaKm=" + numero1 + "&combustivelGasto=" + numero2);

        xhr.send();
    }
};
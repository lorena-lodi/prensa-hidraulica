const btnSensor = document.getElementById("btnSensor");
const displayPressao = document.getElementById("displayPressao");
const spinner = document.getElementById("spinner");
const barraPressao = document.getElementById("barraPressao");
const mensagemErro = document.getElementById("mensagemErro");
const statusBadge = document.getElementById("statusBadge");
const ultimaLeitura = document.getElementById("ultimaLeitura");

async function monitorarPressao() {

    // FASE 1

    spinner.classList.remove("d-none");

    mensagemErro.classList.add("d-none");

    displayPressao.style.opacity = "0.5";

    statusBadge.textContent = "CONECTANDO...";
    statusBadge.className = "badge bg-warning";

    try {

        // FASE 2

        const resposta = await fetch(
            "https://jsonplaceholder.typicode.com/todos/1"
        );

        // FASE 3

        if (!resposta.ok) {

            throw new Error(
                `Erro HTTP: ${resposta.status}`
            );
        }

        // FASE 4

        const dados = await resposta.json();

        const pressao = dados.id * 60;

        // FASE 5

        displayPressao.textContent =
            `${pressao.toFixed(1)} BAR`;

        barraPressao.style.width =
            `${pressao}%`;

        barraPressao.textContent =
            `${pressao}%`;

        if (pressao < 70) {

            barraPressao.className =
                "progress-bar bg-success";

            statusBadge.textContent =
                "ONLINE - NORMAL";

            statusBadge.className =
                "badge bg-success";

        } else {

            barraPressao.className =
                "progress-bar bg-danger";

            statusBadge.textContent =
                "ONLINE - CRÍTICO";

            statusBadge.className =
                "badge bg-danger";
        }

        ultimaLeitura.textContent =
            `Última leitura: ${new Date().toLocaleTimeString()}`;

        displayPressao.classList.remove("offline");

    }

    catch (erro) {

        // FASE 6

        mensagemErro.classList.remove("d-none");

        mensagemErro.textContent =
            "Falha de comunicação com o sensor. Sistema OFFLINE.";

        displayPressao.textContent =
            "OFFLINE";

        displayPressao.classList.add("offline");

        statusBadge.textContent =
            "SEM CONEXÃO";

        statusBadge.className =
            "badge bg-danger";

        barraPressao.style.width = "0%";
        barraPressao.textContent = "0%";
    }

    finally {

        // FASE 7

        spinner.classList.add("d-none");

        displayPressao.style.opacity = "1";
    }
}

btnSensor.addEventListener(
    "click",
    monitorarPressao
);
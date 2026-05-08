// Função para a Consulta Simples
async function buscarDados() {
    const ip = document.querySelector('#ipInput').value;
    const resultadoDiv = document.querySelector('#resultado');

    if (!ip) {
        resultadoDiv.innerHTML = "Por favor, digite o IP.";
        return;
    }

    resultadoDiv.innerHTML = "Consultando...";

    try {
        const response = await fetch(`/api/monitorar?ip=${ip}`);
        const data = await response.json();

        if (data.erro) {
            resultadoDiv.innerHTML = `<span style="color:red">${data.erro}</span>`;
        } else {
            resultadoDiv.innerHTML = `
                <p><b>Nome:</b> ${data.nome}</p>
                <p><b>S/N:</b> ${data.serial}</p>
            `;
        }
    } catch (e) {
        resultadoDiv.innerHTML = "Erro ao conectar ao servidor.";
    }
}

// Função para a Varredura Reduzida
async function fazervarredura() {
    const ip = document.querySelector('#ipInput').value;
    const listaDiv = document.querySelector('#listaoids');

    if (!ip) {
        listaDiv.innerHTML = "Digite o IP para varrer.";
        return;
    }

    listaDiv.innerHTML = "Buscando detalhes técnicos...";

    try {
        const response = await fetch(`/api/scan?ip=${ip}`);
        const data = await response.json();

        if (data.erro) {
            listaDiv.innerHTML = `<span style="color:red">${data.erro}</span>`;
        } else {
            let html = "<h4>Dados Técnicos Encontrados:</h4><ul style='list-style:none; padding:0;'>";
            data.forEach(item => {
                html += `<li style="margin-bottom:10px; border-bottom:1px solid #eee; padding-bottom:5px;">
                            <strong>${item.label}:</strong> <span style="color:blue">${item.valor}</span>
                         </li>`;
            });
            html += "</ul>";
            listaDiv.innerHTML = html;
        }
    } catch (e) {
        listaDiv.innerHTML = "Erro na varredura.";
    }
}
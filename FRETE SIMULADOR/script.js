const cidades = {
    teresina: { estado: "PI", dentro: 30.25, fora: 21.25 },
    fortaleza: { estado: "CE", dentro: 9.25, fora: 21.25 },
    sergipe: { estado: "SE", dentro: 28.25, fora: 21.25 },
    saoluis: { estado: "MA", dentro: 9.25, fora: 21.25 },
    pesqueira: { estado: "PE", dentro: 9.25, fora: 21.25 }
};

let margemAlvoAtual = null;
let margemMinima = -5; // limite mínimo da negociação
let dadosUltimoCalculo = null;

function calcular() {

    let cte = parseFloat(document.getElementById("cte").value);
    let descarga = parseFloat(document.getElementById("descarga").value) || 0;
    let freteMotorista = parseFloat(document.getElementById("freteMotorista").value);
    let cidadeSelecionada = document.getElementById("cidade").value;
    let ufDestino = document.getElementById("uf").value;

    if (!cte || !freteMotorista || !cidadeSelecionada || !ufDestino) {
        alert("Preencha os campos obrigatórios!");
        return;
    }

    let cidade = cidades[cidadeSelecionada];
    let impostoPercentual = (ufDestino === cidade.estado) ? cidade.dentro : cidade.fora;

    let valorImposto = cte * (impostoPercentual / 100);
    let receitaLiquida = cte - valorImposto;
    let custoTotal = descarga + freteMotorista;
    let lucro = receitaLiquida - custoTotal;
    let margem = (lucro / cte) * 100;

    dadosUltimoCalculo = {
        cte,
        descarga,
        receitaLiquida
    };

    margemAlvoAtual = margem;

    let status = "";
    let cor = "";

    if (margem > 5) {
        status = "FRETE BOM";
        cor = "green";
    } else if (margem >= 0) {
        status = "FRETE ACEITÁVEL";
        cor = "orange";
    } else {
        status = "NEGOCIAR";
        cor = "red";
    }

    document.getElementById("resultado").innerHTML = `
        <strong>Imposto:</strong> ${impostoPercentual}% <br>
        <strong>Valor do Imposto:</strong> R$ ${valorImposto.toFixed(2)} <br><br>

        <strong>Receita Líquida:</strong> R$ ${receitaLiquida.toFixed(2)} <br>
        <strong>Custo Total:</strong> R$ ${custoTotal.toFixed(2)} <br>
        <strong>Lucro:</strong> R$ ${lucro.toFixed(2)} <br>
        <strong>Margem:</strong> ${margem.toFixed(2)}% <br><br>

        <strong style="color:${cor}; font-size:18px;">
            ${status}
        </strong>
        <br><br>
        <button class="btn-aceitar" onclick="aceitar()">ACEITA</button>
        <button class="btn-negociar" onclick="naoAceitar()">NÃO ACEITA</button>
    `;
}

function aceitar() {
    document.getElementById("resultado").innerHTML += `
        <br><br><strong style="color:green;">Frete fechado com sucesso ✅</strong>
    `;
}

function naoAceitar() {

    if (!dadosUltimoCalculo) return;

    margemAlvoAtual -= 1;

    if (margemAlvoAtual < margemMinima) {
        document.getElementById("resultado").innerHTML += `
            <br><br><strong style="color:red;">
            Limite mínimo de negociação atingido ❌
            </strong>
        `;
        return;
    }

    let { cte, descarga, receitaLiquida } = dadosUltimoCalculo;

    let lucroDesejado = cte * (margemAlvoAtual / 100);
    let novoFrete = receitaLiquida - descarga - lucroDesejado;

    document.getElementById("resultado").innerHTML = `
        <strong>Contra Proposta (${margemAlvoAtual.toFixed(2)}%)</strong><br><br>
        Novo valor para o motorista:<br>
        <strong style="font-size:22px; color:#0066cc;">
            R$ ${novoFrete.toFixed(2)}
        </strong>
        <br><br>
        <button class="btn-aceitar" onclick="aceitar()">ACEITAR</button>
        <button class="btn-negociar" onclick="naoAceitar()">NÃO ACEITAR</button>
    `;
}
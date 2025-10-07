// EXERCÍCIO 1 

// const inputData = document.getElementById('dataPedido');
// const btnCalcular = document.getElementById('btnCalcular');
// const pResultado = document.getElementById('resultado');

// function calcularDataEntrega(dataInicial) {
//     let data = new Date(dataInicial);
//     let diasUteisAdicionados = 0;

//     // Adiciona um dia de cada vez, pulando fins de semana (sábado = 6, domingo = 0)
//     while (diasUteisAdicionados < 5) {
//         data.setDate(data.getDate() + 1);
//         if (data.getDay() !== 0 && data.getDay() !== 6) {
//             diasUteisAdicionados++;
//         }
//     }

//     // Array para traduzir o dia da semana
//     const diasDaSemana = ["Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];

//     // Formata a data para o padrão brasileiro (dd/mm/aaaa)
//     const dataFormatada = data.toLocaleDateString('pt-BR', {timeZone: 'UTC'});
//     const nomeDiaSemana = diasDaSemana[data.getDay()];

//     return `A entrega estimada é em ${dataFormatada} (${nomeDiaSemana}).`;
// }

// btnCalcular.addEventListener('click', () => {
//     // Pega o valor do input (ex: "2025-08-05")
//     const dataSelecionada = inputData.value;

//     if (!dataSelecionada) {
//         pResultado.textContent = "Por favor, selecione uma data.";
//         return;
//     }

//     const resultado = calcularDataEntrega(dataSelecionada);
//     pResultado.textContent = resultado;
// });

// ____________________________________________________________________________________________________

// EXERCÍCIO 2

// const inputPaginas = document.getElementById('numPaginas');
// const btnCalcularOrcamento = document.getElementById('btnCalcularOrcamento');
// const pResultadoOrcamento = document.getElementById('resultadoOrcamento');

// function calcularOrcamento(quantidadePaginas) {
//     const precoPorPagina = 450.50;
//     const valorMinimo = 1200.00;

//     // Calcula o valor bruto
//     const valorBruto = quantidadePaginas * precoPorPagina;

//     // Usa Math.max para pegar o maior valor entre o calculado e o mínimo
//     const valorFinal = Math.max(valorBruto, valorMinimo);

//     // Formata o número para o padrão de moeda brasileira
//     const valorFormatado = valorFinal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

//     return `O valor final do projeto é ${valorFormatado}.`;
// }

// btnCalcularOrcamento.addEventListener('click', () => {
//     // Converte o valor do input para número
//     const paginas = parseInt(inputPaginas.value);

//     if (isNaN(paginas) || paginas < 1) {
//         pResultadoOrcamento.textContent = "Por favor, insira um número de páginas válido.";
//         return;
//     }

//     const resultado = calcularOrcamento(paginas);
//     pResultadoOrcamento.textContent = resultado;
// });

// ____________________________________________________________________________________________________

// EXERCÍCIO 3

const inputTitulo = document.getElementById('inputTitulo');
const pTituloFormatado = document.getElementById('tituloFormatado');
const bCharCount = document.getElementById('charCount');

function formatarParaTitleCase(texto) {
    // 1. Remove espaços do início e fim e converte para minúsculo
    const textoLimpo = texto.trim().toLowerCase();

    // 2. Divide a string em um array de palavras
    const palavras = textoLimpo.split(' ');

    // 3. Transforma a primeira letra de cada palavra em maiúscula
    const palavrasFormatadas = palavras.map(palavra => {
        if (palavra.length > 0) {
            return palavra.charAt(0).toUpperCase() + palavra.slice(1);
        }
        return '';
    });

    // 4. Junta as palavras novamente em uma única string
    return palavrasFormatadas.join(' ');
}

inputTitulo.addEventListener('input', () => {
    const textoOriginal = inputTitulo.value;

    // Chama a função para formatar o texto
    const textoFormatado = formatarParaTitleCase(textoOriginal);

    // Atualiza a interface
    pTituloFormatado.textContent = textoFormatado;
    bCharCount.textContent = textoOriginal.length;
});
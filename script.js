function calcular(operador){ // Função principal que recebe o operador como parâmetro
    // Obtém os valores dos campos de entrada
    let num1 = parseFloat(document.getElementById('num1').value);
    let num2 = parseFloat(document.getElementById('num2').value);
    let resultado; // Variável para armazenar o resultado

    // Verifica se os valores são números válidos
    if (isNaN(num1) || isNaN(num2)) {
        alert("Por favor, insira números válidos."); // alerta se os valores não forem válidos
        return; // Sai da função
    }

    //switch para determinar a operação com base no operador fornecido
    switch(operador) {
        case '+':
            resultado = num1 + num2; // Adição
            break;
        case '-':
            resultado = num1 - num2; // Subtração
            break;
        case '*':
            resultado = num1 * num2; // Multiplicação
            break;
        case '/':
            if (num2 === 0) { // Verifica divisão por zero
                alert("Divisão por zero não é permitida."); // alerta se tentar dividir por zero
                return; // Sai da função
            }
            resultado = num1 / num2; // Divisão
            break;
        }

    // Exibe o resultado na página
    document.getElementById('resultado').innerText = "Resultado: " + resultado;
}

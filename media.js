// 4. Criação do array com as notas
let notas = [6, 8, 7, 9, 10];

// 5. Inicialização da variável para acumular a soma
let soma = 0;

// 8. Inicialização do contador de notas maiores que 7
let notasAcimaDeSete = 0;

// 6. Laço for...of para percorrer e somar as notas, além de checar o contador
for (let nota of notas) {
    soma += nota; // Soma a nota atual ao total
    
    // Verifica se a nota atual é maior que 7
    if (nota > 7) {
        notasAcimaDeSete++; // Se for maior, aumenta 1 no contador
    }
}

// 7. Cálculo da média dividindo a soma total pelo número de notas
let media = soma / notas.length;

// 9. Exibição dos resultados no console
console.log("A média é:", media);
console.log("Quantidade de notas acima de 7:", notasAcimaDeSete);
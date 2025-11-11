// 1. Imprimir números del 1 al 10

console.log("1. Números del 1 al 10:");

let i = 1;

do {

    console.log(i);

    i++;

} while (i <= 10);



// 2. Sumar los primeros 10 números

console.log("\n2. Suma de los primeros 10 números:");

let suma = 0;

let j = 1;

do {

    suma += j;

    j++;

} while (j <= 10);

console.log("La suma es:", suma);



// 3. Tabla de multiplicar de un número dado

function tablaMultiplicar(numero) {

    console.log(`\n3. Tabla del ${numero}:`);

    let k = 1;

    do {

        console.log(`${numero} x ${k} = ${numero * k}`);

        k++;

    } while (k <= 10);

}

tablaMultiplicar(5);



// 4. Contar ocurrencias de 'a' en un texto

function contarA(texto) {

    let contador = 0;

    let index = 0;

    do {

        if (texto[index] && texto[index].toLowerCase() === 'a') {

            contador++;

        }

        index++;

    } while (index < texto.length);

    return contador;

}

let textoPrueba = "JavaScript es asombroso";

console.log(`\n4. El texto "${textoPrueba}" tiene ${contarA(textoPrueba)} letras 'a'.`);



// 5. Calcular el factorial de un número

function factorial(n) {

    let resultado = 1;

    let contador = 1;

    do {

        resultado *= contador;

        contador++;

    } while (contador <= n);

    return resultado;

}

console.log(`\n5. Factorial de 5: ${factorial(5)}`);



// 6. Filtrar números pares de un array

function filtrarPares(arr) {

    let i = 0;

    let resultado = [];

    if (arr.length === 0) return resultado;

    do {

        if (arr[i] % 2 === 0) {

            resultado.push(arr[i]);

        }

        i++;

    } while (i < arr.length);

    return resultado;

}

console.log("\n6. Números pares del array [1,2,3,4,5,6]:", filtrarPares([1,2,3,4,5,6]));



// 7. Suma de los cuadrados de los primeros N números

function sumaCuadrados(n) {

    let i = 1;

    let suma = 0;

    do {

        suma += i * i;

        i++;

    } while (i <= n);

    return suma;

}

console.log(`\n7. Suma de cuadrados de los primeros 5 números: ${sumaCuadrados(5)}`);



// 8. Potencia (base^exponente) sin operador **

function potencia(base, exponente) {

    let resultado = 1;

    let contador = 1;

    do {

        resultado *= base;

        contador++;

    } while (contador <= exponente);

    return resultado;

}

console.log(`\n8. 2^5 = ${potencia(2,5)}`);



// 9. Serie de Fibonacci (primeros N términos)

function fibonacci(n) {

    let serie = [];

    let a = 0, b = 1;

    let contador = 0;

    do {

        serie.push(a);

        let temp = a + b;

        a = b;

        b = temp;

        contador++;

    } while (contador < n);

    return serie;

}

console.log(`\n9. Primeros 10 números de Fibonacci: ${fibonacci(10).join(", ")}`);



// 10. Total de las tablas de multiplicar de un número

function totalTabla(numero) {

    let i = 1;

    let total = 0;

    do {

        total += numero * i;

        i++;

    } while (i <= 10);

    return total;

}

console.log(`\n10. Total de la tabla del 5: ${totalTabla(5)}`);


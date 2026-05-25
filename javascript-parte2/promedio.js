function calcularPromedio(nota1, nota2) {
    let promedio = (nota1 + nota2) / 2;

    return promedio;
}

let notaParcial1 = 8;
let notaParcial2 = 6;

let promedioHistoria = calcularPromedio(notaParcial1, notaParcial2);

console.log("El promedio de Historia es: " + promedioHistoria); 
if (promedioHistoria >= 4) {
    console.log("Estado: Aprobado");
} else {
    console.log("Estado: Desaprobado");
}
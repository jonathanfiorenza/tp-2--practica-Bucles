/*Realiza un script que pida números hasta que se pulse “cancelar”. Si no es un número deberá indicarse con un «alert»
 y seguir pidiendo números. Al salir con “cancelar” deberá indicarse la suma total de los números introducidos.*/ 


let suma = 0;
let numero;
do {
    numero = prompt("Ingrese un número (o pulse cancelar para finalizar):");
    if (numero !== null) { // Verifica si no se ha pulsado "cancelar"
        numero = parseInt(numero);    
        if (!isNaN(numero)) { // Verifica si es un número válido
            suma += numero; // Suma el número a la suma total
        } else {
            alert("Por favor, ingrese un número válido.");
        }       
    }
} while (numero !== null); // Continúa hasta que se pulse "cancelar"

alert("La suma total de los números introducidos es: " + suma);

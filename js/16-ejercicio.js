/*Realiza un script que pida una cadena de texto y la devuelva al revés.
 Es decir, si tecleo “hola que tal” deberá mostrar “lat euq aloh”.*/

 const cadena = prompt("Introduce un Texto:");
let numchar = cadena.length; // length devuelve la longitud del string.
let j; // la j es para el bucle. que recorra la cadena.
let car;//car es para el caracter.q
let salida = ""; //salida es para el resultado final.
for (j = 0; j < numchar; j++) {
    car = cadena.charAt(j);    // recupera el caracter i del string.
    salida = car + salida;
}
document.writeln(salida);

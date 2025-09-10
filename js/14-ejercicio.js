/*

Realiza un script que pida una cadena de texto y lo muestre poniendo el signo – entre cada carácter sin usar el método replace. 
Por ejemplo, si tecleo “hola qué tal”, deberá salir “h-o-l-a- -q-u-e- -t-a-l”.
*/

let cadena = prompt("Introduce una cadena de texto:");
let numchar = cadena.length;    // Devuelve la longitud del string.
let caracter;
let p;
for (p = 0; p < numchar; p++) {
    caracter = cadena.charAt(p);    // recupera el caracter i del string.
    if (p == numchar - 1) {
        document.writeln(caracter);
    }
    else {
        document.writeln(caracter + "-");
    }
}
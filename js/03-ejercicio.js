/*Realiza un script que pida cadenas de texto  hasta que se pulse
 “cancelar”. Al salir con “cancelar” deben mostrarse todas las cadenas concatenadas con un guión */

let cadena = "";
let resultado = ""; 
do {
    cadena = prompt("ingrese una cadena de texto"); 
    if (cadena !== null) {
        if (resultado === "") {
            resultado = cadena;
        } else {
           resultado = `${resultado} - ${cadena}`;

        }    //${} es para concatenar variables dentro de un string
        //resultado = resultado + " - " + cadena;
        //resultado += " - " + cadena;  otra forma de concatenar   
    }
} 
while (cadena !== null); //null es el valor que toma cancelar
// !== diferente a
// != diferente a
document.writeln("Cadenas concatenadas: " + resultado);




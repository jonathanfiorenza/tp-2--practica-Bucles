//12- Realiza un script que genere un número aleatorio entre 1 y 99
const numeroAleatorio = Math.floor(Math.random() * 99) + 1; // math.random() genera un número entre 0 y 1, por lo que lo multiplicamos por 99 y le sumamos 1 para obtener un número entre 1 y 99
//mientras que math.floor() redondea el número hacia abajo para obtener un entero
document.writeln(`El número aleatorio generado es: ${numeroAleatorio}`);
//Realiza un script que escriba una pirámide del 1 al 30 de la siguiente forma :

/* 22
333
4444
55555
666666
…….*/
let p,rep;

//bucle for para el 1 al 30
for (let p=1; p<=30; p++){
    //bucle for para repetir el numero p veces
    for (let rep=1; rep<=p; rep++){
        document.writeln(p);
    }
    //salto de linea
    document.writeln("<br>");
}
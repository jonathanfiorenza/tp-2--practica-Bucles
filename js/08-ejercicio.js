//Crea script para generar pirámide siguiente con los números del 1 al número que indique el usuario (no mayor de 50) 
/* 1
12
123
1234
12345
123456*/

const numero = parseInt(prompt("Introduce un número no mayor de 50"));
if(Number(numero) === numero){
    if(numero > 0 && numero <= 50){ //&& es el operador lógico "y"
        {let rep,cantidad;
            for (cantidad=1; cantidad<=numero; cantidad++){
                for (rep=1; rep<=cantidad; rep++){
                    document.writeln(rep); //repite la cantidad de veces el número y cantidad va aumentando en forma creciente
                }       
                document.writeln("<br>")
            }   
        }
    } else {
        alert("El número debe ser mayor que 0 y menor o igual a 50");
    }       
} else {
    alert("Debe introducir un número válido");
}


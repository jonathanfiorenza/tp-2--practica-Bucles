//Haz un script que escriba una pirámide inversa de los números del 1 al número que indique el usuario (no mayor de 50)  de la siguiente forma : (suponiendo que indica 30).

const num = parseInt(prompt("Introduce un número no mayor de 30"));
if(Number(num) === num){
    if(num > 0 && num <= 30){ //&& es el operador lógico "y"
        {let rep,cantidad;
            for (cantidad=num; cantidad>=1; cantidad--){
                for (rep=1; rep<=cantidad; rep++){
                    document.writeln(cantidad); //repite la cantidad de veces el número y cantidad va disminuyendo en forma decreciente
                }       
                document.writeln("<br>")
            }
        }
    } else {
        alert("El número debe ser mayor que 0 y menor o igual a 30");
    }
} else {
    alert("Debe introducir un número válido");

}



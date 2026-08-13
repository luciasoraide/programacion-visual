function saludar( saludo, nombre ){
    console.log(saludo, nombre)
}

//Escribir una funcion llamada sumar que reciba dos parametros (num1, num2) y muestre la suma de ambos
function sumar(num1, num2) {
    const resultado = num1 + num2

    console.log(resultado)
}

//Escribir una funcion llamada promedio que muestre el promedio de dos numeros recibios como parametros (num1 y num2)
function calcularPromedio(num1, num2) {
    const promedio = (num1 + num2) / 2

    console.log(promedio)
}

function mostrarSaludoSegunHora( hora ){
    //Si es una hora anterior o igual a las 12 -> Mostrar "Buen dia"
    //Si es una hora posterior a las 12 pero menor o igual a las 19 -> Mostrar "Buenas tardes"
    //Si es una hora posterior a las 19 -> mostrar "Buenas noches"

    if ( hora <= 12 ){
        //Bloque de verdad
        console.log("Buen dia")
    }else{

        if ( hora <= 19 ){
            console.log("Buenas tardes")
        }else{
            console.log("Buenas noches")
        }

    }

}

function mostrarNumerosDel1Al10(){
    //for - while -> ciclos, bucles, loops

    //WHILE

    let numero = 1

    while ( numero < 5 ){
        console.log(numero)

        numero++
    }

    for(let numero = 1; numero < 5; numero++){
        console.log(numero)
    }

    console.log("Fin de mostrarNumerosDel1Al10")

}

mostrarNumerosDel1Al10()

mostrarSaludoSegunHora(20)

calcularPromedio(4, 6)

sumar(1, 3)

console.log("Hola mundo!")

console.log("Prueba")

// JS es un lenguaje debilmente tipado (c++ es fuertemente tipado)

let nombre = "Juan"
let edad = 25

const PI = 3.141592

edad = (25 + 36 - 5) / 98 * 52

console.log(nombre, edad)

saludar ( "Buen dia", "Juan" )

saludar( "Hola", "Pedro" )

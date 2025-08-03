//Antes de empezar hay que hacer la conección entre html y js
// <script src="app.js" defer></script>
let numeroSecreto =0;
let intentos = 0;
let listaNumerosSorteados = []; //Este arreglo nos servirá para almacenar los numeros que nos da la computadora
let numeroMaximo = 10;

function asignarTextoElemento (elemento,texto){ //elemento y texto van a ser variables de la función

let elementoHtml = document.querySelector(elemento);
elementoHtml.innerHTML = texto; //Es el título del juego
return;//para buenas prácticas
}

//Para hacer la función y después llamarla en el html
function verificarIntento(){
//let numeroDeUsuario = document.querySelector("input"); Esto es para el cuadro de texto de input de la linea 24
let numeroDeUsuario = parseInt(document.getElementById("valorUsuario").value); //aquí reemplazamos en querySelerctor por "obtener elemento por id", también agregamos parseInt para que los valores sean números
 
if (numeroDeUsuario===numeroSecreto){
    asignarTextoElemento("p",`Acertaste el número en ${intentos} ${(intentos===1)? "vez":"veces"}`);
document.getElementById("reiniciar").removeAttribute("disabled"); //Esto nos dice que cuando ganemos, se nos habilitará el botón de nuevo juego
}
//El usuario no acertó el número
else if (numeroDeUsuario>numeroSecreto){
 asignarTextoElemento("p","El número secreto es menor");
}
else {
     asignarTextoElemento("p","El número secreto es mayor");
     
     
}
intentos ++;
limpiarCaja();
return;
}

function limpiarCaja(){ //Esta función va a limpiar el cuadro de texto
document.querySelector("#valorUsuario").value = "";
}
function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
    console.log (numeroGenerado);
    console.log (listaNumerosSorteados);

//Si ya sorteamos todos los números:

if (listaNumerosSorteados.length == numeroMaximo){
    asignarTextoElemento("p","Ya se sortearon todos los números posibles"); //para resolver el problema que lanzaba la recursividad sobre cuando ya tiraba todos los números posibles
}
else {
//Si el número generado está en la lista, entonces:
    if (listaNumerosSorteados.includes(numeroGenerado)){
    return generarNumeroSecreto();
    } else{
        listaNumerosSorteados.push(numeroGenerado);//con push colocamos el número al final
     return numeroGenerado;
        }
    }
}
function condicionesIniciales(){

asignarTextoElemento ("h1","Juego del Número Secreto"); //llamamos a la función para que nos aparezca
asignarTextoElemento ("p",`Indica un número del 1 al ${numeroMaximo} `);
numeroSecreto = generarNumeroSecreto(); //Generar el numero aleatorio
intentos = 1;  //inicializar el número de intentos
}
function reiniciarJuego(){
    //Limpiar la caja
    limpiarCaja();
    //Indicar mensaje de intervalo de numero
    condicionesIniciales();
    //Deshabilitar el botón de nuevo juego
    document.querySelector("#reiniciar").setAttribute("disabled","true");

}
condicionesIniciales();

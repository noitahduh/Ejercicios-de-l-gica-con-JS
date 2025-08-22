//Ejercicio 1.1
var nombre = "Noah";
console.log("Nombre:", nombre);
nombre = "Lucia";
console.log("Nombre:", nombre);

//Ejercicio 1.2
const nombre2 = "Ana";
console.log(nombre2);
//nombre2 = "Pedro"; 
//console.log(nombre2);
//Con const no se puede reasignar, porque son variables

//Ejercicio 1.3
if (false) {
  let edad = 25;
}
//console.log(edad);
//Con let dentro de un bloque, no se puede acceder fuera de él debido a su alcance de bloque

//Ejercicio 2.1
let texto = "texto";          // string
let numero = 7;             // number
let verdadero = true;        // boolean
let vacio = null;            // null
let indefinido;              // undefined
console.log(typeof texto, typeof numero, typeof verdadero, typeof vacio, typeof indefinido);

//Ejercicio 2.2
let persona = { nombre: "Karol", edad: 17 };
let hobbies = ["Leer", "Viajar", "Música"];
console.log(typeof persona, typeof hobbies); // Ambos son objeto debido a que array también es objeto

//Ejercicio 3.1
let numero1 = 10;
let numero2 = "5";
console.log("numero1 + numero2:", numero1 + numero2); // La suma concatena porque un operando es string
console.log("numero1 * numero2:", numero1 * numero2); // La multiplicación convierte string a número

//Ejercicio 3.2
console.log(String(25));      // "25"
console.log(Number("100"));   // 100
console.log(Boolean(""));     // false
console.log(Boolean("hola")); // true

//Ejercicio 4.1
console.log(10 === "10"); // false compara valor y tipo
console.log(10 == "10");  // true compara solo valor

//Ejercicio 4.2
let num = 1;
if (num % 2 === 0) {
  console.log(num, "es par");
} else {
  console.log(num, "es impar");
}

//Ejercicio 4.3
for (let i = 1; i <= 5; i++) {
  console.log(i);
}

//Ejercicio 4.4
try {
  throw new Error("Este es un error.");
} catch (error) {
  console.log("Ocurrió un error:", error.message);
}

//Ejercicio 5.1
function multiplicar(a, b) {
  return a * b;
}
console.log("Multiplicación tradicional:", multiplicar(1, 2));

//Ejercicio 5.2 
const multiplicarArrow = (a, b) => a * b;
console.log("Multiplicación arrow:", multiplicarArrow(1, 2));

//Ejercicio 5.3
const saludar = () => "¡Hola a todos!";
console.log(saludar());

//Ejercicio 6.1
let globalVar = "Soy global";
function ejemploScope() {
  let localVar = "Soy local";
  console.log(globalVar);
  console.log(localVar); 
}
ejemploScope();

// console.log(localVar); 
//Las variables globales son accesibles de cualquier manera, las variables locales solo existen dentro de la función donde fueron declaradas

//Ejercicio 6.2
let coche = {
  marca: "Toyota",
  mostrarMarca: function () {
    console.log("La marca es:", this.marca);
  },
};
coche.mostrarMarca(); // this hace referencia al objeto coche

//Ejercicio 7.1
let frutas = ["Manzana", "Banana"];
console.log(frutas);
frutas.push("Naranja");
console.log(frutas);
frutas.pop();
console.log(frutas);

//Ejercicio 7.2
let numeros = [1, 2, 3];
let multiplicados = numeros.map(n => n * 2);
let mayores = numeros.filter(n => n > 1);
console.log(multiplicados);
console.log(mayores);

//Ejercicio 7.3
frutas.forEach(fruta => console.log(fruta));
console.log("find:", frutas.find(f => f === "Banana"));
console.log("findIndex:", frutas.findIndex(f => f === "Manzana"));
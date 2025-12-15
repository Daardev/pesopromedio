//consultar la cantidad de pacientes diarios
//registrar nombre, edad, peso y sexo del paciente
//almacenar los datos del paciente en un funcion y pasarlos a un arreglo
//acceder a los pesos de los clientes y calcular el promedio en otra funcion
//mostrar el resultado por consola

const cantidadPacientes = parseInt(prompt("Ingrese la cantidad de pacientes"));
const renderResultado = document.getElementById('resultado');
const pacientes = [];

//funcion que verifica que la cantidad de pacientes sea numero y mayor que 0
function verificar(x) {
  if (isNaN(x) || x <= 0) {
    alert("Ingrese un número mayor a 0");
    return false
  } else return true
}

//funcion que crea al paciente valida las entradas del usuario y lo retorna como objeto. 
function crearPaciente(numeroPaciente) {
  let nombre = prompt(`Ingrese el nombre del paciente: ${numeroPaciente}`).toLocaleLowerCase();
  let edad = parseInt(prompt(`Ingrese la edad del paciente: ${numeroPaciente}`));
  let peso = parseInt(prompt(`Ingrese el peso en kilogramos del paciente: ${numeroPaciente}`));
  let sexo = prompt(`Ingrese el sexo del paciente: m para masculino / f  para femenino: ${numeroPaciente}`).toLocaleLowerCase();

  while (!nombre.trim() || nombre === '') {
    alert("Ingreser un texto");
    nombre = prompt(`Ingrese el nombre del paciente: ${numeroPaciente}`).toLocaleLowerCase();
  }
  while (isNaN(edad) || edad <= 0) {
    alert("Ingrese una edad mayor a 0");
    edad = parseInt(prompt(`Ingrese la edad del paciente: ${numeroPaciente}`));
  }
  while (isNaN(peso) || peso <= 0) {
    alert('Ingrese un peso mayor a 0');
    peso = parseInt(prompt(`Ingrese el peso en kilogramos del paciente: ${numeroPaciente}`));
  }
  while ((!sexo.trim() || sexo === '' ) && (sexo != 'm' && sexo != 'f')) {
    alert('Ingrese el sexo del paciente masculino o femenino');
    sexo = prompt(`Ingrese el sexo del paciente: masculino o femenino: ${numeroPaciente}`).toLocaleLowerCase();
  }
  return{
    nombre: nombre,
    edad: edad,
    peso: peso,
    sexo: sexo
  }
}

//funcion que registra los usuarios y llena el array de pacientes
function registrarPacientes(){
  for(let i = 0; i < cantidadPacientes; i++){
    let resultado = crearPaciente(i + 1);
    pacientes.push(resultado);
  }
}


//funcion que calcula el peso
function calcularPeso(x){
  let acumulador = 0;
  for(let i = 0; i < x.length; i++){
    acumulador += x[i].peso;
  }
  let promedio = acumulador / x.length;
  return promedio
}


//funcion que renderiza el contendido al usuario
function renderizar(resultado){
  renderResultado.innerHTML = '';
  renderResultado.innerHTML = `Resultado: el peso promedio de los ${pacientes.length} pacientes registrados es ${resultado} kg.`;
  window.alert(resultado)
  console.log(resultado);
}
//si todo se valida, muestra el resultado
if(verificar(cantidadPacientes) === true){
  registrarPacientes()
  let resultado = calcularPeso(pacientes);
  renderizar(resultado);
}else renderResultado.textContent = 'Ingrese datos validos';
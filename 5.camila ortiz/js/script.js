//crear el registro de usuario
function crearUsuario(nombre,apellido,pais,ciudad,tipo_documento,numero_de_identificacion,fecha_de_nacimiento,numero_de_celular,datos_personales){

const usuarioCreado = {
        id : Date.now(),
        nombreCompleto :`${nombre} ${apellido}`,
        LugarNacimiento : {
            pais: pais,
            ciudad: ciudad
        },
        documento : {
            tipo : tipo_documento,
            numero : numero_de_identificacion
        },
        fecha : fecha_de_nacimiento,
        numero : numero_de_celular,
        datospersonales : datos_personales,
        fechaRegistro: new Date().toLocaleDateString()
        
}

    return usuarioCreado
};

const formulario = document.querySelector('form');
//captura de informacion
    
formulario.addEventListener('submit', function (event) {

    event.preventDefault()

    const nombre = document.getElementById('nombre').value;
    const apellido = document.getElementById('apellido').value;
    const pais = document.getElementById('pais').value;
    const ciudad = document.getElementById('ciudad').value;
    const tipo_documento = document.getElementById('tipo_identificacion').value;
    const numero_de_identificacion = document.getElementById('numero_identificacion').value;
    const fecha_de_nacimiento = document.getElementById('fecha_nacimiento').value;
    const numero_de_celular = document.getElementById('celular').value;
    const datos_personales = document.getElementById('politica_datos').value;

    const usuarioGuardado = crearUsuario(nombre,apellido,pais,ciudad,tipo_documento,numero_de_identificacion,fecha_de_nacimiento,numero_de_celular,datos_personales);

    console.log('Registro Creado');

    const usuarioJSON = JSON.stringify(usuarioGuardado)
localStorage.setItem('usuarioGuardado',usuarioJSON);
})

//GUARDADO


// --- Reto 1: Contar caracteres con length ---
function contarCaracteres(texto) {
  return texto.length;
}

// --- Reto 2: Extraer porción con slice ---
function extraerConSlice(texto, inicio, fin) {
  return texto.slice(inicio, fin);
}

// --- Reto 3: Extraer desde el final con slice (índice negativo) ---
function extraerDesdeFinal(texto, n) {
  return texto.slice(-n);
}

// --- Reto 4: Dividir en array con split ---
function dividirEnPartes(texto, separador) {
  return texto.split(separador);
}

// --- Reto 5: Limpiar espacios con trim ---
function limpiarEspacios(texto) {
  return texto.trim();
}


const resultadoReto1 = contarCaracteres("hola");
console.log(resultadoReto1);
localStorage.setItem('reto1', JSON.stringify(resultadoReto1));

const resultadoReto2 = extraerConSlice("hola mundo", 0, 4);
console.log(resultadoReto2);
localStorage.setItem('reto2', JSON.stringify(resultadoReto2));

const resultadoReto3 = extraerDesdeFinal("hola mundo", 5);
console.log(resultadoReto3);
localStorage.setItem('reto3', JSON.stringify(resultadoReto3));

const resultadoReto4 = dividirEnPartes("manzana,pera,uva", ",");
console.log(resultadoReto4);
localStorage.setItem('reto4', JSON.stringify(resultadoReto4));

const resultadoReto5 = limpiarEspacios("   hola   ");
console.log(resultadoReto5);
localStorage.setItem('reto5', JSON.stringify(resultadoReto5));
function crearUsuario(nombre, apellido, tipo_identificacion, numero_identificacion, nacimiento, celular, correo, pais, ciudad, tratamiento_datos) {
    const usuarioCreado = {
        id: Date.now(),
        // Corregido con comillas invertidas (backticks) para la interpolación correcta
        nombreCompleto: `${nombre} ${apellido}`, 
        documento: {
            tipo: tipo_identificacion,
            num: numero_identificacion
        },
        celu: celular,
        fecha_nac: nacimiento,
        ubicacion: { 
            pais: pais,     
            ciudad: ciudad,
        },
        tratamientos: tratamiento_datos 
    };
    
    return usuarioCreado;
}

// Seleccionamos el formulario usando el ID exacto que pusimos en el HTML
const formulario = document.getElementById('formularioregistro');

formulario.addEventListener('submit', function(event) {
    event.preventDefault();
    
    // Capturamos los valores usando los IDs actualizados del HTML
    const nombre = document.getElementById('nombre').value;
    const apellido = document.getElementById('apellido').value;
    const identificacion = document.getElementById('tipo_identificacion').value;
    const num = document.getElementById('numero_identificacion').value;
    const nac = document.getElementById('nacimiento').value;
    const celular = document.getElementById('celular').value; // Corregido de 'calu'
    const correo = document.getElementById('correo').value;
    const pais = document.getElementById('pais').value;
    const ciudad = document.getElementById('ciudad').value;
    
    // Capturamos si el checkbox de tratamiento de datos está marcado (.checked)
    const datos = document.getElementById('tratamiento_datos').checked;

    // Pasamos la variable 'num' en lugar de repetir 'identificacion'
    const usuarioGuardado = crearUsuario(nombre, apellido, identificacion, num, nac, celular, correo, pais, ciudad, datos);
    
    console.log('Registro Creado');

    const usuarioJSON = JSON.stringify(usuarioGuardado);

    // 3. Ahora el navegador sí sabrá quién es "usuarioGuardado" para sacar su ID
    localStorage.setItem(usuarioGuardado.id, usuarioJSON);
    alert('¡Registro guardado con éxito en el almacenamiento local!');
    
    // Opcional: limpiar el formulario después de enviar
    formulario.reset();
});


// ==========================================
// ADICIÓN: RESOLUCIÓN DE LOS RETOS
// ==========================================

// --- Reto 1: for con índice i ---
function numerosHastaN(n) {
    let resultado = [];
    for (let i = 0; i < n; i++) {
        resultado.push(i);
    }
    return resultado;
}

// --- Reto 2: while mientras se cumpla condición ---
function contarConWhile(limite) {
    let contador = 0;
    while (contador < limite) {
        contador++;
    }
    return contador;
}

// --- Reto 3: do-while (al menos una ejecución) ---
function contarConDoWhile(limite) {
    let contador = 0;
    do {
        contador++;
    } while (contador < limite);
    return contador;
}

// --- Funciones para enlazar los retos con los botones del HTML ---

function ejecutarReto1() {
    const n = parseInt(document.getElementById('input-reto1').value);
    if (!isNaN(n)) {
        const res = numerosHastaN(n);
        document.getElementById('resultado-reto1').innerText = "Resultado: [" + res.join(", ") + "]";
        
        // Guardamos el arreglo convertido a formato JSON en el localStorage
        localStorage.setItem('reto1_arreglo', JSON.stringify(res));
        console.log("Resultado del Reto 1 guardado en localStorage");
    } else {
        alert("Por favor, ingresa un número válido.");
    }
}

function ejecutarReto2() {
    const limite = parseInt(document.getElementById('input-reto2').value);
    if (!isNaN(limite)) {
        const res = contarConWhile(limite);
        document.getElementById('resultado-reto2').innerText = "Resultado: " + res;
        
        // Guardamos el número resultante en el localStorage
        localStorage.setItem('reto2_contador', res);
        console.log("Resultado del Reto 2 guardado en localStorage");
    } else {
        alert("Por favor, ingresa un número válido.");
    }
}

function ejecutarReto3() {
    const limite = parseInt(document.getElementById('input-reto3').value);
    if (!isNaN(limite)) {
        const res = contarConDoWhile(limite);
        document.getElementById('resultado-reto3').innerText = "Resultado: " + res;
        
        // Guardamos el número resultante en el localStorage
        localStorage.setItem('reto3_contador', res);
        console.log("Resultado del Reto 3 guardado en localStorage");
    } else {
        alert("Por favor, ingresa un número válido.");
    }
}
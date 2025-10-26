const { registrar, leer } = require('./operaciones');

const argumentos = process.argv.slice(2); 

const operacion = argumentos[0]; 


if (!operacion) {
  
    console.log('\n--- ¡Bienvenido a tu Gestor de Citas Veterinarias! ---');
    console.log('Por favor, especifica una operación:');
    console.log('\nPara registrar una nueva cita:');
    console.log('  node index.js registrar <nombre_animal> <edad> <tipo_animal> <color> <enfermedad>');
    console.log('  Ejemplo: node index.js registrar Benito "2 años" perro blanco vomitos');
    console.log('  (Recuerda usar comillas si la edad o enfermedad tienen espacios)');
    console.log('\nPara ver todas las citas registradas:');
    console.log('  node index.js leer');
    console.log('-----------------------------------------------------\n');
} else if (operacion === 'registrar') {
    
    const nombre = argumentos[1];
    const edad = argumentos[2];
    const tipo = argumentos[3];
    const color = argumentos[4];
    const enfermedad = argumentos[5];

    if (nombre && edad && tipo && color && enfermedad) {
        registrar(nombre, edad, tipo, color, enfermedad);
    } else {
        console.error('\nError: Faltan datos para registrar la cita.');
        console.error('Uso correcto: node index.js registrar <nombre> <edad> <tipo> <color> <enfermedad>\n');
    }
} else if (operacion === 'leer') {
    
    leer();
} else {
    
    console.error('\nError: Operación no reconocida. Las operaciones válidas son "registrar" o "leer".');
    console.error('Para ver las opciones, ejecuta: node index.js\n');
}
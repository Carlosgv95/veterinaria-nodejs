const fs = require('fs');

const archivoCitas = 'citas.json';


const registrar = (nombre, edad, tipo, color, enfermedad) => {
    
    fs.readFile(archivoCitas, 'utf8', (err, data) => {
        if (err) {
            
            if (err.code === 'ENOENT') {
                console.warn(`El archivo "${archivoCitas}" no existe, se creará uno nuevo.`);
                data = '[]';
            } else {
                console.error('Error al leer el archivo de citas:', err);
                return;
            }
        }

        let citas = [];
        try {
            
            citas = JSON.parse(data);
        } catch (parseError) {
            
            console.warn('El archivo de citas está vacío o contiene JSON inválido. Se iniciará una lista de citas nueva.');
            citas = [];
        }

        
        const nuevaCita = {
            nombreAnimal: nombre,
            edadAnimal: edad,
            tipoAnimal: tipo,
            colorAnimal: color,
            enfermedad: enfermedad,
            fechaRegistro: new Date().toLocaleString() 
        };

        
        citas.push(nuevaCita);

        
        fs.writeFile(archivoCitas, JSON.stringify(citas, null, 2), 'utf8', (writeErr) => {
            if (writeErr) {
                console.error('Error al escribir en el archivo de citas:', writeErr);
                return;
            }
            console.log('\n--- ¡Cita Registrada Exitosamente! ---');
            console.log(`  Animal: ${nuevaCita.nombreAnimal} (${nuevaCita.tipoAnimal})`);
            console.log(`  Edad: ${nuevaCita.edadAnimal}`);
            console.log(`  Color: ${nuevaCita.colorAnimal}`);
            console.log(`  Enfermedad: ${nuevaCita.enfermedad}`);
            console.log(`  Registrada el: ${nuevaCita.fechaRegistro}`);
            console.log('-------------------------------------\n');
        });
    });
};


const leer = () => {
    
    fs.readFile(archivoCitas, 'utf8', (err, data) => {
        if (err) {
            
            if (err.code === 'ENOENT') {
                console.log('\nNo hay citas registradas aún. ¡Anímate a registrar la primera!\n');
            } else {
                console.error('Error al leer el archivo de citas:', err);
            }
            return;
        }

        let citas = [];
        try {
           
            citas = JSON.parse(data);
        } catch (parseError) {
            console.warn('El archivo de citas está vacío o mal formado. No se encontraron citas para mostrar.');
            return;
        }

        if (citas.length === 0) {
            console.log('\nNo hay citas registradas. ¡Tu veterinaria está lista para recibir pacientes!\n');
            return;
        }

        console.log('\n--- Listado de Citas Registradas ---\n');
        
        citas.forEach((cita, index) => {
            console.log(`Cita #${index + 1}:`);
            console.log(`  Nombre: ${cita.nombreAnimal}`);
            console.log(`  Edad: ${cita.edadAnimal}`);
            console.log(`  Tipo: ${cita.tipoAnimal}`);
            console.log(`  Color: ${cita.colorAnimal}`);
            console.log(`  Enfermedad: ${cita.enfermedad}`);
            console.log(`  Fecha de Registro: ${cita.fechaRegistro || 'N/A'}`);
            console.log('------------------------------------\n');
        });
    });
};


module.exports = {
    registrar,
    leer
};
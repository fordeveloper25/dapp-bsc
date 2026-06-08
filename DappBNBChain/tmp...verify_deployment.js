const fs = require('fs');
const path = require('path');

// Obtener la dirección del contrato desplegado en Sepolia
const deployedAddress = fs.readFileSync('/tmp/deployed_address.txt', 'utf8').trim();

if (!deployedAddress || deployedAddress.trim() === '') {
    console.error('Error: No se pudo leer la dirección del contrato desplegado en /tmp/deployed_address.txt');
    console.log('Intente desplegar el contrato manualmente y verificar la dirección.');
} else {
    console.log('Dirección del contrato desplegado:', deployedAddress);
    
    // Verificar si el archivo de despliegue existe y está actualizado
    const deploymentPath = path.join('/deployment_scripts', 'deployed_address.txt');
    fs.writeFileSync(deploymentPath, deployedAddress);
    console.log('Dirección guardada correctamente en /deployment_scripts/deployed_address.txt');
    
    // Verificar que el archivo existe en el directorio correcto
    if (fs.existsSync(deploymentPath)) {
        console.log('✅ El archivo de despliegue ha sido actualizado correctamente.');
    } else {
        console.error('❌ Error: El archivo /deployment_scripts/deployed_address.txt no existe.');
    }
}
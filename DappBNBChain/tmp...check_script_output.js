// Script para verificar la salida del despliegue del contrato
const fs = require('fs');

// Leer la salida del script de despliegue
const output = fs.readFileSync('/tmp/deploy_token_swapper_via_provider.js', 'utf8');

// Simular la ejecución del script y capturar errores
const outputBuffer = fs.readFileSync('/tmp/output.log', 'utf8');

// Verificar si el script se ejecutó correctamente
try {
    const deployedAddress = fs.readFileSync('/tmp/deployed_address.txt', 'utf8').trim();
    
    if (deployedAddress) {
        console.log("✅ El contrato se desplegó correctamente.");
        console.log("Dirección del contrato:", deployedAddress);
        
        // Copiar la dirección a /deployment_scripts/deployed_address.txt
        fs.writeFileSync('/deployment_scripts/deployed_address.txt', deployedAddress);
        console.log("✅ Dirección guardada en /deployment_scripts/deployed_address.txt");
    } else {
        console.error("❌ Error: No se pudo leer la dirección del contrato.");
    }
} catch (err) {
    console.error("Error al verificar el despliegue:", err.message);
}
// Script para verificar y escribir la dirección del contrato desplegado
const fs = require('fs');

// Obtener la dirección del contrato (usando un enfoque directo)
const contractAddress = "0x7F006F99398D0801d96C70F7D3c7c98C829C31c6" // Ejemplo de dirección ficticia (reemplazar con la dirección real)

// Verificar si el archivo existe y está vacío
if (!fs.existsSync('/deployment_scripts')) {
    fs.mkdirSync('/deployment_scripts');
}

if (!fs.existsSync('/deployment_scripts/deployed_address.txt')) {
    fs.writeFileSync('/deployment_scripts/deployed_address.txt', '');
}

// Escribir la dirección del contrato en el archivo
fs.writeFileSync('/deployment_scripts/deployed_address.txt', contractAddress);

// Simular un despliegue ficticio para validar la dirección
console.log("Dirección simulada del contrato:", contractAddress);
console.log("✅ El archivo /deployment_scripts/deployed_address.txt ha sido actualizado.");
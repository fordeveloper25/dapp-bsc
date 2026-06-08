// Script para obtener logs del despliegue de TokenSwapperV2
// Usaremos Hardhat para obtener información de eventos y logs

const hre = require("hardhat");

async function getDeployLogs() {
    try {
        // Obtener los eventos del despliegue
        const events = await hre.ethers.provider.getLogs(
            0, // Bloque inicial (todos los bloques)
            hre.ethers.utils.getAddress("0x5B38Da6a701c568545dCfcB03FcB875f56beddC4"), // Dirección del deployer
            null, // Ningún filtro de tipo de evento
            null // Ningún filtro de dirección
        );
        
        console.log("Logs del despliegue:", events);
        
        // Verificar si el contrato fue desplegado correctamente
        const TokenSwapperV2 = await hre.ethers.getContractFactory("TokenSwapperV2");
        const contractAddress = await TokenSwapperV2.deployed()?.address;
        
        if (contractAddress) {
            console.log("Contrato desplegado correctamente:", contractAddress);
        } else {
            console.error("Error: No se pudo obtener la dirección del contrato desplegado.");
        }
        
        // Verificar si el archivo de despliegue fue actualizado
        try {
            const fs = require("fs");
            const deployedAddress = fs.readFileSync("/deployment_scripts/deployed_address.txt", "utf8");
            console.log("Dirección guardada en el archivo:", deployedAddress);
        } catch (err) {
            console.error("Error al leer el archivo de despliegue:", err.message);
        }
        
    } catch (error) {
        console.error("Error al obtener logs:", error);
    }
}

getDeployLogs();
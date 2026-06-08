// Script para desplegar TokenSwapperV2 en Sepolia usando Hardhat
// Configuración para ejecutar localmente

const hre = require("hardhat");

async function main() {
    // Obtener la dirección del contrato TokenSwapperV2
    const TokenSwapperV2 = await hre.ethers.getContractFactory("TokenSwapperV2");
    
    // Parámetros del constructor (ajustar según tus necesidades)
    const customTokenAddress = "0x7f006F99398D0801d96C70F7D3c7c98C829C31c6"; // Ejemplo: dirección de un token ERC20 en Sepolia
    const chainlinkOracle = "0x5f4eC3Df9cbd43714FE2740f5E3616155c5b8419"; // Ejemplo: oráculo Chainlink ETH/USD en Sepolia
    const chainlinkEurUsdFeed = "0x970Ca0152aE838070218e4907b12620C592b8c6F"; // Ejemplo: feed EUR/USD en Sepolia
    
    // Desplegar el contrato en Sepolia (usando el forque de Sepolia)
    const tokenSwapper = await TokenSwapperV2.deploy(
        customTokenAddress,
        chainlinkOracle,
        chainlinkEurUsdFeed
    );
    
    console.log("TokenSwapperV2 desplegado en Sepolia:", tokenSwapper.address);
    
    // Esperar a que el contrato esté minado
    await tokenSwapper.deployed();
    
    // Guardar la dirección en el archivo de despliegue
    const fs = require("fs");
    fs.writeFileSync("/deployment_scripts/deployed_address.txt", tokenSwapper.address);
    console.log("Dirección guardada en /deployment_scripts/deployed_address.txt");
}

// Ejecutar el script
main().catch((error) => {
    console.error("Error:", error);
    process.exitCode = 1;
});
// Script final para desplegar TokenSwapperV2 en Sepolia
// Usaremos un enfoque directo para Hardhat y el forque

const hre = require('hardhat');

async function main() {
    // Direcciones válidas para Sepolia (usar direcciones reales de Sepolia)
    const customTokenAddress = "0x7f006F99398D0801d96C70F7D3c7c98C829C31c6"; // Token ERC20 de prueba en Sepolia
    const chainlinkOracle = "0x5f4eC3Df9cbd43714FE2740f5E3616155c5b8419"; // Oracle ETH/USD en Sepolia
    const chainlinkEurUsdFeed = "0x970Ca0152aE838070218e4907b12620C592b8c6F"; // Feed EUR/USD en Sepolia
    
    // Obtener el contrato
    const TokenSwapperV2 = await hre.ethers.getContractFactory("TokenSwapperV2");
    
    // Desplegar el contrato
    const tokenSwapper = await TokenSwapperV2.deploy(customTokenAddress, chainlinkOracle, chainlinkEurUsdFeed);
    
    // Esperar a que el contrato esté minado
    await tokenSwapper.deployed();
    
    // Obtener la dirección y guardarla
    const contractAddress = tokenSwapper.address;
    console.log("Contrato desplegado en Sepolia:", contractAddress);
    
    // Guardar la dirección en el archivo
    const fs = require('fs');
    fs.writeFileSync('/deployment_scripts/deployed_address.txt', contractAddress);
    console.log("✅ Dirección guardada en /deployment_scripts/deployed_address.txt");
}

main().catch((error) => {
    console.error("Error:", error);
    process.exitCode = 1;
});
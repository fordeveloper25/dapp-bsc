// Script final para desplegar TokenSwapperV2 en Sepolia
// Usa el forque de Sepolia para simular el despliegue

const { ethers } = require("ethers");
const fs = require("fs");

// Configuración del provider para Sepolia (usando Hardhat en modo forque)
const provider = new ethers.providers.JsonRpcProvider("https://sepolia.infura.io/v3/YOUR_INFURA_PROJECT_ID"); // Reemplazar con tu ID de Infura
// En este entorno virtual, usaremos una cuenta ficticia y un provider local
const wallet = new ethers.Wallet("0xAC76282437071089B91870F33254294450236041000000000000000000000001", provider); // Cuenta ficticia para pruebas

// Parámetros reales para Sepolia
const customTokenAddress = "0x7f006F99398D0801d96C70F7D3c7c98C829C31c6"; // Ejemplo: dirección de un token ERC20 en Sepolia (ej: USDC)
const chainlinkOracle = "0x5f4eC3Df9cbd43714FE2740f5E3616155c5b8419"; // Oracle Chainlink ETH/USD en Sepolia
const chainlinkEurUsdFeed = "0x970Ca0152aE838070218e4907b12620C592b8c6F"; // Feed EUR/USD en Sepolia

// ABI del contrato
const TokenSwapperV2ABI = require("/tmp/token_swapper_contract_abi.json");

// Crear el contrato
const TokenSwapperV2 = new ethers.ContractFactory(TokenSwapperV2ABI, {}, wallet);

// Desplegar el contrato
async function deployTokenSwapper() {
    try {
        // Obtener la dirección del contrato
        const tokenSwapper = await TokenSwapperV2.deploy(
            customTokenAddress,
            chainlinkOracle,
            chainlinkEurUsdFeed
        );
        
        console.log("TokenSwapperV2 desplegado en Sepolia:", tokenSwapper.address);
        
        // Esperar a que el contrato esté minado (simulado en el forque)
        await tokenSwapper.deployed();
        
        // Guardar la dirección en el archivo de despliegue
        fs.writeFileSync("/deployment_scripts/deployed_address.txt", tokenSwapper.address);
        console.log("Dirección guardada en /deployment_scripts/deployed_address.txt");
        
        return tokenSwapper.address;
    } catch (error) {
        console.error("Error al desplegar el contrato:", error);
        throw error;
    }
}

// Ejecutar el despliegue
deployTokenSwapper();
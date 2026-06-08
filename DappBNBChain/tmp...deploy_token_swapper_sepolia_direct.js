// Script para desplegar TokenSwapperV2 en Sepolia usando el provider directamente
// Este script evita problemas de entorno y se enfoca en el despliegue en Sepolia

const { ethers } = require("ethers");
const fs = require("fs");

// Configuración del provider para Sepolia (usando una conexión directa)
const provider = new ethers.providers.JsonRpcProvider("https://sepolia.infura.io/v3/YOUR_INFURA_PROJECT_ID"); // Reemplazar con tu ID de Infura

// Obtener la clave privada de la cuenta (en un entorno real, esto debería ser seguro)
const privateKey = "YOUR_PRIVATE_KEY"; // Reemplazar con la clave privada de la cuenta que usará el contrato
const wallet = new ethers.Wallet(privateKey, provider);

// Parámetros del contrato
const customTokenAddress = "0x7f006F99398D0801d96C70F7D3c7c98C829C31c6"; // Ejemplo: dirección de un token ERC20 en Sepolia
const chainlinkOracle = "0x5f4eC3Df9cbd43714FE2740f5E3616155c5b8419"; // Ejemplo: oráculo Chainlink ETH/USD en Sepolia
const chainlinkEurUsdFeed = "0x970Ca0152aE838070218e4907b12620C592b8c6F"; // Ejemplo: feed EUR/USD en Sepolia

// Contrato ABI (ajustar según la ABI real de TokenSwapperV2)
const TokenSwapperV2ABI = [
    {
        "inputs": [
            {"internalType": "address", "name": "_customTokenAddress", "type": "address"},
            {"internalType": "address", "name": "_chainlinkOracle", "type": "address"},
            {"internalType": "address", "name": "_chainlinkEurUsdFeed", "type": "address"}
        ],
        "stateMutability": "nonpayable",
        "type": "constructor"
    },
    {
        "anonymous": false,
        "inputs": [
            {"indexed": true, "internalType": "address", "name": "sender", "type": "address"},
            {"indexed": true, "internalType": "address", "name": "token", "type": "address"},
            {"indexed": false, "internalType": "uint256", "name": "amount", "type": "uint256"}
        ],
        "name": "TokensRecovered",
        "type": "event"
    }
];

// Crear el contrato
const TokenSwapperV2 = new ethers.ContractFactory(TokenSwapperV2ABI, {}, wallet);

// Desplegar el contrato
async function deployTokenSwapper() {
    try {
        const tokenSwapper = await TokenSwapperV2.deploy(
            customTokenAddress,
            chainlinkOracle,
            chainlinkEurUsdFeed
        );
        
        console.log("TokenSwapperV2 desplegado en Sepolia:", tokenSwapper.address);
        
        // Esperar a que el contrato esté minado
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
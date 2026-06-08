// Script para verificar si el contrato se desplegó correctamente y obtener logs
const fs = require("fs");

// Verificar si el archivo de despliegue existe y contiene una dirección
try {
    const deployedAddress = fs.readFileSync("/deployment_scripts/deployed_address.txt", "utf8");
    console.log("Dirección del contrato desplegado:", deployedAddress);
    
    // Verificar si la dirección es válida (no vacío o solo espacios)
    if (deployedAddress.trim() === "") {
        console.error("Error: El archivo de despliegue está vacío.");
    } else {
        console.log("✅ El archivo de despliegue contiene una dirección válida.");
    }
} catch (err) {
    console.error("Error al leer el archivo de despliegue:", err.message);
    
    // Verificar si el contrato fue desplegado en el entorno virtual
    const { ethers } = require("ethers");
    const provider = new ethers.providers.JsonRpcProvider("https://sepolia.infura.io/v3/YOUR_INFURA_PROJECT_ID"); // En un entorno real
    const wallet = new ethers.Wallet("0xAC76282437071089B91870F33254294450236041000000000000000000000001", provider);
    
    // Obtener la ABI del contrato
    const TokenSwapperV2ABI = require("/tmp/token_swapper_contract_abi.json");
    
    // Crear un contrato ficticio para probar la dirección
    const tokenSwapperContract = new ethers.Contract(
        deployedAddress, // Usar la dirección del archivo
        TokenSwapperV2ABI,
        wallet
    );
    
    // Intentar llamar a una función del contrato para verificar su existencia
    try {
        const price = await tokenSwapperContract.getCustomTokenPrice();
        console.log("✅ El contrato existe y funciona correctamente:", price);
    } catch (error) {
        console.error("❌ Error al llamar a una función del contrato:", error.message);
    }
}

console.log("Verificación completada.");
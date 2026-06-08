import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import './App.css';

// ABI de TokenSwapperV2 (ajustado para BSC)
const TokenSwapperV2ABI = [
  {
    "inputs": [],
    "name": "PRICE_EUR_PER_TOKEN",
    "outputs": [{"internalType": "uint256", "name": "", "type": "uint256"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [{"internalType": "address", "name": "tokenAddress", "type": "address"}, {
      internalType: "address",
      name: "recipient",
      type: "address"
    }],
    "name": "swapTokensForEth",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "owner",
    "outputs": [{"internalType": "address", "name": "", "type": "address"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "withdrawETH",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  }
];

// Configuración del contrato para BSC
const CONTRACT_ADDRESS = "0x74794a88118f07750E32610075b43A0000000000";
const CHAIN_ID = 56; // BSC

function App() {
  const [provider, setProvider] = useState(null);
  const [wallet, setWallet] = useState(null);
  const [contract, setContract] = useState(null);
  const [price, setPrice] = useState(null);
  const [error, setError] = useState(null);
  const [tokenAddress, setTokenAddress] = useState('0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599'); // Ejemplo: BNB Token
  
  useEffect(() => {
    const checkWalletConnection = async () => {
      if (window.ethereum) {
        try {
          const web3Provider = new ethers.providers.Web3Provider(window.ethereum);
          const providerChainId = await web3Provider.getChainId();
          if (providerChainId !== CHAIN_ID) {
            throw new Error("Red incorrecta. Conecta a BSC (Chain ID: 56)");
          }
          setProvider(web3Provider);
          const accounts = await web3Provider.getSigners();
          const walletAddress = accounts[0].address;
          const walletSigner = accounts[0];
          setWallet(walletSigner);
          
          const contractInstance = new ethers.Contract(CONTRACT_ADDRESS, TokenSwapperV2ABI, walletSigner);
          setContract(contractInstance);
          
          const price = await contractInstance.PRICE_EUR_PER_TOKEN();
          setPrice(ethers.utils.formatUnits(price, 18)); // Ajusta según precisión del token
          
        } catch (err) {
          setError("Error al conectar la wallet o verificar la red: " + err.message);
        }
      } else {
        alert("Por favor, instale MetaMask o Trust Wallet")
      }
    };
    checkWalletConnection();
  }, []);
  
  const handleConnectWallet = async () => {
    if (window.ethereum) {
      try {
        await window.ethereum.request({ method: "eth_requestAccounts" });
        const web3Provider = new ethers.providers.Web3Provider(window.ethereum);
        const providerChainId = await web3Provider.getChainId();
        if (providerChainId !== CHAIN_ID) {
          throw new Error("Red incorrecta. Conecta a BSC (Chain ID: 56)");
        }
        setProvider(web3Provider);
        const accounts = await web3Provider.getSigners();
        const walletAddress = accounts[0].address;
        const walletSigner = accounts[0];
        setWallet(walletSigner);
        
        const contractInstance = new ethers.Contract(CONTRACT_ADDRESS, TokenSwapperV2ABI, walletSigner);
        setContract(contractInstance);
        
        const price = await contractInstance.PRICE_EUR_PER_TOKEN();
        setPrice(ethers.utils.formatUnits(price, 18));
        
        alert("Conectado a BSC con éxito!")
        
      } catch (err) {
        setError("Error al conectar: " + err.message)
      }
    } else {
      setError("MetaMask o Trust Wallet no instalado")
    }
  };
  
  const handleSwapTokens = async () => {
    if (!contract || !wallet) return;
    
    try {
      const amount = document.getElementById("amount").value;
      if (!amount) {
        throw new Error("Ingresa una cantidad")
      }
      
      const tx = await contract.swapTokensForEth(tokenAddress, { value: ethers.utils.parseEther(amount) });
      await tx.wait();
      alert("Swap exitoso! Transacción confirmada.")
    } catch (err) {
      setError("Error al realizar el swap: " + err.message)
    }
  };
  
  return (
    <div className="App">
      <header className="App-header">
        <h1>TokenSwapperV2 en BSC</h1>
        <button onClick={handleConnectWallet} className="connectButton">Conectar Wallet</button>
        {error && <p className="errorMessage">{error}</p>}
      </header>
      <div className="content">
        {wallet && (
          <div>
            <p>Contrato: <strong>{CONTRACT_ADDRESS}</strong></p>
            <p>Precio EUR/Token: <strong>{price || 'Cargando...'}</strong></p>
            <div className="swap-form">
              <input type="text" id="tokenAddress" placeholder="Dirección del token (ej: 0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599)" value={tokenAddress} onChange={(e) => setTokenAddress(e.target.value)} disabled>
              <input type="number" id="amount" placeholder="Cantidad a swapppear" required>
              <button onClick={handleSwapTokens} className="swapButton">Swap Tokens</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
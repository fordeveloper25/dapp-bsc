// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";

contract TokenSwapperV2 is Ownable {
    using SafeERC20 for IERC20;

    IERC20 public immutable CUSTOM_TOKEN;
    address public immutable CHAINLINK_ORACLE; // ETH/USD
    address public immutable CHAINLINK_EUR_USD_FEED; // EUR/USD
    uint256 public constant PRICE_EUR_PER_TOKEN = 1000; // Prezzo fisso del token in EUR

    // Eventi
    event SwapCompleted(address indexed sender, uint256 tokensSwapped, uint256 ethReceived);
    event FundsReceived(address indexed sender, uint256 amount);
    event TokensRecovered(address indexed token, uint256 amount);
    event ETHWithdrawn(address indexed recipient, uint256 amount);

    constructor(
        address _customTokenAddress,
        address _chainlinkOracle,
        address _chainlinkEurUsdFeed
    ) Ownable(msg.sender) {
        CUSTOM_TOKEN = IERC20(_customTokenAddress);
        CHAINLINK_ORACLE = _chainlinkOracle;
        CHAINLINK_EUR_USD_FEED = _chainlinkEurUsdFeed;
    }

    /**
     * @notice Ottiene il prezzo del token in ETH usando Chainlink come oracolo.
     * @dev Richiede che il feed Chainlink sia aggiornato e valido.
     * @return uint256 Il prezzo del token in Wei.
     */
    function getCustomTokenPrice() public view returns (uint256) {
        // 1. Ottieni il prezzo EUR/USD da Chainlink
        (, int256 eurUsdPrice, , , ) = AggregatorV3Interface(CHAINLINK_EUR_USD_FEED).latestRoundData();
        require(eurUsdPrice > 0, "EUR/USD price feed is invalid or zero");

        // 2. Ottieni il prezzo ETH/USD da Chainlink
        (, int256 ethUsdPrice, , , ) = AggregatorV3Interface(CHAINLINK_ORACLE).latestRoundData();
        require(ethUsdPrice > 0, "ETH/USD price feed is invalid or zero");

        // 3. Calcola il prezzo del token in ETH
        // Formula: (PRICE_EUR_PER_TOKEN / EUR/USD) / (ETH/USD)
        uint256 priceInEth = (PRICE_EUR_PER_TOKEN * 1e18) / uint256(eurUsdPrice);
        priceInEth = (priceInEth * 1e18) / uint256(ethUsdPrice);

        return priceInEth;
    }

    /**
     * @notice Esegue lo swap di CustomToken in Ether.
     * @dev L'utente DEVE aver approvato l'uso del suo token a questo contratto PRIMA della chiamata.
     * @param amountToSwap L'importo di custom token che l'utente vuole convertire.
     */
    function swapTokensForEth(uint256 amountToSwap) public {
        require(amountToSwap > 0, "Amount must be positive");

        // Ottiene il prezzo oracolo (ETH per token)
        uint256 pricePerToken = getCustomTokenPrice();
        require(pricePerToken > 0, "Oracle price is zero or unavailable");

        // Calcola l'ETH totale che verrà restituito
        uint256 totalEthOutput = amountToSwap * pricePerToken;
        require(totalEthOutput > 0, "Calculated output value must be greater than zero");

        // Trasferimento dei token custom al contratto
        CUSTOM_TOKEN.safeTransferFrom(msg.sender, address(this), amountToSwap);

        // Trasferimento degli ETH calcolati all'utente
        (bool successTransfer, ) = msg.sender.call{value: totalEthOutput}("");
        require(successTransfer, "ETH transfer failed");

        emit SwapCompleted(msg.sender, amountToSwap, totalEthOutput);
    }

    /**
     * @notice Permette al proprietario di ritirare i fondi ETH accumulati.
     */
    function withdrawETH(address payable recipient) public onlyOwner {
        uint256 balance = address(this).balance;
        require(balance > 0, "No ETH to withdraw");

        (bool success, ) = recipient.call{value: balance}("");
        require(success, "ETH withdrawal failed");

        emit ETHWithdrawn(recipient, balance);
    }

    /**
     * @notice Permette al proprietario di recuperare token ERC20 bloccati.
     */
    function recoverERC20(address tokenAddress, address recipient) public onlyOwner {
        IERC20 token = IERC20(tokenAddress);
        uint256 balance = token.balanceOf(address(this));
        require(balance > 0, "No tokens to recover");

        token.safeTransfer(recipient, balance);
        emit TokensRecovered(tokenAddress, balance);
    }

    // Gestione dei fondi in arrivo
    receive() external payable {
        emit FundsReceived(msg.sender, msg.value);
    }

    fallback() external payable {
        emit FundsReceived(msg.sender, msg.value);
    }
}

interface AggregatorV3Interface {
    function latestRoundData()
        external
        view
        returns (
            uint80 roundId,
            int256 answer,
            uint256 startedAt,
            uint256 updatedAt,
            uint80 answeredInRound
        );
}
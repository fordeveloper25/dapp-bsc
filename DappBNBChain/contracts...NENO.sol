// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract NENO is ERC20, Ownable {

    uint256 public maxWallet = 20_000_000 ether;

    mapping(address => bool) public exempt;

    constructor() ERC20("NeoNoble Token", "NENO") Ownable(msg.sender) {

        exempt[msg.sender] = true;
        exempt[address(this)] = true;

        _mint(msg.sender, 1_000_000_000 ether);
    }

    function setExempt(address user, bool state)
        external
        onlyOwner
    {
        exempt[user] = state;
    }

    function _update(
        address from,
        address to,
        uint256 amount
    )
        internal
        override
    {
        if (
            to != address(0) &&
            !exempt[to]
        ) {
            require(
                balanceOf(to) + amount <= maxWallet,
                "MAX_WALLET"
            );
        }

        super._update(from, to, amount);
    }
}
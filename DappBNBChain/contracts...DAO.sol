// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract DAO {

    struct Proposal {
        string description;
        uint256 votes;
    }

    Proposal[] public proposals;

    function createProposal(string memory d) external {
        proposals.push(Proposal(d, 0));
    }

    function vote(uint256 id) external {
        proposals[id].votes++;
    }
}
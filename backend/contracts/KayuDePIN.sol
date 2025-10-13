pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract KayuToken is ERC20, Ownable {
    constructor() ERC20("Kayu", "KAYU") {
        _mint(msg.sender, 1_000_000_000 * 10 ** decimals());
    }

    function mintDePIN(address to, uint256 amount) external onlyOwner {
        _mint(to, amount);
    }
}
const hre = require("hardhat");
require("dotenv").config();

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying with", deployer.address);

  const KayuToken = await hre.ethers.getContractFactory("KayuToken");
  const token = await KayuToken.deploy();
  await token.deployed();
  console.log("KayuToken deployed to:", token.address);

  const KayuNFT = await hre.ethers.getContractFactory("KayuNFT");
  const nft = await KayuNFT.deploy();
  await nft.deployed();
  console.log("KayuNFT deployed to:", nft.address);

  // save addresses
  const fs = require("fs");
  fs.writeFileSync("deployed.json", JSON.stringify({
    token: token.address,
    nft: nft.address
  }, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
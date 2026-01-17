const hre = require("hardhat");

async function main() {
  console.log("Deploying SimpleToken contract...");

  const initialSupply = 1000000; // 1 million tokens
  
  // Get contract factory
  const SimpleToken = await hre.ethers.getContractFactory("SimpleToken");
  
  // Deploy contract
  const token = await SimpleToken.deploy(initialSupply);
  
  // Wait for deployment
  await token.waitForDeployment();
  
  // Get deployed address
  const address = await token.getAddress();
  
  console.log(`\n✅ SimpleToken deployed to: ${address}`);
  console.log(`Initial supply: ${initialSupply} tokens\n`);
  
  // Verify deployment by reading contract data
  try {
    const name = await token.name();
    const symbol = await token.symbol();
    const totalSupply = await token.totalSupply();
    
    console.log(`Token Name: ${name}`);
    console.log(`Token Symbol: ${symbol}`);
    console.log(`Total Supply: ${hre.ethers.formatEther(totalSupply)} ${symbol}`);
  } catch (error) {
    console.log("Contract deployed but verification failed:", error.message);
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
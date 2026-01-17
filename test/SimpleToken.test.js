const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("SimpleToken", function () {
  let token;
  let owner;
  let addr1;
  let addr2;
  const initialSupply = 1000000;

  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();
    const SimpleToken = await ethers.getContractFactory("SimpleToken");
    token = await SimpleToken.deploy(initialSupply);
    await token.waitForDeployment();
  });

  it("Should deploy successfully", async function () {
    expect(await token.name()).to.equal("WeekToken");
  });

  it("Should have correct symbol", async function () {
    expect(await token.symbol()).to.equal("WTK");
  });

  it("Should assign total supply to owner", async function () {
    const ownerBalance = await token.balanceOf(owner.address);
    expect(ownerBalance).to.be.gt(0);
  });

  it("Should transfer tokens", async function () {
    const amount = ethers.parseEther("50");
    await token.transfer(addr1.address, amount);
    expect(await token.balanceOf(addr1.address)).to.equal(amount);
  });
});
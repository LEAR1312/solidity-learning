import { expect } from "chai";
import hre from "hardhat";

describe("MyToken", function () {
  it("signer1 transfers signer0's MT tokens using approve and transferFrom", async function () {
    const [signer0, signer1] = await hre.ethers.getSigners();

    const MyToken = await hre.ethers.getContractFactory("MyToken");
    const token = await MyToken.deploy();
    await token.waitForDeployment();

    const amount = hre.ethers.parseUnits("100", 18);

    // 1. Approve
    await token.connect(signer0).approve(signer1.address, amount);

    expect(
      await token.allowance(signer0.address, signer1.address)
    ).to.equal(amount);

    // 2. TransferFrom
    await token.connect(signer1).transferFrom(
      signer0.address,
      signer1.address,
      amount
    );

    // 3. Check balances
    expect(await token.balanceOf(signer0.address))
      .to.equal(hre.ethers.parseUnits("900", 18));

    expect(await token.balanceOf(signer1.address))
      .to.equal(hre.ethers.parseUnits("100", 18));

    expect(
      await token.allowance(signer0.address, signer1.address)
    ).to.equal(0n);
  });
});
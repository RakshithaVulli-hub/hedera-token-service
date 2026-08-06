const {
  Client,
  PrivateKey,
  AccountId,
  TokenBurnTransaction,
} = require("@hashgraph/sdk");

require("dotenv").config();

async function main() {
  // Load env variables
  const myAccountId = process.env.MY_ACCOUNT_ID;
  const myPrivateKey = process.env.MY_PRIVATE_KEY;

  if (!myAccountId || !myPrivateKey) {
    throw new Error("❌ Missing MY_ACCOUNT_ID or MY_PRIVATE_KEY in .env");
  }

  // 🔴 IMPORTANT: Replace with your NFT Token ID
  const tokenId = "0.0.8446585";

  // Create Hedera client
  const client = Client.forTestnet().setOperator(
    AccountId.fromString(myAccountId),
    PrivateKey.fromString(myPrivateKey)
  );

  // Supply key (must match token creation)
  const supplyKey = PrivateKey.fromString(myPrivateKey);

  // 🔥 BURN NFT (Serial #2)
  const burnTx = await new TokenBurnTransaction()
    .setTokenId(tokenId)
    .setSerials([2]) // Burn NFT with serial number 2
    .freezeWith(client);

  // Sign with supply key
  const signBurnTx = await burnTx.sign(supplyKey);

  // Execute
  const burnResponse = await signBurnTx.execute(client);

  // Receipt
  const burnReceipt = await burnResponse.getReceipt(client);

  console.log("\n----- Burn NFT -----");
  console.log("Token ID               :", tokenId);
  console.log("Burned Serial          : 2");
  console.log("Burn Status            :", burnReceipt.status.toString());
  console.log(
    "Hashscan URL           : https://hashscan.io/testnet/tx/" +
      burnResponse.transactionId.toString()
  );
}

main();
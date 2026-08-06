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

  // 🔴 IMPORTANT: Replace with your Token ID
  const tokenId = "0.0.8446567";

  // Create Hedera client
  const client = Client.forTestnet().setOperator(
    AccountId.fromString(myAccountId),
    PrivateKey.fromString(myPrivateKey) // ✅ ED25519
  );

  // Supply key (same used during token creation)
  const supplyKey = PrivateKey.fromString(myPrivateKey);

  // 🔥 BURN TOKENS
  const txBurnToken = await new TokenBurnTransaction()
    .setTokenId(tokenId)
    .setAmount(1000) // Burn 1000 tokens
    .freezeWith(client);

  // Sign with supply key
  const signTxBurnToken = await txBurnToken.sign(supplyKey);

  // Execute
  const txBurnTokenResponse = await signTxBurnToken.execute(client);

  // Get receipt
  const receiptBurnTokenTx = await txBurnTokenResponse.getReceipt(client);

  const statusBurnTokenTx = receiptBurnTokenTx.status;
  const txBurnTokenId = txBurnTokenResponse.transactionId.toString();

  console.log(
    "\n--------------------------------- Burn Token ---------------------------------"
  );
  console.log("Receipt status           :", statusBurnTokenTx.toString());
  console.log("Transaction ID           :", txBurnTokenId);
  console.log(
    "Hashscan URL             :",
    "https://hashscan.io/testnet/tx/" + txBurnTokenId
  );
}

main();
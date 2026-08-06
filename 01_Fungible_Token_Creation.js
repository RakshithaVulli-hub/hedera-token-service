const {
  Client,
  PrivateKey,
  AccountId,
  TokenCreateTransaction,
  TokenType,
} = require("@hashgraph/sdk");

require("dotenv").config();

async function main() {
  // Load from .env
  const myAccountId = process.env.MY_ACCOUNT_ID;
  const myPrivateKey = process.env.MY_PRIVATE_KEY;

  if (!myAccountId || !myPrivateKey) {
    throw new Error("❌ Missing MY_ACCOUNT_ID or MY_PRIVATE_KEY in .env");
  }

  // Create client
  const client = Client.forTestnet().setOperator(
    AccountId.fromString(myAccountId),
    PrivateKey.fromString(myPrivateKey) // ✅ ED25519 safe
  );

  // Use same key for advanced controls (for simplicity)
  const supplyKey = PrivateKey.fromString(myPrivateKey);

  // Create Token
  const txTokenCreate = await new TokenCreateTransaction()
    .setTokenName("USD Bar")
    .setTokenSymbol("USDB")
    .setTokenType(TokenType.FungibleCommon)
    .setDecimals(2)
    .setInitialSupply(5000)
    .setTreasuryAccountId(myAccountId)

    // 🔥 Advanced features (kept from your Code 2)
    .setSupplyKey(supplyKey)
    .setWipeKey(supplyKey)
    .setFreezeKey(supplyKey)

    .freezeWith(client);

  // Sign
  const signTxTokenCreate = await txTokenCreate.sign(
    PrivateKey.fromString(myPrivateKey)
  );

  // Execute
  const txTokenCreateResponse = await signTxTokenCreate.execute(client);

  // Receipt
  const receiptTokenCreateTx = await txTokenCreateResponse.getReceipt(client);

  const tokenId = receiptTokenCreateTx.tokenId;
  const statusTokenCreateTx = receiptTokenCreateTx.status;
  const txTokenCreateId = txTokenCreateResponse.transactionId.toString();

  console.log("\n--------------------------------- Token Creation ---------------------------------");
  console.log("Receipt status:", statusTokenCreateTx.toString());
  console.log("Transaction ID :", txTokenCreateId);
  console.log(
    "Hashscan URL:",
    "https://hashscan.io/testnet/tx/" + txTokenCreateId
  );
  console.log("Token ID :", tokenId.toString());
}

main();
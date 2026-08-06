const {
  Client,
  PrivateKey,
  AccountId,
  TokenCreateTransaction,
  TokenType,
  TokenSupplyType,
} = require("@hashgraph/sdk");

require("dotenv").config();

async function main() {
  // Load env variables
  const myAccountId = process.env.MY_ACCOUNT_ID;
  const myPrivateKey = process.env.MY_PRIVATE_KEY;

  if (!myAccountId || !myPrivateKey) {
    throw new Error("❌ Missing MY_ACCOUNT_ID or MY_PRIVATE_KEY in .env");
  }

  // Create Hedera client
  const client = Client.forTestnet().setOperator(
    AccountId.fromString(myAccountId),
    PrivateKey.fromString(myPrivateKey) // ✅ FIXED (ED25519)
  );

  // Use same key for all controls (simplified)
  const supplyKey = PrivateKey.fromString(myPrivateKey);

  // 🔥 CREATE NFT TOKEN
  const txTokenCreate = await new TokenCreateTransaction()
    .setTokenName("Digital Art Collection")
    .setTokenSymbol("DACART")
    .setTokenType(TokenType.NonFungibleUnique) // ✅ NFT
    .setDecimals(0)
    .setInitialSupply(0) // NFT starts with 0
    .setTreasuryAccountId(myAccountId)

    // 🔥 Advanced settings (kept)
    .setSupplyType(TokenSupplyType.Finite)
    .setMaxSupply(250)
    .setSupplyKey(supplyKey)
    .setWipeKey(supplyKey)
    .setPauseKey(supplyKey)

    .freezeWith(client);

  // Sign transaction
  const signTxTokenCreate = await txTokenCreate.sign(
    PrivateKey.fromString(myPrivateKey)
  );

  // Execute
  const txTokenCreateResponse = await signTxTokenCreate.execute(client);

  // Get receipt
  const receiptTokenCreateTx = await txTokenCreateResponse.getReceipt(client);

  const tokenId = receiptTokenCreateTx.tokenId;
  const statusTokenCreateTx = receiptTokenCreateTx.status;
  const txTokenCreateId = txTokenCreateResponse.transactionId.toString();

  console.log(
    "\n--------------------------------- NFT Token Creation ---------------------------------"
  );
  console.log("Receipt status           :", statusTokenCreateTx.toString());
  console.log("Transaction ID           :", txTokenCreateId);
  console.log(
    "Hashscan URL             :",
    "https://hashscan.io/testnet/tx/" + txTokenCreateId
  );
  console.log("Token ID                 :", tokenId.toString());
}

main();
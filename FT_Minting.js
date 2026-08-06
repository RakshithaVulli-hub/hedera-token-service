const {
  Client,
  PrivateKey,
  AccountId,
  TokenMintTransaction,
} = require("@hashgraph/sdk");

require("dotenv").config();

async function main() {
  // Load env
  const myAccountId = process.env.MY_ACCOUNT_ID;
  const myPrivateKey = process.env.MY_PRIVATE_KEY;

  if (!myAccountId || !myPrivateKey) {
    throw new Error("❌ Missing MY_ACCOUNT_ID or MY_PRIVATE_KEY in .env");
  }

  // 🔴 IMPORTANT: Replace with your actual Token ID
  const tokenId = "0.0.8446567"; 

  // Create client
  const client = Client.forTestnet().setOperator(
    AccountId.fromString(myAccountId),
    PrivateKey.fromString(myPrivateKey)
  );

  // Supply key (same as token creation)
  const supplyKey = PrivateKey.fromString(myPrivateKey);

  // 🔥 MINT TOKENS
  const txTokenMint = await new TokenMintTransaction()
    .setTokenId(tokenId)
    .setAmount(1000) // Mint 1000 tokens
    .freezeWith(client);

  // Sign with supply key
  const signTxTokenMint = await txTokenMint.sign(supplyKey);

  // Execute
  const txTokenMintResponse = await signTxTokenMint.execute(client);

  // Receipt
  const receiptTokenMintTx = await txTokenMintResponse.getReceipt(client);

  const statusTokenMintTx = receiptTokenMintTx.status;
  const txTokenMintId = txTokenMintResponse.transactionId.toString();

  console.log(
    "\n--------------------------------- Mint Token ---------------------------------"
  );
  console.log("Receipt status          :", statusTokenMintTx.toString());
  console.log("Transaction ID          :", txTokenMintId);
  console.log(
    "Hashscan URL            :",
    "https://hashscan.io/testnet/tx/" + txTokenMintId
  );
}

main();
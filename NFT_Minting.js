const {
  Client,
  PrivateKey,
  AccountId,
  TokenMintTransaction,
  Hbar,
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

  // Create client
  const client = Client.forTestnet().setOperator(
    AccountId.fromString(myAccountId),
    PrivateKey.fromString(myPrivateKey)
  );

  // Supply key (same as token creation)
  const supplyKey = PrivateKey.fromString(myPrivateKey);

  // ✅ IPFS metadata (each = 1 NFT)
  const CID = [
    Buffer.from(
      "ipfs://bafyreiao6ajgsfji6qsgbqwdtjdu5gmul7tv2v3pd6kjgcw5o65b2ogst4/metadata.json"
    ),
    Buffer.from(
      "ipfs://bafyreic463uarchq4mlufp7pvfkfut7zeqsqmn3b2x3jjxwcjqx6b5pk7q/metadata.json"
    ),
    Buffer.from(
      "ipfs://bafyreihhja55q6h2rijscl3gra7a3ntiroyglz45z5wlyxdzs6kjh2dinu/metadata.json"
    ),
    Buffer.from(
      "ipfs://bafyreidb23oehkttjbff3gdi4vz7mjijcxjyxadwg32pngod4huozcwphu/metadata.json"
    ),
    Buffer.from(
      "ipfs://bafyreie7ftl6erd5etz5gscfwfiwjmht3b52cevdrf7hjwxx5ddns7zneu/metadata.json"
    ),
  ];

  // Max fee
  const maxTransactionFee = new Hbar(20);

  // 🔥 MINT NFT (Batch minting)
  const mintTx = await new TokenMintTransaction()
    .setTokenId(tokenId)
    .setMetadata(CID) // ✅ Each entry = 1 NFT
    .setMaxTransactionFee(maxTransactionFee)
    .freezeWith(client);

  // Sign with supply key
  const mintTxSign = await mintTx.sign(supplyKey);

  // Execute
  const mintTxSubmit = await mintTxSign.execute(client);

  // Receipt
  const mintRx = await mintTxSubmit.getReceipt(client);

  console.log("\n----- Mint NFT -----");
  console.log("Token ID              :", tokenId);
  console.log("Serial Numbers        :", mintRx.serials.toString());
  console.log("Mint Status           :", mintRx.status.toString());
  console.log("Transaction ID        :", mintTxSubmit.transactionId.toString());
  console.log(
    "Hashscan URL          : https://hashscan.io/testnet/tx/" +
      mintTxSubmit.transactionId.toString()
  );
}

main();
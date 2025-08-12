import express from "express";
import { getMemeCoinsOfWallet } from "./utils/getMemeCoinsOfWallet";
import dotenv from "dotenv";

dotenv.config();
const app = express();

getMemeCoinsOfWallet(process.env.TARGET_WALLET_ADDRESS as string).then((tokens) => {
  console.log(tokens);
});

app.listen(3000, () => {
  console.log("Server is running on port 7007");
}); 
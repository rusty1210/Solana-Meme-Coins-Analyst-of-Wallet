import Moralis from "moralis";
import dotenv from "dotenv";

dotenv.config();
const moralisApiKey = process.env.MORALIS_API_KEY;

export const getMemeCoinsOfWallet = async (walletAddress: string) => {
    await Moralis.start({
        apiKey: moralisApiKey
      });
      const responseSPL = await Moralis.SolApi.account.getSPL({
        "network": "mainnet",
        "address": walletAddress,
      });
      const splTokens = responseSPL.toJSON()
      const tokens: any[] = [];
      splTokens.forEach((token: any) => {
        tokens.push({
          token_address: token.mint,
          symbol: token.symbol,
          name: token.name,
          balance: token.amount,
          decimals: token.decimals,
          price: token.amountRaw
        });
      });
      return tokens;
}   
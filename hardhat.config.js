require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

module.exports = {
  solidity: {
    version: "0.8.20",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200
      }
    }
  },
  networks: {
    haustTestnet: {
      url: process.env.HAUST_RPC_URL || "https://rpc-testnet.haust.app",
      chainId: 1523903251,
      accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [],
      gasPrice: 20000000000
    }
  },
  etherscan: {
    apiKey: {
      haustTestnet: "no-api-key-needed"
    },
    customChains: [
      {
        network: "haustTestnet",
        chainId: 1523903251,
        urls: {
          apiURL: "https://explorer-testnet.haust.app/api",
          browserURL: "https://explorer-testnet.haust.app"
        }
      }
    ]
  }
};

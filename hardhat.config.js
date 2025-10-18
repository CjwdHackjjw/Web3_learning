require("@nomicfoundation/hardhat-toolbox");
require("@chainlink/env-enc").config()
/** @type import('hardhat/config').HardhatUserConfig */
const SEPOLIA_RPC_URL = process.env.SEPOLIA_RPC_URL
const PRIVATE_KEY = process.env.PRIVATE_KEY

module.exports = {
  solidity: "0.8.28",
  networks:{
    sepolia:{
      url:SEPOLIA_RPC_URL,
      accounts:[PRIVATE_KEY],
    }
  },
  etherscan:{
    apiKey:"1GCXABXXKMHDFDB68B5NE8BBPIR2TYQ6U1",
  },
  sourcify: {
    enabled: true
  }
};

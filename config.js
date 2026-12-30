module.exports = {
  serverName: "ESCROW MMs",

  guildId: "1582685124972122154",

  categoryId: "1586755710304395366",
  panelChannelId: "1587683874735919104",
  tosChannelId: "1586758187292557425",
  logsChannelId: "1587684368749559930",

  ownerRole: "1585591630961053739",
  staffRole: "1586756645520941157",
  reviewRole: "1582685124972122161",
  viewerRole: "1586756645520941157",
  panelRole: "1586756645520941157",

  startNumber: 92739,
  ticketLimit: 2,
  cooldownSeconds: 25,

  colors: {
    cyan: 0x00e5ff,
    green: 0x2ecc71,
    blue: 0x5865f2,
    orange: 0xffa500,
    red: 0xed4245,
    purple: 0x9b59b6,
    silver: 0x95a5a6
  },

  emojis: {
    btc: "",
    eth: "",
    ltc: "",
    sol: "",
    usdt: "",
    usdc: ""
  },

  coins: {
    btc: {
      label: "Bitcoin (BTC)",
      symbol: "BTC",
      network: "btc",
      decimals: 8,
      emoji: "🟠"
    },

    eth: {
      label: "Ethereum (ETH)",
      symbol: "ETH",
      network: "eth",
      decimals: 18,
      emoji: "🔷"
    },

    ltc: {
      label: "Litecoin (LTC)",
      symbol: "LTC",
      network: "ltc",
      decimals: 8,
      emoji: "⚪"
    },

    sol: {
      label: "Solana (SOL)",
      symbol: "SOL",
      network: "sol",
      decimals: 9,
      emoji: "🟣"
    },

    usdt_erc: {
      label: "USDT [ERC-20]",
      symbol: "USDT",
      network: "eth",
      decimals: 6,
      emoji: "🟢"
    },

    usdc_erc: {
      label: "USDC [ERC-20]",
      symbol: "USDC",
      network: "eth",
      decimals: 6,
      emoji: "🔵"
    },

    usdt_sol: {
      label: "USDT [SOL]",
      symbol: "USDT",
      network: "sol",
      decimals: 6,
      emoji: "🟢"
    },

    usdc_sol: {
      label: "USDC [SOL]",
      symbol: "USDC",
      network: "sol",
      decimals: 6,
      emoji: "🔵"
    },

    usdt_bep: {
      label: "USDT [BEP-20]",
      symbol: "USDT",
      network: "bsc",
      decimals: 18,
      emoji: "🟢"
    }
  },

  explorers: {
    btc: "https://mempool.space/tx/",
    eth: "https://etherscan.io/tx/",
    ltc: "https://blockchair.com/litecoin/transaction/",
    sol: "https://solscan.io/tx/",
    bsc: "https://bscscan.com/tx/"
  }
};

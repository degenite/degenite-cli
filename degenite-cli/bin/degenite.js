#!/usr/bin/env node
import { runPositions } from "../src/commands/positions.js";
import { runBuy } from "../src/commands/buy.js";
import { runSell } from "../src/commands/sell.js";
import { runLogin } from "../src/commands/login.js";
import { loadConfig } from "../src/config.js";

const [, , cmd, ...args] = process.argv;

function printHelp() {
  console.log(`degenite-cli (unofficial community tool)

Usage:
  degenite login <walletAddress> <base58Signature> <nonce>
  degenite positions
  degenite buy <chain> <tokenAddress> <sizeSol>
  degenite sell <tokenAddress>

Configuration:
  Set DEGENITE_API_URL in your environment or in a .degeniterc file
  (JSON: { "baseUrl": "https://your-instance.example.com" }).
`);
}

async function main() {
  const config = await loadConfig();

  switch (cmd) {
    case "login":
      await runLogin(config, args);
      break;
    case "positions":
      await runPositions(config);
      break;
    case "buy":
      await runBuy(config, args);
      break;
    case "sell":
      await runSell(config, args);
      break;
    default:
      printHelp();
      process.exit(cmd ? 1 : 0);
  }
}

main().catch((err) => {
  console.error("Error:", err.message ?? err);
  process.exit(1);
});

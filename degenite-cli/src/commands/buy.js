import { DegeniteClient } from "degenite-sdk";

export async function runBuy(config, args) {
  const [chain, address, sizeStr] = args;
  const sizeSol = Number(sizeStr);

  if (!chain || !address || Number.isNaN(sizeSol)) {
    console.log("Usage: degenite buy <chain> <tokenAddress> <sizeSol>");
    return;
  }

  const client = new DegeniteClient({ baseUrl: config.baseUrl });
  const result = await client.buy({ chain, address, sizeSol });
  console.log(result.ok ? "Buy submitted." : `Buy rejected: ${result.message ?? "unknown reason"}`);
  if (result.txSignature) console.log("Tx:", result.txSignature);
}

import { DegeniteClient } from "degenite-sdk";

export async function runSell(config, args) {
  const [address] = args;
  if (!address) {
    console.log("Usage: degenite sell <tokenAddress>");
    return;
  }

  const client = new DegeniteClient({ baseUrl: config.baseUrl });
  const result = await client.sell({ address });
  console.log(result.ok ? "Sell submitted." : `Sell rejected: ${result.message ?? "unknown reason"}`);
  if (result.txSignature) console.log("Tx:", result.txSignature);
}

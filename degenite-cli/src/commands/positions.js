import { DegeniteClient } from "degenite-sdk";

export async function runPositions(config) {
  const client = new DegeniteClient({ baseUrl: config.baseUrl });
  const { positions, portfolio } = await client.getPositions();

  console.log(`Equity: ${portfolio.equitySol} SOL | Exposure: ${portfolio.exposureSol} SOL`);
  console.log(`Open positions: ${portfolio.openPositions} | Realized PnL: ${portfolio.realizedPnlSol} SOL`);
  console.log("");

  if (positions.length === 0) {
    console.log("No open positions.");
    return;
  }

  for (const p of positions) {
    const pnlPct = ((p.curPrice - p.entryPrice) / p.entryPrice) * 100;
    console.log(
      `${p.symbol.padEnd(10)} ${p.chain.padEnd(4)} size=${p.sizeSol}SOL entry=${p.entryPrice} cur=${p.curPrice} pnl=${pnlPct.toFixed(2)}%`
    );
  }
}

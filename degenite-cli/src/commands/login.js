import { DegeniteClient } from "degenite-sdk";

export async function runLogin(config, args) {
  const [walletAddress, signature, nonce] = args;
  if (!walletAddress || !signature || !nonce) {
    console.log("Usage: degenite login <walletAddress> <base58Signature> <nonce>");
    console.log(
      "Tip: call the /api/auth/nonce endpoint first (e.g. via the dashboard or SDK) to get a nonce to sign."
    );
    return;
  }

  const client = new DegeniteClient({ baseUrl: config.baseUrl });
  const session = await client.verify({ walletAddress, signature, nonce });
  console.log("Logged in as:", session.walletAddress ?? walletAddress);
  console.log(
    "Note: this CLI does not persist cookies between invocations yet. " +
      "For scripted use, export DEGENITE_SESSION_COOKIE after logging in via a browser session."
  );
}

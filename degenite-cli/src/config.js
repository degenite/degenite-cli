import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";

export async function loadConfig() {
  let baseUrl = process.env.DEGENITE_API_URL;
  let token = process.env.DEGENITE_SESSION_COOKIE;

  if (existsSync(".degeniterc")) {
    try {
      const raw = await readFile(".degeniterc", "utf8");
      const parsed = JSON.parse(raw);
      baseUrl = baseUrl ?? parsed.baseUrl;
      token = token ?? parsed.sessionCookie;
    } catch {
      // ignore malformed rc file, fall back to env vars
    }
  }

  if (!baseUrl) {
    throw new Error(
      "No API base URL configured. Set DEGENITE_API_URL or create a .degeniterc file."
    );
  }

  return { baseUrl, token };
}

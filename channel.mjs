// Saves the public follower count of the ENS HUB WhatsApp channel in channel.json. Runs every day (.github/workflows/channel.yml).
import { writeFileSync } from "node:fs";

const page = await fetch("https://whatsapp.com/channel/0029Vb7bUtQHwXbCbJ6dbe0K", { headers: { "User-Agent": "Mozilla/5.0", "Accept-Language": "en" }, signal: AbortSignal.timeout(20000) });
const followers = (await page.text()).match(/Channel\s*•\s*([\d.,]+[KM]?)\s*followers/)?.[1];
if (!followers) throw new Error("Follower count not found: the old number stays.");
// The month changes the file at least once a month: GitHub stops daily jobs in a repo with no commits for 60 days.
writeFileSync("channel.json", JSON.stringify({ followers, month: new Date().toISOString().slice(0, 7) }) + "\n");
console.log(followers, "followers");

import { readFileSync } from "node:fs";

const input = readFileSync(0, "utf8").trim();
const records: any[] = input ? JSON.parse(input) : [];
const byId = new Map<any, any>();
for (const record of records) {
  if (!record || typeof record !== "object" || !("id" in record)) continue;
  if (!byId.has(record.id)) byId.set(record.id, record);
}
const output = [...byId.values()].sort((a: any, b: any) => a.id - b.id);
process.stdout.write(JSON.stringify(output));

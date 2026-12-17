// JSON Cleanup Sprint: keep the first record per id, sort by ascending numeric id.
let input = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (chunk) => { input += chunk; });
process.stdin.on('end', () => {
  const records = JSON.parse(input);
  const seen = new Set();
  const kept = [];
  for (const record of records) {
    if (!seen.has(record.id)) {
      seen.add(record.id);
      kept.push(record);
    }
  }
  kept.sort((a, b) => a.id - b.id);
  process.stdout.write(JSON.stringify(kept));
});

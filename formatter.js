function formatJSON(rawString) {
  try {
    const parsed = JSON.parse(rawString);
    return JSON.stringify(parsed, null, 2);
  } catch (error) {
    return `Invalid JSON input: ${error.message}`;
  }
}

const sampleData = '{"project":"json-cleaner","version":1.0,"active":true}';
console.log(formatJSON(sampleData));

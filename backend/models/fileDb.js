// Small helper to read/write a JSON file in backend/data (our "database")
const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '..', 'data');

function readData(file) {
  const fullPath = path.join(dataDir, file);
  if (!fs.existsSync(fullPath)) return [];
  return JSON.parse(fs.readFileSync(fullPath, 'utf-8'));
}

function writeData(file, data) {
  fs.writeFileSync(path.join(dataDir, file), JSON.stringify(data, null, 2));
}

// Next id = biggest id + 1
function nextId(list) {
  return list.length ? Math.max(...list.map((item) => item.id)) + 1 : 1;
}

module.exports = { readData, writeData, nextId };

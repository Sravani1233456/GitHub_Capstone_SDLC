const fs = require('fs');

const file = process.argv[2];

if (!file) {
  console.log('Please provide a file path');
  process.exit(1);
}

if (!fs.existsSync(file)) {
  console.log('File not found');
  process.exit(1);
}

const content = fs.readFileSync(file, 'utf8');

if (!content.trim()) {
  console.log('File is empty');
  process.exit(1);
}

console.log('File loaded successfully');
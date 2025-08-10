const fs = require('fs');
const path = require('path');

const componentsDir = '/Users/mac/Downloads/11111111/components';

// Files to remove
const filesToRemove = [
  'global-chat-button-new.tsx',
  'global-chat-button-fixed.tsx', 
  'global-chat-button-working.tsx'
];

filesToRemove.forEach(file => {
  const filePath = path.join(componentsDir, file);
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
    console.log(`Removed: ${file}`);
  } else {
    console.log(`File not found: ${file}`);
  }
});

console.log('Cleanup complete!');

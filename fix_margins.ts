import * as fs from 'fs';
import * as path from 'path';

function walkDir(dir: string, callback: (path: string) => void) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? 
      walkDir(dirPath, callback) : callback(path.join(dir, f));
  });
}

walkDir('./src/components', (filePath) => {
  if (filePath.endsWith('.tsx') || filePath.endsWith('.ts')) {
    let content = fs.readFileSync(filePath, 'utf8');
    // Replace <img ...> with <img loading="lazy" ...> if it doesn't already have loading="lazy"
    let replaced = content.replace(/<img (?![^>]*loading="lazy")/g, '<img loading="lazy" ');
    if (content !== replaced) {
      fs.writeFileSync(filePath, replaced);
      console.log('Fixed:', filePath);
    }
  }
});

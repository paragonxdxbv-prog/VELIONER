import * as fs from 'fs';
import * as path from 'path';

function walkDir(dir: string, callback: (path: string) => void) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
  });
}

walkDir('./src', (filePath) => {
  if (filePath.endsWith('.tsx') || filePath.endsWith('.ts') || filePath.endsWith('.css')) {
    let content = fs.readFileSync(filePath, 'utf8');
    
    let replaced = content
      .replace(/gold-warm/g, 'white')
      .replace(/gold-bright/g, 'white')
      .replace(/gold-dark/g, 'neutral-900')
      .replace(/rgba\(201,\s*168,\s*76/g, 'rgba(255,255,255')
      .replace(/#C9A84C/gi, '#ffffff')
      // Remove common emojis
      .replace(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F900}-\u{1F9FF}\u{1FA70}-\u{1FAFF}]/gu, '');
      
    if (content !== replaced) {
      fs.writeFileSync(filePath, replaced);
      console.log('Cleaned:', filePath);
    }
  }
});

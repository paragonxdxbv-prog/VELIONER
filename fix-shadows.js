import fs from 'fs';
import path from 'path';

function replaceInDir(dir) {
  const files = fs.readdirSync(dir);
  files.forEach(file => {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      replaceInDir(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      
      content = content.replace(/shadow-gold-strong/g, 'shadow-white-strong');
      content = content.replace(/shadow-gold-glow/g, 'shadow-white-glow');
      
      content = content.replace(/bg-\[#0a0800\]/g, 'bg-black');
      
      fs.writeFileSync(fullPath, content);
    }
  });
}
replaceInDir('./src');

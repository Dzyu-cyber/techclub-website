const fs = require('fs');
const path = require('path');
const destDir = __dirname;
const files = ['index.html', 'about.html', 'contact.html', 'events.html', 'projects.html', 'team.html'];

for (const file of files) {
  const filepath = path.join(destDir, file);
  if (fs.existsSync(filepath)) {
    let content = fs.readFileSync(filepath, 'utf8');
    
    // Remove the bad double hrefs
    content = content.replace(/href="javascript:void\(0\);"\s*href="/g, 'href="');
    content = content.replace(/href="#"\s*href="/g, 'href="');
    
    fs.writeFileSync(filepath, content);
  }
}
console.log('Fixed double hrefs');

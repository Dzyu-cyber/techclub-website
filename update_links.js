const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'stitch_technominds_innovation_portal');
const destDir = __dirname;

const pages = {
  'home_technominds': 'index.html',
  'about_technominds': 'about.html',
  'contact_technominds': 'contact.html',
  'events_technominds': 'events.html',
  'projects_technominds': 'projects.html',
  'team_technominds': 'team.html'
};

for (const [folder, filename] of Object.entries(pages)) {
  const codePath = path.join(srcDir, folder, 'code.html');
  if (fs.existsSync(codePath)) {
    let content = fs.readFileSync(codePath, 'utf8');
    
    // Replace href="#" with corresponding links
    content = content.replace(/<a([^>]*)>Home<\/a>/g, '<a$1 href="/">Home</a>');
    content = content.replace(/<a([^>]*)>Domains<\/a>/g, '<a$1 href="/#domains">Domains</a>');
    content = content.replace(/<a([^>]*)>Projects<\/a>/g, '<a$1 href="/projects.html">Projects</a>');
    content = content.replace(/<a([^>]*)>Events<\/a>/g, '<a$1 href="/events.html">Events</a>');
    content = content.replace(/<a([^>]*)>Team<\/a>/g, '<a$1 href="/team.html">Team</a>');
    content = content.replace(/<a([^>]*)>Contact<\/a>/g, '<a$1 href="/contact.html">Contact</a>');
    content = content.replace(/<a([^>]*)>About<\/a>/g, '<a$1 href="/about.html">About</a>');

    // Make sure we fix href="#" if it's there
    content = content.replace(/href="#"/g, 'href="javascript:void(0);"');
    
    fs.writeFileSync(path.join(destDir, filename), content);
    console.log('Copied and linked ' + folder + ' to ' + filename);
  }
}

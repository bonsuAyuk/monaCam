const fs = require('fs');
const path = require('path');

const dir = __dirname;
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

const defaultMeta = `
  <!-- SEO & Adult Compliance Meta Tags -->
  <meta name="rating" content="adult">
  <meta name="rating" content="RTA-5042-1996-1400-1577-RTA">
  <meta property="og:type" content="website">
  <meta property="og:image" content="https://monakamer.com/images/logo.png">
  <meta name="twitter:card" content="summary_large_image">
`;

files.forEach(file => {
  let content = fs.readFileSync(path.join(dir, file), 'utf8');
  
  // Determine canonical URL
  const canonicalUrl = `https://monakamer.com/${file === 'index.html' ? '' : file}`;
  
  // Determine title and description
  let title = 'MonaKamer | Premium Cameroonian Adult Content';
  let desc = 'Discover exclusive premium adult content from the best Cameroonian creators on MonaKamer.';
  
  if (file.includes('dashboard') || file.includes('earnings') || file.includes('profile')) {
    title = 'Dashboard | MonaKamer';
    desc = 'Manage your MonaKamer account.';
  } else if (file === 'login.html') {
    title = 'Log In | MonaKamer';
    desc = 'Sign in to your MonaKamer account to access premium content.';
  } else if (file === 'register.html') {
    title = 'Join MonaKamer | Create Account';
    desc = 'Sign up as a Viewer or Creator on MonaKamer to access or share premium Cameroonian content.';
  } else if (file === 'pricing.html') {
    title = 'Subscription Plans | MonaKamer';
    desc = 'View pricing and subscription options for viewers on MonaKamer.';
  } else if (file === 'video.html' || file === 'recovered_video.html') {
    title = 'Watch Premium Video | MonaKamer';
    desc = 'Watch exclusive premium content on MonaKamer.';
  }
  
  let fileMeta = defaultMeta + `
  <link rel="canonical" href="${canonicalUrl}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${desc}">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${desc}">
`;

  // Remove existing <title> and <meta name="description"> to avoid duplicates
  // Using a simpler regex that works across multiple lines for description if needed
  content = content.replace(/<title>[\s\S]*?<\/title>/gi, '');
  content = content.replace(/<meta\s+name="description"[\s\S]*?>/gi, '');
  
  // Add the new title and description to the fileMeta block
  fileMeta += `  <title>${title}</title>\n  <meta name="description" content="${desc}">\n`;
  
  // Inject just before </head>
  content = content.replace('</head>', fileMeta + '</head>');
  
  fs.writeFileSync(path.join(dir, file), content, 'utf8');
});

console.log('Successfully injected SEO tags into HTML files.');

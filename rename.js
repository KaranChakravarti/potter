const fs = require('fs');
const path = require('path');

const projectRoot = 'd:/c/potter/src';

const replacements = [
  { from: /GhatCard/g, to: 'BlogCard' },
  { from: /ghatCard/g, to: 'blogCard' },
  { from: /Ghats/g, to: 'Blogs' },
  { from: /ghats/g, to: 'blogs' },
  { from: /GHATS/g, to: 'BLOGS' },
  { from: /Ghat/g, to: 'Blog' },
  { from: /ghat/g, to: 'blog' },
  { from: /GHAT/g, to: 'BLOG' }
];

function replaceInFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let newContent = content;
  for (const { from, to } of replacements) {
    newContent = newContent.replace(from, to);
  }
  if (content !== newContent) {
    fs.writeFileSync(filePath, newContent, 'utf8');
    console.log('Updated:', filePath);
  }
}

function traverse(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      traverse(fullPath);
    } else if (/\.(ts|tsx|json|css|js)$/.test(file)) {
      replaceInFile(fullPath);
    }
  }
}

// First, do content replacement
traverse(projectRoot);

// Then, rename files and directories
const renames = [
  { old: 'src/components/GhatCard.tsx', new: 'src/components/BlogCard.tsx' },
  { old: 'src/lib/ghats.ts', new: 'src/lib/blogs.ts' },
  { old: 'src/data/ghats.json', new: 'src/data/blogs.json' },
  { old: 'src/app/api/ghats', new: 'src/app/api/blogs' }
];

for (const { old: oldPath, new: newPath } of renames) {
  const fullOld = path.join('d:/c/potter', oldPath);
  const fullNew = path.join('d:/c/potter', newPath);
  if (fs.existsSync(fullOld)) {
    fs.renameSync(fullOld, fullNew);
    console.log('Renamed:', oldPath, '->', newPath);
  }
}

console.log('Done replacing and renaming.');

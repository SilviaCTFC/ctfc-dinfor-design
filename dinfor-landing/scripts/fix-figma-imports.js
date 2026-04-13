#!/usr/bin/env node

/**
 * Script to transform all 'figma:asset/' imports to '@/assets/' imports
 * 
 * Usage:
 *   node scripts/fix-figma-imports.js
 *   npm run fix-imports
 */

import { readdir, readFile, writeFile, stat } from 'fs/promises';
import { join, extname } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// File extensions to process
const EXTENSIONS = ['.ts', '.tsx', '.js', '.jsx', '.vue'];

// Patterns to match figma:asset imports
const FIGMA_ASSET_PATTERNS = [
  // import something from 'figma:asset/...'
  /from\s+['"]figma:asset\/([^'"]+)['"]/g,
  // import 'figma:asset/...'
  /import\s+['"]figma:asset\/([^'"]+)['"]/g,
  // require('figma:asset/...')
  /require\s*\(\s*['"]figma:asset\/([^'"]+)['"]\s*\)/g,
];

/**
 * Recursively find all files with the specified extensions
 */
async function findFiles(dir, extensions) {
  const files = [];
  
  try {
    const entries = await readdir(dir, { withFileTypes: true });
    
    for (const entry of entries) {
      const fullPath = join(dir, entry.name);
      
      // Skip node_modules and other common directories
      if (entry.name === 'node_modules' || entry.name === '.git' || entry.name === 'dist' || entry.name === 'build') {
        continue;
      }
      
      if (entry.isDirectory()) {
        const subFiles = await findFiles(fullPath, extensions);
        files.push(...subFiles);
      } else if (entry.isFile()) {
        const ext = extname(entry.name);
        if (extensions.includes(ext)) {
          files.push(fullPath);
        }
      }
    }
  } catch (error) {
    console.error(`Error reading directory ${dir}:`, error.message);
  }
  
  return files;
}

/**
 * Replace figma:asset imports with @/assets imports
 */
function replaceFigmaImports(content) {
  let modified = content;
  let replacements = [];
  
  for (const pattern of FIGMA_ASSET_PATTERNS) {
    const matches = [...content.matchAll(pattern)];
    
    for (const match of matches) {
      const fullMatch = match[0];
      const assetPath = match[1];
      const replacement = fullMatch.replace(`figma:asset/${assetPath}`, `@/assets/${assetPath}`);
      
      if (fullMatch !== replacement) {
        replacements.push({
          original: fullMatch,
          replacement: replacement,
          assetPath: assetPath
        });
        modified = modified.replace(fullMatch, replacement);
      }
    }
  }
  
  return { modified, replacements };
}

/**
 * Process a single file
 */
async function processFile(filePath) {
  try {
    const content = await readFile(filePath, 'utf-8');
    const { modified, replacements } = replaceFigmaImports(content);
    
    if (replacements.length > 0) {
      await writeFile(filePath, modified, 'utf-8');
      return replacements;
    }
    
    return [];
  } catch (error) {
    console.error(`Error processing ${filePath}:`, error.message);
    return [];
  }
}

/**
 * Main function
 */
async function main() {
  const projectRoot = join(__dirname, '..');
  const srcDir = join(projectRoot, 'src');
  
  console.log('🔍 Searching for files with figma:asset imports...\n');
  
  // Find all relevant files
  const files = await findFiles(srcDir, EXTENSIONS);
  
  if (files.length === 0) {
    console.log('No files found to process.');
    return;
  }
  
  console.log(`Found ${files.length} file(s) to check.\n`);
  
  // Process each file
  let totalReplacements = 0;
  const filesModified = [];
  
  for (const file of files) {
    const replacements = await processFile(file);
    
    if (replacements.length > 0) {
      totalReplacements += replacements.length;
      filesModified.push({
        file: file.replace(projectRoot + '/', ''),
        replacements: replacements.length,
        assets: replacements.map(r => r.assetPath)
      });
    }
  }
  
  // Print summary
  if (filesModified.length === 0) {
    console.log('✅ No figma:asset imports found. All imports are already using @/assets/');
  } else {
    console.log(`\n✅ Successfully updated ${filesModified.length} file(s) with ${totalReplacements} replacement(s):\n`);
    
    for (const { file, replacements, assets } of filesModified) {
      console.log(`  📝 ${file}`);
      console.log(`     ${replacements} import(s) updated:`);
      assets.forEach(asset => {
        console.log(`       - figma:asset/${asset} → @/assets/${asset}`);
      });
      console.log('');
    }
    
    console.log('✨ All figma:asset imports have been converted to @/assets/ imports!');
  }
}

// Run the script
main().catch(error => {
  console.error('❌ Error:', error);
  process.exit(1);
});

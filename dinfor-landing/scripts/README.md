# Scripts

## fix-figma-imports.js

Automatically converts all `figma:asset/` imports to `@/assets/` imports throughout the codebase.

### Usage

```bash
# Using npm script (recommended)
npm run fix-imports

# Or directly with node
node scripts/fix-figma-imports.js
```

### What it does

- Recursively searches all `.ts`, `.tsx`, `.js`, `.jsx`, and `.vue` files in the `src/` directory
- Finds and replaces all `figma:asset/` imports with `@/assets/` imports
- Handles different import styles:
  - `import something from 'figma:asset/...'`
  - `import 'figma:asset/...'`
  - `require('figma:asset/...')`
- Provides a summary of all changes made

### Example

**Before:**
```javascript
import logoImage from 'figma:asset/dbf9d1820966c4533f152fcd48cc8d172f10e640.png';
```

**After:**
```javascript
import logoImage from '@/assets/dbf9d1820966c4533f152fcd48cc8d172f10e640.png';
```

### Notes

- The script automatically skips `node_modules`, `.git`, `dist`, and `build` directories
- It only modifies files that contain `figma:asset/` imports
- All changes are made in-place (files are overwritten)
- Make sure to commit your changes before running if you want to review the diff

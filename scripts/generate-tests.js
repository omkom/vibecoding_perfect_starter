#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const COLORS = {
  GREEN: '\x1b[32m',
  YELLOW: '\x1b[33m',
  BLUE: '\x1b[34m',
  RESET: '\x1b[0m'
};

const log = (message, color = COLORS.RESET) => {
  console.log(`${color}${message}${COLORS.RESET}`);
};

const findSourceFiles = (dir = './src', files = []) => {
  if (!fs.existsSync(dir)) return files;
  
  const items = fs.readdirSync(dir);
  
  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory() && !item.includes('node_modules') && !item.includes('.git')) {
      findSourceFiles(fullPath, files);
    } else if (stat.isFile() && (item.endsWith('.js') || item.endsWith('.ts'))) {
      files.push(fullPath);
    }
  }
  
  return files;
};

const generateTestForFile = (filePath) => {
  const relativePath = path.relative('./src', filePath);
  const testPath = path.join('./tests', relativePath.replace(/\.(js|ts)$/, '.test.js'));
  const testDir = path.dirname(testPath);
  
  // Create test directory if it doesn't exist
  if (!fs.existsSync(testDir)) {
    fs.mkdirSync(testDir, { recursive: true });
  }
  
  // Skip if test already exists
  if (fs.existsSync(testPath)) {
    log(`⏭️  Test already exists: ${testPath}`, COLORS.YELLOW);
    return false;
  }
  
  const fileName = path.basename(filePath, path.extname(filePath));
  const importPath = path.relative(path.dirname(testPath), filePath).replace(/\.(js|ts)$/, '');
  
  const testContent = `// Auto-generated test for ${fileName}
const ${fileName} = require('${importPath.startsWith('.') ? importPath : `./${importPath}`}');

describe('${fileName}', () => {
  test('should be defined', () => {
    expect(${fileName}).toBeDefined();
  });

  test('should have expected functionality', () => {
    // TODO: Add specific tests based on the module's functionality
    // This is a placeholder test - replace with actual test cases
    expect(true).toBe(true);
  });

  // Add more tests based on the module's exports and functionality
  // Example tests:
  
  test('should handle valid inputs correctly', () => {
    // TODO: Test with valid inputs
  });

  test('should handle invalid inputs gracefully', () => {
    // TODO: Test error handling
  });

  test('should maintain expected performance', () => {
    // TODO: Add performance tests if needed
  });
});
`;

  fs.writeFileSync(testPath, testContent);
  log(`✅ Generated test: ${testPath}`, COLORS.GREEN);
  return true;
};

const main = () => {
  log(`${COLORS.BLUE}🧪 Generating Tests for VibeCoding Project${COLORS.RESET}\n`);
  
  // Ensure tests directory exists
  if (!fs.existsSync('./tests')) {
    fs.mkdirSync('./tests', { recursive: true });
    log('📁 Created tests directory', COLORS.GREEN);
  }
  
  // Find all source files
  const sourceFiles = findSourceFiles();
  
  if (sourceFiles.length === 0) {
    log('📝 No source files found. Creating example test structure...', COLORS.YELLOW);
    
    // Create basic test structure
    const exampleTest = `// VibeCoding Perfect Starter - Example Test
describe('VibeCoding Starter', () => {
  test('should initialize properly', () => {
    expect(true).toBe(true);
  });

  test('should have proper configuration', () => {
    const packageJson = require('../package.json');
    expect(packageJson.name).toBe('vibecoding-perfect-starter');
    expect(packageJson.version).toBeDefined();
  });

  test('should have required scripts', () => {
    const packageJson = require('../package.json');
    expect(packageJson.scripts.vibe).toBeDefined();
    expect(packageJson.scripts.test).toBeDefined();
    expect(packageJson.scripts['auto-commit']).toBeDefined();
  });
});
`;
    
    fs.writeFileSync('./tests/starter.test.js', exampleTest);
    log('✅ Created example test: ./tests/starter.test.js', COLORS.GREEN);
    return;
  }
  
  // Generate tests for each source file
  let generated = 0;
  for (const file of sourceFiles) {
    if (generateTestForFile(file)) {
      generated++;
    }
  }
  
  log(`\n${COLORS.GREEN}🎉 Test generation completed!${COLORS.RESET}`);
  log(`📊 Generated ${generated} new test files`);
  log(`📁 Total source files: ${sourceFiles.length}`);
  
  if (generated > 0) {
    log(`\n${COLORS.BLUE}💡 Next steps:${COLORS.RESET}`);
    log('1. Review generated tests and add specific test cases');
    log('2. Run tests: npm test');
    log('3. Update test coverage: npm run test');
  }
};

if (require.main === module) {
  main();
}

module.exports = { main, generateTestForFile, findSourceFiles };
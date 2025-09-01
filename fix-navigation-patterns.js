#!/usr/bin/env node

/**
 * Fix Navigation Pattern Inconsistencies
 * Agent 7: Fix direct state name usage in router.navigate calls
 * 
 * This script identifies and fixes navigation calls that use direct state names
 * instead of the proper NavigationService.getRouteForState() pattern
 */

const fs = require('fs');
const path = require('path');

class NavigationPatternFixer {
  constructor() {
    this.basePath = './code/client/src/sm_client/app';
    this.fixedFiles = [];
    this.errors = [];
    console.log('🔧 Starting Navigation Pattern Fix...');
  }

  /**
   * Execute navigation pattern fixes
   */
  async executeAllFixes() {
    console.log('\n=== NAVIGATION PATTERN FIX SUITE ===\n');
    
    // Step 1: Find files with direct state navigation
    await this.findDirectStateNavigationCalls();
    
    // Step 2: Fix identified patterns
    await this.fixDirectStateNavigationCalls();
    
    // Step 3: Validate fixes
    await this.validateFixes();
    
    // Step 4: Generate fix report
    this.generateFixReport();
  }

  /**
   * Find files using direct state names in router.navigate calls
   */
  async findDirectStateNavigationCalls() {
    console.log('🔍 Finding direct state navigation calls...');
    
    try {
      const componentFiles = this.findFilesWithPattern(this.basePath, /\.component\.ts$/);
      console.log(`   Scanning ${componentFiles.length} component files...`);
      
      const directStatePattern = /router\.navigate\(\s*\[\s*['"]app\.[^'"]+['"]\s*\]/g;
      
      for (const file of componentFiles) {
        try {
          const content = fs.readFileSync(file, 'utf8');
          const matches = content.match(directStatePattern);
          
          if (matches) {
            console.log(`   📍 Found direct state calls in: ${path.basename(file)}`);
            console.log(`      Calls: ${matches.length}`);
            matches.forEach(match => console.log(`        - ${match}`));
            
            this.fixedFiles.push({
              file: file,
              matches: matches,
              status: 'needs_fix'
            });
          }
        } catch (error) {
          this.errors.push({
            file: file,
            error: error.message
          });
        }
      }
      
      console.log(`\\n   Found ${this.fixedFiles.length} files needing navigation pattern fixes`);
      
    } catch (error) {
      console.error('Error finding direct state calls:', error);
    }
  }

  /**
   * Fix direct state navigation calls
   */
  async fixDirectStateNavigationCalls() {
    console.log('🛠️ Fixing direct state navigation calls...');
    
    for (const fileInfo of this.fixedFiles) {
      try {
        let content = fs.readFileSync(fileInfo.file, 'utf8');
        let changes = 0;
        
        // Pattern 1: router.navigate(['app.state.name'])
        // Fix to: router.navigate([this.navigationService.getRouteForState('app.state.name')])
        const directStatePattern = /router\.navigate\(\s*\[\s*(['"]app\.[^'"]+['"])\s*\]/g;
        
        content = content.replace(directStatePattern, (match, stateName) => {
          changes++;
          return `router.navigate([this.navigationService.getRouteForState(${stateName})])`;
        });
        
        // Pattern 2: router.navigate(['app.state.name'], options)
        // Fix to: router.navigate([this.navigationService.getRouteForState('app.state.name')], options)
        const directStateWithOptionsPattern = /router\.navigate\(\s*\[\s*(['"]app\.[^'"]+['"])\s*\]\s*,\s*({[^}]*}[^)]*)\)/g;
        
        content = content.replace(directStateWithOptionsPattern, (match, stateName, options) => {
          changes++;
          return `router.navigate([this.navigationService.getRouteForState(${stateName})], ${options})`;
        });
        
        if (changes > 0) {
          // Create backup
          fs.writeFileSync(fileInfo.file + '.pattern-fix-backup', fs.readFileSync(fileInfo.file));
          
          // Write fixed content
          fs.writeFileSync(fileInfo.file, content);
          
          fileInfo.status = 'fixed';
          fileInfo.changes = changes;
          console.log(`   ✅ Fixed ${changes} patterns in: ${path.basename(fileInfo.file)}`);
        } else {
          fileInfo.status = 'no_changes_needed';
          console.log(`   ℹ️ No fixes needed in: ${path.basename(fileInfo.file)}`);
        }
        
      } catch (error) {
        fileInfo.status = 'error';
        fileInfo.error = error.message;
        console.log(`   ❌ Error fixing: ${path.basename(fileInfo.file)} - ${error.message}`);
      }
    }
  }

  /**
   * Validate that fixes were applied correctly
   */
  async validateFixes() {
    console.log('✅ Validating fixes...');
    
    let validationsPassed = 0;
    let validationsFailed = 0;
    
    for (const fileInfo of this.fixedFiles) {
      if (fileInfo.status === 'fixed') {
        try {
          const content = fs.readFileSync(fileInfo.file, 'utf8');
          
          // Check that NavigationService is imported
          const hasNavigationServiceImport = content.includes('NavigationService');
          
          // Check that no direct state calls remain
          const directStatePattern = /router\.navigate\(\s*\[\s*['"]app\.[^'"]+['"]\s*\]/g;
          const remainingDirectCalls = content.match(directStatePattern);
          
          if (hasNavigationServiceImport && !remainingDirectCalls) {
            validationsPassed++;
            console.log(`   ✅ Validation passed: ${path.basename(fileInfo.file)}`);
          } else {
            validationsFailed++;
            console.log(`   ❌ Validation failed: ${path.basename(fileInfo.file)}`);
            if (!hasNavigationServiceImport) {
              console.log(`      Missing NavigationService import`);
            }
            if (remainingDirectCalls) {
              console.log(`      Remaining direct calls: ${remainingDirectCalls.length}`);
            }
          }
        } catch (error) {
          validationsFailed++;
          console.log(`   ❌ Validation error: ${path.basename(fileInfo.file)} - ${error.message}`);
        }
      }
    }
    
    console.log(`\\n   Validations passed: ${validationsPassed}`);
    console.log(`   Validations failed: ${validationsFailed}`);
  }

  /**
   * Find files matching a pattern recursively
   */
  findFilesWithPattern(dir, pattern) {
    let results = [];
    
    try {
      const files = fs.readdirSync(dir);
      
      for (const file of files) {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);
        
        if (stat.isDirectory()) {
          results = results.concat(this.findFilesWithPattern(filePath, pattern));
        } else if (pattern.test ? pattern.test(file) : file.includes(pattern)) {
          results.push(filePath);
        }
      }
    } catch (error) {
      // Directory might not exist or not accessible
    }
    
    return results;
  }

  /**
   * Generate fix report
   */
  generateFixReport() {
    console.log('\\n=== NAVIGATION PATTERN FIX REPORT ===\\n');
    
    const totalFiles = this.fixedFiles.length;
    const fixedFiles = this.fixedFiles.filter(f => f.status === 'fixed').length;
    const errorFiles = this.fixedFiles.filter(f => f.status === 'error').length;
    const totalChanges = this.fixedFiles.reduce((sum, f) => sum + (f.changes || 0), 0);
    
    console.log(`📊 Fix Summary:`);
    console.log(`   Files Scanned: ${totalFiles}`);
    console.log(`   Files Fixed: ${fixedFiles} ✅`);
    console.log(`   Files with Errors: ${errorFiles} ${errorFiles > 0 ? '❌' : '✅'}`);
    console.log(`   Total Changes: ${totalChanges}`);
    
    // Detailed results
    console.log('\\n📋 Detailed Fix Results:');
    for (const fileInfo of this.fixedFiles) {
      const fileName = path.basename(fileInfo.file);
      switch (fileInfo.status) {
        case 'fixed':
          console.log(`   ✅ FIXED ${fileName} (${fileInfo.changes} changes)`);
          break;
        case 'error':
          console.log(`   ❌ ERROR ${fileName}: ${fileInfo.error}`);
          break;
        case 'no_changes_needed':
          console.log(`   ℹ️ SKIPPED ${fileName} (no changes needed)`);
          break;
        default:
          console.log(`   ⚠️ UNKNOWN ${fileName}`);
      }
    }
    
    // Generate fix report
    const reportData = {
      summary: {
        totalFiles,
        fixedFiles,
        errorFiles,
        totalChanges,
        executedAt: new Date().toISOString()
      },
      fixDetails: this.fixedFiles,
      errors: this.errors
    };
    
    fs.writeFileSync('./navigation-pattern-fix-report.json', JSON.stringify(reportData, null, 2));
    console.log('\\n✅ Fix report saved to: navigation-pattern-fix-report.json');
    
    return reportData;
  }
}

// Execute the fix
if (require.main === module) {
  const fixer = new NavigationPatternFixer();
  fixer.executeAllFixes()
    .then(() => {
      console.log('\\n🎉 Navigation Pattern Fix Complete!');
      process.exit(0);
    })
    .catch((error) => {
      console.error('\\n💥 Navigation Pattern Fix Failed:', error);
      process.exit(1);
    });
}

module.exports = NavigationPatternFixer;
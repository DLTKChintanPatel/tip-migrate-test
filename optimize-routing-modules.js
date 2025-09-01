#!/usr/bin/env node

/**
 * Optimize Routing Modules to Angular 20 Standalone Pattern
 * Agent 7: Convert NgModule-based routing to standalone route exports
 * 
 * This script converts routing modules from NgModule pattern to Angular 20 standalone pattern
 * for better tree-shaking and performance optimization
 */

const fs = require('fs');
const path = require('path');

class RoutingModuleOptimizer {
  constructor() {
    this.basePath = './code/client/src/sm_client/app';
    this.optimizedFiles = [];
    this.errors = [];
    console.log('⚡ Starting Routing Module Optimization for Angular 20...');
  }

  /**
   * Execute routing module optimizations
   */
  async executeOptimizations() {
    console.log('\n=== ROUTING MODULE OPTIMIZATION SUITE ===\n');
    
    // Step 1: Find routing modules needing optimization
    await this.findRoutingModulesNeedingOptimization();
    
    // Step 2: Optimize identified modules
    await this.optimizeRoutingModules();
    
    // Step 3: Validate optimizations
    await this.validateOptimizations();
    
    // Step 4: Generate optimization report
    this.generateOptimizationReport();
  }

  /**
   * Find routing modules that need Angular 20 optimization
   */
  async findRoutingModulesNeedingOptimization() {
    console.log('🔍 Finding routing modules needing optimization...');
    
    try {
      const routingFiles = this.findFilesWithPattern(this.basePath, /-routing\.module\.ts$/);
      console.log(`   Found ${routingFiles.length} routing modules`);
      
      for (const file of routingFiles) {
        try {
          const content = fs.readFileSync(file, 'utf8');
          
          // Check if it's using old NgModule pattern
          const hasNgModule = content.includes('@NgModule');
          const hasExportClass = content.includes('export class');
          const hasStandaloneExport = content.includes('export const routes: Routes');
          
          if (hasNgModule && hasExportClass && !hasStandaloneExport) {
            console.log(`   📍 Module needs optimization: ${path.basename(file)}`);
            this.optimizedFiles.push({
              file: file,
              status: 'needs_optimization',
              hasNgModule: true,
              hasExportClass: true,
              hasStandaloneExport: false
            });
          } else if (hasStandaloneExport) {
            console.log(`   ✅ Module already optimized: ${path.basename(file)}`);
          } else {
            console.log(`   ⚠️ Module has unknown pattern: ${path.basename(file)}`);
            this.optimizedFiles.push({
              file: file,
              status: 'unknown_pattern',
              hasNgModule,
              hasExportClass,
              hasStandaloneExport
            });
          }
        } catch (error) {
          console.log(`   ❌ Error reading: ${path.basename(file)} - ${error.message}`);
          this.errors.push({
            file: file,
            error: error.message
          });
        }
      }
      
      const needsOptimization = this.optimizedFiles.filter(f => f.status === 'needs_optimization').length;
      console.log(`\\n   Found ${needsOptimization} modules needing optimization`);
      
    } catch (error) {
      console.error('Error finding routing modules:', error);
    }
  }

  /**
   * Optimize routing modules to Angular 20 standalone pattern
   */
  async optimizeRoutingModules() {
    console.log('🛠️ Optimizing routing modules...');
    
    const modulesToOptimize = this.optimizedFiles.filter(f => f.status === 'needs_optimization');
    
    for (const moduleInfo of modulesToOptimize) {
      try {
        let content = fs.readFileSync(moduleInfo.file, 'utf8');
        const fileName = path.basename(moduleInfo.file);
        
        console.log(`   🔄 Optimizing: ${fileName}`);
        
        // Create backup
        fs.writeFileSync(moduleInfo.file + '.ngmodule-backup', content);
        
        // Convert NgModule pattern to standalone pattern
        const optimizedContent = this.convertToStandalonePattern(content, fileName);
        
        if (optimizedContent !== content) {
          fs.writeFileSync(moduleInfo.file, optimizedContent);
          moduleInfo.status = 'optimized';
          moduleInfo.changes = 'Converted to Angular 20 standalone pattern';
          console.log(`   ✅ Optimized: ${fileName}`);
        } else {
          moduleInfo.status = 'no_changes_made';
          console.log(`   ℹ️ No changes made: ${fileName}`);
        }
        
      } catch (error) {
        moduleInfo.status = 'error';
        moduleInfo.error = error.message;
        console.log(`   ❌ Error optimizing: ${path.basename(moduleInfo.file)} - ${error.message}`);
      }
    }
  }

  /**
   * Convert NgModule pattern to Angular 20 standalone pattern
   */
  convertToStandalonePattern(content, fileName) {
    // Extract the routes array
    const routesMatch = content.match(/const routes: Routes = \[([\s\S]*?)\];/);
    if (!routesMatch) {
      console.log(`   ⚠️ No routes array found in ${fileName}`);
      return content;
    }
    
    const routesArray = routesMatch[0];
    
    // Extract imports (keep only necessary ones)
    const importsMatch = content.match(/import[^;]+from[^;]+;/g) || [];
    const necessaryImports = importsMatch.filter(imp => 
      imp.includes('Routes') && !imp.includes('RouterModule') && !imp.includes('NgModule')
    );
    
    // Add Routes import if not present
    if (!necessaryImports.some(imp => imp.includes('Routes'))) {
      necessaryImports.unshift("import { Routes } from '@angular/router';");
    }
    
    // Extract any component imports
    const componentImports = importsMatch.filter(imp => 
      imp.includes('./') && imp.includes('.component')
    );
    
    // Build the optimized content
    const optimizedContent = `${necessaryImports.join('\\n')}
${componentImports.join('\\n')}

/**
 * ${fileName.replace('-routing.module.ts', '')} Router configuration
 * 
 * Angular 20 Optimized - Standalone Routes Export
 * Migrated from NgModule pattern for better tree-shaking and performance
 * 
 * Migration Status: Phase 2 - Angular 20 Optimized
 */
${routesArray}

// Angular 20 Standalone Routes Export - NgModule pattern removed for optimization
// Routes are now exported directly for use with loadChildren imports
export { routes };
`;

    return optimizedContent;
  }

  /**
   * Validate optimizations
   */
  async validateOptimizations() {
    console.log('✅ Validating optimizations...');
    
    let validationsPassed = 0;
    let validationsFailed = 0;
    
    const optimizedModules = this.optimizedFiles.filter(f => f.status === 'optimized');
    
    for (const moduleInfo of optimizedModules) {
      try {
        const content = fs.readFileSync(moduleInfo.file, 'utf8');
        const fileName = path.basename(moduleInfo.file);
        
        // Check that it now follows Angular 20 pattern
        const hasStandaloneExport = content.includes('export { routes }') || content.includes('export const routes');
        const noNgModule = !content.includes('@NgModule');
        const hasRoutes = content.includes('const routes: Routes');
        
        if (hasStandaloneExport && noNgModule && hasRoutes) {
          validationsPassed++;
          console.log(`   ✅ Validation passed: ${fileName}`);
        } else {
          validationsFailed++;
          console.log(`   ❌ Validation failed: ${fileName}`);
          if (!hasStandaloneExport) console.log(`      Missing standalone export`);
          if (!noNgModule) console.log(`      Still has NgModule`);
          if (!hasRoutes) console.log(`      Missing routes array`);
        }
      } catch (error) {
        validationsFailed++;
        console.log(`   ❌ Validation error: ${path.basename(moduleInfo.file)} - ${error.message}`);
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
   * Generate optimization report
   */
  generateOptimizationReport() {
    console.log('\\n=== ROUTING MODULE OPTIMIZATION REPORT ===\\n');
    
    const totalFiles = this.optimizedFiles.length;
    const optimizedFiles = this.optimizedFiles.filter(f => f.status === 'optimized').length;
    const errorFiles = this.optimizedFiles.filter(f => f.status === 'error').length;
    const alreadyOptimized = this.optimizedFiles.filter(f => f.status === 'already_optimized').length;
    
    console.log(`📊 Optimization Summary:`);
    console.log(`   Files Scanned: ${totalFiles}`);
    console.log(`   Files Optimized: ${optimizedFiles} ✅`);
    console.log(`   Already Optimized: ${alreadyOptimized} ✅`);
    console.log(`   Files with Errors: ${errorFiles} ${errorFiles > 0 ? '❌' : '✅'}`);
    
    // Detailed results
    console.log('\\n📋 Detailed Optimization Results:');
    for (const fileInfo of this.optimizedFiles) {
      const fileName = path.basename(fileInfo.file);
      switch (fileInfo.status) {
        case 'optimized':
          console.log(`   ✅ OPTIMIZED ${fileName}`);
          break;
        case 'already_optimized':
          console.log(`   ✅ ALREADY OPTIMIZED ${fileName}`);
          break;
        case 'error':
          console.log(`   ❌ ERROR ${fileName}: ${fileInfo.error}`);
          break;
        case 'needs_optimization':
          console.log(`   ⚠️ STILL NEEDS OPTIMIZATION ${fileName}`);
          break;
        default:
          console.log(`   ❓ UNKNOWN STATUS ${fileName}`);
      }
    }
    
    // Generate optimization report
    const reportData = {
      summary: {
        totalFiles,
        optimizedFiles,
        alreadyOptimized,
        errorFiles,
        executedAt: new Date().toISOString()
      },
      optimizationDetails: this.optimizedFiles,
      errors: this.errors,
      nextSteps: [
        'Test optimized modules for functionality',
        'Update parent module imports if needed',
        'Remove backup files after validation',
        'Monitor performance improvements'
      ]
    };
    
    fs.writeFileSync('./routing-module-optimization-report.json', JSON.stringify(reportData, null, 2));
    console.log('\\n✅ Optimization report saved to: routing-module-optimization-report.json');
    
    return reportData;
  }
}

// Execute the optimization
if (require.main === module) {
  const optimizer = new RoutingModuleOptimizer();
  optimizer.executeOptimizations()
    .then(() => {
      console.log('\\n🎉 Routing Module Optimization Complete!');
      process.exit(0);
    })
    .catch((error) => {
      console.error('\\n💥 Routing Module Optimization Failed:', error);
      process.exit(1);
    });
}

module.exports = RoutingModuleOptimizer;
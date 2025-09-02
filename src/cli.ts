#!/usr/bin/env node
/**
 * TIP Static Analysis Engine CLI
 * 
 * Command-line interface for the static analysis engine
 */

import * as fs from 'fs';
import * as path from 'path';
import { program } from 'commander';
import { StaticAnalysisEngine } from './static-analysis/core/StaticAnalysisEngine';
import { DefaultAnalysisConfig } from './static-analysis/core/AnalysisConfig';
import { AnalysisReport } from './static-analysis/reports/AnalysisReport';

async function main() {
    program
        .name('tip-static-analysis')
        .description('TIP Static Analysis Engine - Comprehensive code analysis for TIP quality management system')
        .version('1.0.0');

    program
        .command('analyze')
        .description('Perform static analysis on the TIP codebase')
        .option('-p, --project-path <path>', 'Path to the project root', process.cwd())
        .option('-o, --output <path>', 'Output file path for the report', './analysis-report.html')
        .option('-f, --format <format>', 'Report format (html, json, pdf)', 'html')
        .option('-c, --config <path>', 'Path to custom analysis configuration file')
        .option('--java-only', 'Analyze only Java backend code')
        .option('--frontend-only', 'Analyze only frontend code (TypeScript/AngularJS)')
        .option('--skip-dependencies', 'Skip dependency analysis')
        .option('--skip-call-graph', 'Skip call graph generation')
        .option('--skip-compliance', 'Skip architecture compliance checking')
        .option('--verbose', 'Enable verbose output')
        .action(async (options) => {
            console.log('🔍 TIP Static Analysis Engine');
            console.log('=====================================');
            
            try {
                // Load configuration
                const config = await loadConfiguration(options.config);
                
                // Apply command-line options
                applyCommandLineOptions(config, options);
                
                // Initialize analysis engine
                const engine = new StaticAnalysisEngine(config);
                
                if (options.verbose) {
                    console.log(`📁 Project path: ${options.projectPath}`);
                    console.log(`📊 Report format: ${options.format}`);
                    console.log(`📄 Output file: ${options.output}`);
                }
                
                // Perform analysis
                console.log('🚀 Starting analysis...');
                const startTime = Date.now();
                
                const result = await engine.analyzeProject(options.projectPath);
                
                const endTime = Date.now();
                const duration = ((endTime - startTime) / 1000).toFixed(2);
                
                console.log(`✅ Analysis completed in ${duration} seconds`);
                
                // Generate and save report
                console.log('📋 Generating report...');
                const report = new AnalysisReport(result);
                await report.saveReport(options.output, options.format);
                
                // Display summary
                displaySummary(result);
                
            } catch (error) {
                console.error('❌ Analysis failed:', error instanceof Error ? error.message : error);
                process.exit(1);
            }
        });

    program
        .command('init')
        .description('Initialize analysis configuration file')
        .option('-o, --output <path>', 'Output configuration file path', './tip-analysis.config.json')
        .action(async (options) => {
            console.log('🔧 Initializing TIP Static Analysis configuration...');
            
            const defaultConfig = DefaultAnalysisConfig.create();
            const configJson = JSON.stringify(defaultConfig, null, 2);
            
            fs.writeFileSync(options.output, configJson, 'utf-8');
            console.log(`✅ Configuration file created: ${options.output}`);
            console.log('Edit the configuration file to customize analysis settings.');
        });

    program
        .command('validate-config')
        .description('Validate analysis configuration file')
        .argument('<config-file>', 'Path to configuration file')
        .action(async (configFile) => {
            console.log('🔍 Validating configuration...');
            
            try {
                const config = await loadConfiguration(configFile);
                console.log('✅ Configuration is valid');
                
                // Display configuration summary
                console.log('\n📋 Configuration Summary:');
                console.log(`- Java source directories: ${config.javaConfig.sourceDirectories.length}`);
                console.log(`- TypeScript source directories: ${config.typeScriptConfig.sourceDirectories.length}`);
                console.log(`- AngularJS source directories: ${config.angularJSConfig.sourceDirectories.length}`);
                console.log(`- Compliance rules: ${config.complianceConfig.rules.length}`);
                console.log(`- Architecture patterns: ${config.complianceConfig.patterns.length}`);
                
            } catch (error) {
                console.error('❌ Configuration validation failed:', error instanceof Error ? error.message : error);
                process.exit(1);
            }
        });

    program
        .command('report')
        .description('Generate report from existing analysis results')
        .argument('<analysis-file>', 'Path to analysis results JSON file')
        .option('-o, --output <path>', 'Output file path for the report', './analysis-report.html')
        .option('-f, --format <format>', 'Report format (html, json, pdf)', 'html')
        .action(async (analysisFile, options) => {
            console.log('📋 Generating report from existing analysis...');
            
            try {
                const analysisJson = fs.readFileSync(analysisFile, 'utf-8');
                const result = JSON.parse(analysisJson);
                
                const report = new AnalysisReport(result);
                await report.saveReport(options.output, options.format);
                
                console.log(`✅ Report generated: ${options.output}`);
                
            } catch (error) {
                console.error('❌ Report generation failed:', error instanceof Error ? error.message : error);
                process.exit(1);
            }
        });

    program.parse(process.argv);
}

/**
 * Load analysis configuration
 */
async function loadConfiguration(configPath?: string) {
    if (configPath && fs.existsSync(configPath)) {
        console.log(`📋 Loading configuration from: ${configPath}`);
        const configJson = fs.readFileSync(configPath, 'utf-8');
        return JSON.parse(configJson);
    } else {
        console.log('📋 Using default configuration');
        return DefaultAnalysisConfig.create();
    }
}

/**
 * Apply command-line options to configuration
 */
function applyCommandLineOptions(config: any, options: any) {
    if (options.javaOnly) {
        config.typeScriptConfig.sourceDirectories = [];
        config.angularJSConfig.sourceDirectories = [];
        console.log('🎯 Java-only analysis enabled');
    }
    
    if (options.frontendOnly) {
        config.javaConfig.sourceDirectories = [];
        console.log('🎯 Frontend-only analysis enabled');
    }
    
    if (options.skipDependencies) {
        config.dependencyConfig.analyzeCyclicDependencies = false;
        config.dependencyConfig.externalDependencyAnalysis = false;
        console.log('⏭️  Dependency analysis skipped');
    }
    
    if (options.skipCallGraph) {
        config.callGraphConfig.maxCallDepth = 0;
        console.log('⏭️  Call graph generation skipped');
    }
    
    if (options.skipCompliance) {
        config.complianceConfig.rules = [];
        config.complianceConfig.patterns = [];
        console.log('⏭️  Architecture compliance checking skipped');
    }
}

/**
 * Display analysis summary
 */
function displaySummary(result: any) {
    console.log('\n📊 Analysis Summary');
    console.log('==================');
    console.log(`Architecture Compliance: ${result.architectureCompliance.overallScore.toFixed(1)}%`);
    console.log(`Code Quality Score: ${result.codeQuality.overallScore.toFixed(1)}%`);
    console.log(`Technical Debt: ${result.technicalDebt.totalDebt} (${result.technicalDebt.maintainabilityRating} rating)`);
    console.log(`\nProject Structure:`);
    console.log(`- Modules: ${result.projectStructure.modules.length}`);
    console.log(`- Components: ${result.projectStructure.components.length}`);
    console.log(`- Services: ${result.projectStructure.services.length}`);
    console.log(`- Controllers: ${result.projectStructure.controllers.length}`);
    console.log(`\nIssues Found:`);
    console.log(`- Architecture violations: ${result.architectureCompliance.violations.length}`);
    console.log(`- Code smells: ${result.codeQuality.codeSmells.length}`);
    console.log(`- Circular dependencies: ${result.dependencies.circularDependencies.length}`);
    console.log(`- Dead code methods: ${result.callGraph.deadCode.length}`);
    console.log(`- Documentation gaps: ${result.documentationGaps.length}`);
    console.log(`\nRecommendations: ${result.recommendations.length}`);
    
    if (result.recommendations.length > 0) {
        console.log('\n🎯 Top Recommendations:');
        result.recommendations.slice(0, 3).forEach((rec: any, index: number) => {
            console.log(`${index + 1}. ${rec.title} (${rec.priority} priority)`);
        });
    }
    
    console.log(`\n📄 Full report available at: ${process.cwd()}/analysis-report.html`);
}

// Run CLI if this file is executed directly
if (require.main === module) {
    main().catch(error => {
        console.error('Fatal error:', error);
        process.exit(1);
    });
}

export { main };
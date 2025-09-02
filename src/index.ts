/**
 * TIP Static Analysis Engine
 * 
 * Main entry point for the static analysis engine
 */

export * from './static-analysis/core/StaticAnalysisEngine';
export * from './static-analysis/core/AnalysisConfig';
export * from './static-analysis/parsers/JavaParser';
export * from './static-analysis/parsers/TypeScriptParser';
export * from './static-analysis/parsers/AngularJSParser';
export * from './static-analysis/analyzers/DependencyAnalyzer';
export * from './static-analysis/analyzers/CallGraphAnalyzer';
export * from './static-analysis/analyzers/ArchitectureComplianceAnalyzer';
export * from './static-analysis/analyzers/CodeQualityAnalyzer';
export * from './static-analysis/analyzers/CrossLanguageAnalyzer';
export * from './static-analysis/analyzers/ImpactAnalyzer';
export * from './static-analysis/analyzers/DocumentationAnalyzer';
export * from './static-analysis/analyzers/ComplexityAnalyzer';
export * from './static-analysis/reports/AnalysisReport';

// Default export for convenience
export { StaticAnalysisEngine as default } from './static-analysis/core/StaticAnalysisEngine';
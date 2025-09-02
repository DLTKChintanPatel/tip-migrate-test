/**
 * Static Code Analysis Engine for TIP (Total Integrated Quality) System
 * 
 * Comprehensive static analysis capabilities including:
 * - AST parsing for Java Spring backend and Angular/AngularJS frontend
 * - Dependency analysis and module relationship mapping
 * - Function/class/component relationship analysis
 * - Call graph generation
 * - Code pattern recognition for architecture compliance
 * - Code quality metrics and technical debt assessment
 * - Cross-language analysis for Java-JavaScript integration
 * - Code change impact analysis
 * - Code documentation gap detection
 * - Code complexity scoring and maintainability metrics
 */

import { JavaParser } from '../parsers/JavaParser';
import { TypeScriptParser } from '../parsers/TypeScriptParser';
import { AngularJSParser } from '../parsers/AngularJSParser';
import { DependencyAnalyzer } from '../analyzers/DependencyAnalyzer';
import { CallGraphAnalyzer } from '../analyzers/CallGraphAnalyzer';
import { ArchitectureComplianceAnalyzer } from '../analyzers/ArchitectureComplianceAnalyzer';
import { CodeQualityAnalyzer } from '../analyzers/CodeQualityAnalyzer';
import { CrossLanguageAnalyzer } from '../analyzers/CrossLanguageAnalyzer';
import { ImpactAnalyzer } from '../analyzers/ImpactAnalyzer';
import { DocumentationAnalyzer } from '../analyzers/DocumentationAnalyzer';
import { ComplexityAnalyzer } from '../analyzers/ComplexityAnalyzer';
import { AnalysisReport } from '../reports/AnalysisReport';
import { AnalysisConfig } from './AnalysisConfig';

export interface AnalysisResult {
    projectStructure: ProjectStructure;
    dependencies: DependencyMap;
    callGraph: CallGraph;
    architectureCompliance: ComplianceResult;
    codeQuality: QualityMetrics;
    crossLanguageIntegration: IntegrationAnalysis;
    impactAnalysis: ImpactMap;
    documentationGaps: DocumentationGap[];
    complexityMetrics: ComplexityMetrics;
    technicalDebt: TechnicalDebtAssessment;
    recommendations: Recommendation[];
}

export interface ProjectStructure {
    modules: ModuleInfo[];
    components: ComponentInfo[];
    services: ServiceInfo[];
    controllers: ControllerInfo[];
    entities: EntityInfo[];
    relationships: RelationshipInfo[];
}

export interface ModuleInfo {
    name: string;
    path: string;
    type: 'java' | 'typescript' | 'angularjs';
    dependencies: string[];
    exports: string[];
    imports: string[];
    complexity: number;
    loc: number;
}

export interface ComponentInfo {
    name: string;
    path: string;
    type: 'angular-component' | 'angularjs-component' | 'java-class';
    dependencies: string[];
    methods: MethodInfo[];
    properties: PropertyInfo[];
    templatePath?: string;
    stylesPaths?: string[];
}

export interface ServiceInfo {
    name: string;
    path: string;
    type: 'angular-service' | 'spring-service' | 'angularjs-service';
    methods: MethodInfo[];
    dependencies: string[];
    endpoints?: EndpointInfo[];
}

export interface MethodInfo {
    name: string;
    parameters: ParameterInfo[];
    returnType: string;
    complexity: number;
    loc: number;
    calls: string[];
    documentation?: string;
}

export interface ParameterInfo {
    name: string;
    type: string;
    optional: boolean;
}

export interface PropertyInfo {
    name: string;
    type: string;
    visibility: 'public' | 'private' | 'protected';
    documentation?: string;
}

export interface ControllerInfo {
    name: string;
    path: string;
    type: 'spring-controller' | 'angular-controller';
    endpoints?: EndpointInfo[];
    methods: MethodInfo[];
    dependencies: string[];
}

export interface EndpointInfo {
    method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
    path: string;
    parameters: ParameterInfo[];
    returnType: string;
    documentation?: string;
}

export interface EntityInfo {
    name: string;
    path: string;
    type: 'jpa-entity' | 'interface' | 'dto';
    properties: PropertyInfo[];
    relationships: EntityRelationship[];
    tableName?: string;
}

export interface EntityRelationship {
    type: 'one-to-one' | 'one-to-many' | 'many-to-one' | 'many-to-many';
    targetEntity: string;
    mappedBy?: string;
}

export interface RelationshipInfo {
    source: string;
    target: string;
    type: 'dependency' | 'inheritance' | 'composition' | 'aggregation' | 'usage';
    strength: number;
}

export interface DependencyMap {
    modules: Map<string, string[]>;
    circularDependencies: CircularDependency[];
    dependencyGraph: DependencyGraph;
    externalDependencies: ExternalDependency[];
}

export interface CircularDependency {
    modules: string[];
    severity: 'high' | 'medium' | 'low';
}

export interface DependencyGraph {
    nodes: DependencyNode[];
    edges: DependencyEdge[];
}

export interface DependencyNode {
    id: string;
    name: string;
    type: string;
    level: number;
}

export interface DependencyEdge {
    source: string;
    target: string;
    type: string;
    weight: number;
}

export interface ExternalDependency {
    name: string;
    version: string;
    type: 'npm' | 'maven' | 'cdn';
    usageCount: number;
}

export interface CallGraph {
    nodes: CallGraphNode[];
    edges: CallGraphEdge[];
    entryPoints: string[];
    deadCode: string[];
}

export interface CallGraphNode {
    id: string;
    name: string;
    type: 'method' | 'function' | 'constructor';
    module: string;
    complexity: number;
    calls: number;
    calledBy: number;
}

export interface CallGraphEdge {
    source: string;
    target: string;
    frequency: number;
    context: string;
}

export interface ComplianceResult {
    overallScore: number;
    violations: ComplianceViolation[];
    patterns: PatternMatch[];
    recommendations: string[];
}

export interface ComplianceViolation {
    rule: string;
    severity: 'error' | 'warning' | 'info';
    file: string;
    line: number;
    message: string;
    suggestion?: string;
}

export interface PatternMatch {
    pattern: string;
    matches: PatternMatchInstance[];
    compliance: boolean;
}

export interface PatternMatchInstance {
    file: string;
    line: number;
    code: string;
    compliant: boolean;
}

export interface QualityMetrics {
    overallScore: number;
    maintainabilityIndex: number;
    technicalDebtRatio: number;
    codeSmells: CodeSmell[];
    duplication: CodeDuplication[];
    testCoverage: TestCoverageInfo;
}

export interface CodeSmell {
    type: string;
    severity: 'high' | 'medium' | 'low';
    file: string;
    line: number;
    description: string;
    effort: string;
}

export interface CodeDuplication {
    files: string[];
    lines: number[];
    duplicatedLines: number;
    similarity: number;
}

export interface TestCoverageInfo {
    linesCovered: number;
    totalLines: number;
    percentage: number;
    uncoveredFiles: string[];
}

export interface IntegrationAnalysis {
    integrationPoints: IntegrationPoint[];
    dataFlow: DataFlowInfo[];
    apiConsistency: ApiConsistencyCheck[];
}

export interface IntegrationPoint {
    frontend: string;
    backend: string;
    type: 'rest-api' | 'websocket' | 'event-driven';
    consistency: boolean;
    documentation: boolean;
}

export interface DataFlowInfo {
    source: string;
    target: string;
    dataType: string;
    transformations: string[];
}

export interface ApiConsistencyCheck {
    endpoint: string;
    frontendUsage: string[];
    backendDefinition: string;
    consistent: boolean;
    issues: string[];
}

export interface ImpactMap {
    changes: ChangeImpact[];
    riskAssessment: RiskAssessment;
}

export interface ChangeImpact {
    changedFile: string;
    impactedFiles: string[];
    impactType: 'direct' | 'indirect';
    severity: 'high' | 'medium' | 'low';
}

export interface RiskAssessment {
    overallRisk: 'high' | 'medium' | 'low';
    riskFactors: RiskFactor[];
}

export interface RiskFactor {
    factor: string;
    impact: 'high' | 'medium' | 'low';
    mitigation: string;
}

export interface DocumentationGap {
    file: string;
    type: 'class' | 'method' | 'property' | 'component' | 'service';
    name: string;
    severity: 'high' | 'medium' | 'low';
    suggestion: string;
}

export interface ComplexityMetrics {
    cyclomaticComplexity: ComplexityInfo[];
    cognitiveComplexity: ComplexityInfo[];
    maintainabilityIndex: ComplexityInfo[];
    halsteadMetrics: HalsteadMetrics[];
}

export interface ComplexityInfo {
    file: string;
    name: string;
    value: number;
    threshold: number;
    exceeded: boolean;
}

export interface HalsteadMetrics {
    file: string;
    name: string;
    vocabulary: number;
    length: number;
    difficulty: number;
    effort: number;
    bugs: number;
}

export interface TechnicalDebtAssessment {
    totalDebt: string;
    debtRatio: number;
    maintainabilityRating: 'A' | 'B' | 'C' | 'D' | 'E';
    hotspots: TechnicalDebtHotspot[];
    trends: TechnicalDebtTrend[];
}

export interface TechnicalDebtHotspot {
    file: string;
    debt: string;
    issues: number;
    severity: 'blocker' | 'critical' | 'major' | 'minor';
}

export interface TechnicalDebtTrend {
    date: string;
    debt: string;
    change: 'increase' | 'decrease' | 'stable';
}

export interface Recommendation {
    type: 'architecture' | 'code-quality' | 'performance' | 'maintainability';
    priority: 'high' | 'medium' | 'low';
    title: string;
    description: string;
    effort: 'small' | 'medium' | 'large';
    impact: 'high' | 'medium' | 'low';
    files?: string[];
}

/**
 * Main Static Analysis Engine class
 */
export class StaticAnalysisEngine {
    private javaParser: JavaParser;
    private typeScriptParser: TypeScriptParser;
    private angularJSParser: AngularJSParser;
    private dependencyAnalyzer: DependencyAnalyzer;
    private callGraphAnalyzer: CallGraphAnalyzer;
    private architectureComplianceAnalyzer: ArchitectureComplianceAnalyzer;
    private codeQualityAnalyzer: CodeQualityAnalyzer;
    private crossLanguageAnalyzer: CrossLanguageAnalyzer;
    private impactAnalyzer: ImpactAnalyzer;
    private documentationAnalyzer: DocumentationAnalyzer;
    private complexityAnalyzer: ComplexityAnalyzer;
    
    constructor(private config: AnalysisConfig) {
        this.javaParser = new JavaParser(config.javaConfig);
        this.typeScriptParser = new TypeScriptParser(config.typeScriptConfig);
        this.angularJSParser = new AngularJSParser(config.angularJSConfig);
        this.dependencyAnalyzer = new DependencyAnalyzer(config.dependencyConfig);
        this.callGraphAnalyzer = new CallGraphAnalyzer(config.callGraphConfig);
        this.architectureComplianceAnalyzer = new ArchitectureComplianceAnalyzer(config.complianceConfig);
        this.codeQualityAnalyzer = new CodeQualityAnalyzer(config.qualityConfig);
        this.crossLanguageAnalyzer = new CrossLanguageAnalyzer(config.crossLanguageConfig);
        this.impactAnalyzer = new ImpactAnalyzer(config.impactConfig);
        this.documentationAnalyzer = new DocumentationAnalyzer(config.documentationConfig);
        this.complexityAnalyzer = new ComplexityAnalyzer(config.complexityConfig);
    }

    /**
     * Perform comprehensive static analysis of the TIP codebase
     */
    async analyzeProject(projectPath: string): Promise<AnalysisResult> {
        console.log('Starting comprehensive static analysis...');
        
        // Phase 1: Parse all source files
        const projectStructure = await this.parseProjectStructure(projectPath);
        
        // Phase 2: Analyze dependencies
        const dependencies = await this.dependencyAnalyzer.analyze(projectStructure);
        
        // Phase 3: Generate call graph
        const callGraph = await this.callGraphAnalyzer.generateCallGraph(projectStructure);
        
        // Phase 4: Check architecture compliance
        const architectureCompliance = await this.architectureComplianceAnalyzer.analyze(projectStructure);
        
        // Phase 5: Assess code quality
        const codeQuality = await this.codeQualityAnalyzer.analyze(projectStructure);
        
        // Phase 6: Analyze cross-language integration
        const crossLanguageIntegration = await this.crossLanguageAnalyzer.analyze(projectStructure);
        
        // Phase 7: Perform impact analysis
        const impactAnalysis = await this.impactAnalyzer.analyze(projectStructure, dependencies, callGraph);
        
        // Phase 8: Detect documentation gaps
        const documentationGaps = await this.documentationAnalyzer.analyze(projectStructure);
        
        // Phase 9: Calculate complexity metrics
        const complexityMetrics = await this.complexityAnalyzer.analyze(projectStructure);
        
        // Phase 10: Assess technical debt
        const technicalDebt = await this.assessTechnicalDebt(codeQuality, complexityMetrics);
        
        // Phase 11: Generate recommendations
        const recommendations = await this.generateRecommendations({
            projectStructure,
            dependencies,
            callGraph,
            architectureCompliance,
            codeQuality,
            crossLanguageIntegration,
            impactAnalysis,
            documentationGaps,
            complexityMetrics,
            technicalDebt,
            recommendations: []
        });
        
        console.log('Static analysis completed successfully');
        
        return {
            projectStructure,
            dependencies,
            callGraph,
            architectureCompliance,
            codeQuality,
            crossLanguageIntegration,
            impactAnalysis,
            documentationGaps,
            complexityMetrics,
            technicalDebt,
            recommendations
        };
    }

    /**
     * Parse the entire project structure
     */
    private async parseProjectStructure(projectPath: string): Promise<ProjectStructure> {
        console.log('Parsing project structure...');
        
        const modules: ModuleInfo[] = [];
        const components: ComponentInfo[] = [];
        const services: ServiceInfo[] = [];
        const controllers: ControllerInfo[] = [];
        const entities: EntityInfo[] = [];
        
        // Parse Java backend
        const javaStructure = await this.javaParser.parseProject(projectPath + '/server');
        modules.push(...javaStructure.modules);
        components.push(...javaStructure.components);
        services.push(...javaStructure.services);
        controllers.push(...javaStructure.controllers);
        entities.push(...javaStructure.entities);
        
        // Parse TypeScript frontend
        const tsStructure = await this.typeScriptParser.parseProject(projectPath + '/client');
        modules.push(...tsStructure.modules);
        components.push(...tsStructure.components);
        services.push(...tsStructure.services);
        controllers.push(...tsStructure.controllers);
        
        // Parse AngularJS components
        const angularJSStructure = await this.angularJSParser.parseProject(projectPath + '/client');
        modules.push(...angularJSStructure.modules);
        components.push(...angularJSStructure.components);
        services.push(...angularJSStructure.services);
        controllers.push(...angularJSStructure.controllers);
        
        // Analyze relationships
        const relationships = await this.analyzeRelationships(modules, components, services, controllers, entities);
        
        return {
            modules,
            components,
            services,
            controllers,
            entities,
            relationships
        };
    }

    /**
     * Analyze relationships between different components
     */
    private async analyzeRelationships(
        modules: ModuleInfo[],
        components: ComponentInfo[],
        services: ServiceInfo[],
        controllers: ControllerInfo[],
        entities: EntityInfo[]
    ): Promise<RelationshipInfo[]> {
        const relationships: RelationshipInfo[] = [];
        
        // Analyze module dependencies
        for (const module of modules) {
            for (const dependency of module.dependencies) {
                relationships.push({
                    source: module.name,
                    target: dependency,
                    type: 'dependency',
                    strength: this.calculateRelationshipStrength(module, dependency)
                });
            }
        }
        
        // Analyze component dependencies
        for (const component of components) {
            for (const dependency of component.dependencies) {
                relationships.push({
                    source: component.name,
                    target: dependency,
                    type: 'dependency',
                    strength: this.calculateRelationshipStrength(component, dependency)
                });
            }
        }
        
        return relationships;
    }

    /**
     * Calculate relationship strength between components
     */
    private calculateRelationshipStrength(source: any, target: string): number {
        // Simple heuristic based on usage frequency
        let strength = 1;
        
        if (source.methods) {
            for (const method of source.methods) {
                if (method.calls && method.calls.includes(target)) {
                    strength += method.calls.filter((call: string) => call === target).length;
                }
            }
        }
        
        return Math.min(strength, 10); // Cap at 10
    }

    /**
     * Assess technical debt based on quality and complexity metrics
     */
    private async assessTechnicalDebt(
        codeQuality: QualityMetrics,
        complexityMetrics: ComplexityMetrics
    ): Promise<TechnicalDebtAssessment> {
        const hotspots: TechnicalDebtHotspot[] = [];
        
        // Find files with high complexity and low quality
        for (const complexityInfo of complexityMetrics.cyclomaticComplexity) {
            if (complexityInfo.exceeded) {
                hotspots.push({
                    file: complexityInfo.file,
                    debt: this.calculateDebtTime(complexityInfo.value),
                    issues: 1,
                    severity: complexityInfo.value > 20 ? 'critical' : 'major'
                });
            }
        }
        
        // Add code smell hotspots
        for (const smell of codeQuality.codeSmells) {
            const existingHotspot = hotspots.find(h => h.file === smell.file);
            if (existingHotspot) {
                existingHotspot.issues++;
            } else {
                hotspots.push({
                    file: smell.file,
                    debt: smell.effort,
                    issues: 1,
                    severity: smell.severity === 'high' ? 'critical' : 'major'
                });
            }
        }
        
        const totalDebtMinutes = hotspots.reduce((total, hotspot) => {
            const debtMinutes = this.parseDebtTime(hotspot.debt);
            return total + debtMinutes;
        }, 0);
        
        const totalDebt = this.formatDebtTime(totalDebtMinutes);
        const debtRatio = codeQuality.technicalDebtRatio;
        const maintainabilityRating = this.calculateMaintainabilityRating(codeQuality.maintainabilityIndex);
        
        return {
            totalDebt,
            debtRatio,
            maintainabilityRating,
            hotspots,
            trends: [] // Would be populated with historical data
        };
    }

    /**
     * Calculate debt time based on complexity
     */
    private calculateDebtTime(complexity: number): string {
        const minutes = Math.max(5, complexity * 2);
        return this.formatDebtTime(minutes);
    }

    /**
     * Parse debt time string to minutes
     */
    private parseDebtTime(debtTime: string): number {
        const match = debtTime.match(/(\d+)([mh])/);
        if (!match) return 0;
        
        const value = parseInt(match[1]);
        const unit = match[2];
        
        return unit === 'h' ? value * 60 : value;
    }

    /**
     * Format minutes to debt time string
     */
    private formatDebtTime(minutes: number): string {
        if (minutes < 60) {
            return `${minutes}m`;
        }
        const hours = Math.floor(minutes / 60);
        const remainingMinutes = minutes % 60;
        return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}m` : `${hours}h`;
    }

    /**
     * Calculate maintainability rating
     */
    private calculateMaintainabilityRating(maintainabilityIndex: number): 'A' | 'B' | 'C' | 'D' | 'E' {
        if (maintainabilityIndex >= 80) return 'A';
        if (maintainabilityIndex >= 70) return 'B';
        if (maintainabilityIndex >= 60) return 'C';
        if (maintainabilityIndex >= 50) return 'D';
        return 'E';
    }

    /**
     * Generate recommendations based on analysis results
     */
    private async generateRecommendations(result: AnalysisResult): Promise<Recommendation[]> {
        const recommendations: Recommendation[] = [];
        
        // Architecture recommendations
        if (result.architectureCompliance.overallScore < 80) {
            recommendations.push({
                type: 'architecture',
                priority: 'high',
                title: 'Improve Architecture Compliance',
                description: 'Several architecture violations detected. Review and fix compliance issues.',
                effort: 'large',
                impact: 'high',
                files: result.architectureCompliance.violations.map(v => v.file)
            });
        }
        
        // Code quality recommendations
        if (result.codeQuality.overallScore < 70) {
            recommendations.push({
                type: 'code-quality',
                priority: 'medium',
                title: 'Address Code Quality Issues',
                description: 'Multiple code smells and quality issues detected.',
                effort: 'medium',
                impact: 'medium',
                files: result.codeQuality.codeSmells.map(s => s.file)
            });
        }
        
        // Documentation recommendations
        if (result.documentationGaps.length > 10) {
            recommendations.push({
                type: 'maintainability',
                priority: 'low',
                title: 'Improve Documentation Coverage',
                description: `${result.documentationGaps.length} documentation gaps found.`,
                effort: 'medium',
                impact: 'low',
                files: result.documentationGaps.map(g => g.file)
            });
        }
        
        // Complexity recommendations
        const highComplexityMethods = result.complexityMetrics.cyclomaticComplexity
            .filter(c => c.exceeded && c.value > 15);
        
        if (highComplexityMethods.length > 0) {
            recommendations.push({
                type: 'maintainability',
                priority: 'high',
                title: 'Reduce Code Complexity',
                description: `${highComplexityMethods.length} methods exceed complexity thresholds.`,
                effort: 'large',
                impact: 'high',
                files: highComplexityMethods.map(c => c.file)
            });
        }
        
        return recommendations;
    }

    /**
     * Generate analysis report
     */
    async generateReport(result: AnalysisResult, format: 'json' | 'html' | 'pdf' = 'json'): Promise<string> {
        const report = new AnalysisReport(result);
        
        switch (format) {
            case 'html':
                return report.generateHTMLReport();
            case 'pdf':
                return report.generatePDFReport();
            default:
                return report.generateJSONReport();
        }
    }
}
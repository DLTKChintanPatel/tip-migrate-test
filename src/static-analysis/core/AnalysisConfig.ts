/**
 * Configuration interfaces for the Static Analysis Engine
 */

export interface AnalysisConfig {
    javaConfig: JavaParserConfig;
    typeScriptConfig: TypeScriptParserConfig;
    angularJSConfig: AngularJSParserConfig;
    dependencyConfig: DependencyAnalyzerConfig;
    callGraphConfig: CallGraphAnalyzerConfig;
    complianceConfig: ComplianceAnalyzerConfig;
    qualityConfig: QualityAnalyzerConfig;
    crossLanguageConfig: CrossLanguageAnalyzerConfig;
    impactConfig: ImpactAnalyzerConfig;
    documentationConfig: DocumentationAnalyzerConfig;
    complexityConfig: ComplexityAnalyzerConfig;
}

export interface JavaParserConfig {
    sourceDirectories: string[];
    excludePatterns: string[];
    includeTestFiles: boolean;
    parseAnnotations: boolean;
    analyzeSpringComponents: boolean;
    javaVersion: string;
}

export interface TypeScriptParserConfig {
    sourceDirectories: string[];
    excludePatterns: string[];
    includeDeclarationFiles: boolean;
    parseAngularComponents: boolean;
    tsConfigPath?: string;
    strictMode: boolean;
}

export interface AngularJSParserConfig {
    sourceDirectories: string[];
    excludePatterns: string[];
    parseControllers: boolean;
    parseServices: boolean;
    parseDirectives: boolean;
    parseFilters: boolean;
}

export interface DependencyAnalyzerConfig {
    analyzeCyclicDependencies: boolean;
    maxDependencyDepth: number;
    ignoreTestDependencies: boolean;
    externalDependencyAnalysis: boolean;
}

export interface CallGraphAnalyzerConfig {
    includeConstructors: boolean;
    includeGettersSetters: boolean;
    analyzeAsyncCalls: boolean;
    maxCallDepth: number;
}

export interface ComplianceAnalyzerConfig {
    rules: ComplianceRule[];
    patterns: ArchitecturePattern[];
    strictMode: boolean;
    customRulesPath?: string;
}

export interface ComplianceRule {
    id: string;
    name: string;
    description: string;
    severity: 'error' | 'warning' | 'info';
    pattern: string;
    enabled: boolean;
}

export interface ArchitecturePattern {
    name: string;
    description: string;
    packagePattern: string;
    allowedDependencies: string[];
    forbiddenDependencies: string[];
}

export interface QualityAnalyzerConfig {
    analyzeCodeSmells: boolean;
    analyzeDuplication: boolean;
    duplicateLinesThreshold: number;
    maintainabilityIndexEnabled: boolean;
    customMetrics: QualityMetric[];
}

export interface QualityMetric {
    name: string;
    description: string;
    threshold: number;
    severity: 'high' | 'medium' | 'low';
}

export interface CrossLanguageAnalyzerConfig {
    analyzeRestApiConsistency: boolean;
    analyzeDtoConsistency: boolean;
    analyzeEventConsistency: boolean;
    strictTypeChecking: boolean;
}

export interface ImpactAnalyzerConfig {
    analyzeDirectImpact: boolean;
    analyzeIndirectImpact: boolean;
    maxImpactDepth: number;
    includeTestFiles: boolean;
}

export interface DocumentationAnalyzerConfig {
    analyzeJavaDoc: boolean;
    analyzeTsDoc: boolean;
    analyzeComponentDocumentation: boolean;
    requiredDocumentationLevel: 'minimal' | 'standard' | 'comprehensive';
}

export interface ComplexityAnalyzerConfig {
    cyclomaticComplexityThreshold: number;
    cognitiveComplexityThreshold: number;
    maintainabilityIndexThreshold: number;
    analyzeHalsteadMetrics: boolean;
    analyzeNestingDepth: boolean;
    maxNestingDepth: number;
}

/**
 * Default configuration for TIP system analysis
 */
export class DefaultAnalysisConfig {
    static create(): AnalysisConfig {
        return {
            javaConfig: {
                sourceDirectories: [
                    'code/server/TipQAWeb/src/main/java',
                    'code/server/TipQAServices/src/main/java',
                    'code/server/TipQADataModel/src/main/java'
                ],
                excludePatterns: [
                    '**/test/**',
                    '**/target/**',
                    '**/.git/**'
                ],
                includeTestFiles: false,
                parseAnnotations: true,
                analyzeSpringComponents: true,
                javaVersion: '16'
            },
            typeScriptConfig: {
                sourceDirectories: [
                    'code/client/src/sm_client'
                ],
                excludePatterns: [
                    '**/node_modules/**',
                    '**/dist/**',
                    '**/*.spec.ts',
                    '**/.git/**'
                ],
                includeDeclarationFiles: false,
                parseAngularComponents: true,
                tsConfigPath: 'code/client/tsconfig.json',
                strictMode: true
            },
            angularJSConfig: {
                sourceDirectories: [
                    'code/client/src/sm_client'
                ],
                excludePatterns: [
                    '**/node_modules/**',
                    '**/dist/**',
                    '**/*.spec.js',
                    '**/.git/**'
                ],
                parseControllers: true,
                parseServices: true,
                parseDirectives: true,
                parseFilters: true
            },
            dependencyConfig: {
                analyzeCyclicDependencies: true,
                maxDependencyDepth: 10,
                ignoreTestDependencies: true,
                externalDependencyAnalysis: true
            },
            callGraphConfig: {
                includeConstructors: true,
                includeGettersSetters: false,
                analyzeAsyncCalls: true,
                maxCallDepth: 15
            },
            complianceConfig: {
                rules: [
                    {
                        id: 'tip-naming-convention',
                        name: 'TIP Naming Convention',
                        description: 'Classes should follow TIP naming conventions',
                        severity: 'warning',
                        pattern: '^[A-Z][a-zA-Z0-9]*$',
                        enabled: true
                    },
                    {
                        id: 'spring-component-annotation',
                        name: 'Spring Component Annotation',
                        description: 'Spring components should be properly annotated',
                        severity: 'error',
                        pattern: '@(Controller|Service|Repository|Component)',
                        enabled: true
                    },
                    {
                        id: 'angular-component-naming',
                        name: 'Angular Component Naming',
                        description: 'Angular components should follow kebab-case naming',
                        severity: 'warning',
                        pattern: '^[a-z]+(-[a-z]+)*\\.component\\.(ts|js)$',
                        enabled: true
                    }
                ],
                patterns: [
                    {
                        name: 'TIP Web Layer',
                        description: 'Web controllers and REST endpoints',
                        packagePattern: 'com.tiptech.tipqaweb.controller',
                        allowedDependencies: [
                            'com.tiptech.tipqaservices',
                            'org.springframework.web',
                            'org.springframework.http'
                        ],
                        forbiddenDependencies: [
                            'com.tiptech.tipqadatamodel.dao'
                        ]
                    },
                    {
                        name: 'TIP Service Layer',
                        description: 'Business logic services',
                        packagePattern: 'com.tiptech.tipqaservices',
                        allowedDependencies: [
                            'com.tiptech.tipqadatamodel',
                            'org.springframework.transaction'
                        ],
                        forbiddenDependencies: [
                            'org.springframework.web'
                        ]
                    },
                    {
                        name: 'TIP Data Layer',
                        description: 'Data access objects and entities',
                        packagePattern: 'com.tiptech.tipqadatamodel',
                        allowedDependencies: [
                            'javax.persistence',
                            'org.hibernate',
                            'org.springframework.data'
                        ],
                        forbiddenDependencies: [
                            'org.springframework.web',
                            'com.tiptech.tipqaweb'
                        ]
                    }
                ],
                strictMode: true
            },
            qualityConfig: {
                analyzeCodeSmells: true,
                analyzeDuplication: true,
                duplicateLinesThreshold: 10,
                maintainabilityIndexEnabled: true,
                customMetrics: [
                    {
                        name: 'Large Class',
                        description: 'Classes with too many lines of code',
                        threshold: 500,
                        severity: 'medium'
                    },
                    {
                        name: 'Long Method',
                        description: 'Methods with too many lines of code',
                        threshold: 50,
                        severity: 'medium'
                    },
                    {
                        name: 'Too Many Parameters',
                        description: 'Methods with too many parameters',
                        threshold: 7,
                        severity: 'low'
                    }
                ]
            },
            crossLanguageConfig: {
                analyzeRestApiConsistency: true,
                analyzeDtoConsistency: true,
                analyzeEventConsistency: true,
                strictTypeChecking: true
            },
            impactConfig: {
                analyzeDirectImpact: true,
                analyzeIndirectImpact: true,
                maxImpactDepth: 5,
                includeTestFiles: false
            },
            documentationConfig: {
                analyzeJavaDoc: true,
                analyzeTsDoc: true,
                analyzeComponentDocumentation: true,
                requiredDocumentationLevel: 'standard'
            },
            complexityConfig: {
                cyclomaticComplexityThreshold: 10,
                cognitiveComplexityThreshold: 15,
                maintainabilityIndexThreshold: 60,
                analyzeHalsteadMetrics: true,
                analyzeNestingDepth: true,
                maxNestingDepth: 4
            }
        };
    }
}
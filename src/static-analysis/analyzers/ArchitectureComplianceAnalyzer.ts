/**
 * Architecture Compliance Analyzer for TIP Static Analysis Engine
 * 
 * Validates code against architectural patterns and rules:
 * - Layer separation enforcement
 * - Dependency direction validation  
 * - Naming convention compliance
 * - Spring annotation validation
 * - Angular component structure validation
 */

import * as path from 'path';
import { ComplianceAnalyzerConfig, ComplianceRule, ArchitecturePattern } from '../core/AnalysisConfig';
import { 
    ProjectStructure, 
    ComplianceResult,
    ComplianceViolation,
    PatternMatch,
    PatternMatchInstance
} from '../core/StaticAnalysisEngine';

/**
 * Architecture Compliance Analyzer implementation
 */
export class ArchitectureComplianceAnalyzer {
    private config: ComplianceAnalyzerConfig;

    constructor(config: ComplianceAnalyzerConfig) {
        this.config = config;
    }

    /**
     * Analyze architecture compliance
     */
    async analyze(projectStructure: ProjectStructure): Promise<ComplianceResult> {
        console.log('Analyzing architecture compliance...');

        const violations: ComplianceViolation[] = [];
        const patterns: PatternMatch[] = [];

        // Validate rules
        for (const rule of this.config.rules) {
            if (rule.enabled) {
                const ruleViolations = await this.validateRule(rule, projectStructure);
                violations.push(...ruleViolations);
            }
        }

        // Validate architectural patterns
        for (const pattern of this.config.patterns) {
            const patternMatch = await this.validatePattern(pattern, projectStructure);
            patterns.push(patternMatch);
        }

        // Calculate overall score
        const totalChecks = violations.length + patterns.reduce((sum, p) => sum + p.matches.length, 0);
        const violationCount = violations.filter(v => v.severity === 'error').length;
        const overallScore = totalChecks > 0 ? Math.max(0, 100 - (violationCount / totalChecks) * 100) : 100;

        const recommendations = this.generateRecommendations(violations, patterns);

        return {
            overallScore,
            violations,
            patterns,
            recommendations
        };
    }

    /**
     * Validate a compliance rule
     */
    private async validateRule(rule: ComplianceRule, projectStructure: ProjectStructure): Promise<ComplianceViolation[]> {
        const violations: ComplianceViolation[] = [];

        switch (rule.id) {
            case 'tip-naming-convention':
                violations.push(...this.validateNamingConvention(rule, projectStructure));
                break;
            case 'spring-component-annotation':
                violations.push(...this.validateSpringComponentAnnotation(rule, projectStructure));
                break;
            case 'angular-component-naming':
                violations.push(...this.validateAngularComponentNaming(rule, projectStructure));
                break;
            default:
                violations.push(...this.validateGenericRule(rule, projectStructure));
        }

        return violations;
    }

    /**
     * Validate naming convention rule
     */
    private validateNamingConvention(rule: ComplianceRule, projectStructure: ProjectStructure): ComplianceViolation[] {
        const violations: ComplianceViolation[] = [];
        const pattern = new RegExp(rule.pattern);

        // Check components
        for (const component of projectStructure.components) {
            if (!pattern.test(component.name)) {
                violations.push({
                    rule: rule.id,
                    severity: rule.severity,
                    file: component.path,
                    line: 1,
                    message: `Component '${component.name}' does not follow naming convention`,
                    suggestion: 'Use PascalCase for component names'
                });
            }
        }

        // Check services
        for (const service of projectStructure.services) {
            if (!pattern.test(service.name)) {
                violations.push({
                    rule: rule.id,
                    severity: rule.severity,
                    file: service.path,
                    line: 1,
                    message: `Service '${service.name}' does not follow naming convention`,
                    suggestion: 'Use PascalCase for service names'
                });
            }
        }

        return violations;
    }

    /**
     * Validate Spring component annotation rule
     */
    private validateSpringComponentAnnotation(rule: ComplianceRule, projectStructure: ProjectStructure): ComplianceViolation[] {
        const violations: ComplianceViolation[] = [];

        // Check services (should have @Service, @Component, etc.)
        for (const service of projectStructure.services) {
            if (service.type === 'spring-service') {
                // This is a simplified check - in reality would need to parse actual annotations
                const hasSpringAnnotation = service.name.includes('Service') || 
                                          service.name.includes('Component') ||
                                          service.path.includes('/service/');
                
                if (!hasSpringAnnotation) {
                    violations.push({
                        rule: rule.id,
                        severity: rule.severity,
                        file: service.path,
                        line: 1,
                        message: `Service '${service.name}' may be missing Spring annotation`,
                        suggestion: 'Add @Service or @Component annotation to Spring beans'
                    });
                }
            }
        }

        // Check controllers (should have @Controller or @RestController)
        for (const controller of projectStructure.controllers) {
            if (controller.type === 'spring-controller') {
                const hasControllerAnnotation = controller.name.includes('Controller') ||
                                              controller.path.includes('/controller/');
                
                if (!hasControllerAnnotation) {
                    violations.push({
                        rule: rule.id,
                        severity: rule.severity,
                        file: controller.path,
                        line: 1,
                        message: `Controller '${controller.name}' may be missing Spring annotation`,
                        suggestion: 'Add @Controller or @RestController annotation'
                    });
                }
            }
        }

        return violations;
    }

    /**
     * Validate Angular component naming rule
     */
    private validateAngularComponentNaming(rule: ComplianceRule, projectStructure: ProjectStructure): ComplianceViolation[] {
        const violations: ComplianceViolation[] = [];
        const pattern = new RegExp(rule.pattern);

        for (const component of projectStructure.components) {
            if (component.type === 'angular-component') {
                const fileName = path.basename(component.path);
                if (!pattern.test(fileName)) {
                    violations.push({
                        rule: rule.id,
                        severity: rule.severity,
                        file: component.path,
                        line: 1,
                        message: `Angular component file '${fileName}' does not follow naming convention`,
                        suggestion: 'Use kebab-case for Angular component file names (e.g., my-component.component.ts)'
                    });
                }
            }
        }

        return violations;
    }

    /**
     * Validate generic rule using pattern matching
     */
    private validateGenericRule(rule: ComplianceRule, projectStructure: ProjectStructure): ComplianceViolation[] {
        const violations: ComplianceViolation[] = [];
        // Generic rule validation would require more sophisticated pattern matching
        // For now, return empty array
        return violations;
    }

    /**
     * Validate architectural pattern
     */
    private async validatePattern(pattern: ArchitecturePattern, projectStructure: ProjectStructure): Promise<PatternMatch> {
        const matches: PatternMatchInstance[] = [];
        let compliantCount = 0;

        // Find modules matching the pattern
        const matchingModules = projectStructure.modules.filter(module => 
            this.matchesPackagePattern(module.path, pattern.packagePattern)
        );

        for (const module of matchingModules) {
            const match = this.validateModuleAgainstPattern(module, pattern, projectStructure);
            matches.push(match);
            
            if (match.compliant) {
                compliantCount++;
            }
        }

        return {
            pattern: pattern.name,
            matches,
            compliance: matches.length > 0 ? (compliantCount / matches.length) * 100 : 100
        };
    }

    /**
     * Check if path matches package pattern
     */
    private matchesPackagePattern(filePath: string, packagePattern: string): boolean {
        const normalizedPath = filePath.replace(/\\/g, '/');
        const normalizedPattern = packagePattern.replace(/\./g, '/');
        
        return normalizedPath.includes(normalizedPattern);
    }

    /**
     * Validate module against architectural pattern
     */
    private validateModuleAgainstPattern(
        module: any,
        pattern: ArchitecturePattern,
        projectStructure: ProjectStructure
    ): PatternMatchInstance {
        let compliant = true;
        let issues: string[] = [];

        // Check allowed dependencies
        for (const dependency of module.dependencies) {
            const isAllowed = pattern.allowedDependencies.some(allowed => 
                dependency.includes(allowed) || allowed === '*'
            );

            const isForbidden = pattern.forbiddenDependencies.some(forbidden => 
                dependency.includes(forbidden)
            );

            if (isForbidden) {
                compliant = false;
                issues.push(`Forbidden dependency: ${dependency}`);
            } else if (!isAllowed && !this.isSystemDependency(dependency)) {
                compliant = false;
                issues.push(`Unallowed dependency: ${dependency}`);
            }
        }

        return {
            file: module.path,
            line: 1,
            code: `module: ${module.name}`,
            compliant
        };
    }

    /**
     * Check if dependency is a system dependency
     */
    private isSystemDependency(dependency: string): boolean {
        const systemPrefixes = [
            'java.', 'javax.', 'org.springframework.', 'org.hibernate.',
            '@angular/', 'rxjs/', 'typescript', 'reflect-metadata'
        ];
        
        return systemPrefixes.some(prefix => dependency.startsWith(prefix));
    }

    /**
     * Generate recommendations based on violations and patterns
     */
    private generateRecommendations(violations: ComplianceViolation[], patterns: PatternMatch[]): string[] {
        const recommendations: string[] = [];

        // Recommendations based on violation types
        const violationsByRule = new Map<string, ComplianceViolation[]>();
        for (const violation of violations) {
            if (!violationsByRule.has(violation.rule)) {
                violationsByRule.set(violation.rule, []);
            }
            violationsByRule.get(violation.rule)!.push(violation);
        }

        for (const [rule, ruleViolations] of violationsByRule) {
            if (ruleViolations.length > 5) {
                recommendations.push(
                    `Address ${ruleViolations.length} violations of rule '${rule}' to improve code consistency`
                );
            }
        }

        // Recommendations based on pattern compliance
        for (const pattern of patterns) {
            if (pattern.compliance < 80) {
                recommendations.push(
                    `Improve compliance with '${pattern.pattern}' pattern (currently ${pattern.compliance.toFixed(1)}%)`
                );
            }
        }

        // General recommendations
        const errorViolations = violations.filter(v => v.severity === 'error');
        if (errorViolations.length > 0) {
            recommendations.push(
                `Fix ${errorViolations.length} critical architecture violations to ensure system stability`
            );
        }

        const warningViolations = violations.filter(v => v.severity === 'warning');
        if (warningViolations.length > 10) {
            recommendations.push(
                `Address ${warningViolations.length} architecture warnings to improve maintainability`
            );
        }

        return recommendations;
    }
}
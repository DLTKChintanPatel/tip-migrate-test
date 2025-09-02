/**
 * Impact Analyzer for TIP Static Analysis Engine
 */

import { ImpactAnalyzerConfig } from '../core/AnalysisConfig';
import { ProjectStructure, DependencyMap, CallGraph, ImpactMap, ChangeImpact, RiskAssessment, RiskFactor } from '../core/StaticAnalysisEngine';

export class ImpactAnalyzer {
    private config: ImpactAnalyzerConfig;

    constructor(config: ImpactAnalyzerConfig) {
        this.config = config;
    }

    async analyze(projectStructure: ProjectStructure, dependencies: DependencyMap, callGraph: CallGraph): Promise<ImpactMap> {
        console.log('Analyzing change impact...');

        const changes = this.analyzeChangeImpact(projectStructure, dependencies, callGraph);
        const riskAssessment = this.assessRisk(changes);

        return {
            changes,
            riskAssessment
        };
    }

    private analyzeChangeImpact(projectStructure: ProjectStructure, dependencies: DependencyMap, callGraph: CallGraph): ChangeImpact[] {
        const impacts: ChangeImpact[] = [];

        // Analyze impact for each module
        for (const module of projectStructure.modules) {
            const impactedFiles = this.findImpactedFiles(module.name, dependencies, callGraph);
            
            if (impactedFiles.length > 0) {
                impacts.push({
                    changedFile: module.path,
                    impactedFiles,
                    impactType: 'direct',
                    severity: this.calculateSeverity(impactedFiles.length)
                });
            }
        }

        return impacts;
    }

    private findImpactedFiles(moduleName: string, dependencies: DependencyMap, callGraph: CallGraph): string[] {
        const impacted: string[] = [];

        // Find modules that depend on this module
        for (const [module, deps] of dependencies.modules) {
            if (deps.includes(moduleName)) {
                impacted.push(module);
            }
        }

        // Find methods that call methods in this module
        for (const edge of callGraph.edges) {
            if (edge.target.startsWith(moduleName + '.')) {
                const sourceModule = edge.source.split('.')[0];
                if (!impacted.includes(sourceModule)) {
                    impacted.push(sourceModule);
                }
            }
        }

        return impacted;
    }

    private calculateSeverity(impactCount: number): 'high' | 'medium' | 'low' {
        if (impactCount > 10) return 'high';
        if (impactCount > 3) return 'medium';
        return 'low';
    }

    private assessRisk(changes: ChangeImpact[]): RiskAssessment {
        const highImpactChanges = changes.filter(c => c.severity === 'high').length;
        const mediumImpactChanges = changes.filter(c => c.severity === 'medium').length;

        const overallRisk: 'high' | 'medium' | 'low' = 
            highImpactChanges > 5 ? 'high' :
            mediumImpactChanges > 10 ? 'medium' : 'low';

        const riskFactors: RiskFactor[] = [];
        
        if (highImpactChanges > 0) {
            riskFactors.push({
                factor: 'High Impact Changes',
                impact: 'high',
                mitigation: 'Implement comprehensive testing strategy'
            });
        }

        return {
            overallRisk,
            riskFactors
        };
    }
}
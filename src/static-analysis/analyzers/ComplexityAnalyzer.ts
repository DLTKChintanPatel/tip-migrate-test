/**
 * Complexity Analyzer for TIP Static Analysis Engine
 */

import { ComplexityAnalyzerConfig } from '../core/AnalysisConfig';
import { ProjectStructure, ComplexityMetrics, ComplexityInfo, HalsteadMetrics } from '../core/StaticAnalysisEngine';

export class ComplexityAnalyzer {
    private config: ComplexityAnalyzerConfig;

    constructor(config: ComplexityAnalyzerConfig) {
        this.config = config;
    }

    async analyze(projectStructure: ProjectStructure): Promise<ComplexityMetrics> {
        console.log('Analyzing code complexity...');

        const cyclomaticComplexity = this.calculateCyclomaticComplexity(projectStructure);
        const cognitiveComplexity = this.calculateCognitiveComplexity(projectStructure);
        const maintainabilityIndex = this.calculateMaintainabilityIndex(projectStructure);
        const halsteadMetrics = this.calculateHalsteadMetrics(projectStructure);

        return {
            cyclomaticComplexity,
            cognitiveComplexity,
            maintainabilityIndex,
            halsteadMetrics
        };
    }

    private calculateCyclomaticComplexity(projectStructure: ProjectStructure): ComplexityInfo[] {
        const complexities: ComplexityInfo[] = [];

        for (const component of projectStructure.components) {
            for (const method of component.methods) {
                complexities.push({
                    file: component.path,
                    name: `${component.name}.${method.name}`,
                    value: method.complexity,
                    threshold: this.config.cyclomaticComplexityThreshold,
                    exceeded: method.complexity > this.config.cyclomaticComplexityThreshold
                });
            }
        }

        for (const service of projectStructure.services) {
            for (const method of service.methods) {
                complexities.push({
                    file: service.path,
                    name: `${service.name}.${method.name}`,
                    value: method.complexity,
                    threshold: this.config.cyclomaticComplexityThreshold,
                    exceeded: method.complexity > this.config.cyclomaticComplexityThreshold
                });
            }
        }

        return complexities;
    }

    private calculateCognitiveComplexity(projectStructure: ProjectStructure): ComplexityInfo[] {
        // Simplified cognitive complexity calculation
        return this.calculateCyclomaticComplexity(projectStructure).map(cc => ({
            ...cc,
            value: cc.value * 1.2, // Approximate cognitive complexity
            threshold: this.config.cognitiveComplexityThreshold,
            exceeded: cc.value * 1.2 > this.config.cognitiveComplexityThreshold
        }));
    }

    private calculateMaintainabilityIndex(projectStructure: ProjectStructure): ComplexityInfo[] {
        const indices: ComplexityInfo[] = [];

        for (const module of projectStructure.modules) {
            const avgComplexity = module.complexity / Math.max(1, module.loc / 10);
            const maintainabilityIndex = Math.max(0, 100 - avgComplexity * 10);

            indices.push({
                file: module.path,
                name: module.name,
                value: maintainabilityIndex,
                threshold: this.config.maintainabilityIndexThreshold,
                exceeded: maintainabilityIndex < this.config.maintainabilityIndexThreshold
            });
        }

        return indices;
    }

    private calculateHalsteadMetrics(projectStructure: ProjectStructure): HalsteadMetrics[] {
        // Simplified Halstead metrics calculation
        const metrics: HalsteadMetrics[] = [];

        for (const module of projectStructure.modules) {
            // Approximate values based on LOC and complexity
            const vocabulary = Math.floor(module.loc / 10);
            const length = module.loc;
            const difficulty = module.complexity / 2;
            const effort = difficulty * length / 100;
            const bugs = effort / 3000;

            metrics.push({
                file: module.path,
                name: module.name,
                vocabulary,
                length,
                difficulty,
                effort,
                bugs
            });
        }

        return metrics;
    }
}
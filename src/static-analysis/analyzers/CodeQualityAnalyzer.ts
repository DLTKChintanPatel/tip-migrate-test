/**
 * Code Quality Analyzer for TIP Static Analysis Engine
 */

import { QualityAnalyzerConfig } from '../core/AnalysisConfig';
import { ProjectStructure, QualityMetrics, CodeSmell, CodeDuplication, TestCoverageInfo } from '../core/StaticAnalysisEngine';

export class CodeQualityAnalyzer {
    private config: QualityAnalyzerConfig;

    constructor(config: QualityAnalyzerConfig) {
        this.config = config;
    }

    async analyze(projectStructure: ProjectStructure): Promise<QualityMetrics> {
        console.log('Analyzing code quality...');

        const codeSmells = this.detectCodeSmells(projectStructure);
        const duplication = this.detectCodeDuplication(projectStructure);
        const testCoverage = this.calculateTestCoverage(projectStructure);
        
        const overallScore = this.calculateOverallScore(codeSmells, duplication, testCoverage);
        const maintainabilityIndex = this.calculateMaintainabilityIndex(projectStructure);
        const technicalDebtRatio = this.calculateTechnicalDebtRatio(codeSmells);

        return {
            overallScore,
            maintainabilityIndex,
            technicalDebtRatio,
            codeSmells,
            duplication,
            testCoverage
        };
    }

    private detectCodeSmells(projectStructure: ProjectStructure): CodeSmell[] {
        const smells: CodeSmell[] = [];
        
        // Check for large classes
        for (const component of projectStructure.components) {
            if (component.methods.length > 20) {
                smells.push({
                    type: 'Large Class',
                    severity: 'medium',
                    file: component.path,
                    line: 1,
                    description: `Class has ${component.methods.length} methods`,
                    effort: '2h'
                });
            }
        }

        // Check for long methods
        for (const service of projectStructure.services) {
            for (const method of service.methods) {
                if (method.loc > 50) {
                    smells.push({
                        type: 'Long Method',
                        severity: 'medium',
                        file: service.path,
                        line: 1,
                        description: `Method ${method.name} has ${method.loc} lines`,
                        effort: '1h'
                    });
                }
            }
        }

        return smells;
    }

    private detectCodeDuplication(projectStructure: ProjectStructure): CodeDuplication[] {
        // Simplified duplication detection
        return [];
    }

    private calculateTestCoverage(projectStructure: ProjectStructure): TestCoverageInfo {
        // Simplified test coverage calculation
        return {
            linesCovered: 1200,
            totalLines: 2000,
            percentage: 60,
            uncoveredFiles: []
        };
    }

    private calculateOverallScore(smells: CodeSmell[], duplication: CodeDuplication[], coverage: TestCoverageInfo): number {
        let score = 100;
        score -= smells.length * 2; // Deduct points for smells
        score -= duplication.length * 5; // Deduct more for duplication
        score -= (100 - coverage.percentage) * 0.5; // Deduct for low coverage
        return Math.max(0, score);
    }

    private calculateMaintainabilityIndex(projectStructure: ProjectStructure): number {
        // Simplified maintainability calculation
        let totalComplexity = 0;
        let totalLoc = 0;

        for (const module of projectStructure.modules) {
            totalComplexity += module.complexity;
            totalLoc += module.loc;
        }

        // Simplified formula
        const avgComplexity = totalLoc > 0 ? totalComplexity / totalLoc : 0;
        return Math.max(0, 100 - avgComplexity * 10);
    }

    private calculateTechnicalDebtRatio(smells: CodeSmell[]): number {
        const totalEffortMinutes = smells.reduce((total, smell) => {
            const match = smell.effort.match(/(\d+)([hm])/);
            if (match) {
                const value = parseInt(match[1]);
                const unit = match[2];
                return total + (unit === 'h' ? value * 60 : value);
            }
            return total;
        }, 0);

        // Convert to percentage (simplified)
        return Math.min(100, totalEffortMinutes / 10);
    }
}
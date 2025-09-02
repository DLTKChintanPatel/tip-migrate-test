/**
 * Documentation Analyzer for TIP Static Analysis Engine
 */

import { DocumentationAnalyzerConfig } from '../core/AnalysisConfig';
import { ProjectStructure, DocumentationGap } from '../core/StaticAnalysisEngine';

export class DocumentationAnalyzer {
    private config: DocumentationAnalyzerConfig;

    constructor(config: DocumentationAnalyzerConfig) {
        this.config = config;
    }

    async analyze(projectStructure: ProjectStructure): Promise<DocumentationGap[]> {
        console.log('Analyzing documentation gaps...');

        const gaps: DocumentationGap[] = [];

        // Check component documentation
        for (const component of projectStructure.components) {
            if (!this.hasAdequateDocumentation(component)) {
                gaps.push({
                    file: component.path,
                    type: 'component',
                    name: component.name,
                    severity: 'medium',
                    suggestion: 'Add class-level documentation describing the component purpose'
                });
            }

            // Check method documentation
            for (const method of component.methods) {
                if (!method.documentation && this.requiresDocumentation(method)) {
                    gaps.push({
                        file: component.path,
                        type: 'method',
                        name: `${component.name}.${method.name}`,
                        severity: method.complexity > 5 ? 'high' : 'low',
                        suggestion: 'Add method documentation describing parameters, return value, and purpose'
                    });
                }
            }
        }

        // Check service documentation
        for (const service of projectStructure.services) {
            if (!this.hasAdequateDocumentation(service)) {
                gaps.push({
                    file: service.path,
                    type: 'service',
                    name: service.name,
                    severity: 'medium',
                    suggestion: 'Add class-level documentation describing the service responsibilities'
                });
            }
        }

        return gaps;
    }

    private hasAdequateDocumentation(component: any): boolean {
        // Simplified check - would need more sophisticated analysis
        return component.name.toLowerCase().includes('test') || 
               component.name.toLowerCase().includes('mock');
    }

    private requiresDocumentation(method: any): boolean {
        // Public methods with parameters or complexity should be documented
        return method.parameters.length > 0 || method.complexity > 3;
    }
}
/**
 * Analysis Report Generator for TIP Static Analysis Engine
 * 
 * Generates reports in various formats:
 * - JSON reports for machine processing
 * - HTML reports for human viewing
 * - PDF reports for documentation
 */

import * as fs from 'fs';
import * as path from 'path';
import { AnalysisResult } from '../core/StaticAnalysisEngine';

export class AnalysisReport {
    private result: AnalysisResult;

    constructor(result: AnalysisResult) {
        this.result = result;
    }

    /**
     * Generate JSON report
     */
    generateJSONReport(): string {
        return JSON.stringify(this.result, null, 2);
    }

    /**
     * Generate HTML report
     */
    generateHTMLReport(): string {
        const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>TIP Static Analysis Report</title>
    <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; margin: 0; padding: 20px; background-color: #f5f5f5; }
        .container { max-width: 1200px; margin: 0 auto; background-color: white; padding: 30px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        h1 { color: #2c3e50; border-bottom: 3px solid #3498db; padding-bottom: 10px; }
        h2 { color: #34495e; margin-top: 30px; border-left: 4px solid #3498db; padding-left: 15px; }
        h3 { color: #2c3e50; margin-top: 20px; }
        .metric { background-color: #ecf0f1; padding: 15px; margin: 10px 0; border-radius: 5px; border-left: 4px solid #3498db; }
        .metric-value { font-size: 1.5em; font-weight: bold; color: #2980b9; }
        .score-high { color: #27ae60; }
        .score-medium { color: #f39c12; }
        .score-low { color: #e74c3c; }
        .violation { background-color: #fdf2f2; border-left: 4px solid #e74c3c; padding: 10px; margin: 5px 0; border-radius: 3px; }
        .recommendation { background-color: #f0f9ff; border-left: 4px solid #3498db; padding: 10px; margin: 5px 0; border-radius: 3px; }
        .hotspot { background-color: #fff8e1; border-left: 4px solid #ff9800; padding: 10px; margin: 5px 0; border-radius: 3px; }
        table { width: 100%; border-collapse: collapse; margin: 15px 0; }
        th, td { padding: 12px; text-align: left; border-bottom: 1px solid #ddd; }
        th { background-color: #f8f9fa; font-weight: 600; }
        .progress-bar { width: 100%; height: 20px; background-color: #ecf0f1; border-radius: 10px; overflow: hidden; }
        .progress-fill { height: 100%; background-color: #3498db; transition: width 0.3s ease; }
        .section { margin-bottom: 40px; }
        .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; margin: 20px 0; }
    </style>
</head>
<body>
    <div class="container">
        <h1>🔍 TIP Static Analysis Report</h1>
        <p><strong>Generated:</strong> ${new Date().toLocaleString()}</p>

        <div class="section">
            <h2>📊 Overview</h2>
            <div class="grid">
                <div class="metric">
                    <h3>Architecture Compliance</h3>
                    <div class="metric-value ${this.getScoreClass(this.result.architectureCompliance.overallScore)}">${this.result.architectureCompliance.overallScore.toFixed(1)}%</div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${this.result.architectureCompliance.overallScore}%"></div>
                    </div>
                </div>
                <div class="metric">
                    <h3>Code Quality</h3>
                    <div class="metric-value ${this.getScoreClass(this.result.codeQuality.overallScore)}">${this.result.codeQuality.overallScore.toFixed(1)}%</div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${this.result.codeQuality.overallScore}%"></div>
                    </div>
                </div>
                <div class="metric">
                    <h3>Technical Debt</h3>
                    <div class="metric-value">${this.result.technicalDebt.totalDebt}</div>
                    <div>Rating: <strong class="${this.getTechnicalDebtClass(this.result.technicalDebt.maintainabilityRating)}">${this.result.technicalDebt.maintainabilityRating}</strong></div>
                </div>
            </div>
        </div>

        <div class="section">
            <h2>🏗️ Project Structure</h2>
            <div class="grid">
                <div class="metric">
                    <h3>Modules</h3>
                    <div class="metric-value">${this.result.projectStructure.modules.length}</div>
                </div>
                <div class="metric">
                    <h3>Components</h3>
                    <div class="metric-value">${this.result.projectStructure.components.length}</div>
                </div>
                <div class="metric">
                    <h3>Services</h3>
                    <div class="metric-value">${this.result.projectStructure.services.length}</div>
                </div>
                <div class="metric">
                    <h3>Controllers</h3>
                    <div class="metric-value">${this.result.projectStructure.controllers.length}</div>
                </div>
            </div>
        </div>

        <div class="section">
            <h2>🔗 Dependencies</h2>
            <div class="grid">
                <div class="metric">
                    <h3>Circular Dependencies</h3>
                    <div class="metric-value ${this.result.dependencies.circularDependencies.length > 0 ? 'score-low' : 'score-high'}">${this.result.dependencies.circularDependencies.length}</div>
                </div>
                <div class="metric">
                    <h3>External Dependencies</h3>
                    <div class="metric-value">${this.result.dependencies.externalDependencies.length}</div>
                </div>
            </div>
            ${this.result.dependencies.circularDependencies.length > 0 ? this.generateCircularDependenciesSection() : ''}
        </div>

        <div class="section">
            <h2>📞 Call Graph</h2>
            <div class="grid">
                <div class="metric">
                    <h3>Total Methods</h3>
                    <div class="metric-value">${this.result.callGraph.nodes.length}</div>
                </div>
                <div class="metric">
                    <h3>Method Calls</h3>
                    <div class="metric-value">${this.result.callGraph.edges.length}</div>
                </div>
                <div class="metric">
                    <h3>Entry Points</h3>
                    <div class="metric-value">${this.result.callGraph.entryPoints.length}</div>
                </div>
                <div class="metric">
                    <h3>Dead Code</h3>
                    <div class="metric-value ${this.result.callGraph.deadCode.length > 0 ? 'score-medium' : 'score-high'}">${this.result.callGraph.deadCode.length}</div>
                </div>
            </div>
        </div>

        ${this.generateViolationsSection()}
        ${this.generateRecommendationsSection()}
        ${this.generateTechnicalDebtSection()}
        ${this.generateComplexitySection()}

    </div>
</body>
</html>`;
        
        return html;
    }

    /**
     * Generate PDF report (placeholder - would need PDF library)
     */
    generatePDFReport(): string {
        // This would require a PDF generation library like PDFKit or Puppeteer
        // For now, return a message indicating PDF generation is not implemented
        return 'PDF generation requires additional dependencies. Please use HTML or JSON format.';
    }

    /**
     * Save report to file
     */
    async saveReport(filePath: string, format: 'json' | 'html' | 'pdf' = 'html'): Promise<void> {
        let content: string;
        
        switch (format) {
            case 'json':
                content = this.generateJSONReport();
                break;
            case 'pdf':
                content = this.generatePDFReport();
                break;
            default:
                content = this.generateHTMLReport();
        }
        
        const dir = path.dirname(filePath);
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
        
        fs.writeFileSync(filePath, content, 'utf-8');
        console.log(`Report saved to: ${filePath}`);
    }

    /**
     * Get CSS class for score
     */
    private getScoreClass(score: number): string {
        if (score >= 80) return 'score-high';
        if (score >= 60) return 'score-medium';
        return 'score-low';
    }

    /**
     * Get CSS class for technical debt rating
     */
    private getTechnicalDebtClass(rating: string): string {
        switch (rating) {
            case 'A': case 'B': return 'score-high';
            case 'C': return 'score-medium';
            case 'D': case 'E': return 'score-low';
            default: return '';
        }
    }

    /**
     * Generate circular dependencies section
     */
    private generateCircularDependenciesSection(): string {
        const circles = this.result.dependencies.circularDependencies
            .map(cd => `
                <div class="violation">
                    <strong>Circular Dependency (${cd.severity}):</strong><br>
                    ${cd.modules.join(' → ')}
                </div>
            `).join('');

        return `
            <h3>⚠️ Circular Dependencies</h3>
            ${circles}
        `;
    }

    /**
     * Generate violations section
     */
    private generateViolationsSection(): string {
        if (this.result.architectureCompliance.violations.length === 0) {
            return '';
        }

        const violations = this.result.architectureCompliance.violations
            .slice(0, 10) // Show top 10
            .map(v => `
                <div class="violation">
                    <strong>${v.rule} (${v.severity}):</strong> ${v.message}<br>
                    <em>File: ${path.basename(v.file)}:${v.line}</em>
                    ${v.suggestion ? `<br><em>Suggestion: ${v.suggestion}</em>` : ''}
                </div>
            `).join('');

        return `
            <div class="section">
                <h2>⚠️ Architecture Violations</h2>
                ${violations}
                ${this.result.architectureCompliance.violations.length > 10 ? 
                    `<p><em>Showing top 10 of ${this.result.architectureCompliance.violations.length} violations.</em></p>` : ''}
            </div>
        `;
    }

    /**
     * Generate recommendations section
     */
    private generateRecommendationsSection(): string {
        if (this.result.recommendations.length === 0) {
            return '';
        }

        const recommendations = this.result.recommendations
            .map(r => `
                <div class="recommendation">
                    <strong>${r.title} (${r.priority} priority, ${r.impact} impact):</strong><br>
                    ${r.description}<br>
                    <em>Effort: ${r.effort}</em>
                </div>
            `).join('');

        return `
            <div class="section">
                <h2>💡 Recommendations</h2>
                ${recommendations}
            </div>
        `;
    }

    /**
     * Generate technical debt section
     */
    private generateTechnicalDebtSection(): string {
        const hotspots = this.result.technicalDebt.hotspots
            .slice(0, 10) // Show top 10 hotspots
            .map(h => `
                <div class="hotspot">
                    <strong>${path.basename(h.file)}</strong> - ${h.debt} (${h.severity})<br>
                    <em>${h.issues} issues</em>
                </div>
            `).join('');

        return `
            <div class="section">
                <h2>💸 Technical Debt Hotspots</h2>
                ${hotspots}
                ${this.result.technicalDebt.hotspots.length > 10 ? 
                    `<p><em>Showing top 10 of ${this.result.technicalDebt.hotspots.length} hotspots.</em></p>` : ''}
            </div>
        `;
    }

    /**
     * Generate complexity section
     */
    private generateComplexitySection(): string {
        const highComplexity = this.result.complexityMetrics.cyclomaticComplexity
            .filter(c => c.exceeded)
            .slice(0, 10)
            .map(c => `
                <div class="hotspot">
                    <strong>${c.name}</strong> - Complexity: ${c.value} (threshold: ${c.threshold})<br>
                    <em>File: ${path.basename(c.file)}</em>
                </div>
            `).join('');

        if (!highComplexity) {
            return '';
        }

        return `
            <div class="section">
                <h2>🧮 High Complexity Methods</h2>
                ${highComplexity}
            </div>
        `;
    }
}
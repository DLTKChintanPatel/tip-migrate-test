/**
 * NC Module Performance Test Runner
 * 
 * This script runs the NC module performance tests and generates
 * before/after comparisons to document the impact of optimizations.
 * 
 * Usage:
 * 1. Run the tests after implementing optimizations
 * 2. Compare to baseline report (if available)
 * 3. Generate a comprehensive performance improvement report
 */

import { runNCPerformanceTests } from './nc-performance-test';
import { PerformanceMonitorService } from '../performance-monitor.service';
import { ChangeDetectionService } from '../change-detection.service';

export class NCPerformanceTestRunner {
    private baselineReport: string = '';
    private optimizedReport: string = '';
    
    constructor(
        private performanceService: PerformanceMonitorService,
        private cdService: ChangeDetectionService
    ) {}
    
    /**
     * Run the performance tests and generate a report
     */
    async runTests(): Promise<string> {
        console.log('Running NC module performance tests...');
        
        try {
            // Run the tests
            this.optimizedReport = await runNCPerformanceTests(
                this.performanceService,
                this.cdService
            );
            
            // If baseline report exists, generate comparison
            if (this.baselineReport) {
                return this.generateComparisonReport();
            }
            
            // Otherwise, return just the optimized report
            return this.optimizedReport;
        } catch (error) {
            console.error('Error running NC performance tests:', error);
            return `Error running tests: ${error}`;
        }
    }
    
    /**
     * Set the baseline report for comparison
     */
    setBaselineReport(report: string): void {
        this.baselineReport = report;
    }
    
    /**
     * Generate a report comparing baseline to optimized performance
     */
    private generateComparisonReport(): string {
        if (!this.baselineReport || !this.optimizedReport) {
            return 'Error: Missing baseline or optimized report data.';
        }
        
        // Parse average metrics from both reports
        const baselineMetrics = this.parseMetricsFromReport(this.baselineReport);
        const optimizedMetrics = this.parseMetricsFromReport(this.optimizedReport);
        
        // Generate comparison report
        let report = `# NC Module Performance Optimization Results\n\n`;
        report += `Date: ${new Date().toISOString()}\n\n`;
        
        // Add summary of improvements
        report += '## Summary of Improvements\n\n';
        
        if (baselineMetrics.avgKeystrokeTime && optimizedMetrics.avgKeystrokeTime) {
            const improvement = baselineMetrics.avgKeystrokeTime - optimizedMetrics.avgKeystrokeTime;
            const percentImprovement = (improvement / baselineMetrics.avgKeystrokeTime) * 100;
            
            report += `### Keystroke Response Time\n\n`;
            report += `- **Before Optimization**: ${baselineMetrics.avgKeystrokeTime.toFixed(2)}ms\n`;
            report += `- **After Optimization**: ${optimizedMetrics.avgKeystrokeTime.toFixed(2)}ms\n`;
            report += `- **Improvement**: ${improvement.toFixed(2)}ms (${percentImprovement.toFixed(2)}%)\n\n`;
        }
        
        if (baselineMetrics.avgRenderTime && optimizedMetrics.avgRenderTime) {
            const improvement = baselineMetrics.avgRenderTime - optimizedMetrics.avgRenderTime;
            const percentImprovement = (improvement / baselineMetrics.avgRenderTime) * 100;
            
            report += `### Component Render Time\n\n`;
            report += `- **Before Optimization**: ${baselineMetrics.avgRenderTime.toFixed(2)}ms\n`;
            report += `- **After Optimization**: ${optimizedMetrics.avgRenderTime.toFixed(2)}ms\n`;
            report += `- **Improvement**: ${improvement.toFixed(2)}ms (${percentImprovement.toFixed(2)}%)\n\n`;
        }
        
        // Add component-by-component comparison
        report += '## Component-by-Component Comparison\n\n';
        
        // Compare component render times
        if (baselineMetrics.componentRenderTimes && optimizedMetrics.componentRenderTimes) {
            report += '### Component Render Time Improvements\n\n';
            report += '| Component | Before (ms) | After (ms) | Improvement (ms) | Improvement (%) |\n';
            report += '|-----------|------------|-----------|-----------------|----------------|\n';
            
            // Create a combined list of all components from both reports
            const allComponents = new Set([
                ...Object.keys(baselineMetrics.componentRenderTimes),
                ...Object.keys(optimizedMetrics.componentRenderTimes)
            ]);
            
            // Calculate improvements for each component
            const improvements: Array<{
                component: string;
                before: number;
                after: number;
                improvement: number;
                percent: number;
            }> = [];
            
            allComponents.forEach(component => {
                const before = baselineMetrics.componentRenderTimes[component] || 0;
                const after = optimizedMetrics.componentRenderTimes[component] || 0;
                
                if (before > 0 && after > 0) {
                    const improvement = before - after;
                    const percent = (improvement / before) * 100;
                    
                    improvements.push({
                        component,
                        before,
                        after,
                        improvement,
                        percent
                    });
                }
            });
            
            // Sort by percent improvement (highest first)
            improvements.sort((a, b) => b.percent - a.percent);
            
            // Add to report
            improvements.forEach(item => {
                report += `| ${item.component} | ${item.before.toFixed(2)} | ${item.after.toFixed(2)} | ${item.improvement.toFixed(2)} | ${item.percent.toFixed(2)}% |\n`;
            });
            
            report += '\n';
        }
        
        // Compare input response times
        if (baselineMetrics.inputResponseTimes && optimizedMetrics.inputResponseTimes) {
            report += '### Input Response Time Improvements\n\n';
            report += '| Input | Before (ms) | After (ms) | Improvement (ms) | Improvement (%) |\n';
            report += '|-------|------------|-----------|-----------------|----------------|\n';
            
            // Create a combined list of all inputs from both reports
            const allInputs = new Set([
                ...Object.keys(baselineMetrics.inputResponseTimes),
                ...Object.keys(optimizedMetrics.inputResponseTimes)
            ]);
            
            // Calculate improvements for each input
            const improvements: Array<{
                input: string;
                before: number;
                after: number;
                improvement: number;
                percent: number;
            }> = [];
            
            allInputs.forEach(input => {
                const before = baselineMetrics.inputResponseTimes[input] || 0;
                const after = optimizedMetrics.inputResponseTimes[input] || 0;
                
                if (before > 0 && after > 0) {
                    const improvement = before - after;
                    const percent = (improvement / before) * 100;
                    
                    improvements.push({
                        input,
                        before,
                        after,
                        improvement,
                        percent
                    });
                }
            });
            
            // Sort by percent improvement (highest first)
            improvements.sort((a, b) => b.percent - a.percent);
            
            // Add to report
            improvements.forEach(item => {
                report += `| ${item.input} | ${item.before.toFixed(2)} | ${item.after.toFixed(2)} | ${item.improvement.toFixed(2)} | ${item.percent.toFixed(2)}% |\n`;
            });
            
            report += '\n';
        }
        
        // Add key optimizations implemented
        report += '## Key Optimizations Implemented\n\n';
        report += '1. **OnPush Change Detection**: Applied OnPush change detection strategy to NC components to reduce change detection cycles\n';
        report += '2. **Input Debouncing**: Added debouncing to input fields to reduce excessive change detection during typing\n';
        report += '3. **Optimized Rich Text Editors**: Implemented optimized configurations for HTML editors\n';
        report += '4. **Subscription Management**: Added proper subscription management with SubSink pattern\n';
        report += '5. **Zone Management**: Optimized when operations run inside vs. outside Angular\'s zone\n';
        report += '6. **Resource Cleanup**: Enhanced resource cleanup to prevent memory leaks\n';
        report += '7. **Timer Management**: Implemented dual cleanup pattern for timers\n';
        report += '8. **Error Handling**: Added comprehensive error handling\n';
        
        // Add conclusion
        report += '## Conclusion\n\n';
        
        // Calculate overall average improvement across all metrics
        const improvements: number[] = [];
        
        if (baselineMetrics.avgKeystrokeTime && optimizedMetrics.avgKeystrokeTime) {
            improvements.push((baselineMetrics.avgKeystrokeTime - optimizedMetrics.avgKeystrokeTime) / baselineMetrics.avgKeystrokeTime * 100);
        }
        
        if (baselineMetrics.avgRenderTime && optimizedMetrics.avgRenderTime) {
            improvements.push((baselineMetrics.avgRenderTime - optimizedMetrics.avgRenderTime) / baselineMetrics.avgRenderTime * 100);
        }
        
        if (improvements.length > 0) {
            const avgImprovement = improvements.reduce((sum, val) => sum + val, 0) / improvements.length;
            
            report += `The performance optimizations implemented in the NC module have resulted in an average improvement of ${avgImprovement.toFixed(2)}% across all measured metrics. `;
            
            if (avgImprovement > 30) {
                report += 'This significant improvement demonstrates the effectiveness of the optimization strategies applied, particularly the implementation of OnPush change detection and input debouncing. ';
            } else if (avgImprovement > 10) {
                report += 'This notable improvement shows that the optimization strategies are effective, though there may be opportunities for further enhancement. ';
            } else {
                report += 'While this improvement is modest, it represents a step in the right direction. Further optimization opportunities should be explored. ';
            }
            
            report += 'These optimizations will improve user experience, particularly when working with complex forms and rich text editors in the NC module.\n\n';
        } else {
            report += 'Performance metrics comparison was not able to calculate average improvement percentage due to missing data. Further testing is recommended.\n\n';
        }
        
        // Add next steps
        report += '## Next Steps\n\n';
        report += '1. Apply similar optimization patterns to other modules (DM, CA, etc.)\n';
        report += '2. Monitor production performance to verify improvements in real-world scenarios\n';
        report += '3. Address any remaining performance issues identified in the optimization targets sections\n';
        
        return report;
    }
    
    /**
     * Parse metrics from a performance report markdown string
     */
    private parseMetricsFromReport(reportText: string): {
        avgKeystrokeTime?: number;
        avgRenderTime?: number;
        componentRenderTimes: Record<string, number>;
        inputResponseTimes: Record<string, number>;
    } {
        const result = {
            componentRenderTimes: {} as Record<string, number>,
            inputResponseTimes: {} as Record<string, number>,
            avgKeystrokeTime: 0,
            avgRenderTime: 0
        };
        
        // Extract average keystroke response time
        const keystrokeMatch = reportText.match(/Average keystroke response time: (\d+\.\d+)ms/);
        if (keystrokeMatch && keystrokeMatch[1]) {
            result.avgKeystrokeTime = parseFloat(keystrokeMatch[1]);
        }
        
        // Extract average component render time
        const renderMatch = reportText.match(/Average component render time: (\d+\.\d+)ms/);
        if (renderMatch && renderMatch[1]) {
            result.avgRenderTime = parseFloat(renderMatch[1]);
        }
        
        // Extract component render times
        const componentSection = reportText.match(/### Component Render Times\n\n\| Component \| Render Time \(ms\) \|\n\|\-+\|\-+\|\n([\s\S]*?)(\n\n|\n$)/);
        if (componentSection && componentSection[1]) {
            const rows = componentSection[1].trim().split('\n');
            rows.forEach(row => {
                const match = row.match(/\| (.*?) \| (\d+\.\d+) \|/);
                if (match && match[1] && match[2]) {
                    result.componentRenderTimes[match[1]] = parseFloat(match[2]);
                }
            });
        }
        
        // Extract input response times
        const inputSection = reportText.match(/### Keystroke Response Times\n\n\| Component:Input \| Response Time \(ms\) \|\n\|\-+\|\-+\|\n([\s\S]*?)(\n\n|\n$)/);
        if (inputSection && inputSection[1]) {
            const rows = inputSection[1].trim().split('\n');
            rows.forEach(row => {
                const match = row.match(/\| (.*?) \| (\d+\.\d+) \|/);
                if (match && match[1] && match[2]) {
                    result.inputResponseTimes[match[1]] = parseFloat(match[2]);
                }
            });
        }
        
        return result;
    }
}
/**
 * NC Module Performance Test Script
 * 
 * This script runs performance tests on the Nonconformance (NC) module
 * to measure the impact of performance optimizations.
 * 
 * Run this script before and after optimizations to compare results.
 */

import { PerformanceMonitorService } from '../performance-monitor.service';
import { ChangeDetectionService } from '../change-detection.service';

/**
 * Main test driver function
 * @param performanceService Reference to PerformanceMonitorService
 * @param cdService Reference to ChangeDetectionService
 */
export function runNCPerformanceTests(
    performanceService: PerformanceMonitorService,
    cdService: ChangeDetectionService
): Promise<string> {
    return new Promise<string>((resolve, reject) => {
        try {
            console.log('Starting NC module performance tests...');
            
            // Clear previous metrics
            performanceService.clearMetrics();
            
            // Define areas to test
            const components = [
                // Main container
                { id: 'nonconformance-main', name: 'NonconformanceComponent' },
                
                // View components
                { id: 'nc-discrepancy', name: 'NcDiscrepancyComponent' },
                { id: 'nc-disposition', name: 'NcDispositionComponent' },
                { id: 'nc-cause-corrective-action', name: 'NcCauseCorrectiveActionComponent' },
                { id: 'nc-approvals', name: 'NcApprovalsComponent' },
                { id: 'nc-closure', name: 'NcClosureComponent' },
                
                // Rich text editors
                { id: 'standard-disp-comments', name: 'StandardDispCommentsEditor' },
                { id: 'cause-comments', name: 'CauseCommentsEditor' },
                { id: 'ca-comments', name: 'CACommentsEditor' },
                
                // Grids
                { id: 'nc-list-grid', name: 'NcListGrid' }
            ];
            
            const inputs = [
                // Common NC inputs
                { id: 'nc-description', component: 'NcDiscrepancyComponent' },
                { id: 'nc-actions', component: 'NcCauseCorrectiveActionComponent' },
                { id: 'nc-comments', component: 'NcDiscrepancyComponent' },
                { id: 'nc-disposition-comments', component: 'NcDispositionComponent' },
                
                // Rich text editors
                { id: 'standard-disp-comments', component: 'StandardDispCommentsEditor' },
                { id: 'cause-comments', component: 'CauseCommentsEditor' },
                { id: 'ca-comments', component: 'CACommentsEditor' },
            ];
            
            // Track test progress
            let testsCompleted = 0;
            const totalTests = components.length + inputs.length;
            
            // Run tests outside of Angular change detection
            cdService.runOutsideAngular(() => {
                // Test component render times
                components.forEach(component => {
                    measureComponent(component.id, component.name, performanceService);
                    testsCompleted++;
                    updateProgress(testsCompleted, totalTests);
                });
                
                // Test input response times
                inputs.forEach(input => {
                    measureInput(input.id, input.component, performanceService);
                    testsCompleted++;
                    updateProgress(testsCompleted, totalTests);
                });
                
                // Wait for all measurements to complete and generate report
                setTimeout(() => {
                    const report = generatePerformanceReport(performanceService);
                    console.log('NC module performance tests completed.');
                    resolve(report);
                }, 1000);
            });
        } catch (error) {
            reject(`Error running NC performance tests: ${error}`);
        }
    });
}

/**
 * Measure component render time
 */
function measureComponent(
    elementId: string,
    componentName: string,
    performanceService: PerformanceMonitorService
): void {
    // Find component in DOM
    const component = document.getElementById(elementId) || 
                     document.querySelector(`[data-componentid="${elementId}"]`);
    
    if (!component) {
        console.warn(`Component not found in DOM: ${elementId}`);
        // Record a negative render time to indicate component wasn't found
        performanceService.recordComponentRender(componentName, -1);
        return;
    }
    
    // Measure force re-render time
    const startTime = performanceService.startMeasurement();
    
    // Force re-render by toggling a class
    component.classList.add('performance-measuring');
    
    // Wait for render to complete
    requestAnimationFrame(() => {
        component.classList.remove('performance-measuring');
        
        requestAnimationFrame(() => {
            const renderTime = performanceService.endMeasurement(startTime);
            performanceService.recordComponentRender(componentName, renderTime);
        });
    });
}

/**
 * Measure input response time
 */
function measureInput(
    inputId: string,
    componentName: string,
    performanceService: PerformanceMonitorService
): void {
    // Find input in DOM
    const input = document.getElementById(inputId) ||
                 document.querySelector(`[data-inputid="${inputId}"]`);
    
    if (!input) {
        console.warn(`Input not found in DOM: ${inputId}`);
        // Record a negative response time to indicate input wasn't found
        performanceService.recordKeystrokeResponse(componentName, inputId, -1);
        return;
    }
    
    // Run 5 input tests
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const startTime = performanceService.startMeasurement();
            
            // Programmatically update the field value
            if (input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement) {
                const currentValue = input.value || '';
                input.value = currentValue + 'a';
                
                // Create and dispatch an input event
                const event = new Event('input', { bubbles: true });
                input.dispatchEvent(event);
            }
            
            // For rich text editors, need to handle differently
            if (input.classList.contains('dx-htmleditor') || 
                input.classList.contains('ql-editor')) {
                // Handle DevExtreme editor - just add text to content div
                const editorContent = input.querySelector('.ql-editor');
                if (editorContent) {
                    const currentHtml = editorContent.innerHTML;
                    editorContent.innerHTML = currentHtml + '<span>a</span>';
                    
                    // Create and dispatch an input event
                    const event = new Event('input', { bubbles: true });
                    editorContent.dispatchEvent(event);
                }
            }
            
            // Measure response time in the next animation frame
            requestAnimationFrame(() => {
                const responseTime = performanceService.endMeasurement(startTime);
                performanceService.recordKeystrokeResponse(componentName, inputId, responseTime);
            });
        }, i * 200); // Stagger tests
    }
}

/**
 * Update progress in the console
 */
function updateProgress(completed: number, total: number): void {
    const percent = Math.round((completed / total) * 100);
    console.log(`Progress: ${percent}% (${completed}/${total})`);
}

/**
 * Generate performance report
 */
function generatePerformanceReport(performanceService: PerformanceMonitorService): string {
    // Collect metrics
    const keystrokeMetrics = (performanceService as any).keystrokeMetrics.getValue();
    const renderMetrics = (performanceService as any).componentRenderMetrics.getValue();
    
    // Generate a markdown report
    let report = `# NC Module Performance Report\n\n`;
    report += `Date: ${new Date().toISOString()}\n\n`;
    
    // Add summary section
    report += '## Summary\n\n';
    
    // Calculate overall averages for keystroke response
    if (keystrokeMetrics.length > 0) {
        // Remove negative values (component not found)
        const validMetrics = keystrokeMetrics.filter((m: any) => m.responseTime >= 0);
        
        if (validMetrics.length > 0) {
            // Calculate average
            const sum = validMetrics.reduce((acc: number, m: any) => acc + m.responseTime, 0);
            const avg = sum / validMetrics.length;
            report += `Average keystroke response time: ${avg.toFixed(2)}ms\n\n`;
            
            // Calculate by component
            const byComponent: Record<string, { sum: number, count: number }> = {};
            validMetrics.forEach((metric: any) => {
                if (!byComponent[metric.componentName]) {
                    byComponent[metric.componentName] = { sum: 0, count: 0 };
                }
                byComponent[metric.componentName].sum += metric.responseTime;
                byComponent[metric.componentName].count++;
            });
            
            report += '### Keystroke Response by Component\n\n';
            report += '| Component | Average Time (ms) |\n';
            report += '|-----------|------------------|\n';
            
            Object.entries(byComponent).forEach(([component, data]) => {
                const componentAvg = data.sum / data.count;
                report += `| ${component} | ${componentAvg.toFixed(2)} |\n`;
            });
            
            report += '\n';
        }
    }
    
    // Calculate overall averages for render time
    if (renderMetrics.length > 0) {
        // Remove negative values (component not found)
        const validMetrics = renderMetrics.filter((m: any) => m.renderTime >= 0);
        
        if (validMetrics.length > 0) {
            // Calculate average
            const sum = validMetrics.reduce((acc: number, m: any) => acc + m.renderTime, 0);
            const avg = sum / validMetrics.length;
            report += `Average component render time: ${avg.toFixed(2)}ms\n\n`;
            
            // Calculate by component
            const byComponent: Record<string, { sum: number, count: number }> = {};
            validMetrics.forEach((metric: any) => {
                if (!byComponent[metric.componentName]) {
                    byComponent[metric.componentName] = { sum: 0, count: 0 };
                }
                byComponent[metric.componentName].sum += metric.renderTime;
                byComponent[metric.componentName].count++;
            });
            
            report += '### Render Time by Component\n\n';
            report += '| Component | Average Time (ms) |\n';
            report += '|-----------|------------------|\n';
            
            Object.entries(byComponent).forEach(([component, data]) => {
                const componentAvg = data.sum / data.count;
                report += `| ${component} | ${componentAvg.toFixed(2)} |\n`;
            });
            
            report += '\n';
        }
    }
    
    // Add detailed sections
    report += '## Detailed Results\n\n';
    
    // Keystroke metrics detail
    if (keystrokeMetrics.length > 0) {
        report += '### Keystroke Response Times\n\n';
        report += '| Component:Input | Response Time (ms) |\n';
        report += '|----------------|--------------------|\n';
        
        // Group by input and calculate average
        const byInput: Record<string, { sum: number, count: number }> = {};
        keystrokeMetrics.forEach((metric: any) => {
            if (metric.responseTime < 0) return; // Skip not found
            
            const key = `${metric.componentName}:${metric.inputId}`;
            if (!byInput[key]) {
                byInput[key] = { sum: 0, count: 0 };
            }
            byInput[key].sum += metric.responseTime;
            byInput[key].count++;
        });
        
        // Sort by response time (slowest first)
        const sortedInputs = Object.entries(byInput)
            .map(([name, data]) => ({
                name,
                value: data.sum / data.count
            }))
            .sort((a, b) => b.value - a.value);
        
        sortedInputs.forEach(item => {
            report += `| ${item.name} | ${item.value.toFixed(2)} |\n`;
        });
        
        report += '\n';
    }
    
    // Render metrics detail
    if (renderMetrics.length > 0) {
        report += '### Component Render Times\n\n';
        report += '| Component | Render Time (ms) |\n';
        report += '|-----------|------------------|\n';
        
        // Group by component and calculate average
        const byComponent: Record<string, { sum: number, count: number }> = {};
        renderMetrics.forEach((metric: any) => {
            if (metric.renderTime < 0) return; // Skip not found
            
            if (!byComponent[metric.componentName]) {
                byComponent[metric.componentName] = { sum: 0, count: 0 };
            }
            byComponent[metric.componentName].sum += metric.renderTime;
            byComponent[metric.componentName].count++;
        });
        
        // Sort by render time (slowest first)
        const sortedComponents = Object.entries(byComponent)
            .map(([name, data]) => ({
                name,
                value: data.sum / data.count
            }))
            .sort((a, b) => b.value - a.value);
        
        sortedComponents.forEach(item => {
            report += `| ${item.name} | ${item.value.toFixed(2)} |\n`;
        });
        
        report += '\n';
    }
    
    // Add optimization targets section
    report += '## Optimization Targets\n\n';
    
    // Find the slowest inputs and components
    const allItems: { name: string; value: number; type: 'input' | 'component' }[] = [];
    
    // Add inputs
    Object.entries(keystrokeMetrics.reduce((acc: any, metric: any) => {
        if (metric.responseTime < 0) return acc; // Skip not found
        
        const key = `${metric.componentName}:${metric.inputId}`;
        if (!acc[key]) {
            acc[key] = { sum: 0, count: 0 };
        }
        acc[key].sum += metric.responseTime;
        acc[key].count++;
        return acc;
    }, {})).forEach(([name, data]: [string, any]) => {
        allItems.push({
            name: `Input: ${name}`,
            value: data.sum / data.count,
            type: 'input'
        });
    });
    
    // Add components
    Object.entries(renderMetrics.reduce((acc: any, metric: any) => {
        if (metric.renderTime < 0) return acc; // Skip not found
        
        if (!acc[metric.componentName]) {
            acc[metric.componentName] = { sum: 0, count: 0 };
        }
        acc[metric.componentName].sum += metric.renderTime;
        acc[metric.componentName].count++;
        return acc;
    }, {})).forEach(([name, data]: [string, any]) => {
        allItems.push({
            name: `Component: ${name}`,
            value: data.sum / data.count,
            type: 'component'
        });
    });
    
    // Sort by time (slowest first) and take top 5
    const slowestItems = allItems
        .sort((a, b) => b.value - a.value)
        .slice(0, 5);
    
    if (slowestItems.length > 0) {
        report += 'Based on these results, the following items should be prioritized for optimization:\n\n';
        
        slowestItems.forEach((item, index) => {
            // Add severity classification
            let severity = '';
            if (item.value > 150) {
                severity = '(Critical)';
            } else if (item.value > 100) {
                severity = '(High)';
            } else if (item.value > 50) {
                severity = '(Medium)';
            } else {
                severity = '(Low)';
            }
            
            report += `${index + 1}. ${item.name} - ${item.value.toFixed(2)}ms ${severity}\n`;
        });
    }
    
    return report;
}
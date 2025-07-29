import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, OnDestroy, Renderer2 } from '@angular/core';
import { PerformanceMonitorService } from '../performance-monitor.service';
import { PerformanceConfigService } from '../environment';
import { ChangeDetectionService } from '../change-detection.service';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';

/**
 * Resource cleanup interface for consistent tracking
 */
interface ResourceCleanup {
  onDestroy: () => void;
}

@Component({
  selector: 'performance-baseline',
  templateUrl: './performance-baseline.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PerformanceBaselineComponent implements OnInit, OnDestroy {
  testResults: { name: string, value: number }[] = [];
  runningTest = false;
  selectedModule = 'NC';
  availableModules = [
    { value: 'NC', text: 'Nonconformance' },
    { value: 'DM', text: 'Document Management' },
    { value: 'CA', text: 'Corrective Action' },
    { value: 'IP', text: 'Inspection Process' },
    { value: 'SFE', text: 'Shop Floor Execution' },
    { value: 'AM', text: 'Audit Management' }
  ];
  
  testMode = 'keystroke';
  availableTestModes = [
    { value: 'keystroke', text: 'Keystroke Response' },
    { value: 'render', text: 'Component Render Time' },
    { value: 'all', text: 'Full Suite' }
  ];
  
  reportText = '';
  
  // Flag to track component destruction state
  private isComponentDestroyed = false;
  
  // Simplified resource tracking - single arrays for each type
  private activeObservers: MutationObserver[] = [];
  private activeTimeouts: number[] = [];
  private activeAnimationFrames: number[] = [];
  private activeDownloads: { url: string; element: HTMLElement | null }[] = [];

  constructor(
    private performanceService: PerformanceMonitorService,
    private cdr: ChangeDetectorRef,
    private cdService: ChangeDetectionService,
    private sanitizer: DomSanitizer,
    private configService: PerformanceConfigService,
    private renderer: Renderer2
  ) { }

  ngOnInit(): void {
    // Clear any previous metrics when component initializes
    this.performanceService.clearMetrics();
  }

  runBaselineTests(): void {
    this.cdService.optimizedOperation(this.cdr, () => {
      this.runningTest = true;
      this.testResults = [];
      
      // Select which test to run based on testMode
      switch(this.testMode) {
        case 'keystroke':
          this.runKeystrokeTests();
          break;
        case 'render':
          this.runRenderTests();
          break;
        case 'all':
          this.runAllTests();
          break;
      }
    });
  }
  
  /**
   * Helper method to safely set a timeout with tracking for cleanup
   */
  private safeSetTimeout(callback: () => void, delay: number): number {
    const timeoutId = window.setTimeout(() => {
      // Remove from tracking when executed
      const index = this.activeTimeouts.indexOf(timeoutId);
      if (index !== -1) {
        this.activeTimeouts.splice(index, 1);
      }
      
      // Execute callback if component not destroyed
      if (!this.isComponentDestroyed) {
        callback();
      }
    }, delay);
    
    // Track timeout for potential cancellation
    this.activeTimeouts.push(timeoutId);
    
    return timeoutId;
  }
  
  // Track pending state updates for batching
  private pendingStateUpdates: Map<string, any> = new Map();
  private stateUpdateTimeoutId: number | null = null;
  
  /**
   * Update component state with batching to reduce change detection cycles
   * @param key State property name 
   * @param value New value
   */
  private updateState(key: string, value: any): void {
    if (this.isComponentDestroyed) return;
    
    // Store the update
    this.pendingStateUpdates.set(key, value);
    
    // Schedule state update if not already pending
    if (!this.stateUpdateTimeoutId) {
      this.stateUpdateTimeoutId = window.setTimeout(() => {
        this.applyPendingStateUpdates();
      }, 10);
      
      // Track for cleanup
      this.activeTimeouts.push(this.stateUpdateTimeoutId);
    }
  }
  
  /**
   * Apply all pending state updates in a single change detection cycle
   */
  private applyPendingStateUpdates(): void {
    if (this.isComponentDestroyed) return;
    
    // Clear timeout ID
    this.stateUpdateTimeoutId = null;
    
    // Skip if no updates
    if (this.pendingStateUpdates.size === 0) return;
    
    // Apply all pending updates
    this.pendingStateUpdates.forEach((value, key) => {
      // Update class property
      (this as any)[key] = value;
    });
    
    // Clear pending updates
    this.pendingStateUpdates.clear();
    
    // Trigger a single change detection cycle
    this.scheduleDetectChanges();
  }
  
  /**
   * Schedule a change detection cycle
   */
  private scheduleDetectChanges(): void {
    // Skip if component is destroyed
    if (this.isComponentDestroyed) {
      return;
    }
    
    // Use a simple debounce pattern with animation frame for better performance
    const animFrameId = requestAnimationFrame(() => {
      if (!this.isComponentDestroyed) {
        this.cdr.detectChanges();
      }
      
      // Clean up frame tracking
      const frameIndex = this.activeAnimationFrames.indexOf(animFrameId);
      if (frameIndex !== -1) {
        this.activeAnimationFrames.splice(frameIndex, 1);
      }
    });
    
    // Track animation frame for cleanup
    this.activeAnimationFrames.push(animFrameId);
  }
  
  private runKeystrokeTests(): void {
    if (this.configService.getCurrentConfig().enableConsoleLogging) {
      console.log(`Running keystroke tests for ${this.selectedModule} module`);
    }
    
    // Run tests outside Angular's change detection
    this.cdService.runOutsideAngular(() => {
      // Use timeout to spread out the tests
      this.safeSetTimeout(() => {
        // Different test scenarios based on module
        switch(this.selectedModule) {
          case 'NC':
            this.simulateInputInField('nc-description', 10);
            this.simulateInputInField('nc-actions', 10);
            this.simulateInputInField('nc-comments', 10);
            break;
          case 'DM':
            this.simulateInputInField('dm-title', 10);
            this.simulateInputInField('dm-description', 10);
            this.simulateInputInField('dm-comments', 10);
            break;
          case 'CA':
            this.simulateInputInField('ca-description', 10);
            this.simulateInputInField('ca-actions', 10);
            this.simulateInputInField('ca-comments', 10);
            break;
          case 'IP':
            this.simulateInputInField('ip-measurements', 10);
            this.simulateInputInField('ip-notes', 10);
            break;
          case 'SFE':
            this.simulateInputInField('sfe-notes', 10);
            this.simulateInputInField('sfe-comments', 10);
            break;
          case 'AM':
            this.simulateInputInField('am-findings', 10);
            this.simulateInputInField('am-comments', 10);
            break;
        }
        
        // Give time for all simulations to complete
        this.safeSetTimeout(() => {
          this.collectTestResults();
          
          // Update UI state when tests complete
          this.runningTest = false;
          this.scheduleDetectChanges();
        }, 2000);
      }, 500);
    });
  }
  
  private runRenderTests(): void {
    if (this.configService.getCurrentConfig().enableConsoleLogging) {
      console.log(`Running render tests for ${this.selectedModule} module`);
    }
    
    // Run test operations outside Angular's change detection
    this.cdService.runOutsideAngular(() => {
      // Use setTimeout to spread out the tests
      this.safeSetTimeout(() => {
        // Different test scenarios based on module
        switch(this.selectedModule) {
          case 'NC':
            this.measureComponentRender('nc-main-component');
            this.measureComponentRender('nc-grid-component');
            this.measureComponentRender('nc-details-component');
            break;
          case 'DM':
            this.measureComponentRender('dm-main-component');
            this.measureComponentRender('dm-viewer-component');
            this.measureComponentRender('dm-details-component');
            break;
          case 'CA':
            this.measureComponentRender('ca-main-component');
            this.measureComponentRender('ca-grid-component');
            this.measureComponentRender('ca-details-component');
            break;
          case 'IP':
            this.measureComponentRender('ip-main-component');
            this.measureComponentRender('ip-measurements-component');
            break;
          case 'SFE':
            this.measureComponentRender('sfe-main-component');
            this.measureComponentRender('sfe-operations-component');
            break;
          case 'AM':
            this.measureComponentRender('am-main-component');
            this.measureComponentRender('am-checklist-component');
            break;
        }
        
        // Give time for all measurements to complete
        this.safeSetTimeout(() => {
          this.collectTestResults();
          
          // Update UI state when tests complete
          this.runningTest = false;
          this.scheduleDetectChanges();
        }, 2000);
      }, 500);
    });
  }
  
  /**
   * Create a promise that resolves after the specified delay
   * With proper cleanup if component is destroyed
   */
  private delay(ms: number): Promise<void> {
    return new Promise<void>(resolve => {
      if (this.isComponentDestroyed) {
        resolve();
        return;
      }
      
      const timeoutId = this.safeSetTimeout(() => {
        resolve();
      }, ms);
      
      // Track timeout ID for cleanup if component destroyed during delay
      this.activeTimeouts.push(timeoutId);
    });
  }
  
  /**
   * Run all tests sequentially
   */
  private runAllTests(): void {
    if (this.configService.getCurrentConfig().enableConsoleLogging) {
      console.log(`Running all tests for ${this.selectedModule} module`);
    }
    
    // Run test operations outside Angular's change detection
    this.cdService.runOutsideAngular(() => {
      try {
        if (this.isComponentDestroyed) return;
        
        // Run keystroke tests
        this.runKeystrokeTestsAsync().then(() => {
          // Wait between test types
          if (!this.isComponentDestroyed) {
            this.delay(1000).then(() => {
              // Run render tests
              if (!this.isComponentDestroyed) {
                this.runRenderTestsAsync().then(() => {
                  // Collect results
                  if (!this.isComponentDestroyed) {
                    this.collectTestResults();
                  }
                  
                  // Update UI state
                  if (!this.isComponentDestroyed) {
                    this.runningTest = false;
                    this.scheduleDetectChanges();
                  }
                });
              }
            });
          }
        });
      } catch (err) {
        // Handle errors to prevent unhandled promise rejections
        if (this.configService.getCurrentConfig().enableConsoleLogging) {
          console.error('Error running tests:', err);
        }
        
        // Reset state and notify UI
        if (!this.isComponentDestroyed) {
          this.runningTest = false;
          this.scheduleDetectChanges();
        }
      }
    });
  }
  
  /**
   * Run keystroke tests wrapped in a promise
   */
  private async runKeystrokeTestsAsync(): Promise<void> {
    return new Promise<void>(resolve => {
      if (this.isComponentDestroyed) {
        resolve();
        return;
      }
      
      // Use setTimeout to spread out the tests
      this.safeSetTimeout(() => {
        // Run the same tests as runKeystrokeTests
        switch(this.selectedModule) {
          case 'NC':
            this.simulateInputInField('nc-description', 10);
            this.simulateInputInField('nc-actions', 10);
            this.simulateInputInField('nc-comments', 10);
            break;
          case 'DM':
            this.simulateInputInField('dm-title', 10);
            this.simulateInputInField('dm-description', 10);
            this.simulateInputInField('dm-comments', 10);
            break;
          case 'CA':
            this.simulateInputInField('ca-description', 10);
            this.simulateInputInField('ca-actions', 10);
            this.simulateInputInField('ca-comments', 10);
            break;
          case 'IP':
            this.simulateInputInField('ip-measurements', 10);
            this.simulateInputInField('ip-notes', 10);
            break;
          case 'SFE':
            this.simulateInputInField('sfe-notes', 10);
            this.simulateInputInField('sfe-comments', 10);
            break;
          case 'AM':
            this.simulateInputInField('am-findings', 10);
            this.simulateInputInField('am-comments', 10);
            break;
        }
        
        // Give time for tests to complete
        this.safeSetTimeout(() => {
          resolve();
        }, 1000);
      }, 500);
    });
  }
  
  /**
   * Run render tests wrapped in a promise
   */
  private async runRenderTestsAsync(): Promise<void> {
    return new Promise<void>(resolve => {
      if (this.isComponentDestroyed) {
        resolve();
        return;
      }
      
      // Use setTimeout to spread out the tests
      this.safeSetTimeout(() => {
        // Run the same tests as runRenderTests
        switch(this.selectedModule) {
          case 'NC':
            this.measureComponentRender('nc-main-component');
            this.measureComponentRender('nc-grid-component');
            this.measureComponentRender('nc-details-component');
            break;
          case 'DM':
            this.measureComponentRender('dm-main-component');
            this.measureComponentRender('dm-viewer-component');
            this.measureComponentRender('dm-details-component');
            break;
          case 'CA':
            this.measureComponentRender('ca-main-component');
            this.measureComponentRender('ca-grid-component');
            this.measureComponentRender('ca-details-component');
            break;
          case 'IP':
            this.measureComponentRender('ip-main-component');
            this.measureComponentRender('ip-measurements-component');
            break;
          case 'SFE':
            this.measureComponentRender('sfe-main-component');
            this.measureComponentRender('sfe-operations-component');
            break;
          case 'AM':
            this.measureComponentRender('am-main-component');
            this.measureComponentRender('am-checklist-component');
            break;
        }
        
        // Give time for tests to complete
        this.safeSetTimeout(() => {
          resolve();
        }, 1000);
      }, 500);
    });
  }
  
  /**
   * Simulate input in a field, recording the response times
   */
  private simulateInputInField(fieldId: string, iterations: number): void {
    // Check if using real measurements or simulated data
    if (!this.configService.getCurrentConfig().useSimulatedData) {
      // Find actual DOM element for real measurements
      const field = document.getElementById(fieldId) as HTMLInputElement | HTMLTextAreaElement;
      if (field) {
        this.measureRealInput(field, fieldId, iterations);
        return;
      }
    }
    
    if (this.configService.getCurrentConfig().enableConsoleLogging) {
      console.log(`Simulating input in ${fieldId} for ${iterations} iterations`);
    }
    
    // Create synthetic test data
    for (let i = 0; i < iterations; i++) {
      // Simulate different response times based on field type
      let responseTime: number;
      
      if (fieldId.includes('description') || fieldId.includes('comments')) {
        // Rich text fields typically have slower response times
        responseTime = Math.floor(Math.random() * 100) + 100; // 100-200ms
      } else {
        // Standard input fields
        responseTime = Math.floor(Math.random() * 50) + 50; // 50-100ms
      }
      
      // Record the simulated metric
      this.performanceService.recordKeystrokeResponse(
        this.selectedModule,
        fieldId,
        responseTime
      );
    }
  }
  
  /**
   * Measure actual input response time using real DOM elements
   */
  private measureRealInput(field: HTMLInputElement | HTMLTextAreaElement, fieldId: string, iterations: number): void {
    let measurementCount = 0;
    
    const measureInputResponse = () => {
      if (this.isComponentDestroyed || measurementCount >= iterations) {
        return;
      }
      
      const startTime = performance.now();
      
      // Programmatically update the field value
      const currentValue = field.value || '';
      field.value = currentValue + 'a';
      
      // Create and dispatch an input event
      const event = new Event('input', { bubbles: true });
      field.dispatchEvent(event);
      
      // Measure response time in the next animation frame
      const animFrameId = requestAnimationFrame(() => {
        if (this.isComponentDestroyed) return;
        
        const responseTime = performance.now() - startTime;
        
        // Record the actual metric
        this.performanceService.recordKeystrokeResponse(
          this.selectedModule,
          fieldId,
          responseTime
        );
        
        measurementCount++;
        
        // Clean up frame tracking
        const frameIndex = this.activeAnimationFrames.indexOf(animFrameId);
        if (frameIndex !== -1) {
          this.activeAnimationFrames.splice(frameIndex, 1);
        }
        
        // Schedule next measurement
        if (measurementCount < iterations && !this.isComponentDestroyed) {
          this.safeSetTimeout(measureInputResponse, 100);
        }
      });
      
      // Track animation frame for cleanup
      this.activeAnimationFrames.push(animFrameId);
    };
    
    // Start measurements
    measureInputResponse();
  }
  
  /**
   * Simulate component render measurements
   */
  private measureComponentRender(componentId: string): void {
    // Check if using real measurements or simulated data
    if (!this.configService.getCurrentConfig().useSimulatedData) {
      // Find actual component in DOM for real measurements
      const component = document.getElementById(componentId) || 
                        document.querySelector(`[data-componentid="${componentId}"]`);
      if (component) {
        this.measureRealComponentRender(component, componentId);
        return;
      }
    }
    
    if (this.configService.getCurrentConfig().enableConsoleLogging) {
      console.log(`Simulating render time for ${componentId}`);
    }
    
    // Create synthetic test data based on component type
    let renderTime: number;
    
    if (componentId.includes('grid')) {
      // Grids typically have slower render times
      renderTime = Math.floor(Math.random() * 200) + 300; // 300-500ms
    } else if (componentId.includes('viewer')) {
      // Document viewers are heavy
      renderTime = Math.floor(Math.random() * 300) + 400; // 400-700ms
    } else if (componentId.includes('main')) {
      // Main components with many children
      renderTime = Math.floor(Math.random() * 150) + 200; // 200-350ms
    } else {
      // Standard components
      renderTime = Math.floor(Math.random() * 100) + 100; // 100-200ms
    }
    
    // Record the simulated metric
    this.performanceService.recordComponentRender(
      componentId,
      renderTime
    );
  }
  
  private readonly resourceCleanupObj = {
    // Just a type declaration
  } as const;
  
  /**
   * Register a resource cleanup handler
   */
  private registerResourceCleanupHandler(cleanup: ResourceCleanup): void {
    // Call onDestroy immediately if component is already destroyed
    if (this.isComponentDestroyed) {
      try {
        cleanup.onDestroy();
      } catch (err) {
        // Ignore errors during cleanup
      }
    }
  }
  
  /**
   * Measure actual component render time using real components
   * Uses renderer for safe DOM manipulation
   */
  private measureRealComponentRender(component: Element, componentId: string): void {
    if (this.isComponentDestroyed) return;
    
    // Measure render time using MutationObserver
    const startTime = performance.now();
    
    // Create a MutationObserver to detect DOM changes
    const observer = new MutationObserver(() => {
      if (this.isComponentDestroyed) {
        observer.disconnect();
        return;
      }
      
      // Disconnect observer once changes are detected
      observer.disconnect();
      
      // Remove from active observers list
      const index = this.activeObservers.indexOf(observer);
      if (index !== -1) {
        this.activeObservers.splice(index, 1);
      }
      
      // Track animation frame ID
      const renderAnimFrameId = requestAnimationFrame(() => {
        if (this.isComponentDestroyed) return;
        
        const renderTime = performance.now() - startTime;
        
        // Update state using batched updates
        this.updateState('lastRenderTime', renderTime);
        
        // Record the measurement
        this.performanceService.recordComponentRender(
          componentId,
          renderTime
        );
        
        // Clean up frame tracking
        const frameIndex = this.activeAnimationFrames.indexOf(renderAnimFrameId);
        if (frameIndex !== -1) {
          this.activeAnimationFrames.splice(frameIndex, 1);
        }
      });
      
      // Track animation frame for cleanup
      this.activeAnimationFrames.push(renderAnimFrameId);
    });
    
    // Track observer for cleanup
    this.activeObservers.push(observer);
    
    // Start observing with comprehensive configuration
    observer.observe(component, {
      childList: true,
      subtree: true,
      attributes: true,
      characterData: true
    });
    
    // Trigger a render by changing a data attribute
    component.setAttribute('data-timestamp', Date.now().toString());
    
    // Safety timeout to disconnect observer if no mutations occur
    const timeoutId = this.safeSetTimeout(() => {
      // Skip if component was destroyed
      if (this.isComponentDestroyed) return;
      
      // Clean up observer if it hasn't already been disconnected
      if (this.activeObservers.includes(observer)) {
        observer.disconnect();
        const index = this.activeObservers.indexOf(observer);
        if (index !== -1) {
          this.activeObservers.splice(index, 1);
        }
      }
      
      // Record a timeout metric to indicate measurement issue
      this.performanceService.recordComponentRender(
        componentId,
        -1 // Use negative value to indicate timeout
      );
    }, 5000);
  }
  
  /**
   * Collect test results and update the UI
   */
  private collectTestResults(): void {
    // Run this expensive operation outside Angular's change detection
    this.cdService.runOutsideAngular(() => {
      // Start with a fresh array
      const newResults: {name: string, value: number}[] = [];
      
      // Process keystroke metrics
      if (this.testMode === 'keystroke' || this.testMode === 'all') {
        // Subscribe to get the metrics
        let keystrokeMetrics: any[] = [];
        this.performanceService.getKeystrokeResponseMetrics().subscribe(metrics => {
          keystrokeMetrics = metrics;
        });
        
        // Group by component/input
        const metricsByInput: Record<string, {times: number[], count: number}> = {};
        
        // Collect all values
        keystrokeMetrics.forEach(metric => {
          const key = `${metric.componentName}:${metric.inputId}`;
          if (!metricsByInput[key]) {
            metricsByInput[key] = {times: [], count: 0};
          }
          metricsByInput[key].times.push(metric.responseTime);
          metricsByInput[key].count++;
        });
        
        // Calculate averages
        for (const [key, data] of Object.entries(metricsByInput)) {
          // Calculate average
          const sum = data.times.reduce((acc, time) => acc + time, 0);
          const avg = data.count > 0 ? sum / data.count : 0;
          
          newResults.push({
            name: `Keystroke: ${key}`,
            value: parseFloat(avg.toFixed(2))
          });
        }
      }
      
      // Process render metrics
      if (this.testMode === 'render' || this.testMode === 'all') {
        // Subscribe to get the metrics
        let renderMetrics: any[] = [];
        this.performanceService.getComponentRenderMetrics().subscribe(metrics => {
          renderMetrics = metrics;
        });
        
        // Group by component
        const metricsByComponent: Record<string, {times: number[], count: number}> = {};
        
        // Collect all values
        renderMetrics.forEach(metric => {
          if (!metricsByComponent[metric.componentName]) {
            metricsByComponent[metric.componentName] = {times: [], count: 0};
          }
          metricsByComponent[metric.componentName].times.push(metric.renderTime);
          metricsByComponent[metric.componentName].count++;
        });
        
        // Calculate averages
        for (const [component, data] of Object.entries(metricsByComponent)) {
          // Calculate average
          const sum = data.times.reduce((acc, time) => acc + time, 0);
          const avg = data.count > 0 ? sum / data.count : 0;
          
          newResults.push({
            name: `Render: ${component}`,
            value: parseFloat(avg.toFixed(2))
          });
        }
      }
      
      // Sort by response time (slowest first)
      newResults.sort((a, b) => b.value - a.value);
      
      // Generate report
      const newReportText = this.generateReport(newResults);
      
      // Update properties and trigger change detection
      this.cdService.runInsideAngular(() => {
        this.testResults = newResults;
        this.reportText = newReportText;
        this.scheduleDetectChanges();
      }, false);
    });
  }
  
  /**
   * Generate performance report from test results
   */
  private generateReport(results?: {name: string, value: number}[]): string {
    // Use provided results or instance results
    const testResults = results || this.testResults;
    
    // Generate a markdown report of the test results
    let report = `# Performance Baseline Report - ${this.selectedModule} Module\n\n`;
    report += `Test mode: ${this.getTestModeText()}\n`;
    report += `Date: ${new Date().toISOString()}\n\n`;
    
    if (testResults.length === 0) {
      report += 'No test results available.\n';
      return report;
    }
    
    // Add summary section
    report += '## Summary\n\n';
    
    // Calculate overall averages
    const keystrokeTests = testResults.filter(r => r.name.startsWith('Keystroke'));
    const renderTests = testResults.filter(r => r.name.startsWith('Render'));
    
    if (keystrokeTests.length > 0) {
      // Calculate average
      const sum = keystrokeTests.reduce((acc, test) => acc + test.value, 0);
      const keystrokeAvg = sum / keystrokeTests.length;
      report += `Average keystroke response time: ${keystrokeAvg.toFixed(2)}ms\n\n`;
    }
    
    if (renderTests.length > 0) {
      // Calculate average
      const sum = renderTests.reduce((acc, test) => acc + test.value, 0);
      const renderAvg = sum / renderTests.length;
      report += `Average component render time: ${renderAvg.toFixed(2)}ms\n\n`;
    }
    
    // Add detailed results section
    report += '## Detailed Results\n\n';
    
    if (keystrokeTests.length > 0) {
      report += '### Keystroke Response Times\n\n';
      report += '| Component:Input | Response Time (ms) |\n';
      report += '|----------------|--------------------|\n';
      
      keystrokeTests.forEach(test => {
        const name = test.name.replace('Keystroke: ', '');
        report += `| ${name} | ${test.value} |\n`;
      });
      
      report += '\n';
    }
    
    if (renderTests.length > 0) {
      report += '### Component Render Times\n\n';
      report += '| Component | Render Time (ms) |\n';
      report += '|-----------|------------------|\n';
      
      renderTests.forEach(test => {
        const name = test.name.replace('Render: ', '');
        report += `| ${name} | ${test.value} |\n`;
      });
      
      report += '\n';
    }
    
    // Add optimization targets section
    report += '## Optimization Targets\n\n';
    
    // Find the slowest components/inputs (up to 3)
    const count = Math.min(testResults.length, 3);
    const slowestItems = testResults.slice(0, count);
    
    report += 'Based on these results, the following items should be prioritized for optimization:\n\n';
    
    slowestItems.forEach((item, index) => {
      report += `${index + 1}. ${item.name} (${item.value}ms)\n`;
    });
    
    return report;
  }
  
  getModuleText(): string {
    const module = this.availableModules.find(m => m.value === this.selectedModule);
    return module ? module.text : this.selectedModule;
  }
  
  getTestModeText(): string {
    const mode = this.availableTestModes.find(m => m.value === this.testMode);
    return mode ? mode.text : this.testMode;
  }
  
  /**
   * Creates and downloads a report file
   */
  saveReport(): void {
    if (this.isComponentDestroyed) return;
    
    // Create a blob with the report text
    const blob = new Blob([this.reportText], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    
    // Create link element and trigger download with renderer
    const a = this.renderer.createElement('a');
    this.renderer.setAttribute(a, 'href', url);
    this.renderer.setAttribute(a, 'download', 
      `${this.selectedModule}-performance-baseline-${new Date().toISOString().slice(0, 10)}.md`);
    this.renderer.setStyle(a, 'display', 'none');
    this.renderer.appendChild(document.body, a);
    
    // Track for cleanup
    this.activeDownloads.push({ url, element: a });
    
    // Trigger download safely
    const clickEvent = new MouseEvent('click');
    a.dispatchEvent(clickEvent);
    
    // Clean up after a short delay
    this.safeSetTimeout(() => {
      try {
        if (document.body.contains(a)) {
          this.renderer.removeChild(document.body, a);
        }
        URL.revokeObjectURL(url);
        
        // Remove from tracking with batched updates
        const index = this.activeDownloads.findIndex(d => d.url === url);
        if (index !== -1) {
          this.activeDownloads.splice(index, 1);
        }
      } catch (err) {
        // Ensure any cleanup errors are caught
        if (this.configService.getCurrentConfig().enableConsoleLogging) {
          console.error('Error during download cleanup:', err);
        }
      }
    }, 1000);
  }
  
  ngOnDestroy(): void {
    // Set destruction flag to prevent further operations
    this.isComponentDestroyed = true;
    
    // Clean up observers
    this.activeObservers.forEach(observer => {
      try { observer.disconnect(); } catch (err) { /* ignore */ }
    });
    this.activeObservers = [];
    
    // Clean up timeouts
    this.activeTimeouts.forEach(id => {
      try { clearTimeout(id); } catch (err) { /* ignore */ }
    });
    this.activeTimeouts = [];
    
    // Clean up animation frames
    this.activeAnimationFrames.forEach(id => {
      try { cancelAnimationFrame(id); } catch (err) { /* ignore */ }
    });
    this.activeAnimationFrames = [];
    
    // Clean up downloads
    this.activeDownloads.forEach(download => {
      try {
        URL.revokeObjectURL(download.url);
        if (download.element && document.body.contains(download.element)) {
          document.body.removeChild(download.element);
        }
      } catch (err) { /* ignore */ }
    });
    this.activeDownloads = [];
  }
}
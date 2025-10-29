/**
 * Performance Monitoring Utilities
 *
 * Provides comprehensive performance monitoring capabilities for dashboard components
 * including timing measurements, memory tracking, and performance metrics collection.
 *
 * @module PerformanceMonitor
 */

export interface PerformanceMetric {
    name: string;
    startTime: number;
    endTime?: number;
    duration?: number;
    metadata?: Record<string, any>;
}

export interface MemorySnapshot {
    timestamp: number;
    usedJSHeapSize: number;
    totalJSHeapSize: number;
    jsHeapSizeLimit: number;
}

export interface ChartRenderMetrics {
    chartId: string | number;
    dataFetchTime?: number;
    transformTime?: number;
    renderTime?: number;
    totalTime?: number;
    dataPointCount?: number;
    chartType?: string;
}

/**
 * Performance Monitor for tracking timing and memory metrics
 */
export class PerformanceMonitor {
    private static metrics: Map<string, PerformanceMetric> = new Map();
    private static memorySnapshots: MemorySnapshot[] = [];
    private static chartMetrics: Map<string | number, ChartRenderMetrics> = new Map();
    private static enabled: boolean = true;
    private static maxMetricsSize: number = 100;
    private static maxSnapshotsSize: number = 50;

    /**
     * Enable or disable performance monitoring
     */
    static setEnabled(enabled: boolean): void {
        this.enabled = enabled;
    }

    /**
     * Start a performance measurement
     */
    static startMeasure(name: string, metadata?: Record<string, any>): void {
        if (!this.enabled) return;

        const metric: PerformanceMetric = {
            name,
            startTime: performance.now(),
            metadata
        };

        this.metrics.set(name, metric);

        // Mark in Performance API for Chrome DevTools
        if (performance.mark) {
            performance.mark(`${name}-start`);
        }
    }

    /**
     * End a performance measurement and return the duration
     */
    static endMeasure(name: string): number | undefined {
        if (!this.enabled) return undefined;

        const metric = this.metrics.get(name);
        if (!metric) {
            console.warn(`Performance metric "${name}" not found. Did you call startMeasure()?`);
            return undefined;
        }

        metric.endTime = performance.now();
        metric.duration = metric.endTime - metric.startTime;

        // Measure in Performance API for Chrome DevTools
        if (performance.mark && performance.measure) {
            performance.mark(`${name}-end`);
            try {
                performance.measure(name, `${name}-start`, `${name}-end`);
            } catch (e) {
                // Silently fail if marks don't exist
            }
        }

        // Clean up old metrics if we exceed max size
        if (this.metrics.size > this.maxMetricsSize) {
            const firstKey = this.metrics.keys().next().value;
            this.metrics.delete(firstKey);
        }

        console.log(`[Performance] ${name}: ${metric.duration.toFixed(2)}ms`, metric.metadata);

        return metric.duration;
    }

    /**
     * Measure chart rendering performance
     */
    static startChartMeasure(chartId: string | number, chartType?: string): void {
        if (!this.enabled) return;

        const metrics: ChartRenderMetrics = {
            chartId,
            chartType
        };

        this.chartMetrics.set(chartId, metrics);
        this.startMeasure(`chart-${chartId}-total`);
    }

    /**
     * Record data fetch time for a chart
     */
    static recordChartDataFetch(chartId: string | number, duration: number): void {
        if (!this.enabled) return;

        const metrics = this.chartMetrics.get(chartId);
        if (metrics) {
            metrics.dataFetchTime = duration;
        }
    }

    /**
     * Record data transformation time for a chart
     */
    static recordChartTransform(chartId: string | number, duration: number, dataPointCount?: number): void {
        if (!this.enabled) return;

        const metrics = this.chartMetrics.get(chartId);
        if (metrics) {
            metrics.transformTime = duration;
            metrics.dataPointCount = dataPointCount;
        }
    }

    /**
     * End chart rendering measurement
     */
    static endChartMeasure(chartId: string | number): ChartRenderMetrics | undefined {
        if (!this.enabled) return undefined;

        const totalDuration = this.endMeasure(`chart-${chartId}-total`);
        const metrics = this.chartMetrics.get(chartId);

        if (metrics && totalDuration !== undefined) {
            metrics.totalTime = totalDuration;
            metrics.renderTime = totalDuration - (metrics.dataFetchTime || 0) - (metrics.transformTime || 0);

            // Warn if rendering is slow (>1 second requirement)
            if (metrics.totalTime > 1000) {
                console.warn(
                    `[Performance Warning] Chart ${chartId} rendering exceeded 1 second: ${metrics.totalTime.toFixed(2)}ms`,
                    metrics
                );
            }

            // Log detailed metrics
            console.log(`[Chart Performance] ${chartId}:`, {
                total: `${metrics.totalTime.toFixed(2)}ms`,
                dataFetch: metrics.dataFetchTime ? `${metrics.dataFetchTime.toFixed(2)}ms` : 'N/A',
                transform: metrics.transformTime ? `${metrics.transformTime.toFixed(2)}ms` : 'N/A',
                render: metrics.renderTime ? `${metrics.renderTime.toFixed(2)}ms` : 'N/A',
                dataPoints: metrics.dataPointCount || 'N/A',
                type: metrics.chartType || 'unknown'
            });
        }

        return metrics;
    }

    /**
     * Take a memory snapshot
     */
    static captureMemorySnapshot(): MemorySnapshot | undefined {
        if (!this.enabled) return undefined;

        // Check if memory API is available
        if ((performance as any).memory) {
            const memory = (performance as any).memory;
            const snapshot: MemorySnapshot = {
                timestamp: Date.now(),
                usedJSHeapSize: memory.usedJSHeapSize,
                totalJSHeapSize: memory.totalJSHeapSize,
                jsHeapSizeLimit: memory.jsHeapSizeLimit
            };

            this.memorySnapshots.push(snapshot);

            // Clean up old snapshots
            if (this.memorySnapshots.length > this.maxSnapshotsSize) {
                this.memorySnapshots.shift();
            }

            return snapshot;
        }

        return undefined;
    }

    /**
     * Detect potential memory leaks by comparing snapshots
     */
    static detectMemoryLeak(): { isLeaking: boolean; growth: number; details: string } {
        if (this.memorySnapshots.length < 2) {
            return {
                isLeaking: false,
                growth: 0,
                details: 'Insufficient snapshots for leak detection (need at least 2)'
            };
        }

        const firstSnapshot = this.memorySnapshots[0];
        const lastSnapshot = this.memorySnapshots[this.memorySnapshots.length - 1];

        const growth = lastSnapshot.usedJSHeapSize - firstSnapshot.usedJSHeapSize;
        const growthPercentage = (growth / firstSnapshot.usedJSHeapSize) * 100;

        // Consider it a leak if memory grew by more than 30% across snapshots
        const isLeaking = growthPercentage > 30;

        return {
            isLeaking,
            growth: growthPercentage,
            details: isLeaking
                ? `Potential memory leak detected: ${growthPercentage.toFixed(2)}% growth (${(growth / 1024 / 1024).toFixed(2)} MB)`
                : `Memory usage stable: ${growthPercentage.toFixed(2)}% growth`
        };
    }

    /**
     * Get all collected metrics
     */
    static getMetrics(): PerformanceMetric[] {
        return Array.from(this.metrics.values());
    }

    /**
     * Get all chart metrics
     */
    static getChartMetrics(): ChartRenderMetrics[] {
        return Array.from(this.chartMetrics.values());
    }

    /**
     * Get memory snapshots
     */
    static getMemorySnapshots(): MemorySnapshot[] {
        return [...this.memorySnapshots];
    }

    /**
     * Clear all metrics and snapshots
     */
    static clear(): void {
        this.metrics.clear();
        this.chartMetrics.clear();
        this.memorySnapshots = [];

        // Clear Performance API marks and measures
        if (performance.clearMarks && performance.clearMeasures) {
            performance.clearMarks();
            performance.clearMeasures();
        }
    }

    /**
     * Generate a performance report
     */
    static generateReport(): string {
        const metrics = this.getMetrics();
        const chartMetrics = this.getChartMetrics();
        const memoryStatus = this.detectMemoryLeak();

        let report = '=== PERFORMANCE REPORT ===\n\n';

        // General metrics
        report += '--- General Metrics ---\n';
        metrics.forEach(metric => {
            if (metric.duration !== undefined) {
                report += `${metric.name}: ${metric.duration.toFixed(2)}ms\n`;
            }
        });

        // Chart metrics
        report += '\n--- Chart Rendering Metrics ---\n';
        chartMetrics.forEach(metric => {
            report += `Chart ${metric.chartId} (${metric.chartType || 'unknown'}):\n`;
            report += `  Total: ${metric.totalTime?.toFixed(2) || 'N/A'}ms\n`;
            report += `  Data Fetch: ${metric.dataFetchTime?.toFixed(2) || 'N/A'}ms\n`;
            report += `  Transform: ${metric.transformTime?.toFixed(2) || 'N/A'}ms\n`;
            report += `  Render: ${metric.renderTime?.toFixed(2) || 'N/A'}ms\n`;
            report += `  Data Points: ${metric.dataPointCount || 'N/A'}\n`;

            // Performance status
            if (metric.totalTime) {
                const status = metric.totalTime < 1000 ? 'PASS' : 'FAIL';
                report += `  Status: ${status} (target: <1000ms)\n`;
            }
            report += '\n';
        });

        // Memory status
        report += '--- Memory Status ---\n';
        report += `${memoryStatus.details}\n`;
        report += `Snapshots collected: ${this.memorySnapshots.length}\n`;

        if (this.memorySnapshots.length > 0) {
            const latestSnapshot = this.memorySnapshots[this.memorySnapshots.length - 1];
            report += `Current heap usage: ${(latestSnapshot.usedJSHeapSize / 1024 / 1024).toFixed(2)} MB\n`;
            report += `Total heap size: ${(latestSnapshot.totalJSHeapSize / 1024 / 1024).toFixed(2)} MB\n`;
            report += `Heap limit: ${(latestSnapshot.jsHeapSizeLimit / 1024 / 1024).toFixed(2)} MB\n`;
        }

        return report;
    }

    /**
     * Log the performance report to console
     */
    static logReport(): void {
        console.log(this.generateReport());
    }

    /**
     * Check if current frame rate is meeting 60fps target
     */
    static checkFrameRate(callback: (fps: number, isAcceptable: boolean) => void): void {
        if (!this.enabled) return;

        let lastTime = performance.now();
        let frames = 0;
        let totalTime = 0;

        const measureFPS = () => {
            const currentTime = performance.now();
            const delta = currentTime - lastTime;
            lastTime = currentTime;
            frames++;
            totalTime += delta;

            // Calculate average FPS after 60 frames
            if (frames >= 60) {
                const fps = (frames / totalTime) * 1000;
                const isAcceptable = fps >= 55; // Allow small variance from 60fps
                callback(fps, isAcceptable);
                frames = 0;
                totalTime = 0;
            } else {
                requestAnimationFrame(measureFPS);
            }
        };

        requestAnimationFrame(measureFPS);
    }
}

/**
 * Debounce decorator for methods
 */
export function Debounce(delay: number = 300) {
    let timeoutId: any;

    return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value;

        descriptor.value = function (...args: any[]) {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => {
                originalMethod.apply(this, args);
            }, delay);
        };

        return descriptor;
    };
}

/**
 * Throttle decorator for methods
 */
export function Throttle(delay: number = 300) {
    let lastRun = 0;

    return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value;

        descriptor.value = function (...args: any[]) {
            const now = Date.now();
            if (now - lastRun >= delay) {
                lastRun = now;
                originalMethod.apply(this, args);
            }
        };

        return descriptor;
    };
}

/**
 * Measure decorator for methods - automatically measures execution time
 */
export function Measure(metricName?: string) {
    return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value;
        const name = metricName || `${target.constructor.name}.${propertyKey}`;

        descriptor.value = function (...args: any[]) {
            PerformanceMonitor.startMeasure(name);
            const result = originalMethod.apply(this, args);

            // Handle promises
            if (result && typeof result.then === 'function') {
                return result.then((res: any) => {
                    PerformanceMonitor.endMeasure(name);
                    return res;
                }).catch((err: any) => {
                    PerformanceMonitor.endMeasure(name);
                    throw err;
                });
            }

            PerformanceMonitor.endMeasure(name);
            return result;
        };

        return descriptor;
    };
}

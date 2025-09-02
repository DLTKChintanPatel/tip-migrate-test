/**
 * Call Graph Analyzer for TIP Static Analysis Engine
 * 
 * Generates call graphs showing method/function relationships:
 * - Method call mapping
 * - Entry point identification
 * - Dead code detection
 * - Call frequency analysis
 * - Cross-language call detection
 */

import { CallGraphAnalyzerConfig } from '../core/AnalysisConfig';
import { 
    ProjectStructure, 
    ModuleInfo,
    ComponentInfo,
    ServiceInfo,
    ControllerInfo,
    MethodInfo,
    CallGraph,
    CallGraphNode,
    CallGraphEdge
} from '../core/StaticAnalysisEngine';

export interface CallGraphAnalysisResult {
    callGraph: CallGraph;
    metrics: CallGraphMetrics;
    hotspots: CallHotspot[];
    recommendations: CallGraphRecommendation[];
}

export interface CallGraphMetrics {
    totalNodes: number;
    totalEdges: number;
    entryPoints: number;
    deadCodeMethods: number;
    maxCallDepth: number;
    averageMethodCalls: number;
    cyclomaticComplexitySum: number;
}

export interface CallHotspot {
    methodName: string;
    module: string;
    callCount: number;
    calledByCount: number;
    complexity: number;
    type: 'high-fan-in' | 'high-fan-out' | 'high-complexity';
}

export interface CallGraphRecommendation {
    type: 'refactor' | 'performance' | 'maintainability';
    severity: 'high' | 'medium' | 'low';
    description: string;
    affectedMethods: string[];
    suggestion: string;
}

/**
 * Call Graph Analyzer implementation
 */
export class CallGraphAnalyzer {
    private config: CallGraphAnalyzerConfig;

    constructor(config: CallGraphAnalyzerConfig) {
        this.config = config;
    }

    /**
     * Generate call graph for the project
     */
    async generateCallGraph(projectStructure: ProjectStructure): Promise<CallGraph> {
        console.log('Generating call graph...');

        const nodes: CallGraphNode[] = [];
        const edges: CallGraphEdge[] = [];
        const methodMap = new Map<string, CallGraphNode>();

        // Create nodes for all methods
        this.createCallGraphNodes(projectStructure, nodes, methodMap);

        // Create edges based on method calls
        this.createCallGraphEdges(projectStructure, nodes, edges, methodMap);

        // Identify entry points
        const entryPoints = this.identifyEntryPoints(nodes, edges);

        // Identify dead code
        const deadCode = this.identifyDeadCode(nodes, edges);

        return {
            nodes,
            edges,
            entryPoints,
            deadCode
        };
    }

    /**
     * Perform comprehensive call graph analysis
     */
    async performComprehensiveAnalysis(projectStructure: ProjectStructure): Promise<CallGraphAnalysisResult> {
        const callGraph = await this.generateCallGraph(projectStructure);
        const metrics = this.calculateCallGraphMetrics(callGraph);
        const hotspots = this.identifyCallHotspots(callGraph);
        const recommendations = this.generateRecommendations(callGraph, hotspots, metrics);

        return {
            callGraph,
            metrics,
            hotspots,
            recommendations
        };
    }

    /**
     * Create call graph nodes for all methods
     */
    private createCallGraphNodes(
        projectStructure: ProjectStructure,
        nodes: CallGraphNode[],
        methodMap: Map<string, CallGraphNode>
    ): void {
        // Process components
        for (const component of projectStructure.components) {
            this.processComponentMethods(component, nodes, methodMap);
        }

        // Process services
        for (const service of projectStructure.services) {
            this.processServiceMethods(service, nodes, methodMap);
        }

        // Process controllers
        for (const controller of projectStructure.controllers) {
            this.processControllerMethods(controller, nodes, methodMap);
        }
    }

    /**
     * Process component methods
     */
    private processComponentMethods(
        component: ComponentInfo,
        nodes: CallGraphNode[],
        methodMap: Map<string, CallGraphNode>
    ): void {
        for (const method of component.methods) {
            const nodeId = `${component.name}.${method.name}`;
            const node: CallGraphNode = {
                id: nodeId,
                name: method.name,
                type: 'method',
                module: component.name,
                complexity: method.complexity,
                calls: 0, // Will be calculated later
                calledBy: 0 // Will be calculated later
            };

            nodes.push(node);
            methodMap.set(nodeId, node);
        }
    }

    /**
     * Process service methods
     */
    private processServiceMethods(
        service: ServiceInfo,
        nodes: CallGraphNode[],
        methodMap: Map<string, CallGraphNode>
    ): void {
        for (const method of service.methods) {
            const nodeId = `${service.name}.${method.name}`;
            const node: CallGraphNode = {
                id: nodeId,
                name: method.name,
                type: 'method',
                module: service.name,
                complexity: method.complexity,
                calls: 0,
                calledBy: 0
            };

            nodes.push(node);
            methodMap.set(nodeId, node);
        }
    }

    /**
     * Process controller methods
     */
    private processControllerMethods(
        controller: ControllerInfo,
        nodes: CallGraphNode[],
        methodMap: Map<string, CallGraphNode>
    ): void {
        for (const method of controller.methods) {
            const nodeId = `${controller.name}.${method.name}`;
            const node: CallGraphNode = {
                id: nodeId,
                name: method.name,
                type: 'method',
                module: controller.name,
                complexity: method.complexity,
                calls: 0,
                calledBy: 0
            };

            nodes.push(node);
            methodMap.set(nodeId, node);
        }
    }

    /**
     * Create call graph edges based on method calls
     */
    private createCallGraphEdges(
        projectStructure: ProjectStructure,
        nodes: CallGraphNode[],
        edges: CallGraphEdge[],
        methodMap: Map<string, CallGraphNode>
    ): void {
        // Process components
        for (const component of projectStructure.components) {
            this.processComponentCalls(component, edges, methodMap);
        }

        // Process services
        for (const service of projectStructure.services) {
            this.processServiceCalls(service, edges, methodMap);
        }

        // Process controllers
        for (const controller of projectStructure.controllers) {
            this.processControllerCalls(controller, edges, methodMap);
        }

        // Update node call counts
        this.updateNodeCallCounts(nodes, edges);
    }

    /**
     * Process component method calls
     */
    private processComponentCalls(
        component: ComponentInfo,
        edges: CallGraphEdge[],
        methodMap: Map<string, CallGraphNode>
    ): void {
        for (const method of component.methods) {
            const sourceId = `${component.name}.${method.name}`;
            
            for (const call of method.calls) {
                const targetId = this.resolveMethodCall(call, component.name, methodMap);
                if (targetId && methodMap.has(targetId)) {
                    const frequency = this.calculateCallFrequency(call, method);
                    const edge: CallGraphEdge = {
                        source: sourceId,
                        target: targetId,
                        frequency,
                        context: 'method-call'
                    };
                    
                    edges.push(edge);
                }
            }
        }
    }

    /**
     * Process service method calls
     */
    private processServiceCalls(
        service: ServiceInfo,
        edges: CallGraphEdge[],
        methodMap: Map<string, CallGraphNode>
    ): void {
        for (const method of service.methods) {
            const sourceId = `${service.name}.${method.name}`;
            
            for (const call of method.calls) {
                const targetId = this.resolveMethodCall(call, service.name, methodMap);
                if (targetId && methodMap.has(targetId)) {
                    const frequency = this.calculateCallFrequency(call, method);
                    const edge: CallGraphEdge = {
                        source: sourceId,
                        target: targetId,
                        frequency,
                        context: 'service-call'
                    };
                    
                    edges.push(edge);
                }
            }
        }
    }

    /**
     * Process controller method calls
     */
    private processControllerCalls(
        controller: ControllerInfo,
        edges: CallGraphEdge[],
        methodMap: Map<string, CallGraphNode>
    ): void {
        for (const method of controller.methods) {
            const sourceId = `${controller.name}.${method.name}`;
            
            for (const call of method.calls) {
                const targetId = this.resolveMethodCall(call, controller.name, methodMap);
                if (targetId && methodMap.has(targetId)) {
                    const frequency = this.calculateCallFrequency(call, method);
                    const edge: CallGraphEdge = {
                        source: sourceId,
                        target: targetId,
                        frequency,
                        context: 'controller-call'
                    };
                    
                    edges.push(edge);
                }
            }
        }
    }

    /**
     * Resolve method call to target node ID
     */
    private resolveMethodCall(call: string, sourceModule: string, methodMap: Map<string, CallGraphNode>): string | null {
        // Direct method call (e.g., "service.method")
        if (call.includes('.')) {
            const [object, method] = call.split('.');
            
            // Try exact match first
            const exactMatch = `${object}.${method}`;
            if (methodMap.has(exactMatch)) {
                return exactMatch;
            }
            
            // Try to find by method name in different modules
            for (const [nodeId, node] of methodMap) {
                if (node.name === method && nodeId.includes(object)) {
                    return nodeId;
                }
            }
        } else {
            // Simple method call, look in same module first
            const sameModuleCall = `${sourceModule}.${call}`;
            if (methodMap.has(sameModuleCall)) {
                return sameModuleCall;
            }
            
            // Look in other modules
            for (const [nodeId, node] of methodMap) {
                if (node.name === call) {
                    return nodeId;
                }
            }
        }
        
        return null;
    }

    /**
     * Calculate call frequency (simplified heuristic)
     */
    private calculateCallFrequency(call: string, method: MethodInfo): number {
        // Count occurrences of the call in the method
        // This is a simplified approach - in reality would need AST analysis
        return method.calls.filter(c => c === call).length;
    }

    /**
     * Update node call counts based on edges
     */
    private updateNodeCallCounts(nodes: CallGraphNode[], edges: CallGraphEdge[]): void {
        // Reset counts
        for (const node of nodes) {
            node.calls = 0;
            node.calledBy = 0;
        }
        
        // Count calls and called-by relationships
        for (const edge of edges) {
            const sourceNode = nodes.find(n => n.id === edge.source);
            const targetNode = nodes.find(n => n.id === edge.target);
            
            if (sourceNode) {
                sourceNode.calls += edge.frequency;
            }
            
            if (targetNode) {
                targetNode.calledBy += edge.frequency;
            }
        }
    }

    /**
     * Identify entry points (methods not called by others)
     */
    private identifyEntryPoints(nodes: CallGraphNode[], edges: CallGraphEdge[]): string[] {
        const calledMethods = new Set(edges.map(edge => edge.target));
        const entryPoints: string[] = [];
        
        for (const node of nodes) {
            if (!calledMethods.has(node.id)) {
                // Additional heuristics for entry points
                if (this.isLikelyEntryPoint(node)) {
                    entryPoints.push(node.id);
                }
            }
        }
        
        return entryPoints;
    }

    /**
     * Check if node is likely an entry point
     */
    private isLikelyEntryPoint(node: CallGraphNode): boolean {
        const entryPointPatterns = [
            'main', 'init', 'start', 'run', 'execute',
            'ngOnInit', 'ngAfterViewInit', 'constructor',
            'doGet', 'doPost', 'doPut', 'doDelete',
            'handle', 'process', 'onClick', 'onSubmit'
        ];
        
        return entryPointPatterns.some(pattern => 
            node.name.toLowerCase().includes(pattern.toLowerCase())
        );
    }

    /**
     * Identify dead code (methods never called)
     */
    private identifyDeadCode(nodes: CallGraphNode[], edges: CallGraphEdge[]): string[] {
        const calledMethods = new Set(edges.map(edge => edge.target));
        const deadCode: string[] = [];
        
        for (const node of nodes) {
            if (!calledMethods.has(node.id) && !this.isLikelyEntryPoint(node)) {
                // Additional checks to avoid false positives
                if (!this.isExcludedFromDeadCodeDetection(node)) {
                    deadCode.push(node.id);
                }
            }
        }
        
        return deadCode;
    }

    /**
     * Check if method should be excluded from dead code detection
     */
    private isExcludedFromDeadCodeDetection(node: CallGraphNode): boolean {
        const excludePatterns = [
            'test', 'spec', 'mock', 'stub',
            'getter', 'setter', 'toString',
            'equals', 'hashCode', 'clone'
        ];
        
        return excludePatterns.some(pattern => 
            node.name.toLowerCase().includes(pattern)
        ) || node.type === 'constructor';
    }

    /**
     * Calculate call graph metrics
     */
    private calculateCallGraphMetrics(callGraph: CallGraph): CallGraphMetrics {
        const totalNodes = callGraph.nodes.length;
        const totalEdges = callGraph.edges.length;
        const entryPoints = callGraph.entryPoints.length;
        const deadCodeMethods = callGraph.deadCode.length;
        
        // Calculate max call depth using DFS
        const maxDepth = this.calculateMaxCallDepth(callGraph);
        
        // Calculate average method calls
        const totalCalls = callGraph.nodes.reduce((sum, node) => sum + node.calls, 0);
        const averageMethodCalls = totalNodes > 0 ? totalCalls / totalNodes : 0;
        
        // Sum up cyclomatic complexity
        const cyclomaticComplexitySum = callGraph.nodes.reduce((sum, node) => sum + node.complexity, 0);
        
        return {
            totalNodes,
            totalEdges,
            entryPoints,
            deadCodeMethods,
            maxCallDepth: maxDepth,
            averageMethodCalls,
            cyclomaticComplexitySum
        };
    }

    /**
     * Calculate maximum call depth using DFS
     */
    private calculateMaxCallDepth(callGraph: CallGraph): number {
        let maxDepth = 0;
        
        for (const entryPoint of callGraph.entryPoints) {
            const depth = this.dfsMaxDepth(entryPoint, callGraph, new Set(), 0);
            maxDepth = Math.max(maxDepth, depth);
        }
        
        return maxDepth;
    }

    /**
     * DFS to calculate max depth from entry point
     */
    private dfsMaxDepth(
        nodeId: string,
        callGraph: CallGraph,
        visited: Set<string>,
        currentDepth: number
    ): number {
        if (visited.has(nodeId)) {
            return currentDepth; // Avoid infinite loops
        }
        
        visited.add(nodeId);
        let maxDepth = currentDepth;
        
        // Find all edges from this node
        const outgoingEdges = callGraph.edges.filter(edge => edge.source === nodeId);
        
        for (const edge of outgoingEdges) {
            const depth = this.dfsMaxDepth(edge.target, callGraph, new Set(visited), currentDepth + 1);
            maxDepth = Math.max(maxDepth, depth);
        }
        
        return maxDepth;
    }

    /**
     * Identify call hotspots
     */
    private identifyCallHotspots(callGraph: CallGraph): CallHotspot[] {
        const hotspots: CallHotspot[] = [];
        
        for (const node of callGraph.nodes) {
            // High fan-in (called by many methods)
            if (node.calledBy > 10) {
                hotspots.push({
                    methodName: node.name,
                    module: node.module,
                    callCount: node.calls,
                    calledByCount: node.calledBy,
                    complexity: node.complexity,
                    type: 'high-fan-in'
                });
            }
            
            // High fan-out (calls many methods)
            if (node.calls > 15) {
                hotspots.push({
                    methodName: node.name,
                    module: node.module,
                    callCount: node.calls,
                    calledByCount: node.calledBy,
                    complexity: node.complexity,
                    type: 'high-fan-out'
                });
            }
            
            // High complexity
            if (node.complexity > 20) {
                hotspots.push({
                    methodName: node.name,
                    module: node.module,
                    callCount: node.calls,
                    calledByCount: node.calledBy,
                    complexity: node.complexity,
                    type: 'high-complexity'
                });
            }
        }
        
        return hotspots;
    }

    /**
     * Generate recommendations based on call graph analysis
     */
    private generateRecommendations(
        callGraph: CallGraph,
        hotspots: CallHotspot[],
        metrics: CallGraphMetrics
    ): CallGraphRecommendation[] {
        const recommendations: CallGraphRecommendation[] = [];
        
        // Dead code recommendations
        if (callGraph.deadCode.length > 5) {
            recommendations.push({
                type: 'maintainability',
                severity: 'medium',
                description: `${callGraph.deadCode.length} methods appear to be dead code`,
                affectedMethods: callGraph.deadCode,
                suggestion: 'Review and remove unused methods to improve maintainability'
            });
        }
        
        // High complexity recommendations
        const highComplexityHotspots = hotspots.filter(h => h.type === 'high-complexity');
        if (highComplexityHotspots.length > 0) {
            recommendations.push({
                type: 'refactor',
                severity: 'high',
                description: `${highComplexityHotspots.length} methods have high complexity`,
                affectedMethods: highComplexityHotspots.map(h => `${h.module}.${h.methodName}`),
                suggestion: 'Refactor complex methods by extracting smaller methods or using design patterns'
            });
        }
        
        // High fan-out recommendations
        const highFanOutHotspots = hotspots.filter(h => h.type === 'high-fan-out');
        if (highFanOutHotspots.length > 0) {
            recommendations.push({
                type: 'refactor',
                severity: 'medium',
                description: `${highFanOutHotspots.length} methods have high fan-out`,
                affectedMethods: highFanOutHotspots.map(h => `${h.module}.${h.methodName}`),
                suggestion: 'Consider extracting common functionality or using facade pattern'
            });
        }
        
        // Performance recommendations for high fan-in methods
        const highFanInHotspots = hotspots.filter(h => h.type === 'high-fan-in');
        if (highFanInHotspots.length > 0) {
            recommendations.push({
                type: 'performance',
                severity: 'low',
                description: `${highFanInHotspots.length} methods are called very frequently`,
                affectedMethods: highFanInHotspots.map(h => `${h.module}.${h.methodName}`),
                suggestion: 'Consider caching or optimization for frequently called methods'
            });
        }
        
        return recommendations;
    }
}
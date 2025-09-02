/**
 * Dependency Analyzer for TIP Static Analysis Engine
 * 
 * Analyzes dependencies between modules, classes, and components:
 * - Module dependency mapping
 * - Circular dependency detection
 * - External dependency analysis
 * - Dependency graph generation
 * - Dependency strength calculation
 */

import * as fs from 'fs';
import * as path from 'path';
import { DependencyAnalyzerConfig } from '../core/AnalysisConfig';
import { 
    ProjectStructure, 
    ModuleInfo,
    DependencyMap, 
    CircularDependency,
    DependencyGraph,
    DependencyNode,
    DependencyEdge,
    ExternalDependency
} from '../core/StaticAnalysisEngine';

export interface DependencyAnalysisResult {
    dependencyMap: DependencyMap;
    metrics: DependencyMetrics;
    recommendations: DependencyRecommendation[];
}

export interface DependencyMetrics {
    totalDependencies: number;
    circularDependencies: number;
    externalDependencies: number;
    averageDependenciesPerModule: number;
    maxDependencyDepth: number;
    dependencyInstability: number;
    dependencyAbstractness: number;
    dependencyDistance: number;
}

export interface DependencyRecommendation {
    type: 'circular' | 'coupling' | 'external' | 'architecture';
    severity: 'high' | 'medium' | 'low';
    description: string;
    affectedModules: string[];
    suggestion: string;
}

/**
 * Dependency Analyzer implementation
 */
export class DependencyAnalyzer {
    private config: DependencyAnalyzerConfig;
    private dependencyCache: Map<string, Set<string>> = new Map();

    constructor(config: DependencyAnalyzerConfig) {
        this.config = config;
    }

    /**
     * Analyze project dependencies
     */
    async analyze(projectStructure: ProjectStructure): Promise<DependencyMap> {
        console.log('Analyzing project dependencies...');

        // Build module dependency map
        const moduleDependencies = this.buildModuleDependencyMap(projectStructure.modules);
        
        // Detect circular dependencies
        const circularDependencies = this.detectCircularDependencies(moduleDependencies);
        
        // Generate dependency graph
        const dependencyGraph = this.generateDependencyGraph(projectStructure.modules, moduleDependencies);
        
        // Analyze external dependencies
        const externalDependencies = await this.analyzeExternalDependencies(projectStructure);

        return {
            modules: moduleDependencies,
            circularDependencies,
            dependencyGraph,
            externalDependencies
        };
    }

    /**
     * Perform comprehensive dependency analysis
     */
    async performComprehensiveAnalysis(projectStructure: ProjectStructure): Promise<DependencyAnalysisResult> {
        const dependencyMap = await this.analyze(projectStructure);
        const metrics = this.calculateDependencyMetrics(dependencyMap, projectStructure);
        const recommendations = this.generateRecommendations(dependencyMap, metrics);

        return {
            dependencyMap,
            metrics,
            recommendations
        };
    }

    /**
     * Build module dependency map
     */
    private buildModuleDependencyMap(modules: ModuleInfo[]): Map<string, string[]> {
        const dependencyMap = new Map<string, string[]>();
        
        for (const module of modules) {
            const resolvedDependencies = this.resolveDependencies(module, modules);
            dependencyMap.set(module.name, resolvedDependencies);
            this.dependencyCache.set(module.name, new Set(resolvedDependencies));
        }
        
        return dependencyMap;
    }

    /**
     * Resolve module dependencies
     */
    private resolveDependencies(module: ModuleInfo, allModules: ModuleInfo[]): string[] {
        const resolved: string[] = [];
        const moduleNameMap = new Map(allModules.map(m => [m.name, m]));
        
        for (const dependency of module.dependencies) {
            // Try to resolve as internal module
            const internalModule = this.findInternalModule(dependency, moduleNameMap);
            if (internalModule) {
                resolved.push(internalModule.name);
                continue;
            }
            
            // Try to resolve from imports
            const importModule = this.findModuleFromImport(dependency, allModules);
            if (importModule) {
                resolved.push(importModule.name);
                continue;
            }
            
            // Keep as external dependency
            if (!this.isSystemDependency(dependency)) {
                resolved.push(dependency);
            }
        }
        
        return [...new Set(resolved)]; // Remove duplicates
    }

    /**
     * Find internal module by name or package
     */
    private findInternalModule(dependency: string, moduleNameMap: Map<string, ModuleInfo>): ModuleInfo | null {
        // Direct name match
        if (moduleNameMap.has(dependency)) {
            return moduleNameMap.get(dependency)!;
        }
        
        // Package-based matching for Java
        if (dependency.includes('.')) {
            const className = dependency.split('.').pop()!;
            if (moduleNameMap.has(className)) {
                return moduleNameMap.get(className)!;
            }
        }
        
        // Partial matching
        for (const [name, module] of moduleNameMap) {
            if (dependency.endsWith(name) || name.endsWith(dependency)) {
                return module;
            }
        }
        
        return null;
    }

    /**
     * Find module from import statement
     */
    private findModuleFromImport(dependency: string, allModules: ModuleInfo[]): ModuleInfo | null {
        // Look for modules that export this dependency
        for (const module of allModules) {
            if (module.exports.includes(dependency)) {
                return module;
            }
        }
        
        // Look for modules with matching file paths
        const normalizedDep = this.normalizePath(dependency);
        for (const module of allModules) {
            const normalizedPath = this.normalizePath(module.path);
            if (normalizedPath.includes(normalizedDep) || normalizedDep.includes(path.basename(module.path, path.extname(module.path)))) {
                return module;
            }
        }
        
        return null;
    }

    /**
     * Normalize path for comparison
     */
    private normalizePath(filePath: string): string {
        return filePath.replace(/\\/g, '/').toLowerCase();
    }

    /**
     * Check if dependency is a system/framework dependency
     */
    private isSystemDependency(dependency: string): boolean {
        const systemPrefixes = [
            'java.', 'javax.', 'org.springframework.', 'org.hibernate.',
            '@angular/', 'rxjs/', 'zone.js/', 'typescript', 'reflect-metadata'
        ];
        
        return systemPrefixes.some(prefix => dependency.startsWith(prefix));
    }

    /**
     * Detect circular dependencies using DFS
     */
    private detectCircularDependencies(dependencyMap: Map<string, string[]>): CircularDependency[] {
        const circularDependencies: CircularDependency[] = [];
        const visited = new Set<string>();
        const recursionStack = new Set<string>();
        const pathStack: string[] = [];
        
        for (const module of dependencyMap.keys()) {
            if (!visited.has(module)) {
                this.dfsCircularDetection(
                    module, 
                    dependencyMap, 
                    visited, 
                    recursionStack, 
                    pathStack, 
                    circularDependencies
                );
            }
        }
        
        return this.consolidateCircularDependencies(circularDependencies);
    }

    /**
     * DFS-based circular dependency detection
     */
    private dfsCircularDetection(
        module: string,
        dependencyMap: Map<string, string[]>,
        visited: Set<string>,
        recursionStack: Set<string>,
        pathStack: string[],
        circularDependencies: CircularDependency[]
    ): void {
        visited.add(module);
        recursionStack.add(module);
        pathStack.push(module);
        
        const dependencies = dependencyMap.get(module) || [];
        
        for (const dependency of dependencies) {
            if (!dependencyMap.has(dependency)) {
                continue; // Skip external dependencies
            }
            
            if (!visited.has(dependency)) {
                this.dfsCircularDetection(
                    dependency,
                    dependencyMap,
                    visited,
                    recursionStack,
                    pathStack,
                    circularDependencies
                );
            } else if (recursionStack.has(dependency)) {
                // Found circular dependency
                const cycleStartIndex = pathStack.indexOf(dependency);
                const cycle = pathStack.slice(cycleStartIndex).concat([dependency]);
                
                circularDependencies.push({
                    modules: cycle,
                    severity: this.calculateCircularDependencySeverity(cycle)
                });
            }
        }
        
        recursionStack.delete(module);
        pathStack.pop();
    }

    /**
     * Calculate circular dependency severity
     */
    private calculateCircularDependencySeverity(cycle: string[]): 'high' | 'medium' | 'low' {
        // Short cycles are more severe
        if (cycle.length <= 3) return 'high';
        if (cycle.length <= 5) return 'medium';
        return 'low';
    }

    /**
     * Consolidate circular dependencies to remove duplicates
     */
    private consolidateCircularDependencies(circularDependencies: CircularDependency[]): CircularDependency[] {
        const consolidated: CircularDependency[] = [];
        const seen = new Set<string>();
        
        for (const circular of circularDependencies) {
            // Create a canonical representation of the cycle
            const sortedCycle = [...circular.modules].sort();
            const cycleKey = sortedCycle.join('->');
            
            if (!seen.has(cycleKey)) {
                seen.add(cycleKey);
                consolidated.push(circular);
            }
        }
        
        return consolidated;
    }

    /**
     * Generate dependency graph
     */
    private generateDependencyGraph(modules: ModuleInfo[], dependencyMap: Map<string, string[]>): DependencyGraph {
        const nodes: DependencyNode[] = [];
        const edges: DependencyEdge[] = [];
        const nodeMap = new Map<string, DependencyNode>();
        
        // Create nodes
        for (const module of modules) {
            const level = this.calculateModuleLevel(module.name, dependencyMap);
            const node: DependencyNode = {
                id: module.name,
                name: module.name,
                type: module.type,
                level
            };
            
            nodes.push(node);
            nodeMap.set(module.name, node);
        }
        
        // Create edges
        for (const [source, dependencies] of dependencyMap) {
            for (const target of dependencies) {
                if (nodeMap.has(target)) {
                    const weight = this.calculateDependencyWeight(source, target, dependencyMap);
                    const edge: DependencyEdge = {
                        source,
                        target,
                        type: this.determineDependencyType(source, target, modules),
                        weight
                    };
                    
                    edges.push(edge);
                }
            }
        }
        
        return { nodes, edges };
    }

    /**
     * Calculate module level in dependency hierarchy
     */
    private calculateModuleLevel(module: string, dependencyMap: Map<string, string[]>): number {
        const visited = new Set<string>();
        return this.calculateModuleLevelRecursive(module, dependencyMap, visited);
    }

    /**
     * Recursive calculation of module level
     */
    private calculateModuleLevelRecursive(
        module: string, 
        dependencyMap: Map<string, string[]>, 
        visited: Set<string>
    ): number {
        if (visited.has(module)) {
            return 0; // Avoid infinite recursion
        }
        
        visited.add(module);
        const dependencies = dependencyMap.get(module) || [];
        
        if (dependencies.length === 0) {
            return 0; // Leaf node
        }
        
        let maxLevel = 0;
        for (const dependency of dependencies) {
            if (dependencyMap.has(dependency)) {
                const level = this.calculateModuleLevelRecursive(dependency, dependencyMap, visited);
                maxLevel = Math.max(maxLevel, level);
            }
        }
        
        visited.delete(module);
        return maxLevel + 1;
    }

    /**
     * Calculate dependency weight based on usage frequency
     */
    private calculateDependencyWeight(source: string, target: string, dependencyMap: Map<string, string[]>): number {
        // Simple heuristic: count how many times target appears in source's dependencies
        const dependencies = dependencyMap.get(source) || [];
        const count = dependencies.filter(dep => dep === target).length;
        
        // Normalize to 1-10 scale
        return Math.min(10, Math.max(1, count));
    }

    /**
     * Determine dependency type
     */
    private determineDependencyType(source: string, target: string, modules: ModuleInfo[]): string {
        const sourceModule = modules.find(m => m.name === source);
        const targetModule = modules.find(m => m.name === target);
        
        if (!sourceModule || !targetModule) {
            return 'external';
        }
        
        // Same type modules
        if (sourceModule.type === targetModule.type) {
            return 'internal';
        }
        
        // Cross-language dependencies
        if ((sourceModule.type === 'java' && targetModule.type === 'typescript') ||
            (sourceModule.type === 'typescript' && targetModule.type === 'java')) {
            return 'cross-language';
        }
        
        // Angular/AngularJS hybrid
        if ((sourceModule.type === 'typescript' && targetModule.type === 'angularjs') ||
            (sourceModule.type === 'angularjs' && targetModule.type === 'typescript')) {
            return 'hybrid';
        }
        
        return 'unknown';
    }

    /**
     * Analyze external dependencies
     */
    private async analyzeExternalDependencies(projectStructure: ProjectStructure): Promise<ExternalDependency[]> {
        if (!this.config.externalDependencyAnalysis) {
            return [];
        }

        const externalDependencies: ExternalDependency[] = [];
        
        // Analyze package.json dependencies (npm)
        const npmDependencies = await this.analyzeNpmDependencies(projectStructure);
        externalDependencies.push(...npmDependencies);
        
        // Analyze pom.xml dependencies (Maven)
        const mavenDependencies = await this.analyzeMavenDependencies(projectStructure);
        externalDependencies.push(...mavenDependencies);
        
        return externalDependencies;
    }

    /**
     * Analyze npm dependencies from package.json
     */
    private async analyzeNpmDependencies(projectStructure: ProjectStructure): Promise<ExternalDependency[]> {
        const dependencies: ExternalDependency[] = [];
        
        // Find package.json files
        const packageJsonPaths = this.findPackageJsonFiles(projectStructure);
        
        for (const packageJsonPath of packageJsonPaths) {
            try {
                const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));
                
                // Process dependencies
                if (packageJson.dependencies) {
                    for (const [name, version] of Object.entries(packageJson.dependencies)) {
                        const usageCount = this.countNpmDependencyUsage(name, projectStructure);
                        dependencies.push({
                            name,
                            version: version as string,
                            type: 'npm',
                            usageCount
                        });
                    }
                }
                
                // Process devDependencies
                if (packageJson.devDependencies) {
                    for (const [name, version] of Object.entries(packageJson.devDependencies)) {
                        const usageCount = this.countNpmDependencyUsage(name, projectStructure);
                        dependencies.push({
                            name,
                            version: version as string,
                            type: 'npm',
                            usageCount
                        });
                    }
                }
            } catch (error) {
                console.warn(`Failed to parse ${packageJsonPath}: ${error}`);
            }
        }
        
        return dependencies;
    }

    /**
     * Analyze Maven dependencies from pom.xml
     */
    private async analyzeMavenDependencies(projectStructure: ProjectStructure): Promise<ExternalDependency[]> {
        const dependencies: ExternalDependency[] = [];
        
        // Find pom.xml files
        const pomXmlPaths = this.findPomXmlFiles(projectStructure);
        
        for (const pomXmlPath of pomXmlPaths) {
            try {
                const pomContent = fs.readFileSync(pomXmlPath, 'utf-8');
                const mavenDeps = this.parseMavenDependencies(pomContent);
                
                for (const dep of mavenDeps) {
                    const usageCount = this.countMavenDependencyUsage(dep.name, projectStructure);
                    dependencies.push({
                        name: dep.name,
                        version: dep.version,
                        type: 'maven',
                        usageCount
                    });
                }
            } catch (error) {
                console.warn(`Failed to parse ${pomXmlPath}: ${error}`);
            }
        }
        
        return dependencies;
    }

    /**
     * Find package.json files in project
     */
    private findPackageJsonFiles(projectStructure: ProjectStructure): string[] {
        const files: string[] = [];
        
        for (const module of projectStructure.modules) {
            const dir = path.dirname(module.path);
            const packageJsonPath = path.join(dir, 'package.json');
            
            if (fs.existsSync(packageJsonPath)) {
                files.push(packageJsonPath);
            }
        }
        
        // Also check common locations
        const commonPaths = [
            'code/client/package.json',
            'package.json'
        ];
        
        for (const commonPath of commonPaths) {
            if (fs.existsSync(commonPath)) {
                files.push(commonPath);
            }
        }
        
        return [...new Set(files)]; // Remove duplicates
    }

    /**
     * Find pom.xml files in project
     */
    private findPomXmlFiles(projectStructure: ProjectStructure): string[] {
        const files: string[] = [];
        
        for (const module of projectStructure.modules) {
            if (module.type === 'java') {
                const dir = path.dirname(module.path);
                let currentDir = dir;
                
                // Walk up directory tree to find pom.xml
                for (let i = 0; i < 5; i++) {
                    const pomPath = path.join(currentDir, 'pom.xml');
                    if (fs.existsSync(pomPath)) {
                        files.push(pomPath);
                        break;
                    }
                    currentDir = path.dirname(currentDir);
                }
            }
        }
        
        // Also check common locations
        const commonPaths = [
            'code/server/pom.xml',
            'code/server/TipQAWeb/pom.xml',
            'code/server/TipQAServices/pom.xml',
            'code/server/TipQADataModel/pom.xml',
            'pom.xml'
        ];
        
        for (const commonPath of commonPaths) {
            if (fs.existsSync(commonPath)) {
                files.push(commonPath);
            }
        }
        
        return [...new Set(files)]; // Remove duplicates
    }

    /**
     * Parse Maven dependencies from pom.xml content
     */
    private parseMavenDependencies(pomContent: string): { name: string; version: string }[] {
        const dependencies: { name: string; version: string }[] = [];
        
        // Simple regex-based parsing (in production, would use proper XML parser)
        const dependencyRegex = /<dependency>[\s\S]*?<groupId>(.*?)<\/groupId>[\s\S]*?<artifactId>(.*?)<\/artifactId>[\s\S]*?(?:<version>(.*?)<\/version>)?[\s\S]*?<\/dependency>/g;
        
        let match;
        while ((match = dependencyRegex.exec(pomContent)) !== null) {
            const groupId = match[1];
            const artifactId = match[2];
            const version = match[3] || 'unknown';
            const name = `${groupId}:${artifactId}`;
            
            dependencies.push({ name, version });
        }
        
        return dependencies;
    }

    /**
     * Count npm dependency usage in project
     */
    private countNpmDependencyUsage(dependencyName: string, projectStructure: ProjectStructure): number {
        let count = 0;
        
        for (const module of projectStructure.modules) {
            if (module.type === 'typescript' || module.type === 'angularjs') {
                if (module.imports.some(imp => imp.includes(dependencyName))) {
                    count++;
                }
            }
        }
        
        return count;
    }

    /**
     * Count Maven dependency usage in project
     */
    private countMavenDependencyUsage(dependencyName: string, projectStructure: ProjectStructure): number {
        let count = 0;
        const [groupId, artifactId] = dependencyName.split(':');
        
        for (const module of projectStructure.modules) {
            if (module.type === 'java') {
                // Check if any imports match the groupId pattern
                if (module.imports.some(imp => imp.startsWith(groupId))) {
                    count++;
                }
            }
        }
        
        return count;
    }

    /**
     * Calculate dependency metrics
     */
    private calculateDependencyMetrics(dependencyMap: DependencyMap, projectStructure: ProjectStructure): DependencyMetrics {
        const totalModules = projectStructure.modules.length;
        const totalDependencies = Array.from(dependencyMap.modules.values()).reduce((sum, deps) => sum + deps.length, 0);
        const averageDependenciesPerModule = totalModules > 0 ? totalDependencies / totalModules : 0;
        
        // Calculate max dependency depth
        const maxDepth = Math.max(...dependencyMap.dependencyGraph.nodes.map(node => node.level));
        
        // Calculate instability (Ce / (Ca + Ce))
        const instability = this.calculateInstability(dependencyMap, projectStructure);
        
        // Calculate abstractness (abstract classes / total classes)
        const abstractness = this.calculateAbstractness(projectStructure);
        
        // Calculate distance from main sequence
        const distance = Math.abs(instability + abstractness - 1);
        
        return {
            totalDependencies,
            circularDependencies: dependencyMap.circularDependencies.length,
            externalDependencies: dependencyMap.externalDependencies.length,
            averageDependenciesPerModule,
            maxDependencyDepth: maxDepth,
            dependencyInstability: instability,
            dependencyAbstractness: abstractness,
            dependencyDistance: distance
        };
    }

    /**
     * Calculate instability metric
     */
    private calculateInstability(dependencyMap: DependencyMap, projectStructure: ProjectStructure): number {
        let totalCe = 0; // Efferent coupling (dependencies on others)
        let totalCa = 0; // Afferent coupling (dependents)
        
        const moduleNames = new Set(projectStructure.modules.map(m => m.name));
        
        for (const [module, dependencies] of dependencyMap.modules) {
            // Efferent coupling
            const ce = dependencies.filter(dep => moduleNames.has(dep)).length;
            totalCe += ce;
            
            // Afferent coupling
            const ca = Array.from(dependencyMap.modules.entries())
                .filter(([_, deps]) => deps.includes(module))
                .length;
            totalCa += ca;
        }
        
        const totalCoupling = totalCe + totalCa;
        return totalCoupling > 0 ? totalCe / totalCoupling : 0;
    }

    /**
     * Calculate abstractness metric
     */
    private calculateAbstractness(projectStructure: ProjectStructure): number {
        let abstractComponents = 0;
        let totalComponents = 0;
        
        for (const component of projectStructure.components) {
            totalComponents++;
            
            // Check if component is abstract (simplified heuristic)
            if (component.name.toLowerCase().includes('abstract') ||
                component.name.toLowerCase().includes('interface') ||
                component.name.toLowerCase().includes('base')) {
                abstractComponents++;
            }
        }
        
        for (const service of projectStructure.services) {
            totalComponents++;
            
            if (service.name.toLowerCase().includes('abstract') ||
                service.name.toLowerCase().includes('interface') ||
                service.name.toLowerCase().includes('base')) {
                abstractComponents++;
            }
        }
        
        return totalComponents > 0 ? abstractComponents / totalComponents : 0;
    }

    /**
     * Generate dependency recommendations
     */
    private generateRecommendations(dependencyMap: DependencyMap, metrics: DependencyMetrics): DependencyRecommendation[] {
        const recommendations: DependencyRecommendation[] = [];
        
        // Circular dependency recommendations
        for (const circular of dependencyMap.circularDependencies) {
            recommendations.push({
                type: 'circular',
                severity: circular.severity,
                description: `Circular dependency detected between ${circular.modules.length} modules`,
                affectedModules: circular.modules,
                suggestion: 'Refactor to eliminate circular dependencies by introducing dependency inversion or extracting common interfaces'
            });
        }
        
        // High coupling recommendations
        if (metrics.dependencyInstability > 0.8) {
            recommendations.push({
                type: 'coupling',
                severity: 'high',
                description: 'High instability detected - modules are heavily coupled',
                affectedModules: [],
                suggestion: 'Reduce coupling by introducing interfaces and dependency injection'
            });
        }
        
        // Excessive external dependencies
        if (metrics.externalDependencies > 50) {
            recommendations.push({
                type: 'external',
                severity: 'medium',
                description: `Large number of external dependencies (${metrics.externalDependencies})`,
                affectedModules: [],
                suggestion: 'Review external dependencies and consider consolidation or removal of unused dependencies'
            });
        }
        
        // Architecture violations
        if (metrics.dependencyDistance > 0.3) {
            recommendations.push({
                type: 'architecture',
                severity: 'medium',
                description: 'Architecture is not following the main sequence principle',
                affectedModules: [],
                suggestion: 'Balance abstractness and instability to improve maintainability'
            });
        }
        
        return recommendations;
    }
}
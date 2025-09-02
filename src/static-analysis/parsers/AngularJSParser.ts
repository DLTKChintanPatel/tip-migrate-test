/**
 * AngularJS Parser for TIP Legacy Components
 * 
 * Parses AngularJS JavaScript files to extract:
 * - Controller definitions and dependencies
 * - Service definitions and factory functions
 * - Directive definitions and templates
 * - Filter definitions
 * - Module definitions and dependencies
 */

import * as fs from 'fs';
import * as path from 'path';
import { glob } from 'glob';
import { AngularJSParserConfig } from '../core/AnalysisConfig';
import { 
    ModuleInfo, 
    ComponentInfo, 
    ServiceInfo, 
    ControllerInfo, 
    MethodInfo, 
    ParameterInfo, 
    PropertyInfo
} from '../core/StaticAnalysisEngine';

export interface AngularJSProjectStructure {
    modules: ModuleInfo[];
    components: ComponentInfo[];
    services: ServiceInfo[];
    controllers: ControllerInfo[];
}

export interface AngularJSFileInfo {
    name: string;
    filePath: string;
    modules: AngularJSModuleInfo[];
    controllers: AngularJSControllerInfo[];
    services: AngularJSServiceInfo[];
    directives: AngularJSDirectiveInfo[];
    filters: AngularJSFilterInfo[];
}

export interface AngularJSModuleInfo {
    name: string;
    dependencies: string[];
    config?: AngularJSFunctionInfo;
    run?: AngularJSFunctionInfo;
}

export interface AngularJSControllerInfo {
    name: string;
    dependencies: string[];
    functions: AngularJSFunctionInfo[];
    scopeProperties: AngularJSProperty[];
    complexity: number;
    lineCount: number;
}

export interface AngularJSServiceInfo {
    name: string;
    type: 'service' | 'factory' | 'provider';
    dependencies: string[];
    functions: AngularJSFunctionInfo[];
    properties: AngularJSProperty[];
    returnValue?: string;
    complexity: number;
    lineCount: number;
}

export interface AngularJSDirectiveInfo {
    name: string;
    dependencies: string[];
    restrict?: string;
    templateUrl?: string;
    template?: string;
    scope?: any;
    controller?: string;
    link?: AngularJSFunctionInfo;
    compile?: AngularJSFunctionInfo;
}

export interface AngularJSFilterInfo {
    name: string;
    dependencies: string[];
    filterFunction: AngularJSFunctionInfo;
}

export interface AngularJSFunctionInfo {
    name: string;
    parameters: string[];
    body: string;
    complexity: number;
    lineCount: number;
    calls: string[];
}

export interface AngularJSProperty {
    name: string;
    type: string;
    value?: any;
}

/**
 * AngularJS Parser implementation
 */
export class AngularJSParser {
    private config: AngularJSParserConfig;
    private parsedFiles: Map<string, AngularJSFileInfo> = new Map();

    constructor(config: AngularJSParserConfig) {
        this.config = config;
    }

    /**
     * Parse AngularJS project structure
     */
    async parseProject(projectPath: string): Promise<AngularJSProjectStructure> {
        console.log('Parsing AngularJS project structure...');
        
        const jsFiles = await this.findJavaScriptFiles(projectPath);
        const parsedFiles: AngularJSFileInfo[] = [];
        
        for (const filePath of jsFiles) {
            try {
                const fileInfo = await this.parseJavaScriptFile(filePath);
                if (fileInfo && this.hasAngularJSContent(fileInfo)) {
                    parsedFiles.push(fileInfo);
                    this.parsedFiles.set(path.basename(filePath, '.js'), fileInfo);
                }
            } catch (error) {
                console.warn(`Failed to parse ${filePath}: ${error}`);
            }
        }

        return this.convertToProjectStructure(parsedFiles);
    }

    /**
     * Find all JavaScript files in the project
     */
    private async findJavaScriptFiles(projectPath: string): Promise<string[]> {
        const files: string[] = [];
        
        for (const sourceDir of this.config.sourceDirectories) {
            const fullPath = path.join(projectPath, sourceDir);
            if (fs.existsSync(fullPath)) {
                const pattern = path.join(fullPath, '**/*.js');
                const foundFiles = await glob(pattern, {
                    ignore: this.config.excludePatterns.map(p => path.join(fullPath, p))
                });
                files.push(...foundFiles);
            }
        }
        
        return files;
    }

    /**
     * Parse a single JavaScript file for AngularJS content
     */
    private async parseJavaScriptFile(filePath: string): Promise<AngularJSFileInfo | null> {
        const content = fs.readFileSync(filePath, 'utf-8');
        const fileName = path.basename(filePath, '.js');
        
        return {
            name: fileName,
            filePath,
            modules: this.parseModules(content),
            controllers: this.parseControllers(content),
            services: this.parseServices(content),
            directives: this.parseDirectives(content),
            filters: this.parseFilters(content)
        };
    }

    /**
     * Check if file has AngularJS content
     */
    private hasAngularJSContent(fileInfo: AngularJSFileInfo): boolean {
        return fileInfo.modules.length > 0 ||
               fileInfo.controllers.length > 0 ||
               fileInfo.services.length > 0 ||
               fileInfo.directives.length > 0 ||
               fileInfo.filters.length > 0;
    }

    /**
     * Parse AngularJS module definitions
     */
    private parseModules(content: string): AngularJSModuleInfo[] {
        const modules: AngularJSModuleInfo[] = [];
        
        // Match angular.module() calls
        const moduleRegex = /angular\.module\s*\(\s*['"]([^'"]+)['"]\s*,\s*\[([^\]]*)\]\s*\)/g;
        
        let match;
        while ((match = moduleRegex.exec(content)) !== null) {
            const name = match[1];
            const dependenciesText = match[2];
            
            // Parse dependencies
            const dependencies = this.parseDependencyArray(dependenciesText);
            
            modules.push({
                name,
                dependencies,
                config: this.findModuleConfig(content, name),
                run: this.findModuleRun(content, name)
            });
        }
        
        return modules;
    }

    /**
     * Parse dependency array from string
     */
    private parseDependencyArray(dependenciesText: string): string[] {
        const dependencies: string[] = [];
        
        // Match quoted strings in the array
        const depRegex = /['"]([^'"]+)['"]/g;
        let match;
        while ((match = depRegex.exec(dependenciesText)) !== null) {
            dependencies.push(match[1]);
        }
        
        return dependencies;
    }

    /**
     * Find module config function
     */
    private findModuleConfig(content: string, moduleName: string): AngularJSFunctionInfo | undefined {
        const configRegex = new RegExp(`angular\\.module\\(['"]${moduleName}['"]\\)[\\s\\S]*?\\.config\\s*\\(([\\s\\S]*?)\\)`, 'g');
        const match = configRegex.exec(content);
        
        if (match) {
            return this.parseFunctionContent(match[1], 'config');
        }
        
        return undefined;
    }

    /**
     * Find module run function
     */
    private findModuleRun(content: string, moduleName: string): AngularJSFunctionInfo | undefined {
        const runRegex = new RegExp(`angular\\.module\\(['"]${moduleName}['"]\\)[\\s\\S]*?\\.run\\s*\\(([\\s\\S]*?)\\)`, 'g');
        const match = runRegex.exec(content);
        
        if (match) {
            return this.parseFunctionContent(match[1], 'run');
        }
        
        return undefined;
    }

    /**
     * Parse AngularJS controllers
     */
    private parseControllers(content: string): AngularJSControllerInfo[] {
        const controllers: AngularJSControllerInfo[] = [];
        
        if (!this.config.parseControllers) {
            return controllers;
        }
        
        // Match controller definitions
        const controllerPatterns = [
            // .controller('Name', function() {})
            /\.controller\s*\(\s*['"]([^'"]+)['"]\s*,\s*(\[[^\]]*\]|\[[\s\S]*?function[^}]*\{[\s\S]*?\}\s*\]|function[^}]*\{[\s\S]*?\})/g,
            // .controller('Name', ['dep1', 'dep2', function() {}])
            /\.controller\s*\(\s*['"]([^'"]+)['"]\s*,\s*\[([\s\S]*?)\]/g
        ];
        
        for (const pattern of controllerPatterns) {
            let match;
            while ((match = pattern.exec(content)) !== null) {
                const name = match[1];
                const functionContent = match[2];
                
                const controller = this.parseController(name, functionContent);
                if (controller) {
                    controllers.push(controller);
                }
            }
        }
        
        return controllers;
    }

    /**
     * Parse individual controller
     */
    private parseController(name: string, functionContent: string): AngularJSControllerInfo | null {
        const { dependencies, functionBody } = this.extractDependenciesAndFunction(functionContent);
        
        if (!functionBody) {
            return null;
        }
        
        const functions = this.parseFunctions(functionBody);
        const scopeProperties = this.parseScopeProperties(functionBody);
        const complexity = this.calculateComplexity(functionBody);
        const lineCount = functionBody.split('\n').length;
        
        return {
            name,
            dependencies,
            functions,
            scopeProperties,
            complexity,
            lineCount
        };
    }

    /**
     * Parse AngularJS services
     */
    private parseServices(content: string): AngularJSServiceInfo[] {
        const services: AngularJSServiceInfo[] = [];
        
        if (!this.config.parseServices) {
            return services;
        }
        
        // Match service, factory, and provider definitions
        const servicePatterns = [
            { type: 'service', pattern: /\.service\s*\(\s*['"]([^'"]+)['"]\s*,\s*([\s\S]*?)\)/g },
            { type: 'factory', pattern: /\.factory\s*\(\s*['"]([^'"]+)['"]\s*,\s*([\s\S]*?)\)/g },
            { type: 'provider', pattern: /\.provider\s*\(\s*['"]([^'"]+)['"]\s*,\s*([\s\S]*?)\)/g }
        ];
        
        for (const servicePattern of servicePatterns) {
            let match;
            while ((match = servicePattern.pattern.exec(content)) !== null) {
                const name = match[1];
                const functionContent = match[2];
                
                const service = this.parseService(name, servicePattern.type as any, functionContent);
                if (service) {
                    services.push(service);
                }
            }
        }
        
        return services;
    }

    /**
     * Parse individual service
     */
    private parseService(name: string, type: 'service' | 'factory' | 'provider', functionContent: string): AngularJSServiceInfo | null {
        const { dependencies, functionBody } = this.extractDependenciesAndFunction(functionContent);
        
        if (!functionBody) {
            return null;
        }
        
        const functions = this.parseFunctions(functionBody);
        const properties = this.parseServiceProperties(functionBody);
        const returnValue = this.extractReturnValue(functionBody);
        const complexity = this.calculateComplexity(functionBody);
        const lineCount = functionBody.split('\n').length;
        
        return {
            name,
            type,
            dependencies,
            functions,
            properties,
            returnValue,
            complexity,
            lineCount
        };
    }

    /**
     * Parse AngularJS directives
     */
    private parseDirectives(content: string): AngularJSDirectiveInfo[] {
        const directives: AngularJSDirectiveInfo[] = [];
        
        if (!this.config.parseDirectives) {
            return directives;
        }
        
        // Match directive definitions
        const directiveRegex = /\.directive\s*\(\s*['"]([^'"]+)['"]\s*,\s*([\s\S]*?)\)/g;
        
        let match;
        while ((match = directiveRegex.exec(content)) !== null) {
            const name = match[1];
            const functionContent = match[2];
            
            const directive = this.parseDirective(name, functionContent);
            if (directive) {
                directives.push(directive);
            }
        }
        
        return directives;
    }

    /**
     * Parse individual directive
     */
    private parseDirective(name: string, functionContent: string): AngularJSDirectiveInfo | null {
        const { dependencies, functionBody } = this.extractDependenciesAndFunction(functionContent);
        
        if (!functionBody) {
            return null;
        }
        
        // Extract directive properties
        const restrict = this.extractDirectiveProperty(functionBody, 'restrict');
        const templateUrl = this.extractDirectiveProperty(functionBody, 'templateUrl');
        const template = this.extractDirectiveProperty(functionBody, 'template');
        const scope = this.extractDirectiveScope(functionBody);
        const controller = this.extractDirectiveProperty(functionBody, 'controller');
        const link = this.extractDirectiveFunction(functionBody, 'link');
        const compile = this.extractDirectiveFunction(functionBody, 'compile');
        
        return {
            name,
            dependencies,
            restrict,
            templateUrl,
            template,
            scope,
            controller,
            link,
            compile
        };
    }

    /**
     * Parse AngularJS filters
     */
    private parseFilters(content: string): AngularJSFilterInfo[] {
        const filters: AngularJSFilterInfo[] = [];
        
        if (!this.config.parseFilters) {
            return filters;
        }
        
        // Match filter definitions
        const filterRegex = /\.filter\s*\(\s*['"]([^'"]+)['"]\s*,\s*([\s\S]*?)\)/g;
        
        let match;
        while ((match = filterRegex.exec(content)) !== null) {
            const name = match[1];
            const functionContent = match[2];
            
            const filter = this.parseFilter(name, functionContent);
            if (filter) {
                filters.push(filter);
            }
        }
        
        return filters;
    }

    /**
     * Parse individual filter
     */
    private parseFilter(name: string, functionContent: string): AngularJSFilterInfo | null {
        const { dependencies, functionBody } = this.extractDependenciesAndFunction(functionContent);
        
        if (!functionBody) {
            return null;
        }
        
        const filterFunction = this.parseFunctionContent(functionBody, name);
        
        return {
            name,
            dependencies,
            filterFunction
        };
    }

    /**
     * Extract dependencies and function body from AngularJS style function
     */
    private extractDependenciesAndFunction(content: string): { dependencies: string[]; functionBody: string | null } {
        content = content.trim();
        
        // Check if it's array-style dependency injection
        if (content.startsWith('[')) {
            const arrayMatch = content.match(/\[([\s\S]*)\]/);
            if (arrayMatch) {
                const arrayContent = arrayMatch[1];
                
                // Extract dependencies (all but the last element)
                const elements = this.parseArrayElements(arrayContent);
                const dependencies = elements.slice(0, -1).map(dep => dep.replace(/['"]/g, ''));
                
                // Extract function (last element)
                const functionElement = elements[elements.length - 1];
                const functionBody = this.extractFunctionBody(functionElement);
                
                return { dependencies, functionBody };
            }
        }
        
        // Direct function definition
        const functionBody = this.extractFunctionBody(content);
        return { dependencies: [], functionBody };
    }

    /**
     * Parse array elements from dependency injection array
     */
    private parseArrayElements(arrayContent: string): string[] {
        const elements: string[] = [];
        let current = '';
        let depth = 0;
        let inString = false;
        let stringChar = '';
        
        for (let i = 0; i < arrayContent.length; i++) {
            const char = arrayContent[i];
            const prevChar = i > 0 ? arrayContent[i - 1] : '';
            
            if (!inString && (char === '"' || char === "'")) {
                inString = true;
                stringChar = char;
            } else if (inString && char === stringChar && prevChar !== '\\') {
                inString = false;
                stringChar = '';
            } else if (!inString) {
                if (char === '{' || char === '[' || char === '(') {
                    depth++;
                } else if (char === '}' || char === ']' || char === ')') {
                    depth--;
                } else if (char === ',' && depth === 0) {
                    elements.push(current.trim());
                    current = '';
                    continue;
                }
            }
            
            current += char;
        }
        
        if (current.trim()) {
            elements.push(current.trim());
        }
        
        return elements;
    }

    /**
     * Extract function body from function definition
     */
    private extractFunctionBody(functionText: string): string | null {
        const functionMatch = functionText.match(/function[^{]*\{([\s\S]*)\}$/);
        if (functionMatch) {
            return functionMatch[1];
        }
        
        // Try arrow function
        const arrowMatch = functionText.match(/\([^)]*\)\s*=>\s*\{([\s\S]*)\}$/);
        if (arrowMatch) {
            return arrowMatch[1];
        }
        
        return null;
    }

    /**
     * Parse functions within a body of code
     */
    private parseFunctions(body: string): AngularJSFunctionInfo[] {
        const functions: AngularJSFunctionInfo[] = [];
        
        // Match function declarations
        const functionRegex = /(?:this\.|\$scope\.|var\s+|let\s+|const\s+)?([a-zA-Z_$][a-zA-Z0-9_$]*)\s*[=:]\s*function\s*\(([^)]*)\)\s*\{/g;
        
        let match;
        while ((match = functionRegex.exec(body)) !== null) {
            const name = match[1];
            const parameters = match[2].split(',').map(p => p.trim()).filter(p => p);
            const functionStart = match.index!;
            
            const functionBody = this.extractMethodBodyFromPosition(body, functionStart);
            const complexity = this.calculateComplexity(functionBody);
            const lineCount = functionBody.split('\n').length;
            const calls = this.extractFunctionCalls(functionBody);
            
            functions.push({
                name,
                parameters,
                body: functionBody,
                complexity,
                lineCount,
                calls
            });
        }
        
        return functions;
    }

    /**
     * Parse scope properties ($scope.property = value)
     */
    private parseScopeProperties(body: string): AngularJSProperty[] {
        const properties: AngularJSProperty[] = [];
        
        // Match $scope property assignments
        const scopeRegex = /\$scope\.([a-zA-Z_$][a-zA-Z0-9_$]*)\s*=\s*([^;]+);/g;
        
        let match;
        while ((match = scopeRegex.exec(body)) !== null) {
            const name = match[1];
            const valueText = match[2].trim();
            
            const { type, value } = this.parsePropertyValue(valueText);
            
            properties.push({
                name,
                type,
                value
            });
        }
        
        return properties;
    }

    /**
     * Parse service properties (this.property = value)
     */
    private parseServiceProperties(body: string): AngularJSProperty[] {
        const properties: AngularJSProperty[] = [];
        
        // Match this property assignments
        const thisRegex = /this\.([a-zA-Z_$][a-zA-Z0-9_$]*)\s*=\s*([^;]+);/g;
        
        let match;
        while ((match = thisRegex.exec(body)) !== null) {
            const name = match[1];
            const valueText = match[2].trim();
            
            const { type, value } = this.parsePropertyValue(valueText);
            
            properties.push({
                name,
                type,
                value
            });
        }
        
        return properties;
    }

    /**
     * Parse property value and determine type
     */
    private parsePropertyValue(valueText: string): { type: string; value: any } {
        valueText = valueText.trim();
        
        // String literal
        if ((valueText.startsWith('"') && valueText.endsWith('"')) ||
            (valueText.startsWith("'") && valueText.endsWith("'"))) {
            return { type: 'string', value: valueText.slice(1, -1) };
        }
        
        // Number literal
        if (!isNaN(Number(valueText))) {
            return { type: 'number', value: Number(valueText) };
        }
        
        // Boolean literal
        if (valueText === 'true' || valueText === 'false') {
            return { type: 'boolean', value: valueText === 'true' };
        }
        
        // Array literal
        if (valueText.startsWith('[') && valueText.endsWith(']')) {
            return { type: 'array', value: valueText };
        }
        
        // Object literal
        if (valueText.startsWith('{') && valueText.endsWith('}')) {
            return { type: 'object', value: valueText };
        }
        
        // Function
        if (valueText.includes('function') || valueText.includes('=>')) {
            return { type: 'function', value: valueText };
        }
        
        // Default to unknown
        return { type: 'unknown', value: valueText };
    }

    /**
     * Extract return value from function body
     */
    private extractReturnValue(body: string): string | undefined {
        const returnMatch = body.match(/return\s+([^;]+);/);
        return returnMatch ? returnMatch[1].trim() : undefined;
    }

    /**
     * Extract directive property value
     */
    private extractDirectiveProperty(body: string, propertyName: string): string | undefined {
        const propRegex = new RegExp(`${propertyName}\\s*:\\s*['"]([^'"]+)['"]`, 'g');
        const match = propRegex.exec(body);
        return match ? match[1] : undefined;
    }

    /**
     * Extract directive scope definition
     */
    private extractDirectiveScope(body: string): any {
        const scopeMatch = body.match(/scope\s*:\s*(\{[^}]*\})/);
        if (scopeMatch) {
            try {
                // Simple parsing of scope object
                return scopeMatch[1];
            } catch {
                return scopeMatch[1];
            }
        }
        return undefined;
    }

    /**
     * Extract directive function (link, compile)
     */
    private extractDirectiveFunction(body: string, functionName: string): AngularJSFunctionInfo | undefined {
        const funcRegex = new RegExp(`${functionName}\\s*:\\s*function\\s*\\(([^)]*)\\)\\s*\\{`, 'g');
        const match = funcRegex.exec(body);
        
        if (match) {
            const parameters = match[1].split(',').map(p => p.trim()).filter(p => p);
            const functionStart = match.index!;
            const functionBody = this.extractMethodBodyFromPosition(body, functionStart);
            const complexity = this.calculateComplexity(functionBody);
            const lineCount = functionBody.split('\n').length;
            const calls = this.extractFunctionCalls(functionBody);
            
            return {
                name: functionName,
                parameters,
                body: functionBody,
                complexity,
                lineCount,
                calls
            };
        }
        
        return undefined;
    }

    /**
     * Parse function content and return function info
     */
    private parseFunctionContent(content: string, name: string): AngularJSFunctionInfo {
        const parameters = this.extractFunctionParameters(content);
        const body = this.extractFunctionBody(content) || content;
        const complexity = this.calculateComplexity(body);
        const lineCount = body.split('\n').length;
        const calls = this.extractFunctionCalls(body);
        
        return {
            name,
            parameters,
            body,
            complexity,
            lineCount,
            calls
        };
    }

    /**
     * Extract function parameters
     */
    private extractFunctionParameters(content: string): string[] {
        const funcMatch = content.match(/function\s*\(([^)]*)\)/);
        if (funcMatch) {
            return funcMatch[1].split(',').map(p => p.trim()).filter(p => p);
        }
        return [];
    }

    /**
     * Extract method body from position
     */
    private extractMethodBodyFromPosition(content: string, start: number): string {
        let braceCount = 0;
        let started = false;
        let body = '';
        
        for (let i = start; i < content.length; i++) {
            const char = content[i];
            
            if (char === '{') {
                braceCount++;
                started = true;
            } else if (char === '}') {
                braceCount--;
            }
            
            if (started) {
                body += char;
            }
            
            if (started && braceCount === 0) {
                break;
            }
        }
        
        return body;
    }

    /**
     * Extract function calls from body
     */
    private extractFunctionCalls(body: string): string[] {
        const calls: string[] = [];
        
        // Match various call patterns
        const callPatterns = [
            // service.method()
            /([a-zA-Z_$][a-zA-Z0-9_$]*)\.([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\(/g,
            // $scope.method()
            /\$scope\.([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\(/g,
            // function calls
            /([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\(/g
        ];
        
        for (const pattern of callPatterns) {
            let match;
            while ((match = pattern.exec(body)) !== null) {
                if (match[2]) {
                    calls.push(`${match[1]}.${match[2]}`);
                } else {
                    calls.push(match[1]);
                }
            }
        }
        
        return [...new Set(calls)]; // Remove duplicates
    }

    /**
     * Calculate cyclomatic complexity
     */
    private calculateComplexity(body: string): number {
        let complexity = 1; // Base complexity
        
        // Count decision points
        const decisionKeywords = ['if', 'while', 'for', 'case', 'catch', '&&', '||', '?', 'switch'];
        
        for (const keyword of decisionKeywords) {
            const regex = new RegExp(`\\b${keyword}\\b`, 'g');
            const matches = body.match(regex);
            if (matches) {
                complexity += matches.length;
            }
        }
        
        return complexity;
    }

    /**
     * Convert parsed files to project structure
     */
    private convertToProjectStructure(parsedFiles: AngularJSFileInfo[]): AngularJSProjectStructure {
        const modules: ModuleInfo[] = [];
        const components: ComponentInfo[] = [];
        const services: ServiceInfo[] = [];
        const controllers: ControllerInfo[] = [];
        
        for (const fileInfo of parsedFiles) {
            // Process controllers
            for (const controllerInfo of fileInfo.controllers) {
                controllers.push(this.convertToControllerInfo(controllerInfo, fileInfo));
            }
            
            // Process services
            for (const serviceInfo of fileInfo.services) {
                services.push(this.convertToServiceInfo(serviceInfo, fileInfo));
            }
            
            // Process directives as components
            for (const directiveInfo of fileInfo.directives) {
                components.push(this.convertToComponentInfo(directiveInfo, fileInfo));
            }
            
            // Create module info for each file
            modules.push(this.convertToModuleInfo(fileInfo));
        }
        
        return {
            modules,
            components,
            services,
            controllers
        };
    }

    /**
     * Convert to ControllerInfo
     */
    private convertToControllerInfo(controllerInfo: AngularJSControllerInfo, fileInfo: AngularJSFileInfo): ControllerInfo {
        return {
            name: controllerInfo.name,
            path: fileInfo.filePath,
            type: 'angular-controller',
            methods: controllerInfo.functions.map(f => this.convertToMethodInfo(f)),
            dependencies: controllerInfo.dependencies
        };
    }

    /**
     * Convert to ServiceInfo
     */
    private convertToServiceInfo(serviceInfo: AngularJSServiceInfo, fileInfo: AngularJSFileInfo): ServiceInfo {
        return {
            name: serviceInfo.name,
            path: fileInfo.filePath,
            type: 'angularjs-service',
            methods: serviceInfo.functions.map(f => this.convertToMethodInfo(f)),
            dependencies: serviceInfo.dependencies
        };
    }

    /**
     * Convert to ComponentInfo (from directive)
     */
    private convertToComponentInfo(directiveInfo: AngularJSDirectiveInfo, fileInfo: AngularJSFileInfo): ComponentInfo {
        const methods: MethodInfo[] = [];
        
        if (directiveInfo.link) {
            methods.push(this.convertToMethodInfo(directiveInfo.link));
        }
        
        if (directiveInfo.compile) {
            methods.push(this.convertToMethodInfo(directiveInfo.compile));
        }
        
        return {
            name: directiveInfo.name,
            path: fileInfo.filePath,
            type: 'angularjs-component',
            dependencies: directiveInfo.dependencies,
            methods,
            properties: [],
            templatePath: directiveInfo.templateUrl
        };
    }

    /**
     * Convert to ModuleInfo
     */
    private convertToModuleInfo(fileInfo: AngularJSFileInfo): ModuleInfo {
        const dependencies = new Set<string>();
        
        // Collect all dependencies
        fileInfo.controllers.forEach(c => c.dependencies.forEach(d => dependencies.add(d)));
        fileInfo.services.forEach(s => s.dependencies.forEach(d => dependencies.add(d)));
        fileInfo.directives.forEach(d => d.dependencies.forEach(dep => dependencies.add(dep)));
        fileInfo.modules.forEach(m => m.dependencies.forEach(d => dependencies.add(d)));
        
        const totalComplexity = 
            fileInfo.controllers.reduce((sum, c) => sum + c.complexity, 0) +
            fileInfo.services.reduce((sum, s) => sum + s.complexity, 0);
        
        const loc = this.calculateLinesOfCode(fileInfo.filePath);
        
        return {
            name: fileInfo.name,
            path: fileInfo.filePath,
            type: 'angularjs',
            dependencies: Array.from(dependencies),
            exports: [
                ...fileInfo.controllers.map(c => c.name),
                ...fileInfo.services.map(s => s.name),
                ...fileInfo.directives.map(d => d.name),
                ...fileInfo.filters.map(f => f.name)
            ],
            imports: Array.from(dependencies),
            complexity: totalComplexity,
            loc
        };
    }

    /**
     * Convert to MethodInfo
     */
    private convertToMethodInfo(func: AngularJSFunctionInfo): MethodInfo {
        return {
            name: func.name,
            parameters: func.parameters.map(p => ({
                name: p,
                type: 'any',
                optional: false
            })),
            returnType: 'any',
            complexity: func.complexity,
            loc: func.lineCount,
            calls: func.calls,
            documentation: undefined
        };
    }

    /**
     * Calculate lines of code
     */
    private calculateLinesOfCode(filePath: string): number {
        try {
            const content = fs.readFileSync(filePath, 'utf-8');
            return content.split('\n').length;
        } catch {
            return 0;
        }
    }
}
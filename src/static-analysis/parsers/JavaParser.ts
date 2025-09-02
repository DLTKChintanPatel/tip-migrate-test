/**
 * Java AST Parser for TIP Spring Backend
 * 
 * Parses Java source files to extract:
 * - Class definitions and structures
 * - Method signatures and implementations
 * - Spring annotations and configurations
 * - Dependency injection relationships
 * - Entity relationships and JPA mappings
 */

import * as fs from 'fs';
import * as path from 'path';
import { glob } from 'glob';
import { JavaParserConfig } from '../core/AnalysisConfig';
import { 
    ModuleInfo, 
    ComponentInfo, 
    ServiceInfo, 
    ControllerInfo, 
    EntityInfo, 
    MethodInfo, 
    ParameterInfo, 
    PropertyInfo,
    EndpointInfo,
    EntityRelationship
} from '../core/StaticAnalysisEngine';

export interface JavaProjectStructure {
    modules: ModuleInfo[];
    components: ComponentInfo[];
    services: ServiceInfo[];
    controllers: ControllerInfo[];
    entities: EntityInfo[];
}

export interface JavaClassInfo {
    name: string;
    packageName: string;
    filePath: string;
    annotations: JavaAnnotation[];
    methods: JavaMethodInfo[];
    fields: JavaFieldInfo[];
    superClass?: string;
    interfaces: string[];
    imports: string[];
    isAbstract: boolean;
    isInterface: boolean;
    isEnum: boolean;
    visibility: 'public' | 'protected' | 'private' | 'package';
}

export interface JavaAnnotation {
    name: string;
    parameters: Map<string, any>;
}

export interface JavaMethodInfo {
    name: string;
    returnType: string;
    parameters: JavaParameterInfo[];
    annotations: JavaAnnotation[];
    visibility: 'public' | 'protected' | 'private';
    isStatic: boolean;
    isAbstract: boolean;
    isFinal: boolean;
    throws: string[];
    bodyText?: string;
    complexity: number;
    lineCount: number;
}

export interface JavaParameterInfo {
    name: string;
    type: string;
    annotations: JavaAnnotation[];
}

export interface JavaFieldInfo {
    name: string;
    type: string;
    annotations: JavaAnnotation[];
    visibility: 'public' | 'protected' | 'private';
    isStatic: boolean;
    isFinal: boolean;
    initialValue?: string;
}

/**
 * Java Parser implementation using regex-based parsing
 * (In production, would use a proper Java parser like JavaParser or ANTLR)
 */
export class JavaParser {
    private config: JavaParserConfig;
    private parsedClasses: Map<string, JavaClassInfo> = new Map();

    constructor(config: JavaParserConfig) {
        this.config = config;
    }

    /**
     * Parse Java project structure
     */
    async parseProject(projectPath: string): Promise<JavaProjectStructure> {
        console.log('Parsing Java project structure...');
        
        const javaFiles = await this.findJavaFiles(projectPath);
        const parsedClasses: JavaClassInfo[] = [];
        
        for (const filePath of javaFiles) {
            try {
                const classInfo = await this.parseJavaFile(filePath);
                if (classInfo) {
                    parsedClasses.push(classInfo);
                    this.parsedClasses.set(classInfo.name, classInfo);
                }
            } catch (error) {
                console.warn(`Failed to parse ${filePath}: ${error}`);
            }
        }

        return this.convertToProjectStructure(parsedClasses);
    }

    /**
     * Find all Java files in the project
     */
    private async findJavaFiles(projectPath: string): Promise<string[]> {
        const files: string[] = [];
        
        for (const sourceDir of this.config.sourceDirectories) {
            const fullPath = path.join(projectPath, sourceDir);
            if (fs.existsSync(fullPath)) {
                const pattern = path.join(fullPath, '**/*.java');
                const foundFiles = await glob(pattern, {
                    ignore: this.config.excludePatterns.map(p => path.join(fullPath, p))
                });
                files.push(...foundFiles);
            }
        }
        
        return files;
    }

    /**
     * Parse a single Java file
     */
    private async parseJavaFile(filePath: string): Promise<JavaClassInfo | null> {
        const content = fs.readFileSync(filePath, 'utf-8');
        
        // Extract package name
        const packageMatch = content.match(/^\s*package\s+([a-zA-Z_$][a-zA-Z\d_$]*(?:\.[a-zA-Z_$][a-zA-Z\d_$]*)*)\s*;/m);
        const packageName = packageMatch ? packageMatch[1] : '';
        
        // Extract imports
        const imports = this.parseImports(content);
        
        // Extract class/interface/enum definition
        const classMatch = content.match(/(?:^|\n)\s*((?:public|private|protected|static|final|abstract)?\s*)+(class|interface|enum)\s+([a-zA-Z_$][a-zA-Z\d_$]*)/);
        if (!classMatch) {
            return null;
        }
        
        const className = classMatch[3];
        const classType = classMatch[2];
        const modifiers = classMatch[1].trim().split(/\s+/).filter(m => m);
        
        // Parse class annotations
        const annotations = this.parseAnnotations(content, classMatch.index || 0);
        
        // Parse methods
        const methods = this.parseMethods(content);
        
        // Parse fields
        const fields = this.parseFields(content);
        
        // Parse inheritance
        const { superClass, interfaces } = this.parseInheritance(content, className);
        
        return {
            name: className,
            packageName,
            filePath,
            annotations,
            methods,
            fields,
            superClass,
            interfaces,
            imports,
            isAbstract: modifiers.includes('abstract'),
            isInterface: classType === 'interface',
            isEnum: classType === 'enum',
            visibility: this.parseVisibility(modifiers)
        };
    }

    /**
     * Parse imports from Java file
     */
    private parseImports(content: string): string[] {
        const imports: string[] = [];
        const importRegex = /^\s*import\s+(?:static\s+)?([a-zA-Z_$][a-zA-Z\d_$]*(?:\.[a-zA-Z_$*][a-zA-Z\d_$*]*)*)\s*;/gm;
        
        let match;
        while ((match = importRegex.exec(content)) !== null) {
            imports.push(match[1]);
        }
        
        return imports;
    }

    /**
     * Parse annotations
     */
    private parseAnnotations(content: string, startIndex: number): JavaAnnotation[] {
        const annotations: JavaAnnotation[] = [];
        const annotationRegex = /@([a-zA-Z_$][a-zA-Z\d_$]*(?:\.[a-zA-Z_$][a-zA-Z\d_$]*)*)\s*(?:\((.*?)\))?/g;
        
        // Look for annotations before the class/method/field definition
        const beforeContent = content.substring(Math.max(0, startIndex - 1000), startIndex);
        
        let match;
        while ((match = annotationRegex.exec(beforeContent)) !== null) {
            const name = match[1];
            const params = match[2] ? this.parseAnnotationParameters(match[2]) : new Map();
            
            annotations.push({ name, parameters: params });
        }
        
        return annotations;
    }

    /**
     * Parse annotation parameters
     */
    private parseAnnotationParameters(paramString: string): Map<string, any> {
        const params = new Map<string, any>();
        
        if (!paramString.trim()) {
            return params;
        }
        
        // Simple parsing for common patterns
        if (!paramString.includes('=')) {
            // Single value annotation like @RequestMapping("/path")
            params.set('value', paramString.replace(/['"]/g, ''));
        } else {
            // Named parameters like @RequestMapping(value = "/path", method = RequestMethod.GET)
            const paramRegex = /(\w+)\s*=\s*([^,()]+(?:\([^)]*\))?)/g;
            let match;
            while ((match = paramRegex.exec(paramString)) !== null) {
                const key = match[1];
                let value = match[2].trim();
                
                // Remove quotes if present
                if ((value.startsWith('"') && value.endsWith('"')) || 
                    (value.startsWith("'") && value.endsWith("'"))) {
                    value = value.slice(1, -1);
                }
                
                params.set(key, value);
            }
        }
        
        return params;
    }

    /**
     * Parse methods from Java file
     */
    private parseMethods(content: string): JavaMethodInfo[] {
        const methods: JavaMethodInfo[] = [];
        
        // Regex to match method declarations
        const methodRegex = /((?:@\w+(?:\([^)]*\))?\s*)*)((?:public|private|protected|static|final|abstract|synchronized)\s+)*(\w+(?:<[^>]*>)?(?:\[\])*)\s+(\w+)\s*\(([^)]*)\)(?:\s+throws\s+([^{]+?))?\s*\{/g;
        
        let match;
        while ((match = methodRegex.exec(content)) !== null) {
            const annotationsText = match[1];
            const modifiersText = match[2] || '';
            const returnType = match[3];
            const methodName = match[4];
            const parametersText = match[5];
            const throwsText = match[6];
            const methodStart = match.index!;
            
            // Parse modifiers
            const modifiers = modifiersText.trim().split(/\s+/).filter(m => m);
            
            // Parse annotations
            const annotations = this.parseAnnotations(annotationsText, 0);
            
            // Parse parameters
            const parameters = this.parseMethodParameters(parametersText);
            
            // Parse throws clause
            const throwsClause = throwsText ? throwsText.split(',').map(t => t.trim()) : [];
            
            // Extract method body for complexity analysis
            const methodBody = this.extractMethodBody(content, methodStart);
            const complexity = this.calculateCyclomaticComplexity(methodBody);
            const lineCount = methodBody.split('\n').length;
            
            methods.push({
                name: methodName,
                returnType,
                parameters,
                annotations,
                visibility: this.parseVisibility(modifiers),
                isStatic: modifiers.includes('static'),
                isAbstract: modifiers.includes('abstract'),
                isFinal: modifiers.includes('final'),
                throws: throwsClause,
                bodyText: methodBody,
                complexity,
                lineCount
            });
        }
        
        return methods;
    }

    /**
     * Parse method parameters
     */
    private parseMethodParameters(parametersText: string): JavaParameterInfo[] {
        const parameters: JavaParameterInfo[] = [];
        
        if (!parametersText.trim()) {
            return parameters;
        }
        
        // Split by comma, but be careful with generic types
        const params = this.splitParameters(parametersText);
        
        for (const param of params) {
            const paramTrimmed = param.trim();
            if (!paramTrimmed) continue;
            
            // Parse annotations on parameter
            const annotationMatches = paramTrimmed.match(/@\w+(?:\([^)]*\))?\s*/g) || [];
            const annotations: JavaAnnotation[] = [];
            
            for (const annMatch of annotationMatches) {
                const name = annMatch.replace(/@(\w+).*/, '$1');
                annotations.push({ name, parameters: new Map() });
            }
            
            // Remove annotations to get type and name
            const withoutAnnotations = paramTrimmed.replace(/@\w+(?:\([^)]*\))?\s*/g, '');
            const parts = withoutAnnotations.trim().split(/\s+/);
            
            if (parts.length >= 2) {
                const type = parts.slice(0, -1).join(' ');
                const name = parts[parts.length - 1];
                
                parameters.push({
                    name,
                    type,
                    annotations
                });
            }
        }
        
        return parameters;
    }

    /**
     * Split parameter string by comma, handling generic types
     */
    private splitParameters(parametersText: string): string[] {
        const params: string[] = [];
        let current = '';
        let bracketDepth = 0;
        let angleDepth = 0;
        
        for (let i = 0; i < parametersText.length; i++) {
            const char = parametersText[i];
            
            if (char === '<') {
                angleDepth++;
            } else if (char === '>') {
                angleDepth--;
            } else if (char === '(' || char === '[') {
                bracketDepth++;
            } else if (char === ')' || char === ']') {
                bracketDepth--;
            } else if (char === ',' && bracketDepth === 0 && angleDepth === 0) {
                params.push(current);
                current = '';
                continue;
            }
            
            current += char;
        }
        
        if (current.trim()) {
            params.push(current);
        }
        
        return params;
    }

    /**
     * Parse fields from Java file
     */
    private parseFields(content: string): JavaFieldInfo[] {
        const fields: JavaFieldInfo[] = [];
        
        // Regex to match field declarations
        const fieldRegex = /((?:@\w+(?:\([^)]*\))?\s*)*)((?:public|private|protected|static|final|transient|volatile)\s+)*(\w+(?:<[^>]*>)?(?:\[\])*)\s+(\w+)(?:\s*=\s*([^;]+?))?\s*;/g;
        
        let match;
        while ((match = fieldRegex.exec(content)) !== null) {
            const annotationsText = match[1];
            const modifiersText = match[2] || '';
            const type = match[3];
            const name = match[4];
            const initialValue = match[5];
            
            // Parse modifiers
            const modifiers = modifiersText.trim().split(/\s+/).filter(m => m);
            
            // Parse annotations
            const annotations = this.parseAnnotations(annotationsText, 0);
            
            fields.push({
                name,
                type,
                annotations,
                visibility: this.parseVisibility(modifiers),
                isStatic: modifiers.includes('static'),
                isFinal: modifiers.includes('final'),
                initialValue: initialValue?.trim()
            });
        }
        
        return fields;
    }

    /**
     * Parse inheritance relationships
     */
    private parseInheritance(content: string, className: string): { superClass?: string; interfaces: string[] } {
        const classDeclarationRegex = new RegExp(`class\\s+${className}\\s*(?:extends\\s+(\\w+))?(?:\\s+implements\\s+([^{]+))?`, 'i');
        const match = content.match(classDeclarationRegex);
        
        if (!match) {
            return { interfaces: [] };
        }
        
        const superClass = match[1];
        const interfacesText = match[2];
        const interfaces = interfacesText ? interfacesText.split(',').map(i => i.trim()) : [];
        
        return { superClass, interfaces };
    }

    /**
     * Parse visibility modifier
     */
    private parseVisibility(modifiers: string[]): 'public' | 'protected' | 'private' | 'package' {
        if (modifiers.includes('public')) return 'public';
        if (modifiers.includes('protected')) return 'protected';
        if (modifiers.includes('private')) return 'private';
        return 'package';
    }

    /**
     * Extract method body for analysis
     */
    private extractMethodBody(content: string, methodStart: number): string {
        let braceCount = 0;
        let started = false;
        let body = '';
        
        for (let i = methodStart; i < content.length; i++) {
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
     * Calculate cyclomatic complexity of method
     */
    private calculateCyclomaticComplexity(methodBody: string): number {
        let complexity = 1; // Base complexity
        
        // Count decision points
        const decisionKeywords = ['if', 'while', 'for', 'case', 'catch', '&&', '||', '?'];
        
        for (const keyword of decisionKeywords) {
            const regex = new RegExp(`\\b${keyword}\\b`, 'g');
            const matches = methodBody.match(regex);
            if (matches) {
                complexity += matches.length;
            }
        }
        
        return complexity;
    }

    /**
     * Convert parsed classes to project structure
     */
    private convertToProjectStructure(parsedClasses: JavaClassInfo[]): JavaProjectStructure {
        const modules: ModuleInfo[] = [];
        const components: ComponentInfo[] = [];
        const services: ServiceInfo[] = [];
        const controllers: ControllerInfo[] = [];
        const entities: EntityInfo[] = [];
        
        for (const classInfo of parsedClasses) {
            // Determine component type based on annotations and package
            if (this.isController(classInfo)) {
                controllers.push(this.convertToControllerInfo(classInfo));
            } else if (this.isService(classInfo)) {
                services.push(this.convertToServiceInfo(classInfo));
            } else if (this.isEntity(classInfo)) {
                entities.push(this.convertToEntityInfo(classInfo));
            } else {
                components.push(this.convertToComponentInfo(classInfo));
            }
            
            // Create module info
            modules.push(this.convertToModuleInfo(classInfo));
        }
        
        return {
            modules,
            components,
            services,
            controllers,
            entities
        };
    }

    /**
     * Check if class is a Spring controller
     */
    private isController(classInfo: JavaClassInfo): boolean {
        return classInfo.annotations.some(ann => 
            ann.name === 'Controller' || 
            ann.name === 'RestController' ||
            ann.name.endsWith('Controller')
        );
    }

    /**
     * Check if class is a Spring service
     */
    private isService(classInfo: JavaClassInfo): boolean {
        return classInfo.annotations.some(ann => 
            ann.name === 'Service' || 
            ann.name === 'Component' ||
            ann.name.endsWith('Service')
        ) || classInfo.packageName.includes('service');
    }

    /**
     * Check if class is a JPA entity
     */
    private isEntity(classInfo: JavaClassInfo): boolean {
        return classInfo.annotations.some(ann => 
            ann.name === 'Entity' || 
            ann.name === 'Table' ||
            ann.name === 'Embeddable'
        );
    }

    /**
     * Convert to ControllerInfo
     */
    private convertToControllerInfo(classInfo: JavaClassInfo): ControllerInfo {
        const endpoints = this.extractEndpoints(classInfo);
        
        return {
            name: classInfo.name,
            path: classInfo.filePath,
            type: 'spring-controller',
            endpoints,
            methods: classInfo.methods.map(m => this.convertToMethodInfo(m)),
            dependencies: this.extractDependencies(classInfo)
        };
    }

    /**
     * Extract REST endpoints from controller
     */
    private extractEndpoints(classInfo: JavaClassInfo): EndpointInfo[] {
        const endpoints: EndpointInfo[] = [];
        const basePath = this.extractBasePath(classInfo);
        
        for (const method of classInfo.methods) {
            const mapping = this.extractMethodMapping(method);
            if (mapping) {
                endpoints.push({
                    method: mapping.httpMethod,
                    path: basePath + mapping.path,
                    parameters: method.parameters.map(p => ({
                        name: p.name,
                        type: p.type,
                        optional: false
                    })),
                    returnType: method.returnType,
                    documentation: this.extractJavaDoc(method)
                });
            }
        }
        
        return endpoints;
    }

    /**
     * Extract base path from controller
     */
    private extractBasePath(classInfo: JavaClassInfo): string {
        const requestMapping = classInfo.annotations.find(ann => 
            ann.name === 'RequestMapping' || ann.name.endsWith('Mapping')
        );
        
        if (requestMapping && requestMapping.parameters.has('value')) {
            return requestMapping.parameters.get('value') as string;
        }
        
        return '';
    }

    /**
     * Extract method mapping information
     */
    private extractMethodMapping(method: JavaMethodInfo): { httpMethod: any; path: string } | null {
        const mappingAnnotations = ['RequestMapping', 'GetMapping', 'PostMapping', 'PutMapping', 'DeleteMapping', 'PatchMapping'];
        
        for (const annotation of method.annotations) {
            if (mappingAnnotations.includes(annotation.name)) {
                const httpMethod = this.getHttpMethodFromAnnotation(annotation.name);
                const path = annotation.parameters.get('value') as string || '';
                
                return { httpMethod, path };
            }
        }
        
        return null;
    }

    /**
     * Get HTTP method from annotation name
     */
    private getHttpMethodFromAnnotation(annotationName: string): 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH' {
        switch (annotationName) {
            case 'GetMapping': return 'GET';
            case 'PostMapping': return 'POST';
            case 'PutMapping': return 'PUT';
            case 'DeleteMapping': return 'DELETE';
            case 'PatchMapping': return 'PATCH';
            default: return 'GET';
        }
    }

    /**
     * Convert to ServiceInfo
     */
    private convertToServiceInfo(classInfo: JavaClassInfo): ServiceInfo {
        return {
            name: classInfo.name,
            path: classInfo.filePath,
            type: 'spring-service',
            methods: classInfo.methods.map(m => this.convertToMethodInfo(m)),
            dependencies: this.extractDependencies(classInfo)
        };
    }

    /**
     * Convert to EntityInfo
     */
    private convertToEntityInfo(classInfo: JavaClassInfo): EntityInfo {
        const tableName = this.extractTableName(classInfo);
        const relationships = this.extractEntityRelationships(classInfo);
        
        return {
            name: classInfo.name,
            path: classInfo.filePath,
            type: 'jpa-entity',
            properties: classInfo.fields.map(f => this.convertToPropertyInfo(f)),
            relationships,
            tableName
        };
    }

    /**
     * Extract table name from entity
     */
    private extractTableName(classInfo: JavaClassInfo): string | undefined {
        const tableAnnotation = classInfo.annotations.find(ann => ann.name === 'Table');
        if (tableAnnotation && tableAnnotation.parameters.has('name')) {
            return tableAnnotation.parameters.get('name') as string;
        }
        return undefined;
    }

    /**
     * Extract entity relationships
     */
    private extractEntityRelationships(classInfo: JavaClassInfo): EntityRelationship[] {
        const relationships: EntityRelationship[] = [];
        
        for (const field of classInfo.fields) {
            const relationshipType = this.getRelationshipType(field.annotations);
            if (relationshipType) {
                relationships.push({
                    type: relationshipType,
                    targetEntity: field.type,
                    mappedBy: this.getMappedBy(field.annotations)
                });
            }
        }
        
        return relationships;
    }

    /**
     * Get relationship type from field annotations
     */
    private getRelationshipType(annotations: JavaAnnotation[]): EntityRelationship['type'] | null {
        for (const annotation of annotations) {
            switch (annotation.name) {
                case 'OneToOne': return 'one-to-one';
                case 'OneToMany': return 'one-to-many';
                case 'ManyToOne': return 'many-to-one';
                case 'ManyToMany': return 'many-to-many';
            }
        }
        return null;
    }

    /**
     * Get mappedBy value from annotations
     */
    private getMappedBy(annotations: JavaAnnotation[]): string | undefined {
        for (const annotation of annotations) {
            if (annotation.parameters.has('mappedBy')) {
                return annotation.parameters.get('mappedBy') as string;
            }
        }
        return undefined;
    }

    /**
     * Convert to ComponentInfo
     */
    private convertToComponentInfo(classInfo: JavaClassInfo): ComponentInfo {
        return {
            name: classInfo.name,
            path: classInfo.filePath,
            type: 'java-class',
            dependencies: this.extractDependencies(classInfo),
            methods: classInfo.methods.map(m => this.convertToMethodInfo(m)),
            properties: classInfo.fields.map(f => this.convertToPropertyInfo(f))
        };
    }

    /**
     * Convert to ModuleInfo
     */
    private convertToModuleInfo(classInfo: JavaClassInfo): ModuleInfo {
        return {
            name: classInfo.name,
            path: classInfo.filePath,
            type: 'java',
            dependencies: classInfo.imports,
            exports: [classInfo.name], // Simplified - would need more analysis
            imports: classInfo.imports,
            complexity: this.calculateClassComplexity(classInfo),
            loc: this.calculateLinesOfCode(classInfo)
        };
    }

    /**
     * Convert to MethodInfo
     */
    private convertToMethodInfo(method: JavaMethodInfo): MethodInfo {
        return {
            name: method.name,
            parameters: method.parameters.map(p => ({
                name: p.name,
                type: p.type,
                optional: false
            })),
            returnType: method.returnType,
            complexity: method.complexity,
            loc: method.lineCount,
            calls: this.extractMethodCalls(method),
            documentation: this.extractJavaDoc(method)
        };
    }

    /**
     * Convert to PropertyInfo
     */
    private convertToPropertyInfo(field: JavaFieldInfo): PropertyInfo {
        return {
            name: field.name,
            type: field.type,
            visibility: field.visibility,
            documentation: this.extractFieldJavaDoc(field)
        };
    }

    /**
     * Extract dependencies from class
     */
    private extractDependencies(classInfo: JavaClassInfo): string[] {
        const dependencies = new Set<string>();
        
        // Add imports
        classInfo.imports.forEach(imp => dependencies.add(imp));
        
        // Add injected dependencies
        for (const field of classInfo.fields) {
            if (field.annotations.some(ann => ann.name === 'Autowired' || ann.name === 'Inject')) {
                dependencies.add(field.type);
            }
        }
        
        return Array.from(dependencies);
    }

    /**
     * Extract method calls from method body
     */
    private extractMethodCalls(method: JavaMethodInfo): string[] {
        const calls: string[] = [];
        
        if (method.bodyText) {
            // Simple regex to find method calls
            const callRegex = /(\w+)\.(\w+)\s*\(/g;
            let match;
            while ((match = callRegex.exec(method.bodyText)) !== null) {
                calls.push(`${match[1]}.${match[2]}`);
            }
        }
        
        return calls;
    }

    /**
     * Extract JavaDoc documentation
     */
    private extractJavaDoc(method: JavaMethodInfo): string | undefined {
        // This would need to be implemented to extract JavaDoc comments
        // For now, return undefined
        return undefined;
    }

    /**
     * Extract field JavaDoc documentation
     */
    private extractFieldJavaDoc(field: JavaFieldInfo): string | undefined {
        // This would need to be implemented to extract JavaDoc comments
        // For now, return undefined
        return undefined;
    }

    /**
     * Calculate class complexity
     */
    private calculateClassComplexity(classInfo: JavaClassInfo): number {
        return classInfo.methods.reduce((total, method) => total + method.complexity, 0);
    }

    /**
     * Calculate lines of code
     */
    private calculateLinesOfCode(classInfo: JavaClassInfo): number {
        try {
            const content = fs.readFileSync(classInfo.filePath, 'utf-8');
            return content.split('\n').length;
        } catch {
            return 0;
        }
    }
}
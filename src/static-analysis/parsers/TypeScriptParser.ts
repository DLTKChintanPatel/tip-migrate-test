/**
 * TypeScript AST Parser for TIP Angular Frontend
 * 
 * Parses TypeScript source files to extract:
 * - Angular component definitions and structures
 * - Service definitions and dependency injection
 * - Module definitions and imports/exports
 * - Interface and type definitions
 * - Method signatures and implementations
 */

import * as fs from 'fs';
import * as path from 'path';
import { glob } from 'glob';
import { TypeScriptParserConfig } from '../core/AnalysisConfig';
import { 
    ModuleInfo, 
    ComponentInfo, 
    ServiceInfo, 
    ControllerInfo, 
    MethodInfo, 
    ParameterInfo, 
    PropertyInfo
} from '../core/StaticAnalysisEngine';

export interface TypeScriptProjectStructure {
    modules: ModuleInfo[];
    components: ComponentInfo[];
    services: ServiceInfo[];
    controllers: ControllerInfo[];
}

export interface TypeScriptFileInfo {
    name: string;
    filePath: string;
    imports: TypeScriptImport[];
    exports: TypeScriptExport[];
    classes: TypeScriptClassInfo[];
    interfaces: TypeScriptInterfaceInfo[];
    functions: TypeScriptFunctionInfo[];
    decorators: TypeScriptDecorator[];
}

export interface TypeScriptImport {
    module: string;
    imports: string[];
    isDefault: boolean;
    alias?: string;
}

export interface TypeScriptExport {
    name: string;
    type: 'class' | 'interface' | 'function' | 'const' | 'type';
    isDefault: boolean;
}

export interface TypeScriptClassInfo {
    name: string;
    decorators: TypeScriptDecorator[];
    extends?: string;
    implements: string[];
    properties: TypeScriptPropertyInfo[];
    methods: TypeScriptMethodInfo[];
    constructor?: TypeScriptMethodInfo;
    isAbstract: boolean;
    accessModifier: 'public' | 'private' | 'protected' | undefined;
}

export interface TypeScriptDecorator {
    name: string;
    arguments: any[];
    properties?: Map<string, any>;
}

export interface TypeScriptPropertyInfo {
    name: string;
    type: string;
    decorators: TypeScriptDecorator[];
    accessModifier: 'public' | 'private' | 'protected' | undefined;
    isStatic: boolean;
    isReadonly: boolean;
    initialValue?: string;
}

export interface TypeScriptMethodInfo {
    name: string;
    decorators: TypeScriptDecorator[];
    parameters: TypeScriptParameterInfo[];
    returnType: string;
    accessModifier: 'public' | 'private' | 'protected' | undefined;
    isStatic: boolean;
    isAbstract: boolean;
    isAsync: boolean;
    body?: string;
    complexity: number;
    lineCount: number;
}

export interface TypeScriptParameterInfo {
    name: string;
    type: string;
    isOptional: boolean;
    defaultValue?: string;
    decorators: TypeScriptDecorator[];
}

export interface TypeScriptInterfaceInfo {
    name: string;
    extends: string[];
    properties: TypeScriptInterfaceProperty[];
    methods: TypeScriptInterfaceMethod[];
}

export interface TypeScriptInterfaceProperty {
    name: string;
    type: string;
    isOptional: boolean;
}

export interface TypeScriptInterfaceMethod {
    name: string;
    parameters: TypeScriptParameterInfo[];
    returnType: string;
    isOptional: boolean;
}

export interface TypeScriptFunctionInfo {
    name: string;
    parameters: TypeScriptParameterInfo[];
    returnType: string;
    isAsync: boolean;
    isExported: boolean;
    body?: string;
    complexity: number;
    lineCount: number;
}

/**
 * TypeScript Parser implementation
 */
export class TypeScriptParser {
    private config: TypeScriptParserConfig;
    private parsedFiles: Map<string, TypeScriptFileInfo> = new Map();

    constructor(config: TypeScriptParserConfig) {
        this.config = config;
    }

    /**
     * Parse TypeScript project structure
     */
    async parseProject(projectPath: string): Promise<TypeScriptProjectStructure> {
        console.log('Parsing TypeScript project structure...');
        
        const tsFiles = await this.findTypeScriptFiles(projectPath);
        const parsedFiles: TypeScriptFileInfo[] = [];
        
        for (const filePath of tsFiles) {
            try {
                const fileInfo = await this.parseTypeScriptFile(filePath);
                if (fileInfo) {
                    parsedFiles.push(fileInfo);
                    this.parsedFiles.set(path.basename(filePath, '.ts'), fileInfo);
                }
            } catch (error) {
                console.warn(`Failed to parse ${filePath}: ${error}`);
            }
        }

        return this.convertToProjectStructure(parsedFiles);
    }

    /**
     * Find all TypeScript files in the project
     */
    private async findTypeScriptFiles(projectPath: string): Promise<string[]> {
        const files: string[] = [];
        
        for (const sourceDir of this.config.sourceDirectories) {
            const fullPath = path.join(projectPath, sourceDir);
            if (fs.existsSync(fullPath)) {
                const pattern = path.join(fullPath, '**/*.{ts,tsx}');
                const foundFiles = await glob(pattern, {
                    ignore: this.config.excludePatterns.map(p => path.join(fullPath, p))
                });
                files.push(...foundFiles);
            }
        }
        
        return files;
    }

    /**
     * Parse a single TypeScript file
     */
    private async parseTypeScriptFile(filePath: string): Promise<TypeScriptFileInfo | null> {
        const content = fs.readFileSync(filePath, 'utf-8');
        const fileName = path.basename(filePath, path.extname(filePath));
        
        return {
            name: fileName,
            filePath,
            imports: this.parseImports(content),
            exports: this.parseExports(content),
            classes: this.parseClasses(content),
            interfaces: this.parseInterfaces(content),
            functions: this.parseFunctions(content),
            decorators: this.parseFileDecorators(content)
        };
    }

    /**
     * Parse import statements
     */
    private parseImports(content: string): TypeScriptImport[] {
        const imports: TypeScriptImport[] = [];
        
        // Match various import patterns
        const importPatterns = [
            // import { A, B } from 'module'
            /import\s*\{\s*([^}]+)\s*\}\s*from\s*['"]([^'"]+)['"]/g,
            // import A from 'module'
            /import\s+([a-zA-Z_$][a-zA-Z0-9_$]*)\s+from\s*['"]([^'"]+)['"]/g,
            // import * as A from 'module'
            /import\s*\*\s*as\s+([a-zA-Z_$][a-zA-Z0-9_$]*)\s+from\s*['"]([^'"]+)['"]/g,
            // import 'module'
            /import\s*['"]([^'"]+)['"]/g
        ];
        
        for (const pattern of importPatterns) {
            let match;
            while ((match = pattern.exec(content)) !== null) {
                if (match.length === 3 && match[1] && match[2]) {
                    // Named or default imports
                    const isNamedImport = match[1].includes(',') || match[1].includes('{');
                    const importList = isNamedImport 
                        ? match[1].split(',').map(s => s.trim().replace(/[{}]/g, ''))
                        : [match[1]];
                    
                    imports.push({
                        module: match[2],
                        imports: importList,
                        isDefault: !isNamedImport && !match[0].includes('*'),
                        alias: match[0].includes(' as ') ? match[1] : undefined
                    });
                } else if (match.length === 2) {
                    // Side-effect import
                    imports.push({
                        module: match[1],
                        imports: [],
                        isDefault: false
                    });
                }
            }
        }
        
        return imports;
    }

    /**
     * Parse export statements
     */
    private parseExports(content: string): TypeScriptExport[] {
        const exports: TypeScriptExport[] = [];
        
        // Match various export patterns
        const exportPatterns = [
            // export class/interface/function/const
            /export\s+(?:abstract\s+)?(class|interface|function|const|type)\s+([a-zA-Z_$][a-zA-Z0-9_$]*)/g,
            // export default
            /export\s+default\s+(?:class|interface|function|const)?\s*([a-zA-Z_$][a-zA-Z0-9_$]*)?/g,
            // export { A, B }
            /export\s*\{\s*([^}]+)\s*\}/g
        ];
        
        for (const pattern of exportPatterns) {
            let match;
            while ((match = pattern.exec(content)) !== null) {
                if (match[1] && match[2]) {
                    // Named export with type
                    exports.push({
                        name: match[2],
                        type: match[1] as any,
                        isDefault: false
                    });
                } else if (match[0].includes('default')) {
                    // Default export
                    exports.push({
                        name: match[1] || 'default',
                        type: 'const',
                        isDefault: true
                    });
                } else if (match[1] && match[1].includes(',')) {
                    // Multiple named exports
                    const exportList = match[1].split(',').map(s => s.trim());
                    for (const exportName of exportList) {
                        exports.push({
                            name: exportName,
                            type: 'const',
                            isDefault: false
                        });
                    }
                }
            }
        }
        
        return exports;
    }

    /**
     * Parse class definitions
     */
    private parseClasses(content: string): TypeScriptClassInfo[] {
        const classes: TypeScriptClassInfo[] = [];
        
        // Match class declarations
        const classRegex = /((?:@[\w.()[\]{}'"`,\s]+\s*)*)(export\s+)?(?:abstract\s+)?class\s+([a-zA-Z_$][a-zA-Z0-9_$]*)\s*(?:extends\s+([a-zA-Z_$][a-zA-Z0-9_$]*))?\s*(?:implements\s+([^{]+))?\s*\{/g;
        
        let match;
        while ((match = classRegex.exec(content)) !== null) {
            const decoratorsText = match[1];
            const className = match[3];
            const extendsClass = match[4];
            const implementsText = match[5];
            const classStart = match.index!;
            
            const decorators = this.parseDecorators(decoratorsText);
            const implements = implementsText ? implementsText.split(',').map(i => i.trim()) : [];
            
            // Extract class body
            const classBody = this.extractClassBody(content, classStart);
            
            // Parse class members
            const properties = this.parseClassProperties(classBody);
            const methods = this.parseClassMethods(classBody);
            const constructor = this.parseConstructor(classBody);
            
            classes.push({
                name: className,
                decorators,
                extends: extendsClass,
                implements,
                properties,
                methods,
                constructor,
                isAbstract: match[0].includes('abstract'),
                accessModifier: undefined // Classes don't have access modifiers in TS
            });
        }
        
        return classes;
    }

    /**
     * Parse decorators
     */
    private parseDecorators(decoratorsText: string): TypeScriptDecorator[] {
        const decorators: TypeScriptDecorator[] = [];
        
        if (!decoratorsText) {
            return decorators;
        }
        
        const decoratorRegex = /@([a-zA-Z_$][a-zA-Z0-9_$.]*)\s*(?:\(([^)]*(?:\([^)]*\)[^)]*)*)\))?/g;
        
        let match;
        while ((match = decoratorRegex.exec(decoratorsText)) !== null) {
            const name = match[1];
            const args = match[2];
            
            let parsedArgs: any[] = [];
            let properties: Map<string, any> | undefined;
            
            if (args) {
                // Parse decorator arguments/properties
                if (args.trim().startsWith('{')) {
                    // Object literal
                    properties = this.parseObjectLiteral(args);
                } else {
                    // Function arguments
                    parsedArgs = this.parseDecoratorArguments(args);
                }
            }
            
            decorators.push({
                name,
                arguments: parsedArgs,
                properties
            });
        }
        
        return decorators;
    }

    /**
     * Parse object literal in decorator
     */
    private parseObjectLiteral(objectText: string): Map<string, any> {
        const properties = new Map<string, any>();
        
        // Simple parsing for common patterns
        const propRegex = /([a-zA-Z_$][a-zA-Z0-9_$]*)\s*:\s*([^,}]+)/g;
        
        let match;
        while ((match = propRegex.exec(objectText)) !== null) {
            const key = match[1];
            let value = match[2].trim();
            
            // Remove quotes if present
            if ((value.startsWith('"') && value.endsWith('"')) || 
                (value.startsWith("'") && value.endsWith("'"))) {
                value = value.slice(1, -1);
            } else if (value === 'true' || value === 'false') {
                value = value === 'true';
            } else if (!isNaN(Number(value))) {
                value = Number(value);
            }
            
            properties.set(key, value);
        }
        
        return properties;
    }

    /**
     * Parse decorator arguments
     */
    private parseDecoratorArguments(argsText: string): any[] {
        const args: any[] = [];
        
        // Split by comma, but be careful with nested structures
        const splitArgs = this.splitArguments(argsText);
        
        for (const arg of splitArgs) {
            const trimmed = arg.trim();
            
            // Try to parse as different types
            if (trimmed === 'true' || trimmed === 'false') {
                args.push(trimmed === 'true');
            } else if (!isNaN(Number(trimmed))) {
                args.push(Number(trimmed));
            } else if ((trimmed.startsWith('"') && trimmed.endsWith('"')) || 
                      (trimmed.startsWith("'") && trimmed.endsWith("'"))) {
                args.push(trimmed.slice(1, -1));
            } else {
                args.push(trimmed);
            }
        }
        
        return args;
    }

    /**
     * Split arguments by comma, handling nested structures
     */
    private splitArguments(argsText: string): string[] {
        const args: string[] = [];
        let current = '';
        let depth = 0;
        
        for (let i = 0; i < argsText.length; i++) {
            const char = argsText[i];
            
            if (char === '(' || char === '[' || char === '{') {
                depth++;
            } else if (char === ')' || char === ']' || char === '}') {
                depth--;
            } else if (char === ',' && depth === 0) {
                args.push(current.trim());
                current = '';
                continue;
            }
            
            current += char;
        }
        
        if (current.trim()) {
            args.push(current.trim());
        }
        
        return args;
    }

    /**
     * Extract class body
     */
    private extractClassBody(content: string, classStart: number): string {
        let braceCount = 0;
        let started = false;
        let body = '';
        
        for (let i = classStart; i < content.length; i++) {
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
     * Parse class properties
     */
    private parseClassProperties(classBody: string): TypeScriptPropertyInfo[] {
        const properties: TypeScriptPropertyInfo[] = [];
        
        // Match property declarations
        const propRegex = /((?:@[\w.()[\]{}'"`,\s]+\s*)*)((?:public|private|protected)\s+)?(?:(static)\s+)?(?:(readonly)\s+)?([a-zA-Z_$][a-zA-Z0-9_$]*)\s*(?::\s*([^=;]+))?\s*(?:=\s*([^;]+))?\s*;/g;
        
        let match;
        while ((match = propRegex.exec(classBody)) !== null) {
            const decoratorsText = match[1];
            const accessModifier = match[2]?.trim() as any;
            const isStatic = !!match[3];
            const isReadonly = !!match[4];
            const name = match[5];
            const type = match[6]?.trim() || 'any';
            const initialValue = match[7]?.trim();
            
            const decorators = this.parseDecorators(decoratorsText);
            
            properties.push({
                name,
                type,
                decorators,
                accessModifier,
                isStatic,
                isReadonly,
                initialValue
            });
        }
        
        return properties;
    }

    /**
     * Parse class methods
     */
    private parseClassMethods(classBody: string): TypeScriptMethodInfo[] {
        const methods: TypeScriptMethodInfo[] = [];
        
        // Match method declarations
        const methodRegex = /((?:@[\w.()[\]{}'"`,\s]+\s*)*)((?:public|private|protected)\s+)?(?:(static)\s+)?(?:(abstract)\s+)?(?:(async)\s+)?([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\(([^)]*)\)\s*(?::\s*([^{]+))?\s*\{/g;
        
        let match;
        while ((match = methodRegex.exec(classBody)) !== null) {
            const decoratorsText = match[1];
            const accessModifier = match[2]?.trim() as any;
            const isStatic = !!match[3];
            const isAbstract = !!match[4];
            const isAsync = !!match[5];
            const name = match[6];
            const parametersText = match[7];
            const returnType = match[8]?.trim() || 'void';
            const methodStart = match.index!;
            
            // Skip constructor
            if (name === 'constructor') {
                continue;
            }
            
            const decorators = this.parseDecorators(decoratorsText);
            const parameters = this.parseMethodParameters(parametersText);
            
            // Extract method body for complexity analysis
            const methodBody = this.extractMethodBody(classBody, methodStart);
            const complexity = this.calculateCyclomaticComplexity(methodBody);
            const lineCount = methodBody.split('\n').length;
            
            methods.push({
                name,
                decorators,
                parameters,
                returnType,
                accessModifier,
                isStatic,
                isAbstract,
                isAsync,
                body: methodBody,
                complexity,
                lineCount
            });
        }
        
        return methods;
    }

    /**
     * Parse constructor
     */
    private parseConstructor(classBody: string): TypeScriptMethodInfo | undefined {
        const constructorRegex = /((?:@[\w.()[\]{}'"`,\s]+\s*)*)constructor\s*\(([^)]*)\)\s*\{/;
        const match = classBody.match(constructorRegex);
        
        if (!match) {
            return undefined;
        }
        
        const decoratorsText = match[1];
        const parametersText = match[2];
        const constructorStart = match.index!;
        
        const decorators = this.parseDecorators(decoratorsText);
        const parameters = this.parseMethodParameters(parametersText);
        
        // Extract constructor body
        const constructorBody = this.extractMethodBody(classBody, constructorStart);
        const complexity = this.calculateCyclomaticComplexity(constructorBody);
        const lineCount = constructorBody.split('\n').length;
        
        return {
            name: 'constructor',
            decorators,
            parameters,
            returnType: 'void',
            accessModifier: 'public',
            isStatic: false,
            isAbstract: false,
            isAsync: false,
            body: constructorBody,
            complexity,
            lineCount
        };
    }

    /**
     * Parse method parameters
     */
    private parseMethodParameters(parametersText: string): TypeScriptParameterInfo[] {
        const parameters: TypeScriptParameterInfo[] = [];
        
        if (!parametersText.trim()) {
            return parameters;
        }
        
        // Split parameters by comma, handling generic types and default values
        const params = this.splitParameters(parametersText);
        
        for (const param of params) {
            const paramTrimmed = param.trim();
            if (!paramTrimmed) continue;
            
            // Parse decorators on parameter
            const decoratorMatches = paramTrimmed.match(/@[\w.()[\]{}'"`,\s]+/g) || [];
            const decorators: TypeScriptDecorator[] = [];
            
            for (const decoratorText of decoratorMatches) {
                decorators.push(...this.parseDecorators(decoratorText));
            }
            
            // Remove decorators to get parameter info
            const withoutDecorators = paramTrimmed.replace(/@[\w.()[\]{}'"`,\s]+/g, '').trim();
            
            // Parse parameter name, type, optional, and default value
            const paramMatch = withoutDecorators.match(/^([a-zA-Z_$][a-zA-Z0-9_$]*)(\?)?(?:\s*:\s*([^=]+))?(?:\s*=\s*(.+))?$/);
            
            if (paramMatch) {
                const name = paramMatch[1];
                const isOptional = !!paramMatch[2];
                const type = paramMatch[3]?.trim() || 'any';
                const defaultValue = paramMatch[4]?.trim();
                
                parameters.push({
                    name,
                    type,
                    isOptional,
                    defaultValue,
                    decorators
                });
            }
        }
        
        return parameters;
    }

    /**
     * Split parameters by comma, handling generic types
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
     * Parse interface definitions
     */
    private parseInterfaces(content: string): TypeScriptInterfaceInfo[] {
        const interfaces: TypeScriptInterfaceInfo[] = [];
        
        // Match interface declarations
        const interfaceRegex = /interface\s+([a-zA-Z_$][a-zA-Z0-9_$]*)\s*(?:extends\s+([^{]+))?\s*\{/g;
        
        let match;
        while ((match = interfaceRegex.exec(content)) !== null) {
            const interfaceName = match[1];
            const extendsText = match[2];
            const interfaceStart = match.index!;
            
            const extends_ = extendsText ? extendsText.split(',').map(i => i.trim()) : [];
            
            // Extract interface body
            const interfaceBody = this.extractClassBody(content, interfaceStart);
            
            // Parse interface members
            const properties = this.parseInterfaceProperties(interfaceBody);
            const methods = this.parseInterfaceMethods(interfaceBody);
            
            interfaces.push({
                name: interfaceName,
                extends: extends_,
                properties,
                methods
            });
        }
        
        return interfaces;
    }

    /**
     * Parse interface properties
     */
    private parseInterfaceProperties(interfaceBody: string): TypeScriptInterfaceProperty[] {
        const properties: TypeScriptInterfaceProperty[] = [];
        
        // Match property declarations
        const propRegex = /([a-zA-Z_$][a-zA-Z0-9_$]*)(\?)?:\s*([^;]+);/g;
        
        let match;
        while ((match = propRegex.exec(interfaceBody)) !== null) {
            const name = match[1];
            const isOptional = !!match[2];
            const type = match[3].trim();
            
            properties.push({
                name,
                type,
                isOptional
            });
        }
        
        return properties;
    }

    /**
     * Parse interface methods
     */
    private parseInterfaceMethods(interfaceBody: string): TypeScriptInterfaceMethod[] {
        const methods: TypeScriptInterfaceMethod[] = [];
        
        // Match method signatures
        const methodRegex = /([a-zA-Z_$][a-zA-Z0-9_$]*)(\?)?\s*\(([^)]*)\)\s*:\s*([^;]+);/g;
        
        let match;
        while ((match = methodRegex.exec(interfaceBody)) !== null) {
            const name = match[1];
            const isOptional = !!match[2];
            const parametersText = match[3];
            const returnType = match[4].trim();
            
            const parameters = this.parseMethodParameters(parametersText);
            
            methods.push({
                name,
                parameters,
                returnType,
                isOptional
            });
        }
        
        return methods;
    }

    /**
     * Parse standalone functions
     */
    private parseFunctions(content: string): TypeScriptFunctionInfo[] {
        const functions: TypeScriptFunctionInfo[] = [];
        
        // Match function declarations
        const functionRegex = /(export\s+)?(?:async\s+)?function\s+([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\(([^)]*)\)\s*(?::\s*([^{]+))?\s*\{/g;
        
        let match;
        while ((match = functionRegex.exec(content)) !== null) {
            const isExported = !!match[1];
            const name = match[2];
            const parametersText = match[3];
            const returnType = match[4]?.trim() || 'void';
            const functionStart = match.index!;
            
            const parameters = this.parseMethodParameters(parametersText);
            
            // Extract function body for complexity analysis
            const functionBody = this.extractMethodBody(content, functionStart);
            const complexity = this.calculateCyclomaticComplexity(functionBody);
            const lineCount = functionBody.split('\n').length;
            
            functions.push({
                name,
                parameters,
                returnType,
                isAsync: match[0].includes('async'),
                isExported,
                body: functionBody,
                complexity,
                lineCount
            });
        }
        
        return functions;
    }

    /**
     * Parse file-level decorators
     */
    private parseFileDecorators(content: string): TypeScriptDecorator[] {
        // This would parse decorators that are not associated with classes, methods, or properties
        // For now, return empty array
        return [];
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
     * Calculate cyclomatic complexity
     */
    private calculateCyclomaticComplexity(methodBody: string): number {
        let complexity = 1; // Base complexity
        
        // Count decision points
        const decisionKeywords = ['if', 'while', 'for', 'case', 'catch', '&&', '||', '?', 'switch'];
        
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
     * Convert parsed files to project structure
     */
    private convertToProjectStructure(parsedFiles: TypeScriptFileInfo[]): TypeScriptProjectStructure {
        const modules: ModuleInfo[] = [];
        const components: ComponentInfo[] = [];
        const services: ServiceInfo[] = [];
        const controllers: ControllerInfo[] = [];
        
        for (const fileInfo of parsedFiles) {
            // Process classes
            for (const classInfo of fileInfo.classes) {
                if (this.isAngularComponent(classInfo)) {
                    components.push(this.convertToAngularComponent(classInfo, fileInfo));
                } else if (this.isAngularService(classInfo)) {
                    services.push(this.convertToAngularService(classInfo, fileInfo));
                } else if (this.isAngularController(classInfo)) {
                    controllers.push(this.convertToAngularController(classInfo, fileInfo));
                }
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
     * Check if class is an Angular component
     */
    private isAngularComponent(classInfo: TypeScriptClassInfo): boolean {
        return classInfo.decorators.some(decorator => decorator.name === 'Component');
    }

    /**
     * Check if class is an Angular service
     */
    private isAngularService(classInfo: TypeScriptClassInfo): boolean {
        return classInfo.decorators.some(decorator => 
            decorator.name === 'Injectable' || 
            decorator.name === 'Service'
        ) || classInfo.name.endsWith('Service');
    }

    /**
     * Check if class is an Angular controller (for AngularJS hybrid)
     */
    private isAngularController(classInfo: TypeScriptClassInfo): boolean {
        return classInfo.name.endsWith('Controller') || 
               classInfo.decorators.some(decorator => decorator.name === 'Controller');
    }

    /**
     * Convert to Angular component
     */
    private convertToAngularComponent(classInfo: TypeScriptClassInfo, fileInfo: TypeScriptFileInfo): ComponentInfo {
        const componentDecorator = classInfo.decorators.find(d => d.name === 'Component');
        const templatePath = componentDecorator?.properties?.get('templateUrl') as string;
        const stylesPaths = componentDecorator?.properties?.get('styleUrls') as string[];
        
        return {
            name: classInfo.name,
            path: fileInfo.filePath,
            type: 'angular-component',
            dependencies: this.extractDependencies(fileInfo),
            methods: classInfo.methods.map(m => this.convertToMethodInfo(m)),
            properties: classInfo.properties.map(p => this.convertToPropertyInfo(p)),
            templatePath,
            stylesPaths
        };
    }

    /**
     * Convert to Angular service
     */
    private convertToAngularService(classInfo: TypeScriptClassInfo, fileInfo: TypeScriptFileInfo): ServiceInfo {
        return {
            name: classInfo.name,
            path: fileInfo.filePath,
            type: 'angular-service',
            methods: classInfo.methods.map(m => this.convertToMethodInfo(m)),
            dependencies: this.extractDependencies(fileInfo)
        };
    }

    /**
     * Convert to Angular controller
     */
    private convertToAngularController(classInfo: TypeScriptClassInfo, fileInfo: TypeScriptFileInfo): ControllerInfo {
        return {
            name: classInfo.name,
            path: fileInfo.filePath,
            type: 'angular-controller',
            methods: classInfo.methods.map(m => this.convertToMethodInfo(m)),
            dependencies: this.extractDependencies(fileInfo)
        };
    }

    /**
     * Convert to module info
     */
    private convertToModuleInfo(fileInfo: TypeScriptFileInfo): ModuleInfo {
        const dependencies = fileInfo.imports.map(imp => imp.module);
        const exports = fileInfo.exports.map(exp => exp.name);
        const imports = dependencies;
        
        const complexity = fileInfo.classes.reduce((total, cls) => 
            total + cls.methods.reduce((methodTotal, method) => methodTotal + method.complexity, 0), 0
        ) + fileInfo.functions.reduce((total, func) => total + func.complexity, 0);
        
        const loc = this.calculateLinesOfCode(fileInfo.filePath);
        
        return {
            name: fileInfo.name,
            path: fileInfo.filePath,
            type: 'typescript',
            dependencies,
            exports,
            imports,
            complexity,
            loc
        };
    }

    /**
     * Convert to MethodInfo
     */
    private convertToMethodInfo(method: TypeScriptMethodInfo): MethodInfo {
        return {
            name: method.name,
            parameters: method.parameters.map(p => ({
                name: p.name,
                type: p.type,
                optional: p.isOptional
            })),
            returnType: method.returnType,
            complexity: method.complexity,
            loc: method.lineCount,
            calls: this.extractMethodCalls(method),
            documentation: this.extractTSDoc(method)
        };
    }

    /**
     * Convert to PropertyInfo
     */
    private convertToPropertyInfo(property: TypeScriptPropertyInfo): PropertyInfo {
        return {
            name: property.name,
            type: property.type,
            visibility: property.accessModifier || 'public',
            documentation: this.extractPropertyDoc(property)
        };
    }

    /**
     * Extract dependencies from file
     */
    private extractDependencies(fileInfo: TypeScriptFileInfo): string[] {
        return fileInfo.imports.map(imp => imp.module);
    }

    /**
     * Extract method calls from method body
     */
    private extractMethodCalls(method: TypeScriptMethodInfo): string[] {
        const calls: string[] = [];
        
        if (method.body) {
            // Simple regex to find method calls
            const callRegex = /(\w+)\.(\w+)\s*\(/g;
            let match;
            while ((match = callRegex.exec(method.body)) !== null) {
                calls.push(`${match[1]}.${match[2]}`);
            }
        }
        
        return calls;
    }

    /**
     * Extract TSDoc documentation
     */
    private extractTSDoc(method: TypeScriptMethodInfo): string | undefined {
        // This would need to be implemented to extract TSDoc comments
        return undefined;
    }

    /**
     * Extract property documentation
     */
    private extractPropertyDoc(property: TypeScriptPropertyInfo): string | undefined {
        // This would need to be implemented to extract property documentation
        return undefined;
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
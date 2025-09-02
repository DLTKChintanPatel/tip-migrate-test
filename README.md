# TIP Static Analysis Engine

A comprehensive static code analysis engine specifically designed for the TIP (Total Integrated Quality) system. This engine provides deep insights into code quality, architecture compliance, and technical debt across the hybrid Java Spring backend and Angular/AngularJS frontend.

## 🚀 Features

### Core Capabilities
- **AST Parsing**: Complete Abstract Syntax Tree analysis for Java, TypeScript, and JavaScript
- **Dependency Analysis**: Module relationship mapping and circular dependency detection
- **Call Graph Generation**: Method/function call relationship analysis
- **Architecture Compliance**: Validation against architectural patterns and coding standards
- **Code Quality Assessment**: Comprehensive quality metrics and code smell detection
- **Cross-Language Analysis**: Integration point analysis between Java and JavaScript layers
- **Impact Analysis**: Change impact assessment and modification risk evaluation
- **Documentation Gap Detection**: Identification of missing or inadequate documentation
- **Complexity Metrics**: Cyclomatic complexity, cognitive complexity, and maintainability indices

### TIP-Specific Analysis
- **Spring Framework Validation**: Annotation compliance and dependency injection analysis
- **Angular Component Analysis**: Component structure and lifecycle validation
- **AngularJS Legacy Support**: Hybrid application analysis and migration assistance
- **Multi-Database Support**: Analysis of Oracle and SQL Server specific code patterns
- **DevExtreme Integration**: UI component usage analysis and optimization suggestions

## 📦 Installation

```bash
npm install
npm run build
```

## 🔧 Usage

### Command Line Interface

```bash
# Analyze entire TIP codebase
npm run demo

# Basic analysis
node dist/cli.js analyze --project-path ./code

# Generate JSON report
node dist/cli.js analyze --format json --output analysis.json
```

## 📊 Analysis Results

The engine provides comprehensive analysis results including:
- Architecture compliance scoring and violations
- Code quality metrics and technical debt assessment
- Dependency analysis with circular dependency detection
- Call graph analysis with dead code identification
- Cross-language integration point analysis

## Built for TIP Quality Management System

This static analysis engine is specifically designed for the TIP (Total Integrated Quality) enterprise quality management system with hybrid Angular/AngularJS frontend and Java Spring backend.
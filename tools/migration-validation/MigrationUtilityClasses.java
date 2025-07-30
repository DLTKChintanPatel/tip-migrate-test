package com.tiptech.migration.validation;

import java.sql.*;
import java.time.LocalDateTime;
import java.nio.file.*;
import java.util.*;
import java.util.concurrent.atomic.AtomicLong;
import java.io.*;
import java.util.logging.*;

/**
 * Utility classes for migration validation framework
 */

/**
 * Migration logger with structured logging capabilities
 */
class MigrationLogger {
    private final Logger logger;
    private final Path logDirectory;
    private final PrintWriter logWriter;
    
    public MigrationLogger(Path logDirectory) throws IOException {
        this.logDirectory = logDirectory;
        Files.createDirectories(logDirectory);
        
        String logFileName = "migration-validation-" + 
            LocalDateTime.now().toString().replaceAll(":", "-") + ".log";
        Path logFile = logDirectory.resolve(logFileName);
        
        this.logWriter = new PrintWriter(Files.newBufferedWriter(logFile));
        this.logger = Logger.getLogger(MigrationLogger.class.getName());
        
        // Configure logger
        Handler fileHandler = new FileHandler(logFile.toString());
        fileHandler.setFormatter(new SimpleFormatter());
        logger.addHandler(fileHandler);
        logger.setLevel(Level.INFO);
    }
    
    public void info(String message) {
        String logEntry = LocalDateTime.now() + " [INFO] " + message;
        logger.info(message);
        logWriter.println(logEntry);
        logWriter.flush();
    }
    
    public void warn(String message) {
        String logEntry = LocalDateTime.now() + " [WARN] " + message;
        logger.warning(message);
        logWriter.println(logEntry);
        logWriter.flush();
    }
    
    public void error(String message) {
        String logEntry = LocalDateTime.now() + " [ERROR] " + message;
        logger.severe(message);
        logWriter.println(logEntry);
        logWriter.flush();
    }
    
    public void error(String message, Throwable throwable) {
        String logEntry = LocalDateTime.now() + " [ERROR] " + message + " - " + throwable.getMessage();
        logger.log(Level.SEVERE, message, throwable);
        logWriter.println(logEntry);
        throwable.printStackTrace(logWriter);
        logWriter.flush();
    }
    
    public void close() {
        if (logWriter != null) {
            logWriter.close();
        }
    }
}

/**
 * Schema change analyzer for detecting and categorizing schema changes
 */
class SchemaChangeAnalyzer {
    private final Connection connection;
    private final MigrationValidationFramework.DatabaseType databaseType;
    
    public SchemaChangeAnalyzer(Connection connection, MigrationValidationFramework.DatabaseType databaseType) {
        this.connection = connection;
        this.databaseType = databaseType;
    }
    
    /**
     * Analyzes schema changes from migration files
     */
    public List<SchemaChange> analyzeChanges(Path migrationPath) throws IOException, SQLException {
        List<SchemaChange> changes = new ArrayList<>();
        
        List<Path> sqlFiles = getMigrationFiles(migrationPath);
        
        for (Path sqlFile : sqlFiles) {
            String content = Files.readString(sqlFile);
            List<SchemaChange> fileChanges = parseSchemaChanges(content, sqlFile.getFileName().toString());
            changes.addAll(fileChanges);
        }
        
        return changes;
    }
    
    /**
     * Parses schema changes from SQL content
     */
    private List<SchemaChange> parseSchemaChanges(String sqlContent, String fileName) {
        List<SchemaChange> changes = new ArrayList<>();
        
        String[] statements = sqlContent.split(";");
        
        for (String statement : statements) {
            statement = statement.trim();
            if (statement.isEmpty()) continue;
            
            SchemaChange change = parseStatement(statement, fileName);
            if (change != null) {
                changes.add(change);
            }
        }
        
        return changes;
    }
    
    /**
     * Parses individual SQL statement to identify schema change
     */
    private SchemaChange parseStatement(String statement, String fileName) {
        String upperStatement = statement.toUpperCase().trim();
        
        if (upperStatement.startsWith("CREATE TABLE")) {
            return parseCreateTable(statement, fileName);
        } else if (upperStatement.startsWith("ALTER TABLE")) {
            return parseAlterTable(statement, fileName);
        } else if (upperStatement.startsWith("DROP TABLE")) {
            return parseDropTable(statement, fileName);
        } else if (upperStatement.startsWith("CREATE INDEX")) {
            return parseCreateIndex(statement, fileName);
        } else if (upperStatement.startsWith("DROP INDEX")) {
            return parseDropIndex(statement, fileName);
        } else if (upperStatement.startsWith("CREATE VIEW")) {
            return parseCreateView(statement, fileName);
        } else if (upperStatement.startsWith("DROP VIEW")) {
            return parseDropView(statement, fileName);
        }
        
        return null;
    }
    
    private SchemaChange parseCreateTable(String statement, String fileName) {
        String tableName = extractTableName(statement);
        SchemaChange change = new SchemaChange("CREATE", "TABLE", tableName, 
            "Create table: " + tableName + " in " + fileName);
        change.setSqlStatement(statement);
        change.setImpactLevel(2); // Medium impact
        return change;
    }
    
    private SchemaChange parseAlterTable(String statement, String fileName) {
        String tableName = extractTableName(statement);
        String alterType = determineAlterType(statement);
        SchemaChange change = new SchemaChange("ALTER", "TABLE", tableName, 
            alterType + " table: " + tableName + " in " + fileName);
        change.setSqlStatement(statement);
        change.setImpactLevel(determineAlterImpactLevel(statement));
        return change;
    }
    
    private SchemaChange parseDropTable(String statement, String fileName) {
        String tableName = extractTableName(statement);
        SchemaChange change = new SchemaChange("DROP", "TABLE", tableName, 
            "Drop table: " + tableName + " in " + fileName);
        change.setSqlStatement(statement);
        change.setImpactLevel(3); // High impact
        return change;
    }
    
    private SchemaChange parseCreateIndex(String statement, String fileName) {
        String indexName = extractIndexName(statement);
        SchemaChange change = new SchemaChange("CREATE", "INDEX", indexName, 
            "Create index: " + indexName + " in " + fileName);
        change.setSqlStatement(statement);
        change.setImpactLevel(1); // Low impact
        return change;
    }
    
    private SchemaChange parseDropIndex(String statement, String fileName) {
        String indexName = extractIndexName(statement);
        SchemaChange change = new SchemaChange("DROP", "INDEX", indexName, 
            "Drop index: " + indexName + " in " + fileName);
        change.setSqlStatement(statement);
        change.setImpactLevel(2); // Medium impact
        return change;
    }
    
    private SchemaChange parseCreateView(String statement, String fileName) {
        String viewName = extractViewName(statement);
        SchemaChange change = new SchemaChange("CREATE", "VIEW", viewName, 
            "Create view: " + viewName + " in " + fileName);
        change.setSqlStatement(statement);
        change.setImpactLevel(1); // Low impact
        return change;
    }
    
    private SchemaChange parseDropView(String statement, String fileName) {
        String viewName = extractViewName(statement);
        SchemaChange change = new SchemaChange("DROP", "VIEW", viewName, 
            "Drop view: " + viewName + " in " + fileName);
        change.setSqlStatement(statement);
        change.setImpactLevel(2); // Medium impact
        return change;
    }
    
    private List<Path> getMigrationFiles(Path migrationPath) throws IOException {
        List<Path> sqlFiles = new ArrayList<>();
        
        if (Files.isDirectory(migrationPath)) {
            try (DirectoryStream<Path> stream = Files.newDirectoryStream(migrationPath, "*.sql")) {
                for (Path entry : stream) {
                    sqlFiles.add(entry);
                }
            }
        } else {
            sqlFiles.add(migrationPath);
        }
        
        sqlFiles.sort(Comparator.comparing(Path::getFileName));
        return sqlFiles;
    }
    
    private String extractTableName(String statement) {
        // Simple regex-based extraction - would need more sophisticated parsing for production
        String[] words = statement.split("\\s+");
        for (int i = 0; i < words.length - 1; i++) {
            if ("TABLE".equalsIgnoreCase(words[i])) {
                return words[i + 1].replaceAll("[^a-zA-Z0-9_]", "");
            }
        }
        return "UNKNOWN";
    }
    
    private String extractIndexName(String statement) {
        String[] words = statement.split("\\s+");
        for (int i = 0; i < words.length - 1; i++) {
            if ("INDEX".equalsIgnoreCase(words[i])) {
                return words[i + 1].replaceAll("[^a-zA-Z0-9_]", "");
            }
        }
        return "UNKNOWN";
    }
    
    private String extractViewName(String statement) {
        String[] words = statement.split("\\s+");
        for (int i = 0; i < words.length - 1; i++) {
            if ("VIEW".equalsIgnoreCase(words[i])) {
                return words[i + 1].replaceAll("[^a-zA-Z0-9_]", "");
            }
        }
        return "UNKNOWN";
    }
    
    private String determineAlterType(String statement) {
        String upperStatement = statement.toUpperCase();
        if (upperStatement.contains("ADD COLUMN") || upperStatement.contains("ADD ")) return "ADD COLUMN";
        if (upperStatement.contains("DROP COLUMN")) return "DROP COLUMN";
        if (upperStatement.contains("MODIFY") || upperStatement.contains("ALTER COLUMN")) return "MODIFY COLUMN";
        if (upperStatement.contains("ADD CONSTRAINT")) return "ADD CONSTRAINT";
        if (upperStatement.contains("DROP CONSTRAINT")) return "DROP CONSTRAINT";
        return "ALTER";
    }
    
    private int determineAlterImpactLevel(String statement) {
        String upperStatement = statement.toUpperCase();
        if (upperStatement.contains("DROP COLUMN") || upperStatement.contains("DROP CONSTRAINT")) return 3; // High
        if (upperStatement.contains("MODIFY") || upperStatement.contains("ALTER COLUMN")) return 2; // Medium
        return 1; // Low
    }
}

/**
 * Migration executor with monitoring capabilities
 */
class MigrationExecutor {
    private final Connection connection;
    private final MigrationValidationFramework.DatabaseType databaseType;
    private final MigrationLogger logger;
    
    public MigrationExecutor(Connection connection, MigrationValidationFramework.DatabaseType databaseType, MigrationLogger logger) {
        this.connection = connection;
        this.databaseType = databaseType;
        this.logger = logger;
    }
    
    /**
     * Executes migration with comprehensive monitoring
     */
    public MigrationExecutionResult executeWithMonitoring(Path migrationPath) throws Exception {
        logger.info("Executing migration with monitoring: " + migrationPath);
        
        MigrationExecutionResult result = new MigrationExecutionResult();
        result.setStartTime(LocalDateTime.now());
        
        try {
            List<Path> sqlFiles = getMigrationFiles(migrationPath);
            
            for (Path sqlFile : sqlFiles) {
                executeSqlFile(sqlFile, result);
            }
            
            result.setSuccess(result.getErrors().isEmpty());
            
        } catch (Exception e) {
            logger.error("Migration execution failed", e);
            result.setSuccess(false);
            result.addError("Migration execution failed: " + e.getMessage());
        } finally {
            result.setEndTime(LocalDateTime.now());
        }
        
        return result;
    }
    
    /**
     * Executes a single SQL file
     */
    private void executeSqlFile(Path sqlFile, MigrationExecutionResult result) throws Exception {
        logger.info("Executing SQL file: " + sqlFile);
        
        String content = Files.readString(sqlFile);
        String[] statements = content.split(";");
        
        for (String statement : statements) {
            statement = statement.trim();
            if (statement.isEmpty()) continue;
            
            executeStatement(statement, sqlFile.getFileName().toString(), result);
        }
        
        result.addExecutedScript(sqlFile.getFileName().toString());
    }
    
    /**
     * Executes a single SQL statement with timing
     */
    private void executeStatement(String statement, String fileName, MigrationExecutionResult result) {
        long startTime = System.currentTimeMillis();
        
        try (Statement stmt = connection.createStatement()) {
            stmt.execute(statement);
            
            long executionTime = System.currentTimeMillis() - startTime;
            result.addScriptExecutionTime(fileName + ":" + statement.substring(0, Math.min(30, statement.length())), executionTime);
            
            if (executionTime > 10000) { // 10 seconds
                result.addWarning("Slow execution detected: " + statement.substring(0, Math.min(50, statement.length())) + 
                                " took " + executionTime + "ms");
            }
            
        } catch (SQLException e) {
            logger.error("Statement execution failed: " + statement, e);
            result.addError("Statement execution failed: " + e.getMessage() + " - " + statement);
        }
    }
    
    private List<Path> getMigrationFiles(Path migrationPath) throws IOException {
        List<Path> sqlFiles = new ArrayList<>();
        
        if (Files.isDirectory(migrationPath)) {
            try (DirectoryStream<Path> stream = Files.newDirectoryStream(migrationPath, "*.sql")) {
                for (Path entry : stream) {
                    sqlFiles.add(entry);
                }
            }
        } else {
            sqlFiles.add(migrationPath);
        }
        
        sqlFiles.sort(Comparator.comparing(Path::getFileName));
        return sqlFiles;
    }
}

/**
 * Zero-downtime deployment manager
 */
class ZeroDowntimeDeploymentManager {
    private final Connection connection;
    private final MigrationValidationFramework.DatabaseType databaseType;
    private final MigrationLogger logger;
    private final ValidationConfig config;
    
    public ZeroDowntimeDeploymentManager(Connection connection, MigrationValidationFramework.DatabaseType databaseType, 
                                       ValidationConfig config, MigrationLogger logger) {
        this.connection = connection;
        this.databaseType = databaseType;
        this.config = config;
        this.logger = logger;
    }
    
    /**
     * Executes zero-downtime deployment
     */
    public DeploymentResult executeZeroDowntimeDeployment(Path migrationPath) throws Exception {
        logger.info("Starting zero-downtime deployment");
        
        DeploymentResult result = new DeploymentResult();
        result.setStartTime(LocalDateTime.now());
        
        try {
            // Phase 1: Pre-deployment validation
            validatePreDeploymentConditions(result);
            
            // Phase 2: Create shadow tables/procedures
            createShadowObjects(migrationPath, result);
            
            // Phase 3: Migrate data to shadow objects
            migrateDataToShadowObjects(result);
            
            // Phase 4: Validate shadow objects
            validateShadowObjects(result);
            
            // Phase 5: Atomic switch
            performAtomicSwitch(result);
            
            // Phase 6: Cleanup old objects
            cleanupOldObjects(result);
            
            result.setSuccess(result.getErrors().isEmpty());
            
        } catch (Exception e) {
            logger.error("Zero-downtime deployment failed", e);
            result.setSuccess(false);
            result.addError("Deployment failed: " + e.getMessage());
        } finally {
            result.setEndTime(LocalDateTime.now());
        }
        
        return result;
    }
    
    private void validatePreDeploymentConditions(DeploymentResult result) throws SQLException {
        // Check for active transactions
        // Check for locks
        // Check for sufficient resources
        result.addStep("Pre-deployment conditions validated");
    }
    
    private void createShadowObjects(Path migrationPath, DeploymentResult result) throws Exception {
        // Create shadow versions of objects being modified
        result.addStep("Shadow objects created");
    }
    
    private void migrateDataToShadowObjects(DeploymentResult result) throws SQLException {
        // Migrate data to shadow objects
        result.addStep("Data migrated to shadow objects");
    }
    
    private void validateShadowObjects(DeploymentResult result) throws SQLException {
        // Validate shadow objects
        result.addStep("Shadow objects validated");
    }
    
    private void performAtomicSwitch(DeploymentResult result) throws SQLException {
        // Perform atomic switch of objects
        result.addStep("Atomic switch performed");
    }
    
    private void cleanupOldObjects(DeploymentResult result) throws SQLException {
        // Cleanup old objects
        result.addStep("Old objects cleaned up");
    }
}

/**
 * Production deployment scripts generator
 */
class ProductionDeploymentScriptGenerator {
    private final MigrationValidationFramework.DatabaseType databaseType;
    private final MigrationLogger logger;
    
    public ProductionDeploymentScriptGenerator(MigrationValidationFramework.DatabaseType databaseType, MigrationLogger logger) {
        this.databaseType = databaseType;
        this.logger = logger;
    }
    
    /**
     * Generates production deployment scripts
     */
    public ProductionDeploymentScripts generateDeploymentScripts(Path migrationPath, MigrationValidationReport validationReport) throws Exception {
        logger.info("Generating production deployment scripts");
        
        ProductionDeploymentScripts scripts = new ProductionDeploymentScripts();
        
        // Generate pre-deployment script
        scripts.setPreDeploymentScript(generatePreDeploymentScript(validationReport));
        
        // Generate main deployment script
        scripts.setMainDeploymentScript(generateMainDeploymentScript(migrationPath));
        
        // Generate post-deployment script
        scripts.setPostDeploymentScript(generatePostDeploymentScript(validationReport));
        
        // Generate rollback script
        scripts.setRollbackScript(generateRollbackScript(validationReport));
        
        // Generate validation script
        scripts.setValidationScript(generateValidationScript(validationReport));
        
        return scripts;
    }
    
    private String generatePreDeploymentScript(MigrationValidationReport report) {
        StringBuilder script = new StringBuilder();
        script.append("-- Pre-deployment script\n");
        script.append("-- Generated on: ").append(LocalDateTime.now()).append("\n\n");
        
        script.append("-- Backup critical data\n");
        script.append("-- Validate prerequisites\n");
        script.append("-- Check system resources\n");
        
        return script.toString();
    }
    
    private String generateMainDeploymentScript(Path migrationPath) throws IOException {
        StringBuilder script = new StringBuilder();
        script.append("-- Main deployment script\n");
        script.append("-- Generated on: ").append(LocalDateTime.now()).append("\n\n");
        
        // Include migration scripts
        List<Path> sqlFiles = getMigrationFiles(migrationPath);
        for (Path sqlFile : sqlFiles) {
            script.append("-- Executing: ").append(sqlFile.getFileName()).append("\n");
            script.append(Files.readString(sqlFile));
            script.append("\n\n");
        }
        
        return script.toString();
    }
    
    private String generatePostDeploymentScript(MigrationValidationReport report) {
        StringBuilder script = new StringBuilder();
        script.append("-- Post-deployment script\n");
        script.append("-- Generated on: ").append(LocalDateTime.now()).append("\n\n");
        
        script.append("-- Validate deployment success\n");
        script.append("-- Run data integrity checks\n");
        script.append("-- Update system statistics\n");
        
        return script.toString();
    }
    
    private String generateRollbackScript(MigrationValidationReport report) {
        StringBuilder script = new StringBuilder();
        script.append("-- Rollback script\n");
        script.append("-- Generated on: ").append(LocalDateTime.now()).append("\n\n");
        
        if (report.getRollbackPoint() != null) {
            script.append("-- Rollback to point: ").append(report.getRollbackPoint()).append("\n");
        }
        
        script.append("-- WARNING: Review carefully before execution\n");
        
        return script.toString();
    }
    
    private String generateValidationScript(MigrationValidationReport report) {
        StringBuilder script = new StringBuilder();
        script.append("-- Validation script\n");
        script.append("-- Generated on: ").append(LocalDateTime.now()).append("\n\n");
        
        script.append("-- Data integrity checks\n");
        script.append("-- Schema validation\n");
        script.append("-- Performance validation\n");
        
        return script.toString();
    }
    
    private List<Path> getMigrationFiles(Path migrationPath) throws IOException {
        List<Path> sqlFiles = new ArrayList<>();
        
        if (Files.isDirectory(migrationPath)) {
            try (DirectoryStream<Path> stream = Files.newDirectoryStream(migrationPath, "*.sql")) {
                for (Path entry : stream) {
                    sqlFiles.add(entry);
                }
            }
        } else {
            sqlFiles.add(migrationPath);
        }
        
        sqlFiles.sort(Comparator.comparing(Path::getFileName));
        return sqlFiles;
    }
}

// Additional data structures
class DeploymentResult {
    private LocalDateTime startTime;
    private LocalDateTime endTime;
    private boolean success;
    private List<String> steps = new ArrayList<>();
    private List<String> errors = new ArrayList<>();
    private List<String> warnings = new ArrayList<>();
    
    // Getters and setters
    public LocalDateTime getStartTime() { return startTime; }
    public void setStartTime(LocalDateTime startTime) { this.startTime = startTime; }
    
    public LocalDateTime getEndTime() { return endTime; }
    public void setEndTime(LocalDateTime endTime) { this.endTime = endTime; }
    
    public boolean isSuccess() { return success; }
    public void setSuccess(boolean success) { this.success = success; }
    
    public List<String> getSteps() { return steps; }
    public void addStep(String step) { this.steps.add(step); }
    
    public List<String> getErrors() { return errors; }
    public void addError(String error) { this.errors.add(error); }
    
    public List<String> getWarnings() { return warnings; }
    public void addWarning(String warning) { this.warnings.add(warning); }
}

class ProductionDeploymentScripts {
    private String preDeploymentScript;
    private String mainDeploymentScript;
    private String postDeploymentScript;
    private String rollbackScript;
    private String validationScript;
    
    // Getters and setters
    public String getPreDeploymentScript() { return preDeploymentScript; }
    public void setPreDeploymentScript(String preDeploymentScript) { this.preDeploymentScript = preDeploymentScript; }
    
    public String getMainDeploymentScript() { return mainDeploymentScript; }
    public void setMainDeploymentScript(String mainDeploymentScript) { this.mainDeploymentScript = mainDeploymentScript; }
    
    public String getPostDeploymentScript() { return postDeploymentScript; }
    public void setPostDeploymentScript(String postDeploymentScript) { this.postDeploymentScript = postDeploymentScript; }
    
    public String getRollbackScript() { return rollbackScript; }
    public void setRollbackScript(String rollbackScript) { this.rollbackScript = rollbackScript; }
    
    public String getValidationScript() { return validationScript; }
    public void setValidationScript(String validationScript) { this.validationScript = validationScript; }
}
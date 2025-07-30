package com.tiptech.migration.validation;

import java.time.LocalDateTime;
import java.util.*;
import java.sql.Savepoint;
import java.nio.file.Path;

/**
 * Data structures for migration validation framework
 */

// Main validation report
class MigrationValidationReport {
    private Path migrationPath;
    private MigrationValidationFramework.DatabaseType databaseType;
    private LocalDateTime startTime;
    private LocalDateTime endTime;
    private MigrationValidationFramework.ValidationResult overallResult;
    private String rollbackPoint;
    
    // Validation phase results
    private List<String> preValidationErrors = new ArrayList<>();
    private List<String> preValidationWarnings = new ArrayList<>();
    private List<SchemaChange> schemaChanges = new ArrayList<>();
    private List<String> schemaValidationErrors = new ArrayList<>();
    private List<String> schemaValidationWarnings = new ArrayList<>();
    private List<String> postValidationErrors = new ArrayList<>();
    private List<String> postValidationWarnings = new ArrayList<>();
    
    // Specialized validation results
    private StagingValidationResult stagingValidationResult;
    private MigrationExecutionResult executionResult;
    private DataIntegrityResult dataIntegrityResult;
    private HibernateMappingValidationResult hibernateMappingResult;
    
    // General errors and warnings
    private List<String> errors = new ArrayList<>();
    private List<String> warnings = new ArrayList<>();
    
    // Getters and setters
    public Path getMigrationPath() { return migrationPath; }
    public void setMigrationPath(Path migrationPath) { this.migrationPath = migrationPath; }
    
    public MigrationValidationFramework.DatabaseType getDatabaseType() { return databaseType; }
    public void setDatabaseType(MigrationValidationFramework.DatabaseType databaseType) { this.databaseType = databaseType; }
    
    public LocalDateTime getStartTime() { return startTime; }
    public void setStartTime(LocalDateTime startTime) { this.startTime = startTime; }
    
    public LocalDateTime getEndTime() { return endTime; }
    public void setEndTime(LocalDateTime endTime) { this.endTime = endTime; }
    
    public MigrationValidationFramework.ValidationResult getOverallResult() { return overallResult; }
    public void setOverallResult(MigrationValidationFramework.ValidationResult overallResult) { this.overallResult = overallResult; }
    
    public String getRollbackPoint() { return rollbackPoint; }
    public void setRollbackPoint(String rollbackPoint) { this.rollbackPoint = rollbackPoint; }
    
    public List<String> getPreValidationErrors() { return preValidationErrors; }
    public void addPreValidationErrors(List<String> errors) { this.preValidationErrors.addAll(errors); }
    
    public List<String> getPreValidationWarnings() { return preValidationWarnings; }
    public void addPreValidationWarnings(List<String> warnings) { this.preValidationWarnings.addAll(warnings); }
    
    public List<SchemaChange> getSchemaChanges() { return schemaChanges; }
    public void setSchemaChanges(List<SchemaChange> schemaChanges) { this.schemaChanges = schemaChanges; }
    
    public List<String> getSchemaValidationErrors() { return schemaValidationErrors; }
    public void addSchemaValidationErrors(List<String> errors) { this.schemaValidationErrors.addAll(errors); }
    
    public List<String> getSchemaValidationWarnings() { return schemaValidationWarnings; }
    public void addSchemaValidationWarnings(List<String> warnings) { this.schemaValidationWarnings.addAll(warnings); }
    
    public List<String> getPostValidationErrors() { return postValidationErrors; }
    public void addPostValidationErrors(List<String> errors) { this.postValidationErrors.addAll(errors); }
    
    public List<String> getPostValidationWarnings() { return postValidationWarnings; }
    public void addPostValidationWarnings(List<String> warnings) { this.postValidationWarnings.addAll(warnings); }
    
    public StagingValidationResult getStagingValidationResult() { return stagingValidationResult; }
    public void setStagingValidationResult(StagingValidationResult stagingValidationResult) { this.stagingValidationResult = stagingValidationResult; }
    
    public MigrationExecutionResult getExecutionResult() { return executionResult; }
    public void setExecutionResult(MigrationExecutionResult executionResult) { this.executionResult = executionResult; }
    
    public DataIntegrityResult getDataIntegrityResult() { return dataIntegrityResult; }
    public void setDataIntegrityResult(DataIntegrityResult dataIntegrityResult) { this.dataIntegrityResult = dataIntegrityResult; }
    
    public HibernateMappingValidationResult getHibernateMappingResult() { return hibernateMappingResult; }
    public void setHibernateMappingResult(HibernateMappingValidationResult hibernateMappingResult) { this.hibernateMappingResult = hibernateMappingResult; }
    
    public List<String> getErrors() { return errors; }
    public void addError(String error) { this.errors.add(error); }
    
    public List<String> getWarnings() { return warnings; }
    public void addWarning(String warning) { this.warnings.add(warning); }
}

// Schema change representation
class SchemaChange {
    private String type; // CREATE, ALTER, DROP, etc.
    private String objectType; // TABLE, INDEX, CONSTRAINT, etc.
    private String objectName;
    private String description;
    private String sqlStatement;
    private List<String> dependencies = new ArrayList<>();
    private int impactLevel; // 1=LOW, 2=MEDIUM, 3=HIGH
    
    public SchemaChange(String type, String objectType, String objectName, String description) {
        this.type = type;
        this.objectType = objectType;
        this.objectName = objectName;
        this.description = description;
    }
    
    // Getters and setters
    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
    
    public String getObjectType() { return objectType; }
    public void setObjectType(String objectType) { this.objectType = objectType; }
    
    public String getObjectName() { return objectName; }
    public void setObjectName(String objectName) { this.objectName = objectName; }
    
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    
    public String getSqlStatement() { return sqlStatement; }
    public void setSqlStatement(String sqlStatement) { this.sqlStatement = sqlStatement; }
    
    public List<String> getDependencies() { return dependencies; }
    public void addDependency(String dependency) { this.dependencies.add(dependency); }
    
    public int getImpactLevel() { return impactLevel; }
    public void setImpactLevel(int impactLevel) { this.impactLevel = impactLevel; }
}

// Rollback point information
class RollbackPoint {
    private String rollbackId;
    private LocalDateTime createdAt;
    private Savepoint savepoint;
    private SchemaSnapshot schemaSnapshot;
    private List<String> rollbackScripts = new ArrayList<>();
    private Map<String, String> dataChecksums = new HashMap<>();
    
    // Getters and setters
    public String getRollbackId() { return rollbackId; }
    public void setRollbackId(String rollbackId) { this.rollbackId = rollbackId; }
    
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    
    public Savepoint getSavepoint() { return savepoint; }
    public void setSavepoint(Savepoint savepoint) { this.savepoint = savepoint; }
    
    public SchemaSnapshot getSchemaSnapshot() { return schemaSnapshot; }
    public void setSchemaSnapshot(SchemaSnapshot schemaSnapshot) { this.schemaSnapshot = schemaSnapshot; }
    
    public List<String> getRollbackScripts() { return rollbackScripts; }
    public void setRollbackScripts(List<String> rollbackScripts) { this.rollbackScripts = rollbackScripts; }
    
    public Map<String, String> getDataChecksums() { return dataChecksums; }
    public void setDataChecksums(Map<String, String> dataChecksums) { this.dataChecksums = dataChecksums; }
}

// Schema snapshot for rollback
class SchemaSnapshot {
    private LocalDateTime capturedAt;
    private Map<String, TableDefinition> tables = new HashMap<>();
    private Map<String, IndexDefinition> indexes = new HashMap<>();
    private Map<String, ConstraintDefinition> constraints = new HashMap<>();
    private Map<String, ViewDefinition> views = new HashMap<>();
    private Map<String, ProcedureDefinition> procedures = new HashMap<>();
    private Map<String, TriggerDefinition> triggers = new HashMap<>();
    
    // Getters and setters
    public LocalDateTime getCapturedAt() { return capturedAt; }
    public void setCapturedAt(LocalDateTime capturedAt) { this.capturedAt = capturedAt; }
    
    public Map<String, TableDefinition> getTables() { return tables; }
    public void setTables(Map<String, TableDefinition> tables) { this.tables = tables; }
    
    public Map<String, IndexDefinition> getIndexes() { return indexes; }
    public void setIndexes(Map<String, IndexDefinition> indexes) { this.indexes = indexes; }
    
    public Map<String, ConstraintDefinition> getConstraints() { return constraints; }
    public void setConstraints(Map<String, ConstraintDefinition> constraints) { this.constraints = constraints; }
    
    public Map<String, ViewDefinition> getViews() { return views; }
    public void setViews(Map<String, ViewDefinition> views) { this.views = views; }
    
    public Map<String, ProcedureDefinition> getProcedures() { return procedures; }
    public void setProcedures(Map<String, ProcedureDefinition> procedures) { this.procedures = procedures; }
    
    public Map<String, TriggerDefinition> getTriggers() { return triggers; }
    public void setTriggers(Map<String, TriggerDefinition> triggers) { this.triggers = triggers; }
    
    @Override
    public boolean equals(Object obj) {
        if (this == obj) return true;
        if (obj == null || getClass() != obj.getClass()) return false;
        
        SchemaSnapshot that = (SchemaSnapshot) obj;
        return Objects.equals(tables, that.tables) &&
               Objects.equals(indexes, that.indexes) &&
               Objects.equals(constraints, that.constraints) &&
               Objects.equals(views, that.views) &&
               Objects.equals(procedures, that.procedures) &&
               Objects.equals(triggers, that.triggers);
    }
}

// Schema object definitions
class TableDefinition {
    private String tableName;
    private List<ColumnDefinition> columns = new ArrayList<>();
    
    public TableDefinition(String tableName) {
        this.tableName = tableName;
    }
    
    public String getTableName() { return tableName; }
    public List<ColumnDefinition> getColumns() { return columns; }
    public void addColumn(ColumnDefinition column) { this.columns.add(column); }
    
    @Override
    public boolean equals(Object obj) {
        if (this == obj) return true;
        if (obj == null || getClass() != obj.getClass()) return false;
        
        TableDefinition that = (TableDefinition) obj;
        return Objects.equals(tableName, that.tableName) && Objects.equals(columns, that.columns);
    }
    
    @Override
    public int hashCode() {
        return Objects.hash(tableName, columns);
    }
}

class ColumnDefinition {
    private String columnName;
    private String dataType;
    private String length;
    private String nullable;
    
    public ColumnDefinition(String columnName, String dataType, String length, String nullable) {
        this.columnName = columnName;
        this.dataType = dataType;
        this.length = length;
        this.nullable = nullable;
    }
    
    // Getters
    public String getColumnName() { return columnName; }
    public String getDataType() { return dataType; }
    public String getLength() { return length; }
    public String getNullable() { return nullable; }
    
    @Override
    public boolean equals(Object obj) {
        if (this == obj) return true;
        if (obj == null || getClass() != obj.getClass()) return false;
        
        ColumnDefinition that = (ColumnDefinition) obj;
        return Objects.equals(columnName, that.columnName) &&
               Objects.equals(dataType, that.dataType) &&
               Objects.equals(length, that.length) &&
               Objects.equals(nullable, that.nullable);
    }
    
    @Override
    public int hashCode() {
        return Objects.hash(columnName, dataType, length, nullable);
    }
}

class IndexDefinition {
    private String indexName;
    private String tableName;
    private boolean isUnique;
    private List<String> columns = new ArrayList<>();
    
    public IndexDefinition(String indexName, String tableName, boolean isUnique) {
        this.indexName = indexName;
        this.tableName = tableName;
        this.isUnique = isUnique;
    }
    
    public String getIndexName() { return indexName; }
    public String getTableName() { return tableName; }
    public boolean isUnique() { return isUnique; }
    public List<String> getColumns() { return columns; }
    public void addColumn(String column) { this.columns.add(column); }
    
    @Override
    public boolean equals(Object obj) {
        if (this == obj) return true;
        if (obj == null || getClass() != obj.getClass()) return false;
        
        IndexDefinition that = (IndexDefinition) obj;
        return isUnique == that.isUnique &&
               Objects.equals(indexName, that.indexName) &&
               Objects.equals(tableName, that.tableName) &&
               Objects.equals(columns, that.columns);
    }
    
    @Override
    public int hashCode() {
        return Objects.hash(indexName, tableName, isUnique, columns);
    }
}

class ConstraintDefinition {
    private String constraintName;
    private String tableName;
    private String constraintType;
    private String definition;
    
    public ConstraintDefinition(String constraintName, String tableName, String constraintType, String definition) {
        this.constraintName = constraintName;
        this.tableName = tableName;
        this.constraintType = constraintType;
        this.definition = definition;
    }
    
    public String getConstraintName() { return constraintName; }
    public String getTableName() { return tableName; }
    public String getConstraintType() { return constraintType; }
    public String getDefinition() { return definition; }
    
    @Override
    public boolean equals(Object obj) {
        if (this == obj) return true;
        if (obj == null || getClass() != obj.getClass()) return false;
        
        ConstraintDefinition that = (ConstraintDefinition) obj;
        return Objects.equals(constraintName, that.constraintName) &&
               Objects.equals(tableName, that.tableName) &&
               Objects.equals(constraintType, that.constraintType) &&
               Objects.equals(definition, that.definition);
    }
    
    @Override
    public int hashCode() {
        return Objects.hash(constraintName, tableName, constraintType, definition);
    }
}

class ViewDefinition {
    private String viewName;
    private String definition;
    
    public ViewDefinition(String viewName, String definition) {
        this.viewName = viewName;
        this.definition = definition;
    }
    
    public String getViewName() { return viewName; }
    public String getDefinition() { return definition; }
    
    @Override
    public boolean equals(Object obj) {
        if (this == obj) return true;
        if (obj == null || getClass() != obj.getClass()) return false;
        
        ViewDefinition that = (ViewDefinition) obj;
        return Objects.equals(viewName, that.viewName) && Objects.equals(definition, that.definition);
    }
    
    @Override
    public int hashCode() {
        return Objects.hash(viewName, definition);
    }
}

class ProcedureDefinition {
    private String name;
    private String type;
    private String definition;
    
    public ProcedureDefinition(String name, String type, String definition) {
        this.name = name;
        this.type = type;
        this.definition = definition;
    }
    
    public String getName() { return name; }
    public String getType() { return type; }
    public String getDefinition() { return definition; }
    
    @Override
    public boolean equals(Object obj) {
        if (this == obj) return true;
        if (obj == null || getClass() != obj.getClass()) return false;
        
        ProcedureDefinition that = (ProcedureDefinition) obj;
        return Objects.equals(name, that.name) &&
               Objects.equals(type, that.type) &&
               Objects.equals(definition, that.definition);
    }
    
    @Override
    public int hashCode() {
        return Objects.hash(name, type, definition);
    }
}

class TriggerDefinition {
    private String triggerName;
    private String tableName;
    private String triggerType;
    
    public TriggerDefinition(String triggerName, String tableName, String triggerType) {
        this.triggerName = triggerName;
        this.tableName = tableName;
        this.triggerType = triggerType;
    }
    
    public String getTriggerName() { return triggerName; }
    public String getTableName() { return tableName; }
    public String getTriggerType() { return triggerType; }
    
    @Override
    public boolean equals(Object obj) {
        if (this == obj) return true;
        if (obj == null || getClass() != obj.getClass()) return false;
        
        TriggerDefinition that = (TriggerDefinition) obj;
        return Objects.equals(triggerName, that.triggerName) &&
               Objects.equals(tableName, that.tableName) &&
               Objects.equals(triggerType, that.triggerType);
    }
    
    @Override
    public int hashCode() {
        return Objects.hash(triggerName, tableName, triggerType);
    }
}

// Rollback result
class RollbackResult {
    private String rollbackId;
    private LocalDateTime startTime;
    private LocalDateTime endTime;
    private boolean success;
    private List<String> steps = new ArrayList<>();
    private List<String> errors = new ArrayList<>();
    
    public String getRollbackId() { return rollbackId; }
    public void setRollbackId(String rollbackId) { this.rollbackId = rollbackId; }
    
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
}

// Data integrity results
class DataIntegrityResult {
    private LocalDateTime startTime;
    private LocalDateTime endTime;
    private List<IntegrityCheckResult> checkResults = new ArrayList<>();
    private List<String> errors = new ArrayList<>();
    
    public LocalDateTime getStartTime() { return startTime; }
    public void setStartTime(LocalDateTime startTime) { this.startTime = startTime; }
    
    public LocalDateTime getEndTime() { return endTime; }
    public void setEndTime(LocalDateTime endTime) { this.endTime = endTime; }
    
    public List<IntegrityCheckResult> getCheckResults() { return checkResults; }
    public void setCheckResults(List<IntegrityCheckResult> checkResults) { this.checkResults = checkResults; }
    
    public List<String> getErrors() { return errors; }
    public void addError(String error) { this.errors.add(error); }
}

class IntegrityCheckResult {
    private String checkName;
    private boolean passed;
    private boolean critical;
    private List<String> errors = new ArrayList<>();
    private List<String> warnings = new ArrayList<>();
    
    public IntegrityCheckResult(String checkName, boolean passed, boolean critical) {
        this.checkName = checkName;
        this.passed = passed;
        this.critical = critical;
    }
    
    public String getCheckName() { return checkName; }
    public boolean isPassed() { return passed; }
    public void setPassed(boolean passed) { this.passed = passed; }
    public boolean isCritical() { return critical; }
    
    public List<String> getErrors() { return errors; }
    public void addError(String error) { 
        this.errors.add(error);
        this.passed = false;
    }
    
    public List<String> getWarnings() { return warnings; }
    public void addWarning(String warning) { this.warnings.add(warning); }
}

// Staging validation result
class StagingValidationResult {
    private boolean success;
    private LocalDateTime startTime;
    private LocalDateTime endTime;
    private List<String> steps = new ArrayList<>();
    private List<String> errors = new ArrayList<>();
    private List<String> warnings = new ArrayList<>();
    
    public boolean isSuccess() { return success; }
    public void setSuccess(boolean success) { this.success = success; }
    
    public LocalDateTime getStartTime() { return startTime; }
    public void setStartTime(LocalDateTime startTime) { this.startTime = startTime; }
    
    public LocalDateTime getEndTime() { return endTime; }
    public void setEndTime(LocalDateTime endTime) { this.endTime = endTime; }
    
    public List<String> getSteps() { return steps; }
    public void addStep(String step) { this.steps.add(step); }
    
    public List<String> getErrors() { return errors; }
    public void addError(String error) { this.errors.add(error); }
    
    public List<String> getWarnings() { return warnings; }
    public void addWarning(String warning) { this.warnings.add(warning); }
}

// Migration execution result
class MigrationExecutionResult {
    private boolean success;
    private LocalDateTime startTime;
    private LocalDateTime endTime;
    private List<String> executedScripts = new ArrayList<>();
    private Map<String, Long> scriptExecutionTimes = new HashMap<>();
    private List<String> errors = new ArrayList<>();
    private List<String> warnings = new ArrayList<>();
    
    public boolean isSuccess() { return success; }
    public void setSuccess(boolean success) { this.success = success; }
    
    public LocalDateTime getStartTime() { return startTime; }
    public void setStartTime(LocalDateTime startTime) { this.startTime = startTime; }
    
    public LocalDateTime getEndTime() { return endTime; }
    public void setEndTime(LocalDateTime endTime) { this.endTime = endTime; }
    
    public List<String> getExecutedScripts() { return executedScripts; }
    public void addExecutedScript(String script) { this.executedScripts.add(script); }
    
    public Map<String, Long> getScriptExecutionTimes() { return scriptExecutionTimes; }
    public void addScriptExecutionTime(String script, long executionTime) { 
        this.scriptExecutionTimes.put(script, executionTime); 
    }
    
    public List<String> getErrors() { return errors; }
    public void addError(String error) { this.errors.add(error); }
    
    public List<String> getWarnings() { return warnings; }
    public void addWarning(String warning) { this.warnings.add(warning); }
}

// Hibernate mapping validation result
class HibernateMappingValidationResult {
    private boolean compatible;
    private LocalDateTime validatedAt;
    private List<String> mappingIssues = new ArrayList<>();
    private List<String> warnings = new ArrayList<>();
    private Map<String, String> entityMappings = new HashMap<>();
    
    public boolean isCompatible() { return compatible; }
    public void setCompatible(boolean compatible) { this.compatible = compatible; }
    
    public LocalDateTime getValidatedAt() { return validatedAt; }
    public void setValidatedAt(LocalDateTime validatedAt) { this.validatedAt = validatedAt; }
    
    public List<String> getMappingIssues() { return mappingIssues; }
    public void addMappingIssue(String issue) { this.mappingIssues.add(issue); }
    
    public List<String> getWarnings() { return warnings; }
    public void addWarning(String warning) { this.warnings.add(warning); }
    
    public Map<String, String> getEntityMappings() { return entityMappings; }
    public void addEntityMapping(String entity, String mapping) { this.entityMappings.put(entity, mapping); }
}
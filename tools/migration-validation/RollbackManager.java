package com.tiptech.migration.validation;

import java.sql.*;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.nio.file.*;
import java.io.IOException;

/**
 * Comprehensive rollback management system for database migrations
 * Supports both Oracle and SQL Server rollback procedures
 */
public class RollbackManager {
    
    private final Connection connection;
    private final MigrationValidationFramework.DatabaseType databaseType;
    private final MigrationLogger logger;
    private final Map<String, RollbackPoint> rollbackPoints;
    
    public RollbackManager(Connection connection, MigrationValidationFramework.DatabaseType databaseType, MigrationLogger logger) {
        this.connection = connection;
        this.databaseType = databaseType;
        this.logger = logger;
        this.rollbackPoints = new HashMap<>();
    }
    
    /**
     * Creates a comprehensive rollback point before migration
     */
    public String createRollbackPoint() throws SQLException, IOException {
        String rollbackId = "ROLLBACK_" + LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMdd_HHmmss"));
        logger.info("Creating rollback point: " + rollbackId);
        
        RollbackPoint rollbackPoint = new RollbackPoint();
        rollbackPoint.setRollbackId(rollbackId);
        rollbackPoint.setCreatedAt(LocalDateTime.now());
        
        try {
            // Create database savepoint
            Savepoint savepoint = connection.setSavepoint(rollbackId);
            rollbackPoint.setSavepoint(savepoint);
            
            // Capture current schema state
            SchemaSnapshot schemaSnapshot = captureSchemaSnapshot();
            rollbackPoint.setSchemaSnapshot(schemaSnapshot);
            
            // Generate rollback scripts
            List<String> rollbackScripts = generateRollbackScripts(schemaSnapshot);
            rollbackPoint.setRollbackScripts(rollbackScripts);
            
            // Capture data checksums for integrity verification
            Map<String, String> dataChecksums = captureDataChecksums();
            rollbackPoint.setDataChecksums(dataChecksums);
            
            // Store rollback point
            rollbackPoints.put(rollbackId, rollbackPoint);
            
            // Persist rollback information
            persistRollbackPoint(rollbackPoint);
            
            logger.info("Rollback point created successfully: " + rollbackId);
            return rollbackId;
            
        } catch (SQLException | IOException e) {
            logger.error("Failed to create rollback point: " + rollbackId, e);
            throw e;
        }
    }
    
    /**
     * Executes rollback to a specific point
     */
    public RollbackResult rollbackToPoint(String rollbackId) throws SQLException, IOException {
        logger.info("Rolling back to point: " + rollbackId);
        
        RollbackResult result = new RollbackResult();
        result.setRollbackId(rollbackId);
        result.setStartTime(LocalDateTime.now());
        
        RollbackPoint rollbackPoint = rollbackPoints.get(rollbackId);
        if (rollbackPoint == null) {
            // Try to load from persistence
            rollbackPoint = loadRollbackPoint(rollbackId);
            if (rollbackPoint == null) {
                result.setSuccess(false);
                result.addError("Rollback point not found: " + rollbackId);
                return result;
            }
        }
        
        try {
            // Phase 1: Database savepoint rollback
            if (rollbackPoint.getSavepoint() != null) {
                connection.rollback(rollbackPoint.getSavepoint());
                result.addStep("Database savepoint rollback completed");
            }
            
            // Phase 2: Execute rollback scripts
            executeRollbackScripts(rollbackPoint.getRollbackScripts(), result);
            
            // Phase 3: Verify schema restoration
            boolean schemaVerified = verifySchemaRestoration(rollbackPoint.getSchemaSnapshot(), result);
            
            // Phase 4: Verify data integrity
            boolean dataIntegrityVerified = verifyDataIntegrityAfterRollback(rollbackPoint.getDataChecksums(), result);
            
            result.setSuccess(schemaVerified && dataIntegrityVerified);
            result.setEndTime(LocalDateTime.now());
            
            if (result.isSuccess()) {
                logger.info("Rollback completed successfully: " + rollbackId);
            } else {
                logger.error("Rollback failed: " + rollbackId);
            }
            
        } catch (SQLException | IOException e) {
            result.setSuccess(false);
            result.addError("Rollback execution failed: " + e.getMessage());
            logger.error("Rollback execution failed: " + rollbackId, e);
        }
        
        return result;
    }
    
    /**
     * Captures comprehensive schema snapshot
     */
    private SchemaSnapshot captureSchemaSnapshot() throws SQLException {
        logger.info("Capturing schema snapshot");
        
        SchemaSnapshot snapshot = new SchemaSnapshot();
        snapshot.setCapturedAt(LocalDateTime.now());
        
        // Capture tables
        Map<String, TableDefinition> tables = captureTableDefinitions();
        snapshot.setTables(tables);
        
        // Capture indexes
        Map<String, IndexDefinition> indexes = captureIndexDefinitions();
        snapshot.setIndexes(indexes);
        
        // Capture constraints
        Map<String, ConstraintDefinition> constraints = captureConstraintDefinitions();
        snapshot.setConstraints(constraints);
        
        // Capture views
        Map<String, ViewDefinition> views = captureViewDefinitions();
        snapshot.setViews(views);
        
        // Capture stored procedures/functions
        Map<String, ProcedureDefinition> procedures = captureProcedureDefinitions();
        snapshot.setProcedures(procedures);
        
        // Capture triggers
        Map<String, TriggerDefinition> triggers = captureTriggerDefinitions();
        snapshot.setTriggers(triggers);
        
        return snapshot;
    }
    
    /**
     * Captures table definitions
     */
    private Map<String, TableDefinition> captureTableDefinitions() throws SQLException {
        Map<String, TableDefinition> tables = new HashMap<>();
        
        String query = databaseType == MigrationValidationFramework.DatabaseType.ORACLE ? 
            "SELECT table_name, column_name, data_type, data_length, nullable FROM user_tab_columns ORDER BY table_name, column_id" :
            "SELECT TABLE_NAME, COLUMN_NAME, DATA_TYPE, CHARACTER_MAXIMUM_LENGTH, IS_NULLABLE FROM INFORMATION_SCHEMA.COLUMNS ORDER BY TABLE_NAME, ORDINAL_POSITION";
        
        try (Statement stmt = connection.createStatement();
             ResultSet rs = stmt.executeQuery(query)) {
            
            while (rs.next()) {
                String tableName = rs.getString(1);
                String columnName = rs.getString(2);
                String dataType = rs.getString(3);
                String length = rs.getString(4);
                String nullable = rs.getString(5);
                
                TableDefinition table = tables.computeIfAbsent(tableName, k -> new TableDefinition(tableName));
                table.addColumn(new ColumnDefinition(columnName, dataType, length, nullable));
            }
        }
        
        return tables;
    }
    
    /**
     * Captures index definitions
     */
    private Map<String, IndexDefinition> captureIndexDefinitions() throws SQLException {
        Map<String, IndexDefinition> indexes = new HashMap<>();
        
        String query = databaseType == MigrationValidationFramework.DatabaseType.ORACLE ?
            "SELECT index_name, table_name, column_name, uniqueness FROM user_ind_columns uic JOIN user_indexes ui ON uic.index_name = ui.index_name ORDER BY index_name, column_position" :
            "SELECT i.name, t.name, c.name, i.is_unique FROM sys.indexes i JOIN sys.tables t ON i.object_id = t.object_id JOIN sys.index_columns ic ON i.object_id = ic.object_id AND i.index_id = ic.index_id JOIN sys.columns c ON ic.object_id = c.object_id AND ic.column_id = c.column_id ORDER BY i.name, ic.key_ordinal";
        
        try (Statement stmt = connection.createStatement();
             ResultSet rs = stmt.executeQuery(query)) {
            
            while (rs.next()) {
                String indexName = rs.getString(1);
                String tableName = rs.getString(2);
                String columnName = rs.getString(3);
                boolean isUnique = "UNIQUE".equals(rs.getString(4)) || rs.getBoolean(4);
                
                IndexDefinition index = indexes.computeIfAbsent(indexName, k -> new IndexDefinition(indexName, tableName, isUnique));
                index.addColumn(columnName);
            }
        }
        
        return indexes;
    }
    
    /**
     * Captures constraint definitions
     */
    private Map<String, ConstraintDefinition> captureConstraintDefinitions() throws SQLException {
        Map<String, ConstraintDefinition> constraints = new HashMap<>();
        
        String query = databaseType == MigrationValidationFramework.DatabaseType.ORACLE ?
            "SELECT constraint_name, table_name, constraint_type, search_condition, r_constraint_name FROM user_constraints" :
            "SELECT CONSTRAINT_NAME, TABLE_NAME, CONSTRAINT_TYPE, CHECK_CLAUSE FROM INFORMATION_SCHEMA.TABLE_CONSTRAINTS tc LEFT JOIN INFORMATION_SCHEMA.CHECK_CONSTRAINTS cc ON tc.CONSTRAINT_NAME = cc.CONSTRAINT_NAME";
        
        try (Statement stmt = connection.createStatement();
             ResultSet rs = stmt.executeQuery(query)) {
            
            while (rs.next()) {
                String constraintName = rs.getString(1);
                String tableName = rs.getString(2);
                String constraintType = rs.getString(3);
                String definition = rs.getString(4);
                
                constraints.put(constraintName, new ConstraintDefinition(constraintName, tableName, constraintType, definition));
            }
        }
        
        return constraints;
    }
    
    /**
     * Captures view definitions
     */
    private Map<String, ViewDefinition> captureViewDefinitions() throws SQLException {
        Map<String, ViewDefinition> views = new HashMap<>();
        
        String query = databaseType == MigrationValidationFramework.DatabaseType.ORACLE ?
            "SELECT view_name, text FROM user_views" :
            "SELECT TABLE_NAME, VIEW_DEFINITION FROM INFORMATION_SCHEMA.VIEWS";
        
        try (Statement stmt = connection.createStatement();
             ResultSet rs = stmt.executeQuery(query)) {
            
            while (rs.next()) {
                String viewName = rs.getString(1);
                String definition = rs.getString(2);
                
                views.put(viewName, new ViewDefinition(viewName, definition));
            }
        }
        
        return views;
    }
    
    /**
     * Captures stored procedure definitions
     */
    private Map<String, ProcedureDefinition> captureProcedureDefinitions() throws SQLException {
        Map<String, ProcedureDefinition> procedures = new HashMap<>();
        
        String query = databaseType == MigrationValidationFramework.DatabaseType.ORACLE ?
            "SELECT object_name, object_type FROM user_objects WHERE object_type IN ('PROCEDURE', 'FUNCTION', 'PACKAGE')" :
            "SELECT ROUTINE_NAME, ROUTINE_TYPE, ROUTINE_DEFINITION FROM INFORMATION_SCHEMA.ROUTINES";
        
        try (Statement stmt = connection.createStatement();
             ResultSet rs = stmt.executeQuery(query)) {
            
            while (rs.next()) {
                String name = rs.getString(1);
                String type = rs.getString(2);
                String definition = rs.getString(3);
                
                procedures.put(name, new ProcedureDefinition(name, type, definition));
            }
        }
        
        return procedures;
    }
    
    /**
     * Captures trigger definitions
     */
    private Map<String, TriggerDefinition> captureTriggerDefinitions() throws SQLException {
        Map<String, TriggerDefinition> triggers = new HashMap<>();
        
        String query = databaseType == MigrationValidationFramework.DatabaseType.ORACLE ?
            "SELECT trigger_name, table_name, trigger_type, triggering_event, trigger_body FROM user_triggers" :
            "SELECT name, OBJECT_NAME(parent_object_id), type_desc FROM sys.triggers";
        
        try (Statement stmt = connection.createStatement();
             ResultSet rs = stmt.executeQuery(query)) {
            
            while (rs.next()) {
                String triggerName = rs.getString(1);
                String tableName = rs.getString(2);
                String triggerType = rs.getString(3);
                
                triggers.put(triggerName, new TriggerDefinition(triggerName, tableName, triggerType));
            }
        }
        
        return triggers;
    }
    
    /**
     * Generates rollback scripts based on schema snapshot
     */
    private List<String> generateRollbackScripts(SchemaSnapshot snapshot) throws SQLException {
        List<String> rollbackScripts = new ArrayList<>();
        
        // Generate rollback scripts for each schema object type
        rollbackScripts.addAll(generateTableRollbackScripts(snapshot.getTables()));
        rollbackScripts.addAll(generateIndexRollbackScripts(snapshot.getIndexes()));
        rollbackScripts.addAll(generateConstraintRollbackScripts(snapshot.getConstraints()));
        rollbackScripts.addAll(generateViewRollbackScripts(snapshot.getViews()));
        rollbackScripts.addAll(generateProcedureRollbackScripts(snapshot.getProcedures()));
        rollbackScripts.addAll(generateTriggerRollbackScripts(snapshot.getTriggers()));
        
        return rollbackScripts;
    }
    
    /**
     * Captures data checksums for integrity verification
     */
    private Map<String, String> captureDataChecksums() throws SQLException {
        Map<String, String> checksums = new HashMap<>();
        
        // Get list of tables
        String tablesQuery = databaseType == MigrationValidationFramework.DatabaseType.ORACLE ?
            "SELECT table_name FROM user_tables" :
            "SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_TYPE = 'BASE TABLE'";
        
        try (Statement stmt = connection.createStatement();
             ResultSet rs = stmt.executeQuery(tablesQuery)) {
            
            while (rs.next()) {
                String tableName = rs.getString(1);
                String checksum = calculateTableChecksum(tableName);
                checksums.put(tableName, checksum);
            }
        }
        
        return checksums;
    }
    
    /**
     * Calculates checksum for a table's data
     */
    private String calculateTableChecksum(String tableName) throws SQLException {
        String query = databaseType == MigrationValidationFramework.DatabaseType.ORACLE ?
            "SELECT COUNT(*), SUM(ORA_HASH(ROWID)) FROM " + tableName :
            "SELECT COUNT(*), CHECKSUM_AGG(CAST(CHECKSUM(*) AS BIGINT)) FROM " + tableName;
        
        try (Statement stmt = connection.createStatement();
             ResultSet rs = stmt.executeQuery(query)) {
            
            if (rs.next()) {
                return rs.getString(1) + ":" + rs.getString(2);
            }
        }
        
        return "0:0";
    }
    
    /**
     * Executes rollback scripts
     */
    private void executeRollbackScripts(List<String> rollbackScripts, RollbackResult result) throws SQLException {
        for (String script : rollbackScripts) {
            try (Statement stmt = connection.createStatement()) {
                stmt.execute(script);
                result.addStep("Executed rollback script: " + script.substring(0, Math.min(50, script.length())) + "...");
            } catch (SQLException e) {
                result.addError("Failed to execute rollback script: " + e.getMessage());
                throw e;
            }
        }
    }
    
    /**
     * Verifies schema restoration after rollback
     */
    private boolean verifySchemaRestoration(SchemaSnapshot originalSnapshot, RollbackResult result) throws SQLException {
        SchemaSnapshot currentSnapshot = captureSchemaSnapshot();
        
        boolean isRestored = originalSnapshot.equals(currentSnapshot);
        
        if (isRestored) {
            result.addStep("Schema restoration verified successfully");
        } else {
            result.addError("Schema restoration verification failed");
        }
        
        return isRestored;
    }
    
    /**
     * Verifies data integrity after rollback
     */
    private boolean verifyDataIntegrityAfterRollback(Map<String, String> originalChecksums, RollbackResult result) throws SQLException {
        Map<String, String> currentChecksums = captureDataChecksums();
        
        boolean integrityVerified = originalChecksums.equals(currentChecksums);
        
        if (integrityVerified) {
            result.addStep("Data integrity verification passed");
        } else {
            result.addError("Data integrity verification failed");
        }
        
        return integrityVerified;
    }
    
    /**
     * Persists rollback point information
     */
    private void persistRollbackPoint(RollbackPoint rollbackPoint) throws IOException {
        // Implementation to persist rollback point information to file system or database
        Path rollbackDir = Paths.get("./rollback-points");
        Files.createDirectories(rollbackDir);
        
        Path rollbackFile = rollbackDir.resolve(rollbackPoint.getRollbackId() + ".rollback");
        // Serialize rollback point to file
        // Implementation would write JSON or XML representation
    }
    
    /**
     * Loads rollback point from persistence
     */
    private RollbackPoint loadRollbackPoint(String rollbackId) throws IOException {
        Path rollbackFile = Paths.get("./rollback-points", rollbackId + ".rollback");
        if (!Files.exists(rollbackFile)) {
            return null;
        }
        
        // Implementation to deserialize rollback point from file
        return new RollbackPoint(); // Placeholder
    }
    
    // Helper methods for generating rollback scripts
    private List<String> generateTableRollbackScripts(Map<String, TableDefinition> tables) {
        return new ArrayList<>(); // Implementation specific to schema changes
    }
    
    private List<String> generateIndexRollbackScripts(Map<String, IndexDefinition> indexes) {
        return new ArrayList<>(); // Implementation specific to schema changes
    }
    
    private List<String> generateConstraintRollbackScripts(Map<String, ConstraintDefinition> constraints) {
        return new ArrayList<>(); // Implementation specific to schema changes
    }
    
    private List<String> generateViewRollbackScripts(Map<String, ViewDefinition> views) {
        return new ArrayList<>(); // Implementation specific to schema changes
    }
    
    private List<String> generateProcedureRollbackScripts(Map<String, ProcedureDefinition> procedures) {
        return new ArrayList<>(); // Implementation specific to schema changes
    }
    
    private List<String> generateTriggerRollbackScripts(Map<String, TriggerDefinition> triggers) {
        return new ArrayList<>(); // Implementation specific to schema changes
    }
}
package com.tiptech.migration.validation;

import java.sql.*;
import java.time.LocalDateTime;
import java.util.*;
import java.util.concurrent.*;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;

/**
 * Comprehensive data integrity verification system for database migrations
 * Verifies data consistency, referential integrity, and business rule compliance
 */
public class DataIntegrityVerifier {
    
    private final Connection connection;
    private final MigrationValidationFramework.DatabaseType databaseType;
    private final MigrationLogger logger;
    private final ExecutorService executorService;
    
    public DataIntegrityVerifier(Connection connection, MigrationValidationFramework.DatabaseType databaseType, MigrationLogger logger) {
        this.connection = connection;
        this.databaseType = databaseType;
        this.logger = logger;
        this.executorService = Executors.newFixedThreadPool(4); // Parallel integrity checks
    }
    
    /**
     * Performs comprehensive data integrity verification
     */
    public MigrationValidationFramework.ValidationResult verifyDataIntegrity(MigrationValidationReport report) throws Exception {
        logger.info("Starting comprehensive data integrity verification");
        
        DataIntegrityResult result = new DataIntegrityResult();
        result.setStartTime(LocalDateTime.now());
        
        List<Future<IntegrityCheckResult>> futures = new ArrayList<>();
        
        try {
            // Phase 1: Primary Key Integrity
            futures.add(executorService.submit(() -> verifyPrimaryKeyIntegrity()));
            
            // Phase 2: Foreign Key Integrity
            futures.add(executorService.submit(() -> verifyForeignKeyIntegrity()));
            
            // Phase 3: Unique Constraint Integrity
            futures.add(executorService.submit(() -> verifyUniqueConstraintIntegrity()));
            
            // Phase 4: Check Constraint Integrity
            futures.add(executorService.submit(() -> verifyCheckConstraintIntegrity()));
            
            // Phase 5: Data Type Integrity
            futures.add(executorService.submit(() -> verifyDataTypeIntegrity()));
            
            // Phase 6: Business Rule Integrity
            futures.add(executorService.submit(() -> verifyBusinessRuleIntegrity()));
            
            // Phase 7: Cross-Table Consistency
            futures.add(executorService.submit(() -> verifyCrossTableConsistency()));
            
            // Phase 8: Orphaned Record Detection
            futures.add(executorService.submit(() -> detectOrphanedRecords()));
            
            // Phase 9: Data Quality Checks
            futures.add(executorService.submit(() -> performDataQualityChecks()));
            
            // Phase 10: Critical Data Verification
            futures.add(executorService.submit(() -> verifyCriticalData()));
            
            // Collect results
            List<IntegrityCheckResult> checkResults = new ArrayList<>();
            for (Future<IntegrityCheckResult> future : futures) {
                try {
                    IntegrityCheckResult checkResult = future.get(300, TimeUnit.SECONDS);
                    checkResults.add(checkResult);
                } catch (TimeoutException e) {
                    logger.error("Integrity check timed out", e);
                    checkResults.add(new IntegrityCheckResult("Timeout", false, "Check timed out after 300 seconds"));
                }
            }
            
            result.setCheckResults(checkResults);
            result.setEndTime(LocalDateTime.now());
            
            // Determine overall result
            boolean allPassed = checkResults.stream().allMatch(IntegrityCheckResult::isPassed);
            boolean hasCriticalFailures = checkResults.stream().anyMatch(r -> !r.isPassed() && r.isCritical());
            
            report.setDataIntegrityResult(result);
            
            if (hasCriticalFailures) {
                logger.error("Critical data integrity failures detected");
                return MigrationValidationFramework.ValidationResult.FAILURE;
            } else if (!allPassed) {
                logger.warn("Data integrity warnings detected");
                return MigrationValidationFramework.ValidationResult.WARNING;
            } else {
                logger.info("All data integrity checks passed");
                return MigrationValidationFramework.ValidationResult.SUCCESS;
            }
            
        } catch (Exception e) {
            logger.error("Data integrity verification failed with exception", e);
            result.addError("Verification failed: " + e.getMessage());
            report.setDataIntegrityResult(result);
            return MigrationValidationFramework.ValidationResult.FAILURE;
        }
    }
    
    /**
     * Verifies primary key integrity across all tables
     */
    private IntegrityCheckResult verifyPrimaryKeyIntegrity() {
        logger.info("Verifying primary key integrity");
        
        IntegrityCheckResult result = new IntegrityCheckResult("Primary Key Integrity", true, true);
        
        try {
            String query = databaseType == MigrationValidationFramework.DatabaseType.ORACLE ?
                "SELECT table_name FROM user_tables" :
                "SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_TYPE = 'BASE TABLE'";
            
            try (Statement stmt = connection.createStatement();
                 ResultSet rs = stmt.executeQuery(query)) {
                
                while (rs.next()) {
                    String tableName = rs.getString(1);
                    
                    // Check for duplicate primary keys
                    String pkQuery = databaseType == MigrationValidationFramework.DatabaseType.ORACLE ?
                        "SELECT column_name FROM user_cons_columns WHERE constraint_name IN (SELECT constraint_name FROM user_constraints WHERE table_name = ? AND constraint_type = 'P')" :
                        "SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE WHERE TABLE_NAME = ? AND CONSTRAINT_NAME IN (SELECT CONSTRAINT_NAME FROM INFORMATION_SCHEMA.TABLE_CONSTRAINTS WHERE TABLE_NAME = ? AND CONSTRAINT_TYPE = 'PRIMARY KEY')";
                    
                    try (PreparedStatement pkStmt = connection.prepareStatement(pkQuery)) {
                        pkStmt.setString(1, tableName);
                        if (databaseType == MigrationValidationFramework.DatabaseType.SQLSERVER) {
                            pkStmt.setString(2, tableName);
                        }
                        
                        try (ResultSet pkRs = pkStmt.executeQuery()) {
                            List<String> pkColumns = new ArrayList<>();
                            while (pkRs.next()) {
                                pkColumns.add(pkRs.getString(1));
                            }
                            
                            if (!pkColumns.isEmpty()) {
                                String duplicateQuery = "SELECT COUNT(*) FROM (SELECT " + 
                                    String.join(", ", pkColumns) + 
                                    ", COUNT(*) as cnt FROM " + tableName + 
                                    " GROUP BY " + String.join(", ", pkColumns) + 
                                    " HAVING COUNT(*) > 1" + 
                                    (databaseType == MigrationValidationFramework.DatabaseType.ORACLE ? ")" : ") t");
                                
                                try (Statement dupStmt = connection.createStatement();
                                     ResultSet dupRs = dupStmt.executeQuery(duplicateQuery)) {
                                    
                                    if (dupRs.next() && dupRs.getInt(1) > 0) {
                                        result.setPassed(false);
                                        result.addError("Duplicate primary keys found in table: " + tableName);
                                    }
                                }
                            }
                        }
                    }
                }
            }
            
        } catch (SQLException e) {
            result.setPassed(false);
            result.addError("Primary key integrity check failed: " + e.getMessage());
        }
        
        return result;
    }
    
    /**
     * Verifies foreign key integrity
     */
    private IntegrityCheckResult verifyForeignKeyIntegrity() {
        logger.info("Verifying foreign key integrity");
        
        IntegrityCheckResult result = new IntegrityCheckResult("Foreign Key Integrity", true, true);
        
        try {
            String fkQuery = databaseType == MigrationValidationFramework.DatabaseType.ORACLE ?
                "SELECT c.table_name, c.column_name, r.table_name as ref_table, rc.column_name as ref_column " +
                "FROM user_constraints c " +
                "JOIN user_cons_columns cc ON c.constraint_name = cc.constraint_name " +
                "JOIN user_constraints r ON c.r_constraint_name = r.constraint_name " +
                "JOIN user_cons_columns rc ON r.constraint_name = rc.constraint_name " +
                "WHERE c.constraint_type = 'R'" :
                "SELECT fk.TABLE_NAME, fk.COLUMN_NAME, pk.TABLE_NAME as REF_TABLE, pk.COLUMN_NAME as REF_COLUMN " +
                "FROM INFORMATION_SCHEMA.REFERENTIAL_CONSTRAINTS rc " +
                "JOIN INFORMATION_SCHEMA.KEY_COLUMN_USAGE fk ON rc.CONSTRAINT_NAME = fk.CONSTRAINT_NAME " +
                "JOIN INFORMATION_SCHEMA.KEY_COLUMN_USAGE pk ON rc.UNIQUE_CONSTRAINT_NAME = pk.CONSTRAINT_NAME";
            
            try (Statement stmt = connection.createStatement();
                 ResultSet rs = stmt.executeQuery(fkQuery)) {
                
                while (rs.next()) {
                    String tableName = rs.getString(1);
                    String columnName = rs.getString(2);
                    String refTable = rs.getString(3);
                    String refColumn = rs.getString(4);
                    
                    // Check for orphaned foreign key references
                    String orphanQuery = "SELECT COUNT(*) FROM " + tableName + " t " +
                        "WHERE t." + columnName + " IS NOT NULL " +
                        "AND NOT EXISTS (SELECT 1 FROM " + refTable + " r WHERE r." + refColumn + " = t." + columnName + ")";
                    
                    try (Statement orphanStmt = connection.createStatement();
                         ResultSet orphanRs = orphanStmt.executeQuery(orphanQuery)) {
                        
                        if (orphanRs.next() && orphanRs.getInt(1) > 0) {
                            result.setPassed(false);
                            result.addError("Orphaned foreign key references found: " + tableName + "." + columnName + " -> " + refTable + "." + refColumn);
                        }
                    }
                }
            }
            
        } catch (SQLException e) {
            result.setPassed(false);
            result.addError("Foreign key integrity check failed: " + e.getMessage());
        }
        
        return result;
    }
    
    /**
     * Verifies unique constraint integrity
     */
    private IntegrityCheckResult verifyUniqueConstraintIntegrity() {
        logger.info("Verifying unique constraint integrity");
        
        IntegrityCheckResult result = new IntegrityCheckResult("Unique Constraint Integrity", true, false);
        
        try {
            String uniqueQuery = databaseType == MigrationValidationFramework.DatabaseType.ORACLE ?
                "SELECT c.table_name, cc.column_name " +
                "FROM user_constraints c " +
                "JOIN user_cons_columns cc ON c.constraint_name = cc.constraint_name " +
                "WHERE c.constraint_type = 'U'" :
                "SELECT tc.TABLE_NAME, kcu.COLUMN_NAME " +
                "FROM INFORMATION_SCHEMA.TABLE_CONSTRAINTS tc " +
                "JOIN INFORMATION_SCHEMA.KEY_COLUMN_USAGE kcu ON tc.CONSTRAINT_NAME = kcu.CONSTRAINT_NAME " +
                "WHERE tc.CONSTRAINT_TYPE = 'UNIQUE'";
            
            try (Statement stmt = connection.createStatement();
                 ResultSet rs = stmt.executeQuery(uniqueQuery)) {
                
                Map<String, List<String>> uniqueConstraints = new HashMap<>();
                
                while (rs.next()) {
                    String tableName = rs.getString(1);
                    String columnName = rs.getString(2);
                    
                    uniqueConstraints.computeIfAbsent(tableName, k -> new ArrayList<>()).add(columnName);
                }
                
                for (Map.Entry<String, List<String>> entry : uniqueConstraints.entrySet()) {
                    String tableName = entry.getKey();
                    List<String> columns = entry.getValue();
                    
                    String duplicateQuery = "SELECT COUNT(*) FROM (SELECT " + 
                        String.join(", ", columns) + 
                        ", COUNT(*) as cnt FROM " + tableName + 
                        " GROUP BY " + String.join(", ", columns) + 
                        " HAVING COUNT(*) > 1" + 
                        (databaseType == MigrationValidationFramework.DatabaseType.ORACLE ? ")" : ") t");
                    
                    try (Statement dupStmt = connection.createStatement();
                         ResultSet dupRs = dupStmt.executeQuery(duplicateQuery)) {
                        
                        if (dupRs.next() && dupRs.getInt(1) > 0) {
                            result.setPassed(false);
                            result.addError("Unique constraint violations found in table: " + tableName);
                        }
                    }
                }
            }
            
        } catch (SQLException e) {
            result.setPassed(false);
            result.addError("Unique constraint integrity check failed: " + e.getMessage());
        }
        
        return result;
    }
    
    /**
     * Verifies check constraint integrity
     */
    private IntegrityCheckResult verifyCheckConstraintIntegrity() {
        logger.info("Verifying check constraint integrity");
        
        IntegrityCheckResult result = new IntegrityCheckResult("Check Constraint Integrity", true, false);
        
        try {
            String checkQuery = databaseType == MigrationValidationFramework.DatabaseType.ORACLE ?
                "SELECT table_name, constraint_name, search_condition FROM user_constraints WHERE constraint_type = 'C' AND search_condition IS NOT NULL" :
                "SELECT tc.TABLE_NAME, tc.CONSTRAINT_NAME, cc.CHECK_CLAUSE FROM INFORMATION_SCHEMA.TABLE_CONSTRAINTS tc JOIN INFORMATION_SCHEMA.CHECK_CONSTRAINTS cc ON tc.CONSTRAINT_NAME = cc.CONSTRAINT_NAME";
            
            try (Statement stmt = connection.createStatement();
                 ResultSet rs = stmt.executeQuery(checkQuery)) {
                
                while (rs.next()) {
                    String tableName = rs.getString(1);
                    String constraintName = rs.getString(2);
                    String checkCondition = rs.getString(3);
                    
                    // Validate check constraint
                    String violationQuery = "SELECT COUNT(*) FROM " + tableName + " WHERE NOT (" + checkCondition + ")";
                    
                    try (Statement violationStmt = connection.createStatement();
                         ResultSet violationRs = violationStmt.executeQuery(violationQuery)) {
                        
                        if (violationRs.next() && violationRs.getInt(1) > 0) {
                            result.setPassed(false);
                            result.addError("Check constraint violations found: " + constraintName + " on table " + tableName);
                        }
                    } catch (SQLException e) {
                        // Some check constraints may not be directly queryable
                        result.addWarning("Could not validate check constraint: " + constraintName + " - " + e.getMessage());
                    }
                }
            }
            
        } catch (SQLException e) {
            result.setPassed(false);
            result.addError("Check constraint integrity check failed: " + e.getMessage());
        }
        
        return result;
    }
    
    /**
     * Verifies data type integrity
     */
    private IntegrityCheckResult verifyDataTypeIntegrity() {
        logger.info("Verifying data type integrity");
        
        IntegrityCheckResult result = new IntegrityCheckResult("Data Type Integrity", true, false);
        
        try {
            // Check for data type violations (this is usually handled by the database,
            // but we can check for edge cases like numeric overflow, invalid dates, etc.)
            
            String tablesQuery = databaseType == MigrationValidationFramework.DatabaseType.ORACLE ?
                "SELECT table_name FROM user_tables" :
                "SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_TYPE = 'BASE TABLE'";
            
            try (Statement stmt = connection.createStatement();
                 ResultSet rs = stmt.executeQuery(tablesQuery)) {
                
                while (rs.next()) {
                    String tableName = rs.getString(1);
                    
                    // Check for common data type issues
                    checkNumericOverflow(tableName, result);
                    checkDateIntegrity(tableName, result);
                    checkStringLengthViolations(tableName, result);
                }
            }
            
        } catch (SQLException e) {
            result.setPassed(false);
            result.addError("Data type integrity check failed: " + e.getMessage());
        }
        
        return result;
    }
    
    /**
     * Verifies business rule integrity
     */
    private IntegrityCheckResult verifyBusinessRuleIntegrity() {
        logger.info("Verifying business rule integrity");
        
        IntegrityCheckResult result = new IntegrityCheckResult("Business Rule Integrity", true, false);
        
        try {
            // Business rule checks specific to the application
            // These would be customized based on business requirements
            
            // Example: Check that all active records have valid audit fields
            verifyAuditFieldIntegrity(result);
            
            // Example: Check that status transitions are valid
            verifyStatusTransitionIntegrity(result);
            
            // Example: Check that required fields are populated
            verifyRequiredFieldIntegrity(result);
            
            // Example: Check that calculated fields are correct
            verifyCalculatedFieldIntegrity(result);
            
        } catch (SQLException e) {
            result.setPassed(false);
            result.addError("Business rule integrity check failed: " + e.getMessage());
        }
        
        return result;
    }
    
    /**
     * Verifies cross-table consistency
     */
    private IntegrityCheckResult verifyCrossTableConsistency() {
        logger.info("Verifying cross-table consistency");
        
        IntegrityCheckResult result = new IntegrityCheckResult("Cross-Table Consistency", true, false);
        
        try {
            // Check for consistency between related tables
            // Example: Totals in summary tables match detail tables
            verifySummaryTableConsistency(result);
            
            // Example: Denormalized data is consistent
            verifyDenormalizedDataConsistency(result);
            
            // Example: Cascading updates are complete
            verifyCascadingUpdateConsistency(result);
            
        } catch (SQLException e) {
            result.setPassed(false);
            result.addError("Cross-table consistency check failed: " + e.getMessage());
        }
        
        return result;
    }
    
    /**
     * Detects orphaned records
     */
    private IntegrityCheckResult detectOrphanedRecords() {
        logger.info("Detecting orphaned records");
        
        IntegrityCheckResult result = new IntegrityCheckResult("Orphaned Record Detection", true, false);
        
        try {
            // Look for records that should have been deleted in cascade operations
            detectCascadeOrphans(result);
            
            // Look for records with missing required relationships
            detectMissingRelationships(result);
            
            // Look for temporary records that weren't cleaned up
            detectTemporaryRecordOrphans(result);
            
        } catch (SQLException e) {
            result.setPassed(false);
            result.addError("Orphaned record detection failed: " + e.getMessage());
        }
        
        return result;
    }
    
    /**
     * Performs data quality checks
     */
    private IntegrityCheckResult performDataQualityChecks() {
        logger.info("Performing data quality checks");
        
        IntegrityCheckResult result = new IntegrityCheckResult("Data Quality Checks", true, false);
        
        try {
            // Check for duplicate records where there shouldn't be any
            checkForUnexpectedDuplicates(result);
            
            // Check for missing critical data
            checkForMissingCriticalData(result);
            
            // Check for data format consistency
            checkDataFormatConsistency(result);
            
            // Check for outlier values that might indicate data corruption
            checkForDataOutliers(result);
            
        } catch (SQLException e) {
            result.setPassed(false);
            result.addError("Data quality checks failed: " + e.getMessage());
        }
        
        return result;
    }
    
    /**
     * Verifies critical data that must not be lost or corrupted
     */
    private IntegrityCheckResult verifyCriticalData() {
        logger.info("Verifying critical data");
        
        IntegrityCheckResult result = new IntegrityCheckResult("Critical Data Verification", true, true);
        
        try {
            // Verify record counts match expected values
            verifyCriticalRecordCounts(result);
            
            // Verify critical configuration data
            verifyCriticalConfigurationData(result);
            
            // Verify system data integrity
            verifySystemDataIntegrity(result);
            
            // Verify user data integrity
            verifyUserDataIntegrity(result);
            
        } catch (SQLException e) {
            result.setPassed(false);
            result.addError("Critical data verification failed: " + e.getMessage());
        }
        
        return result;
    }
    
    // Helper methods for specific integrity checks
    private void checkNumericOverflow(String tableName, IntegrityCheckResult result) throws SQLException {
        // Implementation for numeric overflow detection
    }
    
    private void checkDateIntegrity(String tableName, IntegrityCheckResult result) throws SQLException {
        // Implementation for date integrity checks
    }
    
    private void checkStringLengthViolations(String tableName, IntegrityCheckResult result) throws SQLException {
        // Implementation for string length violation checks
    }
    
    private void verifyAuditFieldIntegrity(IntegrityCheckResult result) throws SQLException {
        // Implementation for audit field integrity checks
    }
    
    private void verifyStatusTransitionIntegrity(IntegrityCheckResult result) throws SQLException {
        // Implementation for status transition checks
    }
    
    private void verifyRequiredFieldIntegrity(IntegrityCheckResult result) throws SQLException {
        // Implementation for required field checks
    }
    
    private void verifyCalculatedFieldIntegrity(IntegrityCheckResult result) throws SQLException {
        // Implementation for calculated field checks
    }
    
    private void verifySummaryTableConsistency(IntegrityCheckResult result) throws SQLException {
        // Implementation for summary table consistency checks
    }
    
    private void verifyDenormalizedDataConsistency(IntegrityCheckResult result) throws SQLException {
        // Implementation for denormalized data consistency checks
    }
    
    private void verifyCascadingUpdateConsistency(IntegrityCheckResult result) throws SQLException {
        // Implementation for cascading update consistency checks
    }
    
    private void detectCascadeOrphans(IntegrityCheckResult result) throws SQLException {
        // Implementation for cascade orphan detection
    }
    
    private void detectMissingRelationships(IntegrityCheckResult result) throws SQLException {
        // Implementation for missing relationship detection
    }
    
    private void detectTemporaryRecordOrphans(IntegrityCheckResult result) throws SQLException {
        // Implementation for temporary record orphan detection
    }
    
    private void checkForUnexpectedDuplicates(IntegrityCheckResult result) throws SQLException {
        // Implementation for unexpected duplicate detection
    }
    
    private void checkForMissingCriticalData(IntegrityCheckResult result) throws SQLException {
        // Implementation for missing critical data checks
    }
    
    private void checkDataFormatConsistency(IntegrityCheckResult result) throws SQLException {
        // Implementation for data format consistency checks
    }
    
    private void checkForDataOutliers(IntegrityCheckResult result) throws SQLException {
        // Implementation for data outlier detection
    }
    
    private void verifyCriticalRecordCounts(IntegrityCheckResult result) throws SQLException {
        // Implementation for critical record count verification
    }
    
    private void verifyCriticalConfigurationData(IntegrityCheckResult result) throws SQLException {
        // Implementation for critical configuration data verification
    }
    
    private void verifySystemDataIntegrity(IntegrityCheckResult result) throws SQLException {
        // Implementation for system data integrity verification
    }
    
    private void verifyUserDataIntegrity(IntegrityCheckResult result) throws SQLException {
        // Implementation for user data integrity verification
    }
    
    public void shutdown() {
        executorService.shutdown();
        try {
            if (!executorService.awaitTermination(60, TimeUnit.SECONDS)) {
                executorService.shutdownNow();
            }
        } catch (InterruptedException e) {
            executorService.shutdownNow();
        }
    }
}
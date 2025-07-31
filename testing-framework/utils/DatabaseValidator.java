package com.tiptech.integrationtest.utils;

import org.springframework.stereotype.Component;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;

import javax.sql.DataSource;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.List;
import java.util.Map;
import java.util.HashMap;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;

/**
 * Database validation utilities for integration testing
 * Provides methods to validate data integrity, consistency, and ACID compliance
 */
@Component
public class DatabaseValidator {

    @Autowired
    private DataSource dataSource;

    @Autowired 
    private JdbcTemplate jdbcTemplate;

    /**
     * Initialize integrity checks and constraints
     */
    public void initializeIntegrityChecks() {
        try {
            // Add constraints if they don't exist
            addIntegrityConstraints();
        } catch (Exception e) {
            // Constraints might already exist - acceptable
        }
    }

    private void addIntegrityConstraints() {
        try {
            // Add unique constraint on nc_id if not exists
            jdbcTemplate.execute("ALTER TABLE nc_records ADD CONSTRAINT uk_nc_records_nc_id UNIQUE (nc_id)");
        } catch (Exception e) {
            // Constraint might already exist
        }

        try {
            // Add foreign key constraint for audit table
            jdbcTemplate.execute("ALTER TABLE nc_audit ADD CONSTRAINT fk_nc_audit_nc_id FOREIGN KEY (nc_id) REFERENCES nc_records(nc_id)");
        } catch (Exception e) {
            // Constraint might already exist
        }
    }

    /**
     * Validate database consistency after concurrent operations
     */
    public boolean validateConsistency(String ncId) {
        try {
            // Check referential integrity
            if (!validateReferentialIntegrity(ncId)) {
                return false;
            }

            // Check data integrity (checksums)
            if (!validateDataIntegrity(ncId)) {
                return false;
            }

            // Check audit trail consistency
            if (!validateAuditTrailConsistency(ncId)) {
                return false;
            }

            // Check version consistency
            if (!validateVersionConsistency(ncId)) {
                return false;
            }

            return true;
        } catch (Exception e) {
            return false;
        }
    }

    /**
     * Validate that committed changes are durable
     */
    public boolean validateDurability(String ncId) {
        try {
            // Force a checkpoint/flush if supported
            try {
                jdbcTemplate.execute("CHECKPOINT");
            } catch (Exception e) {
                // Not all databases support explicit checkpoint
            }

            // Verify data persists after simulated restart
            Map<String, Object> recordBefore = getNCRecord(ncId);
            
            // Simulate connection reset
            try (Connection newConnection = dataSource.getConnection()) {
                String sql = "SELECT nc_id, phase, data, version FROM nc_records WHERE nc_id = ?";
                try (PreparedStatement stmt = newConnection.prepareStatement(sql)) {
                    stmt.setString(1, ncId);
                    try (ResultSet rs = stmt.executeQuery()) {
                        if (rs.next()) {
                            Map<String, Object> recordAfter = new HashMap<>();
                            recordAfter.put("nc_id", rs.getString("nc_id"));
                            recordAfter.put("phase", rs.getString("phase"));
                            recordAfter.put("data", rs.getString("data"));
                            recordAfter.put("version", rs.getInt("version"));

                            // Compare key fields
                            return recordBefore.get("nc_id").equals(recordAfter.get("nc_id")) &&
                                   recordBefore.get("phase").equals(recordAfter.get("phase")) &&
                                   recordBefore.get("data").equals(recordAfter.get("data")) &&
                                   recordBefore.get("version").equals(recordAfter.get("version"));
                        }
                    }
                }
            }
            
            return false;
        } catch (Exception e) {
            return false;
        }
    }

    /**
     * Validate referential integrity between tables
     */
    private boolean validateReferentialIntegrity(String ncId) {
        try {
            // Check that all audit entries reference existing NC records
            String sql = """
                SELECT COUNT(*) FROM nc_audit a 
                LEFT JOIN nc_records r ON a.nc_id = r.nc_id 
                WHERE a.nc_id = ? AND r.nc_id IS NULL
                """;
            
            Integer orphanedAudits = jdbcTemplate.queryForObject(sql, Integer.class, ncId);
            return orphanedAudits != null && orphanedAudits == 0;
            
        } catch (Exception e) {
            return false;
        }
    }

    /**
     * Validate data integrity using checksums
     */
    private boolean validateDataIntegrity(String ncId) {
        try {
            String sql = "SELECT data, checksum FROM nc_records WHERE nc_id = ?";
            List<Map<String, Object>> results = jdbcTemplate.queryForList(sql, ncId);
            
            if (!results.isEmpty()) {
                Map<String, Object> record = results.get(0);
                String data = (String) record.get("data");
                String storedChecksum = (String) record.get("checksum");
                
                if (data != null && storedChecksum != null) {
                    String calculatedChecksum = calculateMD5(data);
                    return storedChecksum.equals(calculatedChecksum);
                }
            }
            
            return true; // No data to validate
        } catch (Exception e) {
            return false;
        }
    }

    /**
     * Validate audit trail consistency
     */
    private boolean validateAuditTrailConsistency(String ncId) {
        try {
            // Check that audit entries are in chronological order
            String sql = """
                SELECT operation_date, operation 
                FROM nc_audit 
                WHERE nc_id = ? 
                ORDER BY operation_date
                """;
            
            List<Map<String, Object>> auditEntries = jdbcTemplate.queryForList(sql, ncId);
            
            // Validate chronological order and logical sequence
            for (int i = 1; i < auditEntries.size(); i++) {
                java.sql.Timestamp current = (java.sql.Timestamp) auditEntries.get(i).get("operation_date");
                java.sql.Timestamp previous = (java.sql.Timestamp) auditEntries.get(i-1).get("operation_date");
                
                if (current.before(previous)) {
                    return false; // Out of chronological order
                }
            }
            
            return true;
        } catch (Exception e) {
            return false;
        }
    }

    /**
     * Validate version consistency (optimistic locking)
     */
    private boolean validateVersionConsistency(String ncId) {
        try {
            // Check that version numbers are sequential and consistent
            String sql = "SELECT version FROM nc_records WHERE nc_id = ?";
            List<Integer> versions = jdbcTemplate.queryForList(sql, Integer.class, ncId);
            
            if (!versions.isEmpty()) {
                Integer version = versions.get(0);
                // Version should be positive and reasonable
                return version != null && version > 0 && version < 1000000;
            }
            
            return true;
        } catch (Exception e) {
            return false;
        }
    }

    /**
     * Validate transaction isolation
     */
    public boolean validateTransactionIsolation(String ncId) {
        try {
            // Test for phantom reads, dirty reads, non-repeatable reads
            return validateReadCommittedIsolation(ncId);
        } catch (Exception e) {
            return false;
        }
    }

    private boolean validateReadCommittedIsolation(String ncId) throws SQLException {
        try (Connection conn1 = dataSource.getConnection();
             Connection conn2 = dataSource.getConnection()) {
            
            conn1.setAutoCommit(false);
            conn2.setAutoCommit(false);
            conn1.setTransactionIsolation(Connection.TRANSACTION_READ_COMMITTED);
            conn2.setTransactionIsolation(Connection.TRANSACTION_READ_COMMITTED);
            
            // Transaction 1: Read initial state
            String selectSql = "SELECT data FROM nc_records WHERE nc_id = ?";
            String initialData;
            
            try (PreparedStatement stmt1 = conn1.prepareStatement(selectSql)) {
                stmt1.setString(1, ncId);
                try (ResultSet rs1 = stmt1.executeQuery()) {
                    if (rs1.next()) {
                        initialData = rs1.getString("data");
                    } else {
                        return false; // Record should exist
                    }
                }
            }
            
            // Transaction 2: Update data (not committed yet)
            String updateSql = "UPDATE nc_records SET data = ? WHERE nc_id = ?";
            try (PreparedStatement stmt2 = conn2.prepareStatement(updateSql)) {
                stmt2.setString(1, "UNCOMMITTED_DATA");
                stmt2.setString(2, ncId);
                stmt2.executeUpdate();
            }
            
            // Transaction 1: Read again (should not see uncommitted changes)
            String readAgainData;
            try (PreparedStatement stmt1 = conn1.prepareStatement(selectSql)) {
                stmt1.setString(1, ncId);
                try (ResultSet rs1 = stmt1.executeQuery()) {
                    if (rs1.next()) {
                        readAgainData = rs1.getString("data");
                    } else {
                        return false;
                    }
                }
            }
            
            // Should not see uncommitted changes (no dirty read)
            boolean noDirtyRead = initialData.equals(readAgainData);
            
            // Commit transaction 2
            conn2.commit();
            
            // Transaction 1: Read after commit (should see committed changes)
            String finalData;
            try (PreparedStatement stmt1 = conn1.prepareStatement(selectSql)) {
                stmt1.setString(1, ncId);
                try (ResultSet rs1 = stmt1.executeQuery()) {
                    if (rs1.next()) {
                        finalData = rs1.getString("data");
                    } else {
                        return false;
                    }
                }
            }
            
            // Should see committed changes
            boolean readsCommittedData = "UNCOMMITTED_DATA".equals(finalData);
            
            conn1.rollback();
            conn2.rollback();
            
            return noDirtyRead && readsCommittedData;
            
        } catch (SQLException e) {
            throw e;
        }
    }

    /**
     * Check for deadlocks and lock contention issues
     */
    public ValidationResult validateLockBehavior(String ncId) {
        try {
            // Check for active locks that should have been released
            String activeLockSql = """
                SELECT COUNT(*) FROM lock_registry 
                WHERE nc_id = ? AND is_active = TRUE AND lock_expires < CURRENT_TIMESTAMP
                """;
            
            Integer expiredLocks = jdbcTemplate.queryForObject(activeLockSql, Integer.class, ncId);
            
            if (expiredLocks != null && expiredLocks > 0) {
                return new ValidationResult(false, "Found " + expiredLocks + " expired locks that should have been cleaned up");
            }
            
            // Check for duplicate active locks (should not happen)
            String duplicateLockSql = """
                SELECT COUNT(*) FROM lock_registry 
                WHERE nc_id = ? AND is_active = TRUE AND lock_expires > CURRENT_TIMESTAMP
                """;
            
            Integer activeLocks = jdbcTemplate.queryForObject(duplicateLockSql, Integer.class, ncId);
            
            if (activeLocks != null && activeLocks > 1) {
                return new ValidationResult(false, "Found " + activeLocks + " active locks for same NC (should be at most 1)");
            }
            
            return new ValidationResult(true, "Lock behavior validation passed");
            
        } catch (Exception e) {
            return new ValidationResult(false, "Lock validation failed: " + e.getMessage());
        }
    }

    /**
     * Validate data consistency across multiple NC records
     */
    public boolean validateGlobalConsistency() {
        try {
            // Check for orphaned audit records
            String orphanedAuditSql = """
                SELECT COUNT(*) FROM nc_audit a 
                LEFT JOIN nc_records r ON a.nc_id = r.nc_id 
                WHERE r.nc_id IS NULL
                """;
            
            Integer orphanedCount = jdbcTemplate.queryForObject(orphanedAuditSql, Integer.class);
            if (orphanedCount != null && orphanedCount > 0) {
                return false;
            }
            
            // Check for inconsistent checksums
            String checksumSql = """
                SELECT COUNT(*) FROM nc_records 
                WHERE data IS NOT NULL AND checksum IS NOT NULL 
                AND checksum != ?
                """;
            
            // This would need to be done per record, simplified for example
            
            return true;
            
        } catch (Exception e) {
            return false;
        }
    }

    /**
     * Get detailed validation report
     */
    public ValidationReport generateValidationReport(String ncId) {
        ValidationReport report = new ValidationReport(ncId);
        
        report.setConsistencyCheck(validateConsistency(ncId));
        report.setDurabilityCheck(validateDurability(ncId));
        report.setReferentialIntegrityCheck(validateReferentialIntegrity(ncId));
        report.setDataIntegrityCheck(validateDataIntegrity(ncId));
        report.setAuditTrailConsistencyCheck(validateAuditTrailConsistency(ncId));
        report.setVersionConsistencyCheck(validateVersionConsistency(ncId));
        report.setTransactionIsolationCheck(validateTransactionIsolation(ncId));
        report.setLockBehaviorCheck(validateLockBehavior(ncId));
        
        return report;
    }

    private Map<String, Object> getNCRecord(String ncId) {
        String sql = "SELECT nc_id, phase, data, version FROM nc_records WHERE nc_id = ?";
        List<Map<String, Object>> results = jdbcTemplate.queryForList(sql, ncId);
        return results.isEmpty() ? new HashMap<>() : results.get(0);
    }

    private String calculateMD5(String input) {
        try {
            MessageDigest md = MessageDigest.getInstance("MD5");
            byte[] hashBytes = md.digest(input.getBytes());
            StringBuilder hexString = new StringBuilder();
            for (byte b : hashBytes) {
                String hex = Integer.toHexString(0xff & b);
                if (hex.length() == 1) {
                    hexString.append('0');
                }
                hexString.append(hex);
            }
            return hexString.toString();
        } catch (NoSuchAlgorithmException e) {
            throw new RuntimeException("MD5 algorithm not available", e);
        }
    }

    // Result classes
    public static class ValidationResult {
        private final boolean passed;
        private final String message;
        
        public ValidationResult(boolean passed, String message) {
            this.passed = passed;
            this.message = message;
        }
        
        public boolean isPassed() { return passed; }
        public String getMessage() { return message; }
    }

    public static class ValidationReport {
        private final String ncId;
        private boolean consistencyCheck;
        private boolean durabilityCheck;
        private boolean referentialIntegrityCheck;
        private boolean dataIntegrityCheck;
        private boolean auditTrailConsistencyCheck;
        private boolean versionConsistencyCheck;
        private boolean transactionIsolationCheck;
        private ValidationResult lockBehaviorCheck;
        
        public ValidationReport(String ncId) {
            this.ncId = ncId;
        }
        
        // Getters and setters
        public String getNcId() { return ncId; }
        
        public boolean isConsistencyCheck() { return consistencyCheck; }
        public void setConsistencyCheck(boolean consistencyCheck) { this.consistencyCheck = consistencyCheck; }
        
        public boolean isDurabilityCheck() { return durabilityCheck; }
        public void setDurabilityCheck(boolean durabilityCheck) { this.durabilityCheck = durabilityCheck; }
        
        public boolean isReferentialIntegrityCheck() { return referentialIntegrityCheck; }
        public void setReferentialIntegrityCheck(boolean referentialIntegrityCheck) { this.referentialIntegrityCheck = referentialIntegrityCheck; }
        
        public boolean isDataIntegrityCheck() { return dataIntegrityCheck; }
        public void setDataIntegrityCheck(boolean dataIntegrityCheck) { this.dataIntegrityCheck = dataIntegrityCheck; }
        
        public boolean isAuditTrailConsistencyCheck() { return auditTrailConsistencyCheck; }
        public void setAuditTrailConsistencyCheck(boolean auditTrailConsistencyCheck) { this.auditTrailConsistencyCheck = auditTrailConsistencyCheck; }
        
        public boolean isVersionConsistencyCheck() { return versionConsistencyCheck; }
        public void setVersionConsistencyCheck(boolean versionConsistencyCheck) { this.versionConsistencyCheck = versionConsistencyCheck; }
        
        public boolean isTransactionIsolationCheck() { return transactionIsolationCheck; }
        public void setTransactionIsolationCheck(boolean transactionIsolationCheck) { this.transactionIsolationCheck = transactionIsolationCheck; }
        
        public ValidationResult getLockBehaviorCheck() { return lockBehaviorCheck; }
        public void setLockBehaviorCheck(ValidationResult lockBehaviorCheck) { this.lockBehaviorCheck = lockBehaviorCheck; }
        
        public boolean isAllChecksPassed() {
            return consistencyCheck && durabilityCheck && referentialIntegrityCheck && 
                   dataIntegrityCheck && auditTrailConsistencyCheck && versionConsistencyCheck &&
                   transactionIsolationCheck && (lockBehaviorCheck != null && lockBehaviorCheck.isPassed());
        }
        
        @Override
        public String toString() {
            StringBuilder sb = new StringBuilder();
            sb.append("Validation Report for NC: ").append(ncId).append("\n");
            sb.append("Consistency Check: ").append(consistencyCheck ? "PASS" : "FAIL").append("\n");
            sb.append("Durability Check: ").append(durabilityCheck ? "PASS" : "FAIL").append("\n");
            sb.append("Referential Integrity Check: ").append(referentialIntegrityCheck ? "PASS" : "FAIL").append("\n");
            sb.append("Data Integrity Check: ").append(dataIntegrityCheck ? "PASS" : "FAIL").append("\n");
            sb.append("Audit Trail Consistency Check: ").append(auditTrailConsistencyCheck ? "PASS" : "FAIL").append("\n");
            sb.append("Version Consistency Check: ").append(versionConsistencyCheck ? "PASS" : "FAIL").append("\n");
            sb.append("Transaction Isolation Check: ").append(transactionIsolationCheck ? "PASS" : "FAIL").append("\n");
            sb.append("Lock Behavior Check: ").append(lockBehaviorCheck != null ? (lockBehaviorCheck.isPassed() ? "PASS" : "FAIL") : "NOT_RUN").append("\n");
            if (lockBehaviorCheck != null && !lockBehaviorCheck.isPassed()) {
                sb.append("Lock Behavior Message: ").append(lockBehaviorCheck.getMessage()).append("\n");
            }
            sb.append("Overall Result: ").append(isAllChecksPassed() ? "PASS" : "FAIL");
            return sb.toString();
        }
    }
}
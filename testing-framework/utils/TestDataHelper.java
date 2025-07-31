package com.tiptech.integrationtest.utils;

import org.springframework.stereotype.Component;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.transaction.annotation.Transactional;

import javax.sql.DataSource; 
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.ArrayList;
import java.util.Map;
import java.util.HashMap;

/**
 * Helper class for managing test data setup and cleanup
 * Provides utilities for creating, modifying, and validating test records
 */
@Component
public class TestDataHelper {

    @Autowired
    private DataSource dataSource;

    @Autowired
    private JdbcTemplate jdbcTemplate;

    /**
     * Setup initial test data and database schema
     */
    @Transactional
    public void setupTestData() {
        try {
            createTestTables();
            insertTestUsers();
            insertTestNonConformanceTypes();
            cleanupExistingTestRecords();
        } catch (Exception e) {
            throw new RuntimeException("Failed to setup test data", e);
        }
    }

    /**
     * Cleanup all test data
     */
    @Transactional
    public void cleanupTestData() {
        try {
            jdbcTemplate.execute("DELETE FROM nc_audit WHERE nc_id LIKE 'NC-%TEST%' OR nc_id LIKE 'NC-REGRESSION%'");
            jdbcTemplate.execute("DELETE FROM nc_records WHERE nc_id LIKE 'NC-%TEST%' OR nc_id LIKE 'NC-REGRESSION%'");
            jdbcTemplate.execute("DELETE FROM lock_registry WHERE nc_id LIKE 'NC-%TEST%' OR nc_id LIKE 'NC-REGRESSION%'");
        } catch (Exception e) {
            // Cleanup - exceptions acceptable
        }
    }

    /**
     * Create test database tables if they don't exist
     */
    private void createTestTables() {
        // NC Records table
        String createNCRecordsTable = """
            CREATE TABLE IF NOT EXISTS nc_records (
                id BIGINT AUTO_INCREMENT PRIMARY KEY,
                nc_id VARCHAR(50) UNIQUE NOT NULL,
                phase VARCHAR(50) NOT NULL,
                data TEXT,
                version INTEGER DEFAULT 1,
                created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                modified_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                created_by VARCHAR(50),
                modified_by VARCHAR(50),
                checksum VARCHAR(255),
                status VARCHAR(20) DEFAULT 'ACTIVE'
            )
            """;
        jdbcTemplate.execute(createNCRecordsTable);

        // NC Audit table
        String createNCAuditTable = """
            CREATE TABLE IF NOT EXISTS nc_audit (
                id BIGINT AUTO_INCREMENT PRIMARY KEY,
                nc_id VARCHAR(50) NOT NULL,
                operation VARCHAR(50) NOT NULL,
                user_id VARCHAR(50) NOT NULL,
                operation_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                details TEXT,
                old_data TEXT,
                new_data TEXT
            )
            """;
        jdbcTemplate.execute(createNCAuditTable);

        // Lock Registry table for tracking active locks
        String createLockRegistryTable = """
            CREATE TABLE IF NOT EXISTS lock_registry (
                id BIGINT AUTO_INCREMENT PRIMARY KEY,
                nc_id VARCHAR(50) NOT NULL,
                user_id VARCHAR(50) NOT NULL,
                server_id INTEGER DEFAULT 0,
                lock_acquired TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                lock_expires TIMESTAMP,
                session_id VARCHAR(100),
                is_active BOOLEAN DEFAULT TRUE
            )
            """;
        jdbcTemplate.execute(createLockRegistryTable);

        // Test Users table
        String createTestUsersTable = """
            CREATE TABLE IF NOT EXISTS test_users (
                user_id VARCHAR(50) PRIMARY KEY,
                user_name VARCHAR(100),
                role VARCHAR(50),
                permissions TEXT,
                created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
            """;
        jdbcTemplate.execute(createTestUsersTable);

        // NC Types lookup table
        String createNCTypesTable = """
            CREATE TABLE IF NOT EXISTS nc_types (
                type_id VARCHAR(20) PRIMARY KEY,
                type_name VARCHAR(100),
                phases TEXT,
                default_phase VARCHAR(50)
            )
            """;
        jdbcTemplate.execute(createNCTypesTable);
    }

    /**
     * Insert test users for concurrent testing
     */
    private void insertTestUsers() {
        String[] testUsers = {
            "INSERT OR IGNORE INTO test_users (user_id, user_name, role, permissions) VALUES ('user_1', 'Test User 1', 'INSPECTOR', 'NC_READ,NC_WRITE')",
            "INSERT OR IGNORE INTO test_users (user_id, user_name, role, permissions) VALUES ('user_2', 'Test User 2', 'ENGINEER', 'NC_READ,NC_WRITE,NC_APPROVE')",
            "INSERT OR IGNORE INTO test_users (user_id, user_name, role, permissions) VALUES ('load_user_1', 'Load Test User 1', 'INSPECTOR', 'NC_READ,NC_WRITE')",
            "INSERT OR IGNORE INTO test_users (user_id, user_name, role, permissions) VALUES ('integrity_user_1', 'Integrity Test User 1', 'ENGINEER', 'NC_READ,NC_WRITE')",
            "INSERT OR IGNORE INTO test_users (user_id, user_name, role, permissions) VALUES ('multi_session_user', 'Multi Session User', 'MANAGER', 'NC_READ,NC_WRITE,NC_APPROVE,NC_CLOSE')"
        };

        for (String userSql : testUsers) {
            try {
                jdbcTemplate.execute(userSql.replace("INSERT OR IGNORE", "INSERT IGNORE"));
            } catch (Exception e) {
                // User might already exist - acceptable
            }
        }
    }

    /**
     * Insert test NC types and phases
     */
    private void insertTestNonConformanceTypes() {
        String[] ncTypes = {
            "INSERT OR IGNORE INTO nc_types (type_id, type_name, phases, default_phase) VALUES ('MATERIAL', 'Material Nonconformance', 'IDENTIFICATION,DISCREPANCY,PROCESSING,CLOSURE', 'IDENTIFICATION')",
            "INSERT OR IGNORE INTO nc_types (type_id, type_name, phases, default_phase) VALUES ('PROCESS', 'Process Nonconformance', 'IDENTIFICATION,ANALYSIS,CORRECTIVE_ACTION,CLOSURE', 'IDENTIFICATION')",
            "INSERT OR IGNORE INTO nc_types (type_id, type_name, phases, default_phase) VALUES ('CUSTOMER', 'Customer Complaint', 'RECEIVED,INVESTIGATION,RESPONSE,CLOSURE', 'RECEIVED')"
        };

        for (String typeSql : ncTypes) {
            try {
                jdbcTemplate.execute(typeSql.replace("INSERT OR IGNORE", "INSERT IGNORE"));
            } catch (Exception e) {
                // Type might already exist - acceptable
            }
        }
    }

    /**
     * Clean up existing test records
     */
    private void cleanupExistingTestRecords() {
        jdbcTemplate.execute("DELETE FROM nc_audit WHERE nc_id LIKE 'NC-%TEST%' OR nc_id LIKE 'NC-REGRESSION%'");
        jdbcTemplate.execute("DELETE FROM nc_records WHERE nc_id LIKE 'NC-%TEST%' OR nc_id LIKE 'NC-REGRESSION%'");
        jdbcTemplate.execute("DELETE FROM lock_registry WHERE nc_id LIKE 'NC-%TEST%' OR nc_id LIKE 'NC-REGRESSION%'");
    }

    /**
     * Create a test NC record
     */
    public void createNCRecord(String ncId, String phase, String data) {
        String sql = """
            INSERT INTO nc_records (nc_id, phase, data, version, created_date, created_by, checksum, status)
            VALUES (?, ?, ?, 1, CURRENT_TIMESTAMP, 'TEST_SYSTEM', ?, 'ACTIVE')
            """;
        
        String checksum = calculateChecksum(data);
        
        try {
            jdbcTemplate.update(sql, ncId, phase, data, checksum);
        } catch (Exception e) {
            throw new RuntimeException("Failed to create NC record: " + ncId, e);
        }
    }

    /**
     * Update NC record with version control
     */
    public boolean updateNCRecord(String ncId, String phase, String data, String userId) {
        return updateNCRecord(ncId, phase, data, userId, -1); // No version check
    }

    /**
     * Update NC record with optimistic locking
     */
    public boolean updateNCRecord(String ncId, String phase, String data, String userId, int expectedVersion) {
        try (Connection conn = dataSource.getConnection()) {
            conn.setAutoCommit(false);
            
            try {
                // Get current version
                String selectSql = "SELECT version, data FROM nc_records WHERE nc_id = ? FOR UPDATE";
                try (PreparedStatement selectStmt = conn.prepareStatement(selectSql)) {
                    selectStmt.setString(1, ncId);
                    try (ResultSet rs = selectStmt.executeQuery()) {
                        if (rs.next()) {
                            int currentVersion = rs.getInt("version");
                            String oldData = rs.getString("data");
                            
                            // Check version if specified
                            if (expectedVersion > 0 && currentVersion != expectedVersion) {
                                conn.rollback();
                                return false; // Version conflict
                            }
                            
                            // Update record
                            String updateSql = """
                                UPDATE nc_records 
                                SET phase = ?, data = ?, version = version + 1, 
                                    modified_date = CURRENT_TIMESTAMP, modified_by = ?, checksum = ?
                                WHERE nc_id = ?
                                """;
                            
                            try (PreparedStatement updateStmt = conn.prepareStatement(updateSql)) {
                                updateStmt.setString(1, phase);
                                updateStmt.setString(2, data);
                                updateStmt.setString(3, userId);
                                updateStmt.setString(4, calculateChecksum(data));
                                updateStmt.setString(5, ncId);
                                
                                int updated = updateStmt.executeUpdate();
                                
                                if (updated > 0) {
                                    // Record audit entry
                                    recordAuditEntry(conn, ncId, "UPDATE", userId, 
                                                   "Updated phase to " + phase, oldData, data);
                                    conn.commit();
                                    return true;
                                } else {
                                    conn.rollback();
                                    return false;
                                }
                            }
                        } else {
                            conn.rollback();
                            return false; // Record not found
                        }
                    }
                }
            } catch (SQLException e) {
                conn.rollback();
                throw e;
            }
        } catch (SQLException e) {
            throw new RuntimeException("Failed to update NC record: " + ncId, e);
        }
    }

    /**
     * Get current NC record data
     */
    public String getCurrentNCData(String ncId) {
        String sql = "SELECT data FROM nc_records WHERE nc_id = ?";
        try {
            List<String> results = jdbcTemplate.queryForList(sql, String.class, ncId);
            return results.isEmpty() ? null : results.get(0);
        } catch (Exception e) {
            return null;
        }
    }

    /**
     * Get current NC record version
     */
    public int getCurrentNCVersion(String ncId) {
        String sql = "SELECT version FROM nc_records WHERE nc_id = ?";
        try {
            List<Integer> results = jdbcTemplate.queryForList(sql, Integer.class, ncId);
            return results.isEmpty() ? 0 : results.get(0);
        } catch (Exception e) {
            return 0;
        }
    }

    /**
     * Get NC record with full details
     */
    public Map<String, Object> getNCRecord(String ncId) {
        String sql = """
            SELECT nc_id, phase, data, version, created_date, modified_date, 
                   created_by, modified_by, checksum, status
            FROM nc_records WHERE nc_id = ?
            """;
        
        try {
            List<Map<String, Object>> results = jdbcTemplate.queryForList(sql, ncId);
            return results.isEmpty() ? new HashMap<>() : results.get(0);
        } catch (Exception e) {
            return new HashMap<>();
        }
    }

    /**
     * Record audit entry for tracking changes
     */
    private void recordAuditEntry(Connection conn, String ncId, String operation, String userId, 
                                String details, String oldData, String newData) throws SQLException {
        String auditSql = """
            INSERT INTO nc_audit (nc_id, operation, user_id, operation_date, details, old_data, new_data)
            VALUES (?, ?, ?, CURRENT_TIMESTAMP, ?, ?, ?)
            """;
        
        try (PreparedStatement stmt = conn.prepareStatement(auditSql)) {
            stmt.setString(1, ncId);
            stmt.setString(2, operation);
            stmt.setString(3, userId);
            stmt.setString(4, details);
            stmt.setString(5, oldData);
            stmt.setString(6, newData);
            stmt.executeUpdate();
        }
    }

    /**
     * Get audit trail for NC record
     */
    public List<Map<String, Object>> getAuditTrail(String ncId) {
        String sql = """
            SELECT operation, user_id, operation_date, details, old_data, new_data
            FROM nc_audit 
            WHERE nc_id = ? 
            ORDER BY operation_date
            """;
        
        try {
            return jdbcTemplate.queryForList(sql, ncId);
        } catch (Exception e) {
            return new ArrayList<>();
        }
    }

    /**
     * Create lock registry entry
     */
    public boolean createLockEntry(String ncId, String userId, int serverId, String sessionId) {
        String sql = """
            INSERT INTO lock_registry (nc_id, user_id, server_id, lock_acquired, lock_expires, session_id, is_active)
            VALUES (?, ?, ?, CURRENT_TIMESTAMP, DATEADD(SECOND, 30, CURRENT_TIMESTAMP), ?, TRUE)
            """;
        
        try {
            int inserted = jdbcTemplate.update(sql, ncId, userId, serverId, sessionId);
            return inserted > 0;
        } catch (Exception e) {
            return false;
        }
    }

    /**
     * Remove lock registry entry
     */
    public boolean removeLockEntry(String ncId, String userId) {
        String sql = "UPDATE lock_registry SET is_active = FALSE WHERE nc_id = ? AND user_id = ? AND is_active = TRUE";
        
        try {
            int updated = jdbcTemplate.update(sql, ncId, userId);
            return updated > 0;
        } catch (Exception e) {
            return false;
        }
    }

    /**
     * Check if NC is currently locked
     */
    public boolean isNCLocked(String ncId) {
        String sql = """
            SELECT COUNT(*) FROM lock_registry 
            WHERE nc_id = ? AND is_active = TRUE AND lock_expires > CURRENT_TIMESTAMP
            """;
        
        try {
            Integer count = jdbcTemplate.queryForObject(sql, Integer.class, ncId);
            return count != null && count > 0;
        } catch (Exception e) {
            return false;
        }
    }

    /**
     * Get active lock information
     */
    public Map<String, Object> getActiveLock(String ncId) {
        String sql = """
            SELECT user_id, server_id, lock_acquired, lock_expires, session_id
            FROM lock_registry 
            WHERE nc_id = ? AND is_active = TRUE AND lock_expires > CURRENT_TIMESTAMP
            ORDER BY lock_acquired DESC
            LIMIT 1
            """;
        
        try {
            List<Map<String, Object>> results = jdbcTemplate.queryForList(sql, ncId);
            return results.isEmpty() ? new HashMap<>() : results.get(0);
        } catch (Exception e) {
            return new HashMap<>();
        }
    }

    /**
     * Cleanup expired locks
     */
    public int cleanupExpiredLocks() {
        String sql = "UPDATE lock_registry SET is_active = FALSE WHERE is_active = TRUE AND lock_expires < CURRENT_TIMESTAMP";
        
        try {
            return jdbcTemplate.update(sql);
        } catch (Exception e) {
            return 0;
        }
    }

    /**
     * Get all test NC records
     */
    public List<Map<String, Object>> getAllTestNCRecords() {
        String sql = """
            SELECT nc_id, phase, data, version, created_date, modified_date, status
            FROM nc_records 
            WHERE nc_id LIKE 'NC-%TEST%' OR nc_id LIKE 'NC-REGRESSION%'
            ORDER BY created_date
            """;
        
        try {
            return jdbcTemplate.queryForList(sql);
        } catch (Exception e) {
            return new ArrayList<>();
        }
    }

    /**
     * Validate data integrity for NC record
     */
    public boolean validateDataIntegrity(String ncId) {
        String sql = "SELECT data, checksum FROM nc_records WHERE nc_id = ?";
        
        try {
            List<Map<String, Object>> results = jdbcTemplate.queryForList(sql, ncId);
            if (!results.isEmpty()) {
                Map<String, Object> record = results.get(0);
                String data = (String) record.get("data");
                String storedChecksum = (String) record.get("checksum");
                String calculatedChecksum = calculateChecksum(data);
                
                return storedChecksum != null && storedChecksum.equals(calculatedChecksum);
            }
            return false;
        } catch (Exception e) {
            return false;
        }
    }

    /**
     * Calculate checksum for data integrity
     */
    private String calculateChecksum(String data) {
        if (data == null) return null;
        
        try {
            java.security.MessageDigest md = java.security.MessageDigest.getInstance("MD5");
            byte[] hashBytes = md.digest(data.getBytes());
            StringBuilder hexString = new StringBuilder();
            for (byte b : hashBytes) {
                String hex = Integer.toHexString(0xff & b);
                if (hex.length() == 1) {
                    hexString.append('0');
                }
                hexString.append(hex);
            }
            return hexString.toString();
        } catch (java.security.NoSuchAlgorithmException e) {
            throw new RuntimeException("MD5 algorithm not available", e);
        }
    }

    /**
     * Create multiple test NC records for load testing
     */
    public void createMultipleTestRecords(String prefix, int count) {
        for (int i = 1; i <= count; i++) {
            String ncId = prefix + String.format("%03d", i);
            createNCRecord(ncId, "IDENTIFICATION", "Test data for " + ncId);
        }
    }

    /**
     * Get database statistics for monitoring
     */
    public Map<String, Object> getDatabaseStatistics() {
        Map<String, Object> stats = new HashMap<>();
        
        try {
            // Count of NC records
            Integer ncCount = jdbcTemplate.queryForObject("SELECT COUNT(*) FROM nc_records", Integer.class);
            stats.put("nc_records_count", ncCount);
            
            // Count of audit entries
            Integer auditCount = jdbcTemplate.queryForObject("SELECT COUNT(*) FROM nc_audit", Integer.class);
            stats.put("audit_entries_count", auditCount);
            
            // Active locks count
            Integer activeLocks = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM lock_registry WHERE is_active = TRUE AND lock_expires > CURRENT_TIMESTAMP", 
                Integer.class);
            stats.put("active_locks_count", activeLocks);
            
            // Test records count
            Integer testRecords = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM nc_records WHERE nc_id LIKE 'NC-%TEST%' OR nc_id LIKE 'NC-REGRESSION%'", 
                Integer.class);
            stats.put("test_records_count", testRecords);
            
        } catch (Exception e) {
            stats.put("error", "Failed to retrieve statistics: " + e.getMessage());
        }
        
        return stats;
    }
}
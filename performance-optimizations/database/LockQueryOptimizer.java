/**
 * Database Query Optimizer for Record Lock Operations
 * Optimizes database queries for record locking to improve performance
 * and reduce concurrent access conflicts
 */
package com.tiptech.tipqaweb.performance.database;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.annotation.Isolation;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.TimeUnit;
import javax.sql.DataSource;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Component
public class LockQueryOptimizer {
    
    private static final Logger logger = LoggerFactory.getLogger(LockQueryOptimizer.class);
    
    @Autowired
    private JdbcTemplate jdbcTemplate;
    
    private final Map<String, Long> queryCache = new ConcurrentHashMap<>();
    private static final long CACHE_TIMEOUT = TimeUnit.MINUTES.toMillis(5);
    
    /**
     * Optimized query to check record lock status with minimal database hits
     * Uses indexed columns and prepared statements for performance
     */
    @Transactional(readOnly = true, isolation = Isolation.READ_COMMITTED)
    public RecordLockStatus checkRecordLock(String moduleName, Long recordId, String businessUnit) {
        String cacheKey = moduleName + "_" + recordId + "_" + businessUnit;
        
        // Check cache first to reduce database hits
        Long cachedTime = queryCache.get(cacheKey);
        if (cachedTime != null && (System.currentTimeMillis() - cachedTime) < CACHE_TIMEOUT) {
            return getCachedLockStatus(cacheKey);
        }
        
        // Optimized query using indexes on module_name, record_id, business_unit
        String sql = """
            SELECT rl.locked_by, rl.locked_by_name, rl.date_locked, rl.lock_expiry
            FROM record_locks rl 
            WHERE rl.module_name = ? 
            AND rl.record_id = ? 
            AND rl.business_unit = ?
            AND rl.is_active = 1
            AND (rl.lock_expiry IS NULL OR rl.lock_expiry > CURRENT_TIMESTAMP)
            """;
        
        try {
            List<Map<String, Object>> results = jdbcTemplate.queryForList(sql, 
                moduleName, recordId, businessUnit);
            
            RecordLockStatus status = new RecordLockStatus();
            if (!results.isEmpty()) {
                Map<String, Object> row = results.get(0);
                status.setLocked(true);
                status.setLockedBy((String) row.get("locked_by"));
                status.setLockedByName((String) row.get("locked_by_name"));
                status.setDateLocked((java.sql.Timestamp) row.get("date_locked"));
                status.setLockExpiry((java.sql.Timestamp) row.get("lock_expiry"));
            } else {
                status.setLocked(false);
            }
            
            // Cache the result
            queryCache.put(cacheKey, System.currentTimeMillis());
            cacheLockStatus(cacheKey, status);
            
            return status;
            
        } catch (Exception e) {
            logger.error("Error checking record lock for module: {}, recordId: {}, businessUnit: {}", 
                moduleName, recordId, businessUnit, e);
            throw new RuntimeException("Failed to check record lock", e);
        }
    }
    
    /**
     * Optimized batch lock check for multiple records
     * Reduces database round trips by checking multiple locks in one query
     */
    @Transactional(readOnly = true, isolation = Isolation.READ_COMMITTED)
    public Map<String, RecordLockStatus> checkMultipleRecordLocks(String moduleName, 
            List<Long> recordIds, String businessUnit) {
        
        if (recordIds.isEmpty()) {
            return new ConcurrentHashMap<>();
        }
        
        // Build IN clause for batch query
        String inClause = recordIds.stream()
            .map(id -> "?")
            .reduce((a, b) -> a + "," + b)
            .orElse("");
        
        String sql = String.format("""
            SELECT rl.record_id, rl.locked_by, rl.locked_by_name, rl.date_locked, rl.lock_expiry
            FROM record_locks rl 
            WHERE rl.module_name = ? 
            AND rl.record_id IN (%s)
            AND rl.business_unit = ?
            AND rl.is_active = 1
            AND (rl.lock_expiry IS NULL OR rl.lock_expiry > CURRENT_TIMESTAMP)
            """, inClause);
        
        Object[] params = new Object[recordIds.size() + 2];
        params[0] = moduleName;
        System.arraycopy(recordIds.toArray(), 0, params, 1, recordIds.size());
        params[params.length - 1] = businessUnit;
        
        try {
            List<Map<String, Object>> results = jdbcTemplate.queryForList(sql, params);
            Map<String, RecordLockStatus> lockStatuses = new ConcurrentHashMap<>();
            
            // Initialize all records as unlocked
            for (Long recordId : recordIds) {
                lockStatuses.put(recordId.toString(), new RecordLockStatus());
            }
            
            // Update locked records
            for (Map<String, Object> row : results) {
                String recordId = row.get("record_id").toString();
                RecordLockStatus status = new RecordLockStatus();
                status.setLocked(true);
                status.setLockedBy((String) row.get("locked_by"));
                status.setLockedByName((String) row.get("locked_by_name"));
                status.setDateLocked((java.sql.Timestamp) row.get("date_locked"));
                status.setLockExpiry((java.sql.Timestamp) row.get("lock_expiry"));
                
                lockStatuses.put(recordId, status);
            }
            
            return lockStatuses;
            
        } catch (Exception e) {
            logger.error("Error checking multiple record locks for module: {}, businessUnit: {}", 
                moduleName, businessUnit, e);
            throw new RuntimeException("Failed to check multiple record locks", e);
        }
    }
    
    /**
     * Optimized record lock acquisition with conflict detection
     * Uses database-level locking to prevent race conditions
     */
    @Transactional(isolation = Isolation.SERIALIZABLE)
    public boolean acquireRecordLock(String moduleName, Long recordId, String businessUnit, 
            String userId, String userName, int lockTimeoutMinutes) {
        
        // First check if record is already locked
        String checkSql = """
            SELECT COUNT(*) FROM record_locks 
            WHERE module_name = ? AND record_id = ? AND business_unit = ? 
            AND is_active = 1 
            AND (lock_expiry IS NULL OR lock_expiry > CURRENT_TIMESTAMP)
            """;
        
        Integer lockCount = jdbcTemplate.queryForObject(checkSql, Integer.class, 
            moduleName, recordId, businessUnit);
        
        if (lockCount != null && lockCount > 0) {
            return false; // Record is already locked
        }
        
        // Acquire lock with expiry
        String insertSql = """
            INSERT INTO record_locks (module_name, record_id, business_unit, locked_by, 
                locked_by_name, date_locked, lock_expiry, is_active, created_date)
            VALUES (?, ?, ?, ?, ?, CURRENT_TIMESTAMP, 
                DATEADD(MINUTE, ?, CURRENT_TIMESTAMP), 1, CURRENT_TIMESTAMP)
            """;
        
        try {
            int rowsAffected = jdbcTemplate.update(insertSql, 
                moduleName, recordId, businessUnit, userId, userName, lockTimeoutMinutes);
            
            if (rowsAffected > 0) {
                // Clear cache for this record
                String cacheKey = moduleName + "_" + recordId + "_" + businessUnit;
                queryCache.remove(cacheKey);
                clearCachedLockStatus(cacheKey);
                
                logger.info("Record lock acquired for module: {}, recordId: {}, user: {}", 
                    moduleName, recordId, userId);
                return true;
            }
            
        } catch (Exception e) {
            logger.error("Error acquiring record lock for module: {}, recordId: {}, user: {}", 
                moduleName, recordId, userId, e);
        }
        
        return false;
    }
    
    /**
     * Optimized record lock release with cleanup
     */
    @Transactional
    public boolean releaseRecordLock(String moduleName, Long recordId, String businessUnit, String userId) {
        String sql = """
            UPDATE record_locks 
            SET is_active = 0, release_date = CURRENT_TIMESTAMP 
            WHERE module_name = ? AND record_id = ? AND business_unit = ? 
            AND locked_by = ? AND is_active = 1
            """;
        
        try {
            int rowsAffected = jdbcTemplate.update(sql, moduleName, recordId, businessUnit, userId);
            
            if (rowsAffected > 0) {
                // Clear cache for this record
                String cacheKey = moduleName + "_" + recordId + "_" + businessUnit;
                queryCache.remove(cacheKey);
                clearCachedLockStatus(cacheKey);
                
                logger.info("Record lock released for module: {}, recordId: {}, user: {}", 
                    moduleName, recordId, userId);
                return true;
            }
            
        } catch (Exception e) {
            logger.error("Error releasing record lock for module: {}, recordId: {}, user: {}", 
                moduleName, recordId, userId, e);
        }
        
        return false;
    }
    
    /**
     * Cleanup expired locks to prevent database bloat
     */
    @Transactional
    public int cleanupExpiredLocks() {
        String sql = """
            UPDATE record_locks 
            SET is_active = 0, release_date = CURRENT_TIMESTAMP 
            WHERE is_active = 1 
            AND lock_expiry IS NOT NULL 
            AND lock_expiry < CURRENT_TIMESTAMP
            """;
        
        try {
            int rowsAffected = jdbcTemplate.update(sql);
            if (rowsAffected > 0) {
                logger.info("Cleaned up {} expired record locks", rowsAffected);
            }
            return rowsAffected;
        } catch (Exception e) {
            logger.error("Error cleaning up expired locks", e);
            return 0;
        }
    }
    
    // Cache management methods
    private RecordLockStatus getCachedLockStatus(String cacheKey) {
        // Implementation would retrieve from distributed cache (Redis)
        return new RecordLockStatus();
    }
    
    private void cacheLockStatus(String cacheKey, RecordLockStatus status) {
        // Implementation would store in distributed cache (Redis)
    }
    
    private void clearCachedLockStatus(String cacheKey) {
        // Implementation would clear from distributed cache (Redis)
    }
}

/**
 * Data class for record lock status
 */
class RecordLockStatus {
    private boolean locked;
    private String lockedBy;
    private String lockedByName;
    private java.sql.Timestamp dateLocked;
    private java.sql.Timestamp lockExpiry;
    
    // Constructors, getters, and setters
    public RecordLockStatus() {
        this.locked = false;
    }
    
    public boolean isLocked() { return locked; }
    public void setLocked(boolean locked) { this.locked = locked; }
    
    public String getLockedBy() { return lockedBy; }
    public void setLockedBy(String lockedBy) { this.lockedBy = lockedBy; }
    
    public String getLockedByName() { return lockedByName; }
    public void setLockedByName(String lockedByName) { this.lockedByName = lockedByName; }
    
    public java.sql.Timestamp getDateLocked() { return dateLocked; }
    public void setDateLocked(java.sql.Timestamp dateLocked) { this.dateLocked = dateLocked; }
    
    public java.sql.Timestamp getLockExpiry() { return lockExpiry; }
    public void setLockExpiry(java.sql.Timestamp lockExpiry) { this.lockExpiry = lockExpiry; }
}
package com.tiptech.tipqaservices.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataAccessException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.sql.Timestamp;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

/**
 * Service for managing record locks and integrating with the notification system
 * to prevent data overwrites in concurrent editing scenarios.
 */
@Service
public class RecordLockService {
    
    private static final Logger logger = LoggerFactory.getLogger(RecordLockService.class);
    private static final int LOCK_TIMEOUT_MINUTES = 30;
    
    @Autowired
    private JdbcTemplate jdbcTemplate;
    
    @Autowired
    private RealtimeNotificationService notificationService;
    
    /**
     * Attempts to acquire a lock on a record. If the record is already locked,
     * sends notifications to affected users.
     * 
     * @param recordId The ID of the record to lock
     * @param recordType The type of record (NC, CA, etc.)
     * @param userId The user attempting to lock the record
     * @param sessionId The session ID of the user
     * @return true if lock was acquired, false if record is already locked
     */
    @Transactional
    public boolean acquireRecordLock(String recordId, String recordType, String userId, String sessionId) {
        try {
            // Check if record is already locked
            String checkSql = """
                SELECT locked_by_user_id, last_heartbeat 
                FROM tip_record_locks 
                WHERE record_id = ? AND record_type = ?
                """;
                
            List<Map<String, Object>> existingLocks = jdbcTemplate.queryForList(checkSql, recordId, recordType);
            
            if (!existingLocks.isEmpty()) {
                Map<String, Object> existingLock = existingLocks.get(0);
                String existingUserId = (String) existingLock.get("locked_by_user_id");
                Timestamp lastHeartbeat = (Timestamp) existingLock.get("last_heartbeat");
                
                // Check if lock has expired
                if (isLockExpired(lastHeartbeat)) {
                    // Remove expired lock
                    releaseLock(recordId, recordType);
                } else if (!existingUserId.equals(userId)) {
                    // Record is locked by another user - send notification
                    notificationService.publishLockConflictNotification(recordId, recordType, existingUserId, userId);
                    logger.info("Lock conflict detected for {} {} - requested by {}, locked by {}", 
                        recordType, recordId, userId, existingUserId);
                    return false;
                }
            }
            
            // Acquire or refresh the lock
            String upsertSql = """
                MERGE INTO tip_record_locks USING (
                    SELECT ? as record_id, ? as record_type, ? as locked_by_user_id, 
                           ? as session_id, ? as locked_timestamp, ? as last_heartbeat FROM dual
                ) new_lock ON (tip_record_locks.record_id = new_lock.record_id 
                               AND tip_record_locks.record_type = new_lock.record_type)
                WHEN MATCHED THEN UPDATE SET 
                    locked_by_user_id = new_lock.locked_by_user_id,
                    session_id = new_lock.session_id,
                    last_heartbeat = new_lock.last_heartbeat
                WHEN NOT MATCHED THEN INSERT (
                    record_id, record_type, locked_by_user_id, session_id, locked_timestamp, last_heartbeat
                ) VALUES (
                    new_lock.record_id, new_lock.record_type, new_lock.locked_by_user_id,
                    new_lock.session_id, new_lock.locked_timestamp, new_lock.last_heartbeat
                )
                """;
                
            Timestamp now = Timestamp.valueOf(LocalDateTime.now());
            jdbcTemplate.update(upsertSql, recordId, recordType, userId, sessionId, now, now);
            
            // Publish lock event
            notificationService.publishRecordLockEvent(recordId, recordType, userId, true);
            
            logger.info("Lock acquired for {} {} by user {}", recordType, recordId, userId);
            return true;
            
        } catch (DataAccessException e) {
            logger.error("Error acquiring lock for {} {}", recordType, recordId, e);
            return false;
        }
    }
    
    /**
     * Updates the heartbeat for an existing lock to keep it alive
     */
    @Transactional
    public boolean refreshLock(String recordId, String recordType, String userId) {
        try {
            String sql = """
                UPDATE tip_record_locks 
                SET last_heartbeat = ? 
                WHERE record_id = ? AND record_type = ? AND locked_by_user_id = ?
                """;
                
            int rowsUpdated = jdbcTemplate.update(sql, 
                Timestamp.valueOf(LocalDateTime.now()), recordId, recordType, userId);
                
            return rowsUpdated > 0;
        } catch (DataAccessException e) {
            logger.error("Error refreshing lock for {} {}", recordType, recordId, e);
            return false;
        }
    }
    
    /**
     * Releases a lock on a record
     */
    @Transactional
    public boolean releaseLock(String recordId, String recordType) {
        try {
            String sql = "DELETE FROM tip_record_locks WHERE record_id = ? AND record_type = ?";
            int rowsDeleted = jdbcTemplate.update(sql, recordId, recordType);
            
            if (rowsDeleted > 0) {
                // Publish unlock event
                notificationService.publishRecordLockEvent(recordId, recordType, "", false);
                logger.info("Lock released for {} {}", recordType, recordId);
            }
            
            return rowsDeleted > 0;
        } catch (DataAccessException e) {
            logger.error("Error releasing lock for {} {}", recordType, recordId, e);
            return false;
        }
    }
    
    /**
     * Releases all locks for a specific user (useful when user logs out)
     */
    @Transactional
    public void releaseAllUserLocks(String userId) {
        try {
            String sql = "DELETE FROM tip_record_locks WHERE locked_by_user_id = ?";
            int rowsDeleted = jdbcTemplate.update(sql, userId);
            logger.info("Released {} locks for user {}", rowsDeleted, userId);
        } catch (DataAccessException e) {
            logger.error("Error releasing all locks for user {}", userId, e);
        }
    }
    
    /**
     * Checks if a record is currently locked and by whom
     */
    public LockInfo getLockInfo(String recordId, String recordType) {
        try {
            String sql = """
                SELECT locked_by_user_id, locked_timestamp, last_heartbeat, session_id
                FROM tip_record_locks 
                WHERE record_id = ? AND record_type = ?
                """;
                
            List<Map<String, Object>> results = jdbcTemplate.queryForList(sql, recordId, recordType);
            
            if (results.isEmpty()) {
                return new LockInfo(false, null, null, null);
            }
            
            Map<String, Object> result = results.get(0);
            Timestamp lastHeartbeat = (Timestamp) result.get("last_heartbeat");
            
            if (isLockExpired(lastHeartbeat)) {
                // Clean up expired lock
                releaseLock(recordId, recordType);
                return new LockInfo(false, null, null, null);
            }
            
            return new LockInfo(
                true,
                (String) result.get("locked_by_user_id"),
                ((Timestamp) result.get("locked_timestamp")).toLocalDateTime(),
                (String) result.get("session_id")
            );
            
        } catch (DataAccessException e) {
            logger.error("Error checking lock info for {} {}", recordType, recordId, e);
            return new LockInfo(false, null, null, null);
        }
    }
    
    /**
     * Validates if a user can save a record (checks for conflicts)
     */
    public boolean canUserSaveRecord(String recordId, String recordType, String userId, LocalDateTime userLastModified) {
        try {
            // Check if record is locked by another user
            LockInfo lockInfo = getLockInfo(recordId, recordType);
            if (lockInfo.isLocked() && !lockInfo.getLockedByUserId().equals(userId)) {
                notificationService.publishLockConflictNotification(recordId, recordType, lockInfo.getLockedByUserId(), userId);
                return false;
            }
            
            // Check if record has been modified since user last viewed it
            // This would require integration with the specific module's last modified tracking
            // For now, we'll just check the lock timestamp
            if (lockInfo.isLocked() && lockInfo.getLockedTimestamp().isAfter(userLastModified)) {
                notificationService.publishRefreshRequiredNotification(recordId, recordType, userId);
                return false;
            }
            
            return true;
        } catch (Exception e) {
            logger.error("Error validating save permission for {} {}", recordType, recordId, e);
            return false;
        }
    }
    
    /**
     * Cleans up expired locks (should be called periodically)
     */
    @Transactional
    public void cleanupExpiredLocks() {
        try {
            LocalDateTime cutoffTime = LocalDateTime.now().minusMinutes(LOCK_TIMEOUT_MINUTES);
            String sql = "DELETE FROM tip_record_locks WHERE last_heartbeat < ?";
            
            int deletedCount = jdbcTemplate.update(sql, Timestamp.valueOf(cutoffTime));
            if (deletedCount > 0) {
                logger.info("Cleaned up {} expired record locks", deletedCount);
            }
        } catch (DataAccessException e) {
            logger.error("Error cleaning up expired locks", e);
        }
    }
    
    private boolean isLockExpired(Timestamp lastHeartbeat) {
        LocalDateTime cutoffTime = LocalDateTime.now().minusMinutes(LOCK_TIMEOUT_MINUTES);
        return lastHeartbeat.toLocalDateTime().isBefore(cutoffTime);
    }
    
    /**
     * Data class to hold lock information
     */
    public static class LockInfo {
        private final boolean locked;
        private final String lockedByUserId;
        private final LocalDateTime lockedTimestamp;
        private final String sessionId;
        
        public LockInfo(boolean locked, String lockedByUserId, LocalDateTime lockedTimestamp, String sessionId) {
            this.locked = locked;
            this.lockedByUserId = lockedByUserId;
            this.lockedTimestamp = lockedTimestamp;
            this.sessionId = sessionId;
        }
        
        public boolean isLocked() { return locked; }
        public String getLockedByUserId() { return lockedByUserId; }
        public LocalDateTime getLockedTimestamp() { return lockedTimestamp; }
        public String getSessionId() { return sessionId; }
    }
}
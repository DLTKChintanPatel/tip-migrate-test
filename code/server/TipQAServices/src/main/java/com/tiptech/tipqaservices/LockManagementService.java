package com.tiptech.tipqaservices;

import com.tiptech.tipqadatamodel.GLockRecord;
import com.tiptech.tipqadatamodel.GLockRecordDAO;
import com.tiptech.tipqadatamodel.GLockRecordHist;
import com.tiptech.tipqadatamodel.GLockRecordHistDAO;
import com.tiptech.tipqaservices.dto.LockRequestDTO;
import com.tiptech.tipqaservices.dto.LockResponseDTO;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import java.util.Date;
import java.util.List;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.TimeUnit;

/**
 * Core service for server-side lock management.
 * Provides record locking functionality to prevent concurrent user overwrites.
 * Integrates with Redis Pub/Sub for multi-server synchronization.
 * 
 * @author Agent 3 - Server-Side Lock Management Implementation
 * @version 10.19
 * @issue 2224393
 */
@Service(value = "LockManagementService")
public class LockManagementService {
    
    private static final Logger logger = LoggerFactory.getLogger(LockManagementService.class);
    
    @Autowired
    private GLockRecordDAO lockRecordDAO;
    
    @Autowired
    private GLockRecordHistDAO lockHistoryDAO;
    
    @Autowired
    private RedisLockNotificationService redisNotificationService;
    
    // Local cache for performance optimization
    private final ConcurrentHashMap<String, GLockRecord> lockCache = new ConcurrentHashMap<>();
    
    // Node identifier for multi-server deployment
    private String nodeId;
    
    public LockManagementService() {
        // Generate unique node ID
        this.nodeId = generateNodeId();
        logger.info("Lock Management Service initialized with nodeId: {}", nodeId);
    }
    
    /**
     * Acquire a lock on a record
     */
    @Transactional(propagation = Propagation.REQUIRED)
    public LockResponseDTO acquireLock(LockRequestDTO request) {
        logger.debug("Attempting to acquire lock: {}", request);
        
        try {
            // Validate request
            if (!request.isValid()) {
                return LockResponseDTO.invalidRequest("Invalid lock request: " + request.toString());
            }
            
            String lockKey = request.getLockKey();
            request.setNodeId(nodeId);
            
            // Check for existing lock
            GLockRecord existingLock = lockRecordDAO.findActiveLockByRecord(
                request.getModuleCode(), 
                request.getRecordSn(), 
                request.getBusinessUnit()
            );
            
            if (existingLock != null) {
                return handleExistingLock(existingLock, request);
            }
            
            // Create new lock
            GLockRecord newLock = createNewLock(request);
            lockRecordDAO.save(newLock);
            
            // Create history entry
            lockHistoryDAO.createHistoryEntry(newLock, GLockRecord.ACTION_TYPE_ACQUIRE, request.getLoginId());
            
            // Update cache
            lockCache.put(lockKey, newLock);
            
            // Notify other servers via Redis
            redisNotificationService.publishLockAcquired(newLock);
            
            logger.info("Lock acquired successfully: {} by user: {}", lockKey, request.getLoginId());
            
            LockResponseDTO response = LockResponseDTO.success(newLock.getLockPk(), lockKey, "Lock acquired successfully");
            populateResponseDetails(response, newLock, request.getLoginId());
            
            return response;
            
        } catch (Exception e) {
            logger.error("Error acquiring lock for request: {}", request, e);
            return LockResponseDTO.error("Failed to acquire lock: " + e.getMessage());
        }
    }
    
    /**
     * Release a lock on a record
     */
    @Transactional(propagation = Propagation.REQUIRED)
    public LockResponseDTO releaseLock(String moduleCode, Long recordSn, String businessUnit, String loginId, String sessionId) {
        logger.debug("Attempting to release lock: {}:{}:{} by user: {}", moduleCode, recordSn, businessUnit, loginId);
        
        try {
            String lockKey = String.format("%s:%s:%s", moduleCode, recordSn, businessUnit);
            
            GLockRecord existingLock = lockRecordDAO.findActiveLockByRecord(moduleCode, recordSn, businessUnit);
            
            if (existingLock == null) {
                return LockResponseDTO.notFound(lockKey, "No active lock found for this record");
            }
            
            // Check ownership
            if (!existingLock.isOwnedBy(loginId, sessionId)) {
                return LockResponseDTO.error("Lock is owned by another user: " + existingLock.getLoginId());
            }
            
            // Release the lock
            existingLock.setLockStatus(GLockRecord.LOCK_STATUS_UNLOCKED);
            existingLock.setDateModified(new Date());
            existingLock.setWhoModified(loginId);
            
            lockRecordDAO.save(existingLock);
            
            // Create history entry
            lockHistoryDAO.createHistoryEntry(existingLock, GLockRecord.ACTION_TYPE_RELEASE, loginId);
            
            // Remove from cache
            lockCache.remove(lockKey);
            
            // Notify other servers via Redis
            redisNotificationService.publishLockReleased(existingLock);
            
            logger.info("Lock released successfully: {} by user: {}", lockKey, loginId);
            
            return LockResponseDTO.success(existingLock.getLockPk(), lockKey, "Lock released successfully");
            
        } catch (Exception e) {
            logger.error("Error releasing lock for {}:{}:{}", moduleCode, recordSn, businessUnit, e);
            return LockResponseDTO.error("Failed to release lock: " + e.getMessage());
        }
    }
    
    /**
     * Update heartbeat for a lock to keep it alive
     */
    @Transactional(propagation = Propagation.REQUIRED)
    public LockResponseDTO updateHeartbeat(String moduleCode, Long recordSn, String businessUnit, String loginId, String sessionId) {
        logger.debug("Updating heartbeat for lock: {}:{}:{} by user: {}", moduleCode, recordSn, businessUnit, loginId);
        
        try {
            String lockKey = String.format("%s:%s:%s", moduleCode, recordSn, businessUnit);
            
            GLockRecord existingLock = lockRecordDAO.findActiveLockByRecord(moduleCode, recordSn, businessUnit);
            
            if (existingLock == null) {
                return LockResponseDTO.notFound(lockKey, "No active lock found for this record");
            }
            
            // Check ownership
            if (!existingLock.isOwnedBy(loginId, sessionId)) {
                return LockResponseDTO.error("Lock is owned by another user: " + existingLock.getLoginId());
            }
            
            // Update heartbeat
            existingLock.updateHeartbeat();
            existingLock.setWhoModified(loginId);
            
            lockRecordDAO.save(existingLock);
            
            // Create history entry
            lockHistoryDAO.createHistoryEntry(existingLock, GLockRecord.ACTION_TYPE_HEARTBEAT, loginId);
            
            // Update cache
            lockCache.put(lockKey, existingLock);
            
            // Notify other servers via Redis
            redisNotificationService.publishLockHeartbeat(existingLock);
            
            logger.debug("Heartbeat updated for lock: {} by user: {}", lockKey, loginId);
            
            LockResponseDTO response = LockResponseDTO.success(existingLock.getLockPk(), lockKey, "Heartbeat updated successfully");
            populateResponseDetails(response, existingLock, loginId);
            
            return response;
            
        } catch (Exception e) {
            logger.error("Error updating heartbeat for lock {}:{}:{}", moduleCode, recordSn, businessUnit, e);
            return LockResponseDTO.error("Failed to update heartbeat: " + e.getMessage());
        }
    }
    
    /**
     * Check if a record is locked
     */
    @Transactional(readOnly = true)
    public LockResponseDTO checkLockStatus(String moduleCode, Long recordSn, String businessUnit, String currentUser) {
        logger.debug("Checking lock status for: {}:{}:{}", moduleCode, recordSn, businessUnit);
        
        try {
            String lockKey = String.format("%s:%s:%s", moduleCode, recordSn, businessUnit);
            
            GLockRecord existingLock = lockRecordDAO.findActiveLockByRecord(moduleCode, recordSn, businessUnit);
            
            if (existingLock == null) {
                LockResponseDTO response = LockResponseDTO.success(null, lockKey, "Record is not locked");
                response.setStatus("NOT_LOCKED");
                response.setCurrentUser(currentUser);
                return response;
            }
            
            // Check if lock is expired
            if (existingLock.isExpired()) {
                logger.info("Found expired lock: {}, marking for cleanup", lockKey);
                // Mark as expired but don't auto-release to maintain audit trail
                existingLock.setLockStatus(GLockRecord.LOCK_STATUS_EXPIRED);
                lockRecordDAO.save(existingLock);
                
                LockResponseDTO response = LockResponseDTO.timeout(lockKey, "Lock has expired");
                response.setCurrentUser(currentUser);
                return response;
            }
            
            LockResponseDTO response;
            if (existingLock.isOwnedBy(currentUser, null)) { // Check user ownership, session can be null for status check
                response = LockResponseDTO.alreadyOwned(existingLock.getLockPk(), lockKey, "Record is locked by current user");
            } else {
                String message = String.format("Record is locked by user: %s since %s", 
                    existingLock.getLoginId(), existingLock.getLockTimestamp());
                response = LockResponseDTO.lockedByOther(lockKey, existingLock.getLoginId(), existingLock.getLockTimestamp(), message);
                response.setCanForceRelease(canForceRelease(currentUser, existingLock));
            }
            
            populateResponseDetails(response, existingLock, currentUser);
            
            return response;
            
        } catch (Exception e) {
            logger.error("Error checking lock status for {}:{}:{}", moduleCode, recordSn, businessUnit, e);
            return LockResponseDTO.error("Failed to check lock status: " + e.getMessage());
        }
    }
    
    /**
     * Force release a lock (admin function)
     */
    @Transactional(propagation = Propagation.REQUIRED)
    public LockResponseDTO forceReleaseLock(String moduleCode, Long recordSn, String businessUnit, String adminUser, String reason) {
        logger.warn("Force releasing lock: {}:{}:{} by admin: {} with reason: {}", moduleCode, recordSn, businessUnit, adminUser, reason);
        
        try {
            String lockKey = String.format("%s:%s:%s", moduleCode, recordSn, businessUnit);
            
            GLockRecord existingLock = lockRecordDAO.findActiveLockByRecord(moduleCode, recordSn, businessUnit);
            
            if (existingLock == null) {
                return LockResponseDTO.notFound(lockKey, "No active lock found for this record");
            }
            
            String originalOwner = existingLock.getLoginId();
            
            // Force release the lock
            existingLock.setLockStatus(GLockRecord.LOCK_STATUS_UNLOCKED);
            existingLock.setDateModified(new Date());
            existingLock.setWhoModified(adminUser);
            
            lockRecordDAO.save(existingLock);
            
            // Create history entry with special action type
            GLockRecordHist historyEntry = lockHistoryDAO.createHistoryEntry(existingLock, GLockRecord.ACTION_TYPE_FORCE_RELEASE, adminUser);
            if (reason != null) {
                historyEntry.setClientInfo("Force release reason: " + reason);
                lockHistoryDAO.save(historyEntry);
            }
            
            // Remove from cache
            lockCache.remove(lockKey);
            
            // Notify other servers via Redis
            redisNotificationService.publishLockForceReleased(existingLock, adminUser, reason);
            
            logger.warn("Lock force released: {} (originally owned by: {}) by admin: {}", lockKey, originalOwner, adminUser);
            
            LockResponseDTO response = LockResponseDTO.success(existingLock.getLockPk(), lockKey, 
                String.format("Lock force released from user: %s", originalOwner));
            response.setStatus(LockResponseDTO.STATUS_FORCE_RELEASED);
            
            return response;
            
        } catch (Exception e) {
            logger.error("Error force releasing lock for {}:{}:{}", moduleCode, recordSn, businessUnit, e);
            return LockResponseDTO.error("Failed to force release lock: " + e.getMessage());
        }
    }
    
    /**
     * Get all locks for a user session
     */
    @Transactional(readOnly = true)
    public List<GLockRecord> getUserSessionLocks(String loginId, String sessionId, String businessUnit) {
        if (sessionId != null) {
            return lockRecordDAO.findActiveLocksBySession(sessionId, businessUnit);
        } else {
            return lockRecordDAO.findActiveLocksByUser(loginId, businessUnit);
        }
    }
    
    /**
     * Release all locks for a user session (called on session expiry)
     */
    @Transactional(propagation = Propagation.REQUIRED)
    public int releaseAllSessionLocks(String sessionId, String businessUnit, String reason) {
        logger.info("Releasing all locks for session: {} in business unit: {} - reason: {}", sessionId, businessUnit, reason);
        
        try {
            List<GLockRecord> sessionLocks = lockRecordDAO.findActiveLocksBySession(sessionId, businessUnit);
            
            for (GLockRecord lock : sessionLocks) {
                // Create history entry before releasing
                GLockRecordHist historyEntry = lockHistoryDAO.createHistoryEntry(lock, GLockRecord.ACTION_TYPE_TIMEOUT, "SYSTEM");
                if (reason != null) {
                    historyEntry.setClientInfo("Session cleanup reason: " + reason);
                    lockHistoryDAO.save(historyEntry);
                }
                
                // Remove from cache
                lockCache.remove(lock.getLockKey());
                
                // Notify other servers
                redisNotificationService.publishLockSessionExpired(lock, reason);
            }
            
            int releasedCount = lockRecordDAO.releaseAllLocksBySession(sessionId, businessUnit, "SYSTEM");
            
            logger.info("Released {} locks for session: {}", releasedCount, sessionId);
            
            return releasedCount;
            
        } catch (Exception e) {
            logger.error("Error releasing session locks for session: {}", sessionId, e);
            return 0;
        }
    }
    
    /**
     * Scheduled cleanup of expired locks
     */
    @Scheduled(fixedDelay = 300000) // Run every 5 minutes
    @Transactional(propagation = Propagation.REQUIRED)
    public void cleanupExpiredLocks() {
        logger.debug("Running scheduled cleanup of expired locks");
        
        try {
            List<GLockRecord> expiredLocks = lockRecordDAO.findExpiredLocks();
            
            for (GLockRecord lock : expiredLocks) {
                if (lock.isExpired()) {
                    logger.info("Cleaning up expired lock: {}", lock.getLockKey());
                    
                    // Create history entry
                    lockHistoryDAO.createHistoryEntry(lock, GLockRecord.ACTION_TYPE_TIMEOUT, "SYSTEM");
                    
                    // Remove from cache
                    lockCache.remove(lock.getLockKey());
                    
                    // Notify other servers
                    redisNotificationService.publishLockExpired(lock);
                }
            }
            
            // Force release locks that are way overdue (emergency cleanup)
            int forceReleased = lockRecordDAO.forceReleaseExpiredLocks("SYSTEM");
            if (forceReleased > 0) {
                logger.warn("Force released {} severely expired locks", forceReleased);
            }
            
            logger.debug("Completed cleanup of expired locks. Processed: {}, Force released: {}", expiredLocks.size(), forceReleased);
            
        } catch (Exception e) {
            logger.error("Error during scheduled lock cleanup", e);
        }
    }
    
    // Private helper methods
    
    private LockResponseDTO handleExistingLock(GLockRecord existingLock, LockRequestDTO request) {
        String lockKey = request.getLockKey();
        
        // Check if lock is expired
        if (existingLock.isExpired()) {
            logger.info("Found expired lock, allowing new acquisition: {}", lockKey);
            
            // Mark expired lock as expired (audit trail)
            existingLock.setLockStatus(GLockRecord.LOCK_STATUS_EXPIRED);
            existingLock.setDateModified(new Date());
            existingLock.setWhoModified("SYSTEM");
            lockRecordDAO.save(existingLock);
            
            // Create new lock
            GLockRecord newLock = createNewLock(request);
            lockRecordDAO.save(newLock);
            
            // Create history entries
            lockHistoryDAO.createHistoryEntry(existingLock, GLockRecord.ACTION_TYPE_TIMEOUT, "SYSTEM");
            lockHistoryDAO.createHistoryEntry(newLock, GLockRecord.ACTION_TYPE_ACQUIRE, request.getLoginId());
            
            // Update cache
            lockCache.put(lockKey, newLock);
            
            // Notify other servers
            redisNotificationService.publishLockExpired(existingLock);
            redisNotificationService.publishLockAcquired(newLock);
            
            LockResponseDTO response = LockResponseDTO.success(newLock.getLockPk(), lockKey, "Lock acquired (previous lock expired)");
            populateResponseDetails(response, newLock, request.getLoginId());
            
            return response;
        }
        
        // Check if same user is re-acquiring the lock
        if (existingLock.isOwnedBy(request.getLoginId(), request.getSessionId())) {
            logger.debug("User re-acquiring own lock: {}", lockKey);
            
            // Update heartbeat and increment acquisition count
            existingLock.updateHeartbeat();
            existingLock.setLockAcquiredCount(existingLock.getLockAcquiredCount() + 1);
            existingLock.setWhoModified(request.getLoginId());
            lockRecordDAO.save(existingLock);
            
            // Create history entry
            lockHistoryDAO.createHistoryEntry(existingLock, GLockRecord.ACTION_TYPE_ACQUIRE, request.getLoginId());
            
            // Update cache
            lockCache.put(lockKey, existingLock);
            
            LockResponseDTO response = LockResponseDTO.alreadyOwned(existingLock.getLockPk(), lockKey, "Lock already owned by current user");
            populateResponseDetails(response, existingLock, request.getLoginId());
            
            return response;
        }
        
        // Handle force acquire
        if (request.isForceAcquire() && canForceRelease(request.getLoginId(), existingLock)) {
            logger.warn("Force acquiring lock from user: {} by user: {}", existingLock.getLoginId(), request.getLoginId());
            
            String originalOwner = existingLock.getLoginId();
            
            // Transfer ownership
            existingLock.setLoginId(request.getLoginId());
            existingLock.setSessionId(request.getSessionId());
            existingLock.setNodeId(request.getNodeId());
            existingLock.setLockTimestamp(new Date());
            existingLock.updateHeartbeat();
            existingLock.setLockAcquiredCount(1);
            existingLock.setWhoModified(request.getLoginId());
            lockRecordDAO.save(existingLock);
            
            // Create history entries
            lockHistoryDAO.createHistoryEntry(existingLock, GLockRecord.ACTION_TYPE_FORCE_RELEASE, request.getLoginId());
            lockHistoryDAO.createHistoryEntry(existingLock, GLockRecord.ACTION_TYPE_ACQUIRE, request.getLoginId());
            
            // Update cache
            lockCache.put(lockKey, existingLock);
            
            // Notify other servers
            redisNotificationService.publishLockForceReleased(existingLock, request.getLoginId(), request.getReason());
            redisNotificationService.publishLockAcquired(existingLock);
            
            LockResponseDTO response = LockResponseDTO.success(existingLock.getLockPk(), lockKey, 
                String.format("Lock force acquired from user: %s", originalOwner));
            response.setStatus(LockResponseDTO.STATUS_FORCE_RELEASED);
            populateResponseDetails(response, existingLock, request.getLoginId());
            
            return response;
        }
        
        // Lock is owned by another user
        String message = String.format("Record is locked by user: %s since %s (remaining: %d minutes)", 
            existingLock.getLoginId(), 
            existingLock.getLockTimestamp(),
            getRemainingMinutes(existingLock));
            
        LockResponseDTO response = LockResponseDTO.lockedByOther(lockKey, existingLock.getLoginId(), 
            existingLock.getLockTimestamp(), message);
        response.setCanForceRelease(canForceRelease(request.getLoginId(), existingLock));
        populateResponseDetails(response, existingLock, request.getLoginId());
        
        return response;
    }
    
    private GLockRecord createNewLock(LockRequestDTO request) {
        GLockRecord newLock = new GLockRecord(request.getModuleCode(), request.getRecordSn(), 
            request.getBusinessUnit(), request.getLoginId());
        
        newLock.setSessionId(request.getSessionId());
        newLock.setNodeId(request.getNodeId());
        newLock.setLockTimeoutMinutes(request.getTimeoutMinutes());
        newLock.setLockType(request.getLockType());
        newLock.setClientInfo(request.getClientInfo());
        newLock.setUserAgent(request.getUserAgent());
        newLock.setWhoModified(request.getLoginId());
        newLock.setDateModified(new Date());
        newLock.updateHeartbeat();
        
        return newLock;
    }
    
    private void populateResponseDetails(LockResponseDTO response, GLockRecord lock, String currentUser) {
        response.setLockStatus(lock.getLockStatus());
        response.setLockOwner(lock.getLoginId());
        response.setCurrentUser(currentUser);
        response.setLockTimestamp(lock.getLockTimestamp());
        response.setTimeoutMinutes(lock.getLockTimeoutMinutes());
        response.setLockType(lock.getLockType());
        response.setLockAcquiredCount(lock.getLockAcquiredCount());
        
        if (lock.getLockTimestamp() != null && lock.getLockTimeoutMinutes() != null) {
            long expirationTime = lock.getLockTimestamp().getTime() + (lock.getLockTimeoutMinutes() * 60 * 1000L);
            response.setExpirationTime(new Date(expirationTime));
        }
    }
    
    private boolean canForceRelease(String requestingUser, GLockRecord existingLock) {
        // TODO: Implement role-based authorization
        // For now, allow force release if lock is older than 1 hour or requesting user is admin
        if (requestingUser != null && requestingUser.toLowerCase().contains("admin")) {
            return true;
        }
        
        // Allow force release if lock is older than 1 hour
        long lockAge = System.currentTimeMillis() - existingLock.getLockTimestamp().getTime();
        return lockAge > TimeUnit.HOURS.toMillis(1);
    }
    
    private long getRemainingMinutes(GLockRecord lock) {
        if (lock.getLockTimestamp() == null || lock.getLockTimeoutMinutes() == null) {
            return 0;
        }
        
        long lockTime = lock.getLockTimestamp().getTime();
        long timeoutMillis = lock.getLockTimeoutMinutes() * 60 * 1000L;
        long expirationTime = lockTime + timeoutMillis;
        long currentTime = System.currentTimeMillis();
        long remainingMillis = expirationTime - currentTime;
        
        return Math.max(0, remainingMillis / (60 * 1000));
    }
    
    private String generateNodeId() {
        // Generate a unique node identifier for this server instance
        String hostname = System.getProperty("server.hostname", "unknown");
        String port = System.getProperty("server.port", "8080");
        long timestamp = System.currentTimeMillis();
        
        return String.format("%s:%s:%d", hostname, port, timestamp);
    }
    
    // Cache management methods for Redis integration
    
    public void onLockAcquiredFromRedis(GLockRecord lock) {
        lockCache.put(lock.getLockKey(), lock);
        logger.debug("Added lock to cache from Redis notification: {}", lock.getLockKey());
    }
    
    public void onLockReleasedFromRedis(GLockRecord lock) {
        lockCache.remove(lock.getLockKey());
        logger.debug("Removed lock from cache from Redis notification: {}", lock.getLockKey());
    }
    
    public void onLockExpiredFromRedis(GLockRecord lock) {
        lockCache.remove(lock.getLockKey());
        logger.debug("Removed expired lock from cache from Redis notification: {}", lock.getLockKey());
    }
}
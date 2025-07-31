package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.RecordLockDAO;
import com.tiptech.tipqadatamodel.domain.RecordLock;
import com.tiptech.tipqadatamodel.dto.*;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.DateUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.concurrent.TimeUnit;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.StringHelper.denull;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

@Service
@Transactional
public class RecordLockService {

    private static final Logger logger = LogManager.getLogger(RecordLockService.class);

    @Autowired
    private RecordLockDAO recordLockDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private RedisLockService redisLockService;

    private static final String LOCK_TYPE_READ = "READ";
    private static final String LOCK_TYPE_WRITE = "WRITE";
    private static final String LOCK_TYPE_EXCLUSIVE = "EXCLUSIVE";

    public LockResponseDTO acquireLock(LockRequestDTO request) {
        LockResponseDTO response = new LockResponseDTO();
        
        try {
            if (request == null) {
                response.setMessage("Lock request cannot be null");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                response.setLockAcquired(false);
                return response;
            }

            // Validate request
            if (isNullorEmpty(request.getRecordType()) || isNullorEmpty(request.getRecordId())) {
                response.setMessage("Record type and ID are required");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                response.setLockAcquired(false);
                return response;
            }

            String userId = userInfo.getCurrentUserId();
            if (isNullorEmpty(userId)) {
                response.setMessage("User authentication required");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                response.setLockAcquired(false);
                return response;
            }

            // Set default session ID if not provided
            if (isNullorEmpty(request.getSessionId())) {
                request.setSessionId(generateSessionId());
            }

            // Attempt distributed lock first
            String distributedLockKey = buildLockKey(request.getRecordType(), request.getRecordId());
            boolean distributedLockAcquired = redisLockService.acquireDistributedLock(
                distributedLockKey, userId, request.getSessionId(), 300); // 5 minutes timeout

            if (!distributedLockAcquired) {
                response.setMessage("Unable to acquire distributed lock - record may be locked on another server");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.WARNING);
                response.setLockAcquired(false);
                response.setConflictReason("DISTRIBUTED_LOCK_CONFLICT");
                return response;
            }

            try {
                // Attempt database lock
                RecordLock lock = recordLockDAO.acquireLock(request, userId);
                
                if (lock != null) {
                    // Success - populate response
                    populateLockResponse(response, lock);
                    response.setLockAcquired(true);
                    response.setMessage("Lock acquired successfully");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.SUCCESS);
                    
                    // Notify other sessions about the lock
                    notifyLockAcquired(lock);
                    
                    logger.info("Lock acquired: {} {} by user {} session {}", 
                        request.getRecordType(), request.getRecordId(), userId, request.getSessionId());
                    
                } else {
                    // Failed to acquire lock - check for conflicts
                    response = handleLockConflict(request, userId);
                    
                    // Release distributed lock since we couldn't get database lock
                    redisLockService.releaseDistributedLock(distributedLockKey, userId, request.getSessionId());
                }
                
            } catch (Exception e) {
                // Release distributed lock on error
                redisLockService.releaseDistributedLock(distributedLockKey, userId, request.getSessionId());
                throw e;
            }

        } catch (Exception e) {
            logger.error("Error acquiring lock for {} {}: {}", 
                request.getRecordType(), request.getRecordId(), e.getMessage(), e);
            response.setMessage("Failed to acquire lock: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setLockAcquired(false);
        }

        return response;
    }

    public BaseDTO releaseLock(String recordType, String recordId, String sessionId) {
        BaseDTO response = new BaseDTO();
        
        try {
            String userId = userInfo.getCurrentUserId();
            if (isNullorEmpty(userId)) {
                response.setMessage("User authentication required");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }

            // Release database lock
            boolean released = recordLockDAO.releaseLock(recordType, recordId, userId, sessionId);
            
            // Release distributed lock
            String distributedLockKey = buildLockKey(recordType, recordId);
            boolean distributedReleased = redisLockService.releaseDistributedLock(
                distributedLockKey, userId, sessionId);

            if (released || distributedReleased) {
                response.setMessage("Lock released successfully");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.SUCCESS);
                
                // Notify other sessions about the release
                notifyLockReleased(recordType, recordId, userId);
                
                logger.info("Lock released: {} {} by user {} session {}", 
                    recordType, recordId, userId, sessionId);
            } else {
                response.setMessage("No active lock found to release");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.WARNING);
            }

        } catch (Exception e) {
            logger.error("Error releasing lock for {} {}: {}", recordType, recordId, e.getMessage(), e);
            response.setMessage("Failed to release lock: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    public BaseDTO updateLockActivity(String recordType, String recordId, String sessionId) {
        BaseDTO response = new BaseDTO();
        
        try {
            String userId = userInfo.getCurrentUserId();
            if (isNullorEmpty(userId)) {
                response.setMessage("User authentication required");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }

            boolean updated = recordLockDAO.updateLockActivity(recordType, recordId, userId, sessionId);
            
            // Update distributed lock activity
            String distributedLockKey = buildLockKey(recordType, recordId);
            redisLockService.updateLockActivity(distributedLockKey, userId, sessionId);

            if (updated) {
                response.setMessage("Lock activity updated");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.SUCCESS);
            } else {
                response.setMessage("No active lock found to update");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.WARNING);
            }

        } catch (Exception e) {
            logger.error("Error updating lock activity for {} {}: {}", recordType, recordId, e.getMessage(), e);
            response.setMessage("Failed to update lock activity: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    public LockStatusDTO getLockStatus(String recordType, String recordId) {
        LockStatusDTO response = new LockStatusDTO(recordType, recordId);
        
        try {
            List<RecordLock> activeLocks = recordLockDAO.getActiveLocks(recordType, recordId);
            
            response.setHasActiveLock(!activeLocks.isEmpty());
            response.setTotalActiveLocks(activeLocks.size());
            
            if (!activeLocks.isEmpty()) {
                String currentUserId = userInfo.getCurrentUserId();
                List<LockHolderInfoDTO> lockHolders = activeLocks.stream()
                    .map(lock -> createLockHolderInfo(lock, currentUserId))
                    .collect(Collectors.toList());
                
                response.setActiveLocks(lockHolders);
                
                // Check if current user can acquire a lock
                boolean canAcquire = canCurrentUserAcquireLock(activeLocks, currentUserId);
                response.setCanAcquireLock(canAcquire);
                
                if (!canAcquire) {
                    response.setLockConflictReason("Record is currently locked by another user");
                }
            } else {
                response.setCanAcquireLock(true);
            }
            
            response.setMessage("Lock status retrieved successfully");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.SUCCESS);

        } catch (Exception e) {
            logger.error("Error getting lock status for {} {}: {}", recordType, recordId, e.getMessage(), e);
            response.setMessage("Failed to get lock status: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    public BaseDTO forceReleaseLock(Long lockId, String reason) {
        BaseDTO response = new BaseDTO();
        
        try {
            String adminUserId = userInfo.getCurrentUserId();
            if (isNullorEmpty(adminUserId)) {
                response.setMessage("User authentication required");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }

            // Check if user has admin privileges
            if (!userInfo.hasAdminPrivileges()) {
                response.setMessage("Administrator privileges required");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }

            boolean released = recordLockDAO.forceReleaseLock(lockId, adminUserId, reason);
            
            if (released) {
                response.setMessage("Lock forcibly released");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.SUCCESS);
                
                logger.warn("Lock {} forcibly released by admin {} for reason: {}", 
                    lockId, adminUserId, reason);
            } else {
                response.setMessage("Lock not found or already released");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.WARNING);
            }

        } catch (Exception e) {
            logger.error("Error force releasing lock {}: {}", lockId, e.getMessage(), e);
            response.setMessage("Failed to force release lock: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    public int cleanupExpiredLocks() {
        try {
            int cleanedCount = recordLockDAO.cleanupExpiredLocks();
            
            // Also cleanup distributed locks
            redisLockService.cleanupExpiredLocks();
            
            if (cleanedCount > 0) {
                logger.info("Cleaned up {} expired locks", cleanedCount);
            }
            
            return cleanedCount;
            
        } catch (Exception e) {
            logger.error("Error during lock cleanup: {}", e.getMessage(), e);
            return 0;
        }
    }

    private LockResponseDTO handleLockConflict(LockRequestDTO request, String userId) {
        LockResponseDTO response = new LockResponseDTO(false);
        
        try {
            List<RecordLock> activeLocks = recordLockDAO.getActiveLocks(request.getRecordType(), request.getRecordId());
            
            if (!activeLocks.isEmpty()) {
                RecordLock conflictingLock = activeLocks.get(0);
                
                // Create lock holder info
                LockHolderInfoDTO lockHolder = createLockHolderInfo(conflictingLock, userId);
                response.setCurrentLockHolder(lockHolder);
                
                if (userId.equals(conflictingLock.getUserId())) {
                    response.setConflictReason("MULTIPLE_SESSIONS");
                    response.setMessage("You have this record open in another session");
                } else {
                    response.setConflictReason("USER_CONFLICT");
                    response.setMessage("Record is currently being edited by " + conflictingLock.getUserId());
                }
                
                response.setMessageType(EnumTypes.MESSAGE_TYPE.WARNING);
            } else {
                response.setConflictReason("UNKNOWN");
                response.setMessage("Lock acquisition failed for unknown reason");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            }
            
        } catch (Exception e) {
            logger.error("Error handling lock conflict: {}", e.getMessage(), e);
            response.setConflictReason("ERROR");
            response.setMessage("Error checking lock conflicts");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }

    private void populateLockResponse(LockResponseDTO response, RecordLock lock) {
        response.setLockId(lock.getLockId());
        response.setRecordType(lock.getRecordType());
        response.setRecordId(lock.getRecordId());
        response.setLockType(lock.getLockType());
        response.setLockStatus(lock.getLockStatus());
        response.setUserId(lock.getUserId());
        response.setSessionId(lock.getSessionId());
        response.setAcquiredTime(lock.getAcquiredTime());
        response.setExpiryTime(lock.getExpiryTime());
        response.setLastActivityTime(lock.getLastActivityTime());
        response.setRecordVersion(lock.getRecordVersion());
        response.setBusinessUnit(lock.getBusinessUnit());
        
        // Calculate remaining time
        if (lock.getExpiryTime() != null) {
            long remainingMs = lock.getExpiryTime().getTime() - System.currentTimeMillis();
            response.setRemainingTimeMinutes((int) TimeUnit.MILLISECONDS.toMinutes(Math.max(0, remainingMs)));
        }
    }

    private LockHolderInfoDTO createLockHolderInfo(RecordLock lock, String currentUserId) {
        LockHolderInfoDTO holder = new LockHolderInfoDTO();
        holder.setUserId(lock.getUserId());
        holder.setSessionId(lock.getSessionId());
        holder.setLockType(lock.getLockType());
        holder.setAcquiredTime(lock.getAcquiredTime());
        holder.setLastActivityTime(lock.getLastActivityTime());
        holder.setExpiryTime(lock.getExpiryTime());
        holder.setClientIp(lock.getClientIp());
        
        // Calculate remaining time
        if (lock.getExpiryTime() != null) {
            long remainingMs = lock.getExpiryTime().getTime() - System.currentTimeMillis();
            holder.setRemainingTimeMinutes((int) TimeUnit.MILLISECONDS.toMinutes(Math.max(0, remainingMs)));
        }
        
        holder.setIsCurrentUser(lock.getUserId().equals(currentUserId));
        holder.setCanForceUnlock(userInfo.hasAdminPrivileges());
        
        // Set display name (would typically come from user service)
        holder.setUserDisplayName(lock.getUserId()); // Placeholder
        
        return holder;
    }

    private boolean canCurrentUserAcquireLock(List<RecordLock> activeLocks, String currentUserId) {
        for (RecordLock lock : activeLocks) {
            if (!currentUserId.equals(lock.getUserId())) {
                // Different user has lock
                if (LOCK_TYPE_EXCLUSIVE.equals(lock.getLockType()) || LOCK_TYPE_WRITE.equals(lock.getLockType())) {
                    return false;
                }
            }
        }
        return true;
    }

    private void notifyLockAcquired(RecordLock lock) {
        // Implementation would notify other sessions via WebSocket/Redis
        String message = String.format("Lock acquired on %s %s by %s", 
            lock.getRecordType(), lock.getRecordId(), lock.getUserId());
        redisLockService.publishLockEvent("LOCK_ACQUIRED", lock.getRecordType(), lock.getRecordId(), message);
    }

    private void notifyLockReleased(String recordType, String recordId, String userId) {
        // Implementation would notify other sessions via WebSocket/Redis
        String message = String.format("Lock released on %s %s by %s", recordType, recordId, userId);
        redisLockService.publishLockEvent("LOCK_RELEASED", recordType, recordId, message);
    }

    private String buildLockKey(String recordType, String recordId) {
        return String.format("lock:%s:%s", recordType, recordId);
    }

    private String generateSessionId() {
        return UUID.randomUUID().toString();
    }

    public BaseDTO releaseLockById(Long lockId) {
        BaseDTO response = new BaseDTO();
        
        try {
            String userId = userInfo.getCurrentUserId();
            if (isNullorEmpty(userId)) {
                response.setMessage("User authentication required");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }

            boolean released = recordLockDAO.releaseLockById(lockId, userId);
            
            if (released) {
                response.setMessage("Lock released successfully");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.SUCCESS);
                
                logger.info("Lock {} released by user {}", lockId, userId);
            } else {
                response.setMessage("Lock not found or not owned by current user");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.WARNING);
            }

        } catch (Exception e) {
            logger.error("Error releasing lock {}: {}", lockId, e.getMessage(), e);
            response.setMessage("Failed to release lock: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    public LockValidationResponseDTO validateLockBeforeSave(LockValidationRequestDTO request) {
        LockValidationResponseDTO response = new LockValidationResponseDTO();
        
        try {
            String userId = userInfo.getCurrentUserId();
            if (isNullorEmpty(userId)) {
                response.setCanSave(false);
                response.setValidationResult("NO_AUTH");
                response.setMessage("User authentication required");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }

            List<RecordLock> activeLocks = recordLockDAO.getActiveLocks(request.getRecordType(), request.getRecordId());
            
            // Check if user has an active lock
            boolean hasLock = activeLocks.stream()
                .anyMatch(lock -> userId.equals(lock.getUserId()) && 
                    request.getSessionId().equals(lock.getSessionId()));
            
            if (!hasLock) {
                response.setCanSave(false);
                response.setValidationResult("NO_LOCK");
                response.setConflictReason("No active lock found for this user/session");
                response.setRequiresRefresh(true);
                response.setRefreshAction("REFRESH_REQUIRED");
                
                if (!activeLocks.isEmpty()) {
                    LockHolderInfoDTO lockHolder = createLockHolderInfo(activeLocks.get(0), userId);
                    response.setCurrentLockHolder(lockHolder);
                }
                
                response.setMessage("Save blocked: No active lock or lock expired");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.WARNING);
                return response;
            }

            // Version validation
            Long actualVersion = recordLockDAO.getCurrentRecordVersion(request.getRecordType(), request.getRecordId());
            if (request.getCurrentRecordVersion() != null && actualVersion != null && 
                !request.getCurrentRecordVersion().equals(actualVersion)) {
                
                response.setCanSave(false);
                response.setValidationResult("VERSION_CONFLICT");
                response.setExpectedRecordVersion(request.getCurrentRecordVersion());
                response.setActualRecordVersion(actualVersion);
                response.setConflictReason("Record version has changed since last read");
                response.setRequiresRefresh(true);
                response.setRefreshAction("MERGE_CHANGES");
                response.setMessage("Save blocked: Record has been modified by another user");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.WARNING);
                return response;
            }

            // All validations passed
            response.setCanSave(true);
            response.setValidationResult("SUCCESS");
            response.setMessage("Validation successful - can save");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.SUCCESS);

        } catch (Exception e) {
            logger.error("Error validating lock before save: {}", e.getMessage(), e);
            response.setCanSave(false);
            response.setValidationResult("ERROR");
            response.setMessage("Validation failed: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    public UserLocksResponseDTO getUserLocks(String sessionId) {
        UserLocksResponseDTO response = new UserLocksResponseDTO();
        
        try {
            String userId = userInfo.getCurrentUserId();
            if (isNullorEmpty(userId)) {
                response.setMessage("User authentication required");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }

            List<RecordLock> userLocks = recordLockDAO.getLocksForUser(userId, sessionId);
            
            List<LockHolderInfoDTO> lockInfos = userLocks.stream()
                .map(lock -> createLockHolderInfo(lock, userId))
                .collect(Collectors.toList());
            
            response.setUserLocks(lockInfos);
            response.setTotalLocks(lockInfos.size());
            response.setMessage("User locks retrieved successfully");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.SUCCESS);

        } catch (Exception e) {
            logger.error("Error getting user locks: {}", e.getMessage(), e);
            response.setMessage("Failed to get user locks: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    public LockResponseDTO upgradeLock(LockUpgradeRequestDTO request) {
        LockResponseDTO response = new LockResponseDTO();
        
        try {
            String userId = userInfo.getCurrentUserId();
            if (isNullorEmpty(userId)) {
                response.setLockAcquired(false);
                response.setMessage("User authentication required");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }

            // Get current lock
            List<RecordLock> activeLocks = recordLockDAO.getActiveLocks(request.getRecordType(), request.getRecordId());
            RecordLock userLock = activeLocks.stream()
                .filter(lock -> userId.equals(lock.getUserId()) && 
                    request.getSessionId().equals(lock.getSessionId()))
                .findFirst()
                .orElse(null);

            if (userLock == null) {
                response.setLockAcquired(false);
                response.setMessage("No active lock found to upgrade");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.WARNING);
                return response;
            }

            // Check if upgrade is valid
            if (!isValidLockUpgrade(userLock.getLockType(), request.getNewLockType())) {
                response.setLockAcquired(false);
                response.setMessage("Invalid lock upgrade: " + userLock.getLockType() + " to " + request.getNewLockType());
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }

            // Check for conflicts with other locks
            boolean hasConflicts = activeLocks.stream()
                .anyMatch(lock -> !lock.getLockId().equals(userLock.getLockId()) && 
                    !canUpgradeWithExistingLock(request.getNewLockType(), lock.getLockType()));

            if (hasConflicts) {
                response.setLockAcquired(false);
                response.setConflictReason("Cannot upgrade due to conflicting locks");
                response.setMessage("Lock upgrade blocked by existing locks");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.WARNING);
                return response;
            }

            // Perform upgrade
            userLock.setLockType(request.getNewLockType());
            userLock.updateLastActivity();
            userLock.setUpdatedBy(userId);
            
            // Save updated lock (this would be done in DAO)
            recordLockDAO.updateLock(userLock);

            populateLockResponse(response, userLock);
            response.setLockAcquired(true);
            response.setMessage("Lock upgraded successfully");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.SUCCESS);

            logger.info("Lock upgraded: {} {} from {} to {} by user {}", 
                request.getRecordType(), request.getRecordId(), 
                userLock.getLockType(), request.getNewLockType(), userId);

        } catch (Exception e) {
            logger.error("Error upgrading lock: {}", e.getMessage(), e);
            response.setLockAcquired(false);
            response.setMessage("Failed to upgrade lock: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    public LockMonitoringStatsDTO getLockMonitoringStats() {
        LockMonitoringStatsDTO response = new LockMonitoringStatsDTO();
        
        try {
            // This would query various lock statistics
            response.setTotalActiveLocks(recordLockDAO.getTotalActiveLocks());
            response.setExpiredLocks(recordLockDAO.getTotalExpiredLocks());
            response.setLocksPerUser(recordLockDAO.getLocksPerUser());
            response.setLongestHeldLocks(recordLockDAO.getLongestHeldLocks());
            response.setRecentConflicts(recordLockDAO.getRecentConflicts());
            
            response.setMessage("Lock monitoring statistics retrieved");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.SUCCESS);

        } catch (Exception e) {
            logger.error("Error getting lock monitoring stats: {}", e.getMessage(), e);
            response.setMessage("Failed to get monitoring stats: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    public DeadlockDetectionResponseDTO detectAndResolveDeadlocks() {
        DeadlockDetectionResponseDTO response = new DeadlockDetectionResponseDTO();
        
        try {
            // Implement deadlock detection algorithm
            List<DeadlockInfoDTO> deadlocks = performDeadlockDetection();
            
            response.setDeadlocksDetected(!deadlocks.isEmpty());
            response.setDeadlockCount(deadlocks.size());
            response.setDeadlocks(deadlocks);
            
            int resolvedCount = 0;
            for (DeadlockInfoDTO deadlock : deadlocks) {
                if (resolveDeadlock(deadlock)) {
                    resolvedCount++;
                }
            }
            
            response.setResolvedCount(resolvedCount);
            response.setResolutionStrategy("TIMEOUT_BASED");
            
            String message = String.format("Detected %d deadlocks, resolved %d", 
                deadlocks.size(), resolvedCount);
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.SUCCESS);

        } catch (Exception e) {
            logger.error("Error detecting deadlocks: {}", e.getMessage(), e);
            response.setMessage("Failed to detect deadlocks: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    private boolean isValidLockUpgrade(String currentType, String newType) {
        // Define valid upgrade paths
        if (LOCK_TYPE_READ.equals(currentType)) {
            return LOCK_TYPE_WRITE.equals(newType) || LOCK_TYPE_EXCLUSIVE.equals(newType);
        }
        if (LOCK_TYPE_WRITE.equals(currentType)) {
            return LOCK_TYPE_EXCLUSIVE.equals(newType);
        }
        return false; // Can't upgrade EXCLUSIVE locks
    }

    private boolean canUpgradeWithExistingLock(String upgradeToType, String existingType) {
        if (LOCK_TYPE_EXCLUSIVE.equals(upgradeToType)) {
            return false; // Exclusive locks conflict with everything
        }
        if (LOCK_TYPE_WRITE.equals(upgradeToType) && !LOCK_TYPE_READ.equals(existingType)) {
            return false; // Write locks conflict with other write/exclusive locks
        }
        return true;
    }

    private List<DeadlockInfoDTO> performDeadlockDetection() {
        // Simplified deadlock detection - in practice this would be more sophisticated
        List<DeadlockInfoDTO> deadlocks = new ArrayList<>();
        
        try {
            // Get all active locks grouped by user
            Map<String, List<RecordLock>> locksByUser = recordLockDAO.getAllActiveLocksGroupedByUser();
            
            // Simple timeout-based detection
            Date cutoffTime = new Date(System.currentTimeMillis() - TimeUnit.MINUTES.toMillis(10)); // 10 minutes
            
            for (Map.Entry<String, List<RecordLock>> entry : locksByUser.entrySet()) {
                List<RecordLock> userLocks = entry.getValue();
                
                if (userLocks.size() > 1) { // User has multiple locks
                    boolean hasOldLocks = userLocks.stream()
                        .anyMatch(lock -> lock.getLastActivityTime().before(cutoffTime));
                    
                    if (hasOldLocks) {
                        // Potential deadlock situation
                        DeadlockInfoDTO deadlock = new DeadlockInfoDTO();
                        deadlock.setDeadlockId(UUID.randomUUID().toString());
                        deadlock.setInvolvedUsers(Arrays.asList(entry.getKey()));
                        deadlock.setInvolvedLockIds(userLocks.stream()
                            .map(RecordLock::getLockId)
                            .collect(Collectors.toList()));
                        deadlock.setDetectedTime(new Date());
                        deadlock.setDetectionMethod("TIMEOUT_ANALYSIS");
                        
                        deadlocks.add(deadlock);
                    }
                }
            }
            
        } catch (Exception e) {
            logger.error("Error in deadlock detection: {}", e.getMessage(), e);
        }
        
        return deadlocks;
    }

    private boolean resolveDeadlock(DeadlockInfoDTO deadlock) {
        try {
            // Simple resolution: release the oldest lock
            if (deadlock.getInvolvedLockIds() != null && !deadlock.getInvolvedLockIds().isEmpty()) {
                Long victimLockId = deadlock.getInvolvedLockIds().get(0);
                boolean released = recordLockDAO.forceReleaseLock(victimLockId, "SYSTEM", "Deadlock resolution");
                
                if (released) {
                    deadlock.setResolved(true);
                    deadlock.setResolvedTime(new Date());
                    deadlock.setResolutionAction("FORCE_RELEASE");
                    deadlock.setVictimLockId(victimLockId.toString());
                    
                    logger.warn("Resolved deadlock {} by releasing lock {}", 
                        deadlock.getDeadlockId(), victimLockId);
                }
                
                return released;
            }
            
        } catch (Exception e) {
            logger.error("Error resolving deadlock {}: {}", deadlock.getDeadlockId(), e.getMessage(), e);
        }
        
        return false;
    }
}
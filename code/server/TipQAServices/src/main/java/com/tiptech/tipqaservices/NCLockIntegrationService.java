package com.tiptech.tipqaservices;

import com.tiptech.tipqaservices.dto.LockRequestDTO;
import com.tiptech.tipqaservices.dto.LockResponseDTO;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpSession;

/**
 * Integration service that provides lock management for NC (Non-Conformance) operations.
 * Automatically handles locking when users open NC records for editing.
 * Provides seamless integration with existing NC workflow.
 * 
 * @author Agent 3 - Server-Side Lock Management Implementation
 * @version 10.19
 * @issue 2224393
 */
@Service(value = "NCLockIntegrationService")
public class NCLockIntegrationService {
    
    private static final Logger logger = LoggerFactory.getLogger(NCLockIntegrationService.class);
    
    private static final String MODULE_CODE_NC = "NC";
    
    @Autowired
    private LockManagementService lockManagementService;
    
    /**
     * Acquire lock when user opens NC for editing
     */
    public LockResponseDTO acquireNCLock(Long ncsn, String businessUnit, String loginId, 
                                        HttpServletRequest request, boolean isEditMode) {
        
        logger.debug("Attempting to acquire NC lock for NCSN: {} by user: {} (edit mode: {})", 
            ncsn, loginId, isEditMode);
        
        // Only acquire lock if in edit mode
        if (!isEditMode) {
            logger.debug("NC opened in read-only mode, no lock required for NCSN: {}", ncsn);
            return createReadOnlyResponse(ncsn);
        }
        
        try {
            LockRequestDTO lockRequest = new LockRequestDTO(MODULE_CODE_NC, ncsn, businessUnit, loginId);
            
            // Enrich with session and client information
            if (request != null) {
                HttpSession session = request.getSession(false);
                if (session != null) {
                    lockRequest.setSessionId(session.getId());
                }
                lockRequest.setClientInfo(getClientInfo(request));
                lockRequest.setUserAgent(request.getHeader("User-Agent"));
            }
            
            // Set appropriate timeout for NC editing (45 minutes)
            lockRequest.setTimeoutMinutes(45);
            lockRequest.setLockType("EXCLUSIVE");
            
            LockResponseDTO response = lockManagementService.acquireLock(lockRequest);
            
            if (response.isSuccess()) {
                logger.info("NC lock acquired successfully for NCSN: {} by user: {}", ncsn, loginId);
            } else {
                logger.warn("Failed to acquire NC lock for NCSN: {} by user: {} - Reason: {}", 
                    ncsn, loginId, response.getMessage());
            }
            
            return response;
            
        } catch (Exception e) {
            logger.error("Error acquiring NC lock for NCSN: {} by user: {}", ncsn, loginId, e);
            return LockResponseDTO.error("Failed to acquire lock for NC: " + e.getMessage());
        }
    }
    
    /**
     * Release lock when user closes or saves NC
     */
    public LockResponseDTO releaseNCLock(Long ncsn, String businessUnit, String loginId, HttpServletRequest request) {
        
        logger.debug("Attempting to release NC lock for NCSN: {} by user: {}", ncsn, loginId);
        
        try {
            String sessionId = null;
            if (request != null) {
                HttpSession session = request.getSession(false);
                if (session != null) {
                    sessionId = session.getId();
                }
            }
            
            LockResponseDTO response = lockManagementService.releaseLock(
                MODULE_CODE_NC, ncsn, businessUnit, loginId, sessionId);
            
            if (response.isSuccess()) {
                logger.info("NC lock released successfully for NCSN: {} by user: {}", ncsn, loginId);
            } else {
                logger.warn("Failed to release NC lock for NCSN: {} by user: {} - Reason: {}", 
                    ncsn, loginId, response.getMessage());
            }
            
            return response;
            
        } catch (Exception e) {
            logger.error("Error releasing NC lock for NCSN: {} by user: {}", ncsn, loginId, e);
            return LockResponseDTO.error("Failed to release lock for NC: " + e.getMessage());
        }
    }
    
    /**
     * Check if NC is locked before allowing modifications
     */
    public LockResponseDTO checkNCLockStatus(Long ncsn, String businessUnit, String currentUser) {
        
        logger.debug("Checking NC lock status for NCSN: {} by user: {}", ncsn, currentUser);
        
        try {
            LockResponseDTO response = lockManagementService.checkLockStatus(
                MODULE_CODE_NC, ncsn, businessUnit, currentUser);
            
            logger.debug("NC lock status for NCSN: {} - Status: {}, Owner: {}", 
                ncsn, response.getStatus(), response.getLockOwner());
            
            return response;
            
        } catch (Exception e) {
            logger.error("Error checking NC lock status for NCSN: {}", ncsn, e);
            return LockResponseDTO.error("Failed to check lock status for NC: " + e.getMessage());
        }
    }
    
    /**
     * Update heartbeat for NC lock to keep it alive during editing
     */
    public LockResponseDTO updateNCLockHeartbeat(Long ncsn, String businessUnit, String loginId, HttpServletRequest request) {
        
        logger.debug("Updating NC lock heartbeat for NCSN: {} by user: {}", ncsn, loginId);
        
        try {
            String sessionId = null;
            if (request != null) {
                HttpSession session = request.getSession(false);
                if (session != null) {
                    sessionId = session.getId();
                }
            }
            
            LockResponseDTO response = lockManagementService.updateHeartbeat(
                MODULE_CODE_NC, ncsn, businessUnit, loginId, sessionId);
            
            if (response.isSuccess()) {
                logger.debug("NC lock heartbeat updated successfully for NCSN: {} by user: {}", ncsn, loginId);
            }
            
            return response;
            
        } catch (Exception e) {
            logger.error("Error updating NC lock heartbeat for NCSN: {} by user: {}", ncsn, loginId, e);
            return LockResponseDTO.error("Failed to update heartbeat for NC lock: " + e.getMessage());
        }
    }
    
    /**
     * Force release NC lock (admin function)
     */
    public LockResponseDTO forceReleaseNCLock(Long ncsn, String businessUnit, String adminUser, String reason) {
        
        logger.warn("Force releasing NC lock for NCSN: {} by admin: {} with reason: {}", ncsn, adminUser, reason);
        
        try {
            LockResponseDTO response = lockManagementService.forceReleaseLock(
                MODULE_CODE_NC, ncsn, businessUnit, adminUser, reason);
            
            if (response.isSuccess()) {
                logger.warn("NC lock force released successfully for NCSN: {} by admin: {}", ncsn, adminUser);
            }
            
            return response;
            
        } catch (Exception e) {
            logger.error("Error force releasing NC lock for NCSN: {} by admin: {}", ncsn, adminUser, e);
            return LockResponseDTO.error("Failed to force release lock for NC: " + e.getMessage());
        }
    }
    
    /**
     * Validate NC save operation against lock status
     */
    public boolean validateNCSaveOperation(Long ncsn, String businessUnit, String loginId, HttpServletRequest request) {
        
        logger.debug("Validating NC save operation for NCSN: {} by user: {}", ncsn, loginId);
        
        try {
            LockResponseDTO lockStatus = checkNCLockStatus(ncsn, businessUnit, loginId);
            
            if (!lockStatus.isSuccess()) {
                logger.warn("NC save validation failed - no lock status available for NCSN: {}", ncsn);
                return false;
            }
            
            // Check if record is locked by another user
            if ("LOCKED_BY_OTHER".equals(lockStatus.getStatus())) {
                logger.warn("NC save validation failed - record locked by another user: {} for NCSN: {}", 
                    lockStatus.getLockOwner(), ncsn);
                return false;
            }
            
            // Check if lock has expired
            if (lockStatus.isExpired()) {
                logger.warn("NC save validation failed - lock has expired for NCSN: {}", ncsn);
                return false;
            }
            
            // If user doesn't own the lock but record is not locked, acquire lock automatically
            if ("NOT_LOCKED".equals(lockStatus.getStatus())) {
                logger.info("NC record not locked during save, acquiring lock automatically for NCSN: {}", ncsn);
                LockResponseDTO lockResponse = acquireNCLock(ncsn, businessUnit, loginId, request, true);
                
                if (!lockResponse.isSuccess()) {
                    logger.warn("Failed to acquire lock during NC save validation for NCSN: {}", ncsn);
                    return false;
                }
            }
            
            logger.debug("NC save operation validated successfully for NCSN: {} by user: {}", ncsn, loginId);
            return true;
            
        } catch (Exception e) {
            logger.error("Error validating NC save operation for NCSN: {} by user: {}", ncsn, loginId, e);
            return false;
        }
    }
    
    /**
     * Get lock information for NC display
     */
    public NCLockInfo getNCLockInfo(Long ncsn, String businessUnit, String currentUser) {
        
        try {
            LockResponseDTO lockStatus = checkNCLockStatus(ncsn, businessUnit, currentUser);
            
            return new NCLockInfo(
                ncsn,
                lockStatus.isSuccess() && !lockStatus.getStatus().equals("NOT_LOCKED"),
                lockStatus.getLockOwner(),
                lockStatus.getLockTimestamp(),
                lockStatus.getRemainingTimeMinutes(),
                lockStatus.isSuccess() && lockStatus.getLockOwner().equals(currentUser),
                lockStatus.isCanForceRelease(),
                lockStatus.getMessage()
            );
            
        } catch (Exception e) {
            logger.error("Error getting NC lock info for NCSN: {}", ncsn, e);
            return new NCLockInfo(ncsn, false, null, null, 0, false, false, "Error checking lock status");
        }
    }
    
    // Private helper methods
    
    private LockResponseDTO createReadOnlyResponse(Long ncsn) {
        LockResponseDTO response = new LockResponseDTO("READ_ONLY", "NC opened in read-only mode", true);
        response.setLockKey(String.format("%s:%d", MODULE_CODE_NC, ncsn));
        return response;
    }
    
    private String getClientInfo(HttpServletRequest request) {
        String remoteAddr = request.getRemoteAddr();
        String xForwardedFor = request.getHeader("X-Forwarded-For");
        String xRealIp = request.getHeader("X-Real-IP");
        
        StringBuilder clientInfo = new StringBuilder();
        clientInfo.append("IP:").append(remoteAddr);
        
        if (xForwardedFor != null) {
            clientInfo.append(",XFF:").append(xForwardedFor);
        }
        if (xRealIp != null) {
            clientInfo.append(",RealIP:").append(xRealIp);
        }
        
        return clientInfo.toString();
    }
    
    /**
     * Data class for NC lock information
     */
    public static class NCLockInfo {
        private final Long ncsn;
        private final boolean isLocked;
        private final String lockOwner;
        private final java.util.Date lockTimestamp;
        private final long remainingMinutes;
        private final boolean isOwnedByCurrentUser;
        private final boolean canForceRelease;
        private final String message;
        
        public NCLockInfo(Long ncsn, boolean isLocked, String lockOwner, java.util.Date lockTimestamp, 
                         long remainingMinutes, boolean isOwnedByCurrentUser, boolean canForceRelease, String message) {
            this.ncsn = ncsn;
            this.isLocked = isLocked;
            this.lockOwner = lockOwner;
            this.lockTimestamp = lockTimestamp;
            this.remainingMinutes = remainingMinutes;
            this.isOwnedByCurrentUser = isOwnedByCurrentUser;
            this.canForceRelease = canForceRelease;
            this.message = message;
        }
        
        // Getters
        public Long getNcsn() { return ncsn; }
        public boolean isLocked() { return isLocked; }
        public String getLockOwner() { return lockOwner; }
        public java.util.Date getLockTimestamp() { return lockTimestamp; }
        public long getRemainingMinutes() { return remainingMinutes; }
        public boolean isOwnedByCurrentUser() { return isOwnedByCurrentUser; }
        public boolean canForceRelease() { return canForceRelease; }
        public String getMessage() { return message; }
        
        public boolean isEditable() {
            return !isLocked || isOwnedByCurrentUser;
        }
        
        public String getDisplayStatus() {
            if (!isLocked) {
                return "Available for editing";
            } else if (isOwnedByCurrentUser) {
                return String.format("Locked by you (%d minutes remaining)", remainingMinutes);
            } else {
                return String.format("Locked by %s (%d minutes remaining)", lockOwner, remainingMinutes);
            }
        }
    }
}
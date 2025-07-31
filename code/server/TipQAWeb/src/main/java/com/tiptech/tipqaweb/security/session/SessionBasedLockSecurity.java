// LINT_TAG SECURITY_SESSION_LOCK_J2I1H0G9F8E7
package com.tiptech.tipqaweb.security.session;

import com.tiptech.tipqaweb.security.audit.SecurityAuditLogger;
import com.tiptech.tipqaweb.security.redis.SecureRedisLockManager;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

import jakarta.servlet.http.HttpSession;
import java.time.Duration;
import java.time.Instant;
import java.util.*;
import java.util.concurrent.TimeUnit;

/**
 * Session-based security service that manages lock operations with comprehensive
 * session validation and security controls
 */
@Service
public class SessionBasedLockSecurity {
    
    private static final Logger logger = LogManager.getLogger(SessionBasedLockSecurity.class);
    
    @Autowired
    private RedisTemplate<String, Object> redisTemplate;
    
    @Autowired
    private SecurityAuditLogger auditLogger;
    
    @Autowired
    private SecureRedisLockManager lockManager;
    
    private static final String SESSION_LOCKS_PREFIX = "session_locks:";
    private static final String SESSION_SECURITY_PREFIX = "session_security:";
    private static final String SESSION_HEARTBEAT_PREFIX = "session_heartbeat:";
    
    /**
     * Session security information
     */
    public static class SessionSecurityInfo {
        private String sessionId;
        private String userId;
        private String username;
        private String ipAddress;
        private String userAgent;
        private Instant createdAt;
        private Instant lastActivity;
        private Set<String> activeLocks;
        private Map<String, String> securityAttributes;
        
        public SessionSecurityInfo() {
            this.activeLocks = new HashSet<>();
            this.securityAttributes = new HashMap<>();
        }
        
        // Getters and setters
        public String getSessionId() { return sessionId; }
        public void setSessionId(String sessionId) { this.sessionId = sessionId; }
        
        public String getUserId() { return userId; }
        public void setUserId(String userId) { this.userId = userId; }
        
        public String getUsername() { return username; }
        public void setUsername(String username) { this.username = username; }
        
        public String getIpAddress() { return ipAddress; }
        public void setIpAddress(String ipAddress) { this.ipAddress = ipAddress; }
        
        public String getUserAgent() { return userAgent; }
        public void setUserAgent(String userAgent) { this.userAgent = userAgent; }
        
        public Instant getCreatedAt() { return createdAt; }
        public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
        
        public Instant getLastActivity() { return lastActivity; }
        public void setLastActivity(Instant lastActivity) { this.lastActivity = lastActivity; }
        
        public Set<String> getActiveLocks() { return activeLocks; }
        public void setActiveLocks(Set<String> activeLocks) { this.activeLocks = activeLocks; }
        
        public Map<String, String> getSecurityAttributes() { return securityAttributes; }
        public void setSecurityAttributes(Map<String, String> securityAttributes) { this.securityAttributes = securityAttributes; }
    }
    
    /**
     * Validates session security for lock operations
     */
    public boolean validateSessionSecurity(HttpSession session, String userId, String ipAddress, String userAgent) {
        try {
            String sessionId = session.getId();
            
            // Get or create session security info
            SessionSecurityInfo securityInfo = getSessionSecurityInfo(sessionId);
            if (securityInfo == null) {
                securityInfo = createSessionSecurityInfo(sessionId, userId, ipAddress, userAgent);
            }
            
            // Validate session consistency
            if (!validateSessionConsistency(securityInfo, userId, ipAddress, userAgent)) {
                logger.warn("Session security validation failed for session {} user {}", sessionId, userId);
                auditLogger.logSecurityViolation("SESSION_SECURITY_VIOLATION", userId, ipAddress,
                                                "Session validation failed", 
                                                Map.of("session_id", sessionId, "user_agent", userAgent));
                return false;
            }
            
            // Update last activity
            updateSessionActivity(sessionId, securityInfo);
            
            return true;
            
        } catch (Exception e) {
            logger.error("Error validating session security", e);
            return false;
        }
    }
    
    /**
     * Securely acquires a lock with session validation
     */
    public SecureRedisLockManager.SecureLockInfo acquireSessionLock(HttpSession session, String moduleCode, 
                                                                   String recordId, String userId, String username, 
                                                                   String ipAddress, String userAgent) {
        try {
            String sessionId = session.getId();
            
            // Validate session security first
            if (!validateSessionSecurity(session, userId, ipAddress, userAgent)) {
                throw new SecurityException("Session security validation failed");
            }
            
            // Check session lock limits
            if (!checkSessionLockLimits(sessionId)) {
                logger.warn("Session lock limit exceeded for session {} user {}", sessionId, userId);
                auditLogger.logSecurityViolation("SESSION_LOCK_LIMIT_EXCEEDED", userId, ipAddress,
                                                "Too many active locks for session", 
                                                Map.of("session_id", sessionId));
                return null;
            }
            
            // Acquire the lock
            SecureRedisLockManager.SecureLockInfo lockInfo = lockManager.acquireLock(
                moduleCode, recordId, userId, username, sessionId, ipAddress);
            
            if (lockInfo != null) {
                // Track lock in session
                addLockToSession(sessionId, moduleCode, recordId, lockInfo.getLockId());
                
                logger.info("Session lock acquired: {}/{} for session {} user {}", 
                           moduleCode, recordId, sessionId, username);
                auditLogger.logLockAcquisition(moduleCode, recordId, userId, username, 
                                              sessionId, ipAddress, 300);
            }
            
            return lockInfo;
            
        } catch (Exception e) {
            logger.error("Error acquiring session lock", e);
            auditLogger.logLockAcquisitionFailure(moduleCode, recordId, userId, username, 
                                                 "Session lock error: " + e.getMessage(), ipAddress);
            throw new RuntimeException("Session lock acquisition failed", e);
        }
    }
    
    /**
     * Securely releases a lock with session validation
     */
    public boolean releaseSessionLock(HttpSession session, String moduleCode, String recordId, 
                                     String userId, String lockId) {
        try {
            String sessionId = session.getId();
            
            // Validate lock ownership by session
            if (!validateLockOwnership(sessionId, moduleCode, recordId, lockId)) {
                logger.warn("Lock ownership validation failed for session {} user {}", sessionId, userId);
                auditLogger.logSecurityViolation("LOCK_OWNERSHIP_VIOLATION", userId, null,
                                                "User attempted to release lock not owned by session",
                                                Map.of("module_code", moduleCode, "record_id", recordId,
                                                      "session_id", sessionId, "lock_id", lockId));
                return false;
            }
            
            // Release the lock
            boolean released = lockManager.releaseLock(moduleCode, recordId, userId, lockId);
            
            if (released) {
                // Remove lock from session tracking
                removeLockFromSession(sessionId, moduleCode, recordId);
                
                logger.info("Session lock released: {}/{} for session {} user {}", 
                           moduleCode, recordId, sessionId, userId);
                auditLogger.logLockRelease(moduleCode, recordId, userId, "success");
            }
            
            return released;
            
        } catch (Exception e) {
            logger.error("Error releasing session lock", e);
            auditLogger.logLockRelease(moduleCode, recordId, userId, "error: " + e.getMessage());
            return false;
        }
    }
    
    /**
     * Cleans up all locks for a session when it expires or is invalidated
     */
    public void cleanupSessionLocks(String sessionId, String userId) {
        try {
            SessionSecurityInfo securityInfo = getSessionSecurityInfo(sessionId);
            if (securityInfo == null || securityInfo.getActiveLocks().isEmpty()) {
                return;
            }
            
            // Release all active locks for the session
            for (String lockKey : new HashSet<>(securityInfo.getActiveLocks())) {
                String[] parts = lockKey.split(":");
                if (parts.length >= 3) {
                    String moduleCode = parts[0];
                    String recordId = parts[1];
                    String lockId = parts[2];
                    
                    try {
                        lockManager.releaseLock(moduleCode, recordId, userId, lockId);
                        logger.info("Auto-released lock {}/{} for expired session {}", 
                                   moduleCode, recordId, sessionId);
                    } catch (Exception e) {
                        logger.error("Error auto-releasing lock {}/{} for session {}", 
                                    moduleCode, recordId, sessionId, e);
                    }
                }
            }
            
            // Remove session security info
            removeSessionSecurityInfo(sessionId);
            
            auditLogger.logSecurityViolation("SESSION_CLEANUP", userId, null,
                                            "Session locks cleaned up on session expiration",
                                            Map.of("session_id", sessionId, 
                                                  "locks_released", String.valueOf(securityInfo.getActiveLocks().size())));
            
        } catch (Exception e) {
            logger.error("Error cleaning up session locks for session {}", sessionId, e);
        }
    }
    
    /**
     * Validates session heartbeat to detect abandoned sessions
     */
    public void updateSessionHeartbeat(String sessionId, String userId) {
        try {
            String heartbeatKey = SESSION_HEARTBEAT_PREFIX + sessionId;
            redisTemplate.opsForValue().set(heartbeatKey, Instant.now().toString(), 
                                          Duration.ofMinutes(5).getSeconds(), TimeUnit.SECONDS);
            
            // Check for stale sessions without heartbeat
            checkForStaleSessions(userId);
            
        } catch (Exception e) {
            logger.error("Error updating session heartbeat", e);
        }
    }
    
    /**
     * Gets session security information
     */
    private SessionSecurityInfo getSessionSecurityInfo(String sessionId) {
        try {
            String key = SESSION_SECURITY_PREFIX + sessionId;
            // In real implementation, would deserialize from Redis
            // Placeholder for now
            return null;
        } catch (Exception e) {
            logger.error("Error getting session security info", e);
            return null;
        }
    }
    
    /**
     * Creates new session security information
     */
    private SessionSecurityInfo createSessionSecurityInfo(String sessionId, String userId, 
                                                         String ipAddress, String userAgent) {
        try {
            SessionSecurityInfo info = new SessionSecurityInfo();
            info.setSessionId(sessionId);
            info.setUserId(userId);
            info.setIpAddress(ipAddress);
            info.setUserAgent(userAgent);
            info.setCreatedAt(Instant.now());
            info.setLastActivity(Instant.now());
            
            // Store in Redis (would serialize to JSON in real implementation)
            String key = SESSION_SECURITY_PREFIX + sessionId;
            redisTemplate.opsForValue().set(key, "placeholder", Duration.ofHours(8).getSeconds(), TimeUnit.SECONDS);
            
            logger.debug("Created session security info for session {}", sessionId);
            return info;
            
        } catch (Exception e) {
            logger.error("Error creating session security info", e);
            return null;
        }
    }
    
    /**
     * Validates session consistency (IP, User Agent, etc.)
     */
    private boolean validateSessionConsistency(SessionSecurityInfo securityInfo, String userId, 
                                             String ipAddress, String userAgent) {
        // Check user ID consistency
        if (!userId.equals(securityInfo.getUserId())) {
            return false;
        }
        
        // Check IP address consistency (allow some flexibility for mobile users)
        if (!ipAddress.equals(securityInfo.getIpAddress())) {
            // Log IP change but don't fail validation immediately
            logger.info("IP address changed for session {} user {}: {} -> {}", 
                       securityInfo.getSessionId(), userId, securityInfo.getIpAddress(), ipAddress);
            auditLogger.logSecurityViolation("SESSION_IP_CHANGE", userId, ipAddress,
                                            "Session IP address changed", 
                                            Map.of("old_ip", securityInfo.getIpAddress(),
                                                  "new_ip", ipAddress,
                                                  "session_id", securityInfo.getSessionId()));
            
            // Update IP address but add security attribute
            securityInfo.setIpAddress(ipAddress);
            securityInfo.getSecurityAttributes().put("ip_changed", "true");
        }
        
        // Check User Agent consistency
        if (userAgent != null && !userAgent.equals(securityInfo.getUserAgent())) {
            logger.warn("User Agent changed for session {} user {}", securityInfo.getSessionId(), userId);
            auditLogger.logSecurityViolation("SESSION_USERAGENT_CHANGE", userId, ipAddress,
                                            "Session User Agent changed", 
                                            Map.of("old_ua", securityInfo.getUserAgent(),
                                                  "new_ua", userAgent,
                                                  "session_id", securityInfo.getSessionId()));
            // This is more suspicious - could indicate session hijacking
            return false;
        }
        
        return true;
    }
    
    /**
     * Updates session activity timestamp
     */
    private void updateSessionActivity(String sessionId, SessionSecurityInfo securityInfo) {
        try {
            securityInfo.setLastActivity(Instant.now());
            // Would update in Redis in real implementation
        } catch (Exception e) {
            logger.error("Error updating session activity", e);
        }
    }
    
    /**
     * Checks if session has too many active locks
     */
    private boolean checkSessionLockLimits(String sessionId) {
        try {
            String key = SESSION_LOCKS_PREFIX + sessionId;
            Long lockCount = redisTemplate.opsForSet().size(key);
            return lockCount == null || lockCount < 10; // Max 10 locks per session
        } catch (Exception e) {
            logger.error("Error checking session lock limits", e);
            return false;
        }
    }
    
    /**
     * Adds a lock to session tracking
     */
    private void addLockToSession(String sessionId, String moduleCode, String recordId, String lockId) {
        try {
            String key = SESSION_LOCKS_PREFIX + sessionId;
            String lockKey = moduleCode + ":" + recordId + ":" + lockId;
            redisTemplate.opsForSet().add(key, lockKey);
            redisTemplate.expire(key, Duration.ofHours(8).getSeconds(), TimeUnit.SECONDS);
        } catch (Exception e) {
            logger.error("Error adding lock to session", e);
        }
    }
    
    /**
     * Removes a lock from session tracking
     */
    private void removeLockFromSession(String sessionId, String moduleCode, String recordId) {
        try {
            String key = SESSION_LOCKS_PREFIX + sessionId;
            // Remove all locks matching module and record (in case of multiple lock IDs)
            Set<Object> locks = redisTemplate.opsForSet().members(key);
            if (locks != null) {
                for (Object lock : locks) {
                    if (lock instanceof String) {
                        String lockStr = (String) lock;
                        if (lockStr.startsWith(moduleCode + ":" + recordId + ":")) {
                            redisTemplate.opsForSet().remove(key, lock);
                        }
                    }
                }
            }
        } catch (Exception e) {
            logger.error("Error removing lock from session", e);
        }
    }
    
    /**
     * Validates that a session owns a specific lock
     */
    private boolean validateLockOwnership(String sessionId, String moduleCode, String recordId, String lockId) {
        try {
            String key = SESSION_LOCKS_PREFIX + sessionId;
            String lockKey = moduleCode + ":" + recordId + ":" + lockId;
            return Boolean.TRUE.equals(redisTemplate.opsForSet().isMember(key, lockKey));
        } catch (Exception e) {
            logger.error("Error validating lock ownership", e);
            return false;
        }
    }
    
    /**
     * Removes session security information
     */
    private void removeSessionSecurityInfo(String sessionId) {
        try {
            String securityKey = SESSION_SECURITY_PREFIX + sessionId;
            String locksKey = SESSION_LOCKS_PREFIX + sessionId;
            String heartbeatKey = SESSION_HEARTBEAT_PREFIX + sessionId;
            
            redisTemplate.delete(securityKey);
            redisTemplate.delete(locksKey);
            redisTemplate.delete(heartbeatKey);
            
        } catch (Exception e) {
            logger.error("Error removing session security info", e);
        }
    }
    
    /**
     * Checks for and cleans up stale sessions
     */
    private void checkForStaleSessions(String userId) {
        // Implementation would check for sessions without recent heartbeats
        // and clean up their locks automatically
    }
}
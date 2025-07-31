// LINT_TAG SECURITY_INTEGRATION_CONTROLLER_R4Q3P2O1N0M9
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaweb.security.audit.SecurityAuditLogger;
import com.tiptech.tipqaweb.security.compliance.SecurityComplianceValidator;
import com.tiptech.tipqaweb.security.monitoring.SecurityMonitoringService;
import com.tiptech.tipqaweb.security.ratelimit.RateLimitingService;
import com.tiptech.tipqaweb.security.rbac.RoleBasedAccessController;
import com.tiptech.tipqaweb.security.redis.SecureRedisLockManager;
import com.tiptech.tipqaweb.security.session.SessionBasedLockSecurity;
import com.tiptech.tipqaweb.security.token.SecurityTokenValidator;
import com.tiptech.tipqaweb.security.messaging.EncryptedMessagingService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import java.util.HashMap;
import java.util.Map;

/**
 * Security integration controller that exposes secure APIs for lock management
 * and security monitoring with comprehensive protection measures
 */
@RestController
@RequestMapping("/api/security")
public class SecurityIntegrationController {
    
    private static final Logger logger = LogManager.getLogger(SecurityIntegrationController.class);
    
    @Autowired
    private SecureRedisLockManager lockManager;
    
    @Autowired
    private SessionBasedLockSecurity sessionSecurity;
    
    @Autowired
    private RateLimitingService rateLimitingService;
    
    @Autowired
    private RoleBasedAccessController rbacController;
    
    @Autowired
    private SecurityTokenValidator tokenValidator;
    
    @Autowired
    private SecurityMonitoringService monitoringService;
    
    @Autowired
    private SecurityComplianceValidator complianceValidator;
    
    @Autowired
    private EncryptedMessagingService messagingService;
    
    @Autowired
    private SecurityAuditLogger auditLogger;
    
    /**
     * Securely acquires a record lock with comprehensive security validation
     */
    @PostMapping("/locks/acquire")
    @PreAuthorize("hasAuthority('LOCK_ACQUIRE')")
    public ResponseEntity<Map<String, Object>> acquireLock(
            @RequestBody Map<String, String> request,
            HttpServletRequest httpRequest,
            HttpSession session) {
        
        Map<String, Object> response = new HashMap<>();
        
        try {
            String moduleCode = request.get("moduleCode");
            String recordId = request.get("recordId");
            String userId = request.get("userId");
            String username = request.get("username");
            String ipAddress = httpRequest.getRemoteAddr();
            String userAgent = httpRequest.getHeader("User-Agent");
            
            // Rate limiting check
            RateLimitingService.RateLimitResult rateLimitResult = 
                rateLimitingService.checkRateLimit("LOCK_ACQUIRE", userId, ipAddress);
            
            if (!rateLimitResult.isAllowed()) {
                response.put("success", false);
                response.put("error", "Rate limit exceeded");
                response.put("retryAfter", rateLimitResult.getResetTimeSeconds());
                
                monitoringService.monitorLockOperation("ACQUIRE", userId, moduleCode, recordId, false, ipAddress);
                return ResponseEntity.status(429).body(response);
            }
            
            // RBAC validation
            if (!rbacController.hasModuleAccess(username, moduleCode)) {
                response.put("success", false);
                response.put("error", "Access denied to module");
                
                auditLogger.logRbacEvent(username, moduleCode, "lock_acquire", false, "Module access denied");
                monitoringService.monitorLockOperation("ACQUIRE", userId, moduleCode, recordId, false, ipAddress);
                return ResponseEntity.status(403).body(response);
            }
            
            // Session-based security validation and lock acquisition
            SecureRedisLockManager.SecureLockInfo lockInfo = sessionSecurity.acquireSessionLock(
                session, moduleCode, recordId, userId, username, ipAddress, userAgent);
            
            if (lockInfo != null) {
                // Record the operation for rate limiting
                rateLimitingService.recordOperation("LOCK_ACQUIRE", userId, ipAddress);
                
                // Monitor the successful operation
                monitoringService.monitorLockOperation("ACQUIRE", userId, moduleCode, recordId, true, ipAddress);
                
                // Send encrypted notification
                messagingService.sendLockNotification(userId, moduleCode, recordId, "ACQUIRED", 
                                                    lockInfo.getLockId(), null);
                
                response.put("success", true);
                response.put("lockId", lockInfo.getLockId());
                response.put("expiresAt", lockInfo.getExpiresAt());
                response.put("message", "Lock acquired successfully");
                
                return ResponseEntity.ok(response);
            } else {
                response.put("success", false);
                response.put("error", "Unable to acquire lock - record may be locked by another user");
                
                monitoringService.monitorLockOperation("ACQUIRE", userId, moduleCode, recordId, false, ipAddress);
                return ResponseEntity.status(409).body(response);
            }
            
        } catch (Exception e) {
            logger.error("Error acquiring lock", e);
            monitoringService.monitorLockOperation("ACQUIRE", 
                                                 request.get("userId"), 
                                                 request.get("moduleCode"), 
                                                 request.get("recordId"), 
                                                 false, 
                                                 httpRequest.getRemoteAddr());
            
            response.put("success", false);
            response.put("error", "Internal server error");
            return ResponseEntity.status(500).body(response);
        }
    }
    
    /**
     * Securely releases a record lock with validation
     */
    @PostMapping("/locks/release")
    @PreAuthorize("hasAuthority('LOCK_RELEASE')")
    public ResponseEntity<Map<String, Object>> releaseLock(
            @RequestBody Map<String, String> request,
            HttpServletRequest httpRequest,
            HttpSession session) {
        
        Map<String, Object> response = new HashMap<>();
        
        try {
            String moduleCode = request.get("moduleCode");
            String recordId = request.get("recordId");
            String userId = request.get("userId");
            String lockId = request.get("lockId");
            String ipAddress = httpRequest.getRemoteAddr();
            
            // Rate limiting check
            RateLimitingService.RateLimitResult rateLimitResult = 
                rateLimitingService.checkRateLimit("LOCK_RELEASE", userId, ipAddress);
            
            if (!rateLimitResult.isAllowed()) {
                response.put("success", false);
                response.put("error", "Rate limit exceeded");
                return ResponseEntity.status(429).body(response);
            }
            
            // Session-based lock release
            boolean released = sessionSecurity.releaseSessionLock(session, moduleCode, recordId, userId, lockId);
            
            if (released) {
                // Record the operation
                rateLimitingService.recordOperation("LOCK_RELEASE", userId, ipAddress);
                
                // Monitor the operation
                monitoringService.monitorLockOperation("RELEASE", userId, moduleCode, recordId, true, ipAddress);
                
                // Send encrypted notification
                messagingService.sendLockNotification(userId, moduleCode, recordId, "RELEASED", lockId, null);
                
                response.put("success", true);
                response.put("message", "Lock released successfully");
                
                return ResponseEntity.ok(response);
            } else {
                response.put("success", false);
                response.put("error", "Unable to release lock - lock not found or not owned by user");
                
                monitoringService.monitorLockOperation("RELEASE", userId, moduleCode, recordId, false, ipAddress);
                return ResponseEntity.status(404).body(response);
            }
            
        } catch (Exception e) {
            logger.error("Error releasing lock", e);
            response.put("success", false);
            response.put("error", "Internal server error");
            return ResponseEntity.status(500).body(response);
        }
    }
    
    /**
     * Gets security monitoring dashboard data
     */
    @GetMapping("/monitoring/dashboard")
    @PreAuthorize("hasAuthority('ADMIN_SECURITY_MONITOR')")
    public ResponseEntity<Map<String, Object>> getSecurityDashboard() {
        try {
            Map<String, Object> dashboard = new HashMap<>();
            
            dashboard.put("security_statistics", monitoringService.getSecurityStatistics());
            dashboard.put("rbac_statistics", rbacController.getRbacStatistics());
            dashboard.put("encryption_statistics", messagingService.getEncryptionStatistics());
            dashboard.put("timestamp", java.time.Instant.now().toString());
            
            return ResponseEntity.ok(dashboard);
            
        } catch (Exception e) {
            logger.error("Error getting security dashboard", e);
            return ResponseEntity.status(500).body(Map.of("error", "Failed to retrieve dashboard data"));
        }
    }
    
    /**
     * Runs security compliance check
     */
    @PostMapping("/compliance/check")
    @PreAuthorize("hasAuthority('ADMIN_SECURITY_MONITOR')")
    public ResponseEntity<Map<String, Object>> runComplianceCheck() {
        try {
            Map<String, SecurityComplianceValidator.ComplianceValidationResult> results = 
                complianceValidator.runComprehensiveComplianceCheck();
            
            Map<String, Object> response = new HashMap<>();
            response.put("compliance_results", results);
            response.put("timestamp", java.time.Instant.now().toString());
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            logger.error("Error running compliance check", e);
            return ResponseEntity.status(500).body(Map.of("error", "Failed to run compliance check"));
        }
    }
    
    /**
     * Gets rate limiting status for a user
     */
    @GetMapping("/rate-limit/status")
    @PreAuthorize("hasAuthority('USER')")
    public ResponseEntity<Map<String, Object>> getRateLimitStatus(
            @RequestParam String operation,
            @RequestParam String userId) {
        
        try {
            Map<String, Object> status = rateLimitingService.getRateLimitStatus(operation, userId);
            return ResponseEntity.ok(status);
            
        } catch (Exception e) {
            logger.error("Error getting rate limit status", e);
            return ResponseEntity.status(500).body(Map.of("error", "Failed to retrieve rate limit status"));
        }
    }
    
    /**
     * Validates security token
     */
    @PostMapping("/token/validate")
    @PreAuthorize("hasAuthority('USER')")
    public ResponseEntity<Map<String, Object>> validateToken(
            @RequestBody Map<String, String> request,
            HttpServletRequest httpRequest) {
        
        try {
            String token = request.get("token");
            String userId = request.get("userId");
            String sessionId = request.get("sessionId");
            String purpose = request.get("purpose");
            String ipAddress = httpRequest.getRemoteAddr();
            
            SecurityTokenValidator.TokenValidationResult result = 
                tokenValidator.validateSecurityToken(token, userId, sessionId, ipAddress, purpose);
            
            Map<String, Object> response = new HashMap<>();
            response.put("valid", result.isValid());
            response.put("reason", result.getReason());
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            logger.error("Error validating token", e);
            return ResponseEntity.status(500).body(Map.of("error", "Token validation failed"));
        }
    }
    
    /**
     * Health check endpoint for security services
     */
    @GetMapping("/health")
    public ResponseEntity<Map<String, Object>> healthCheck() {
        Map<String, Object> health = new HashMap<>();
        
        try {
            health.put("status", "healthy");
            health.put("services", Map.of(
                "lock_manager", "active",
                "rate_limiting", "active",
                "rbac", "active",
                "monitoring", "active",
                "encryption", "active"
            ));
            health.put("timestamp", java.time.Instant.now().toString());
            
            return ResponseEntity.ok(health);
            
        } catch (Exception e) {
            logger.error("Health check failed", e);
            health.put("status", "unhealthy");
            health.put("error", e.getMessage());
            return ResponseEntity.status(500).body(health);
        }
    }
}
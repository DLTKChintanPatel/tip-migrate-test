package com.tiptech.tipqaweb;

import com.tiptech.tipqadatamodel.GLockRecord;
import com.tiptech.tipqaservices.LockManagementService;
import com.tiptech.tipqaservices.RedisLockNotificationService;
import com.tiptech.tipqaservices.dto.LockRequestDTO;
import com.tiptech.tipqaservices.dto.LockResponseDTO;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpSession;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * REST Controller for lock management operations.
 * Provides endpoints for acquiring, releasing, and monitoring record locks.
 * Integrates with session management and provides conflict resolution.
 * 
 * @author Agent 3 - Server-Side Lock Management Implementation
 * @version 10.19
 * @issue 2224393
 */
@RestController(value = "LockManagementController")
@RequestMapping("/api/locks")
public class LockManagementController {
    
    private static final Logger logger = LoggerFactory.getLogger(LockManagementController.class);
    
    @Autowired
    private LockManagementService lockManagementService;
    
    @Autowired
    private RedisLockNotificationService redisNotificationService;
    
    /**
     * Acquire a lock on a record
     */
    @RequestMapping(value = "/acquire", method = RequestMethod.POST)
    public ResponseEntity<LockResponseDTO> acquireLock(@RequestBody LockRequestDTO request, 
                                                      HttpServletRequest httpRequest) {
        
        logger.debug("Lock acquisition request: {}", request);
        
        try {
            // Enrich request with session and client information
            enrichRequestWithSessionInfo(request, httpRequest);
            
            LockResponseDTO response = lockManagementService.acquireLock(request);
            
            HttpStatus status = response.isSuccess() ? HttpStatus.OK : HttpStatus.CONFLICT;
            return new ResponseEntity<>(response, status);
            
        } catch (Exception e) {
            logger.error("Error processing lock acquisition request", e);
            LockResponseDTO errorResponse = LockResponseDTO.error("Internal server error: " + e.getMessage());
            return new ResponseEntity<>(errorResponse, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    
    /**
     * Release a lock on a record
     */
    @RequestMapping(value = "/release", method = RequestMethod.POST)
    public ResponseEntity<LockResponseDTO> releaseLock(@RequestParam String moduleCode,
                                                       @RequestParam Long recordSn,
                                                       @RequestParam String businessUnit,
                                                       HttpServletRequest httpRequest) {
        
        logger.debug("Lock release request for: {}:{}:{}", moduleCode, recordSn, businessUnit);
        
        try {
            HttpSession session = httpRequest.getSession(false);
            if (session == null) {
                LockResponseDTO response = LockResponseDTO.error("No active session found");
                return new ResponseEntity<>(response, HttpStatus.UNAUTHORIZED);
            }
            
            String loginId = getUserFromSession(session);
            String sessionId = session.getId();
            
            LockResponseDTO response = lockManagementService.releaseLock(
                moduleCode, recordSn, businessUnit, loginId, sessionId);
            
            HttpStatus status = response.isSuccess() ? HttpStatus.OK : HttpStatus.BAD_REQUEST;
            return new ResponseEntity<>(response, status);
            
        } catch (Exception e) {
            logger.error("Error processing lock release request", e);
            LockResponseDTO errorResponse = LockResponseDTO.error("Internal server error: " + e.getMessage());
            return new ResponseEntity<>(errorResponse, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    
    /**
     * Update heartbeat for a lock
     */
    @RequestMapping(value = "/heartbeat", method = RequestMethod.POST)
    public ResponseEntity<LockResponseDTO> updateHeartbeat(@RequestParam String moduleCode,
                                                           @RequestParam Long recordSn,
                                                           @RequestParam String businessUnit,
                                                           HttpServletRequest httpRequest) {
        
        logger.debug("Heartbeat update request for: {}:{}:{}", moduleCode, recordSn, businessUnit);
        
        try {
            HttpSession session = httpRequest.getSession(false);
            if (session == null) {
                LockResponseDTO response = LockResponseDTO.error("No active session found");
                return new ResponseEntity<>(response, HttpStatus.UNAUTHORIZED);
            }
            
            String loginId = getUserFromSession(session);
            String sessionId = session.getId();
            
            LockResponseDTO response = lockManagementService.updateHeartbeat(
                moduleCode, recordSn, businessUnit, loginId, sessionId);
            
            HttpStatus status = response.isSuccess() ? HttpStatus.OK : HttpStatus.BAD_REQUEST;
            return new ResponseEntity<>(response, status);
            
        } catch (Exception e) {
            logger.error("Error processing heartbeat update request", e);
            LockResponseDTO errorResponse = LockResponseDTO.error("Internal server error: " + e.getMessage());
            return new ResponseEntity<>(errorResponse, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    
    /**
     * Check lock status for a record
     */
    @RequestMapping(value = "/status", method = RequestMethod.GET)
    public ResponseEntity<LockResponseDTO> checkLockStatus(@RequestParam String moduleCode,
                                                           @RequestParam Long recordSn,
                                                           @RequestParam String businessUnit,
                                                           HttpServletRequest httpRequest) {
        
        logger.debug("Lock status check for: {}:{}:{}", moduleCode, recordSn, businessUnit);
        
        try {
            HttpSession session = httpRequest.getSession(false);
            String currentUser = session != null ? getUserFromSession(session) : "anonymous";
            
            LockResponseDTO response = lockManagementService.checkLockStatus(
                moduleCode, recordSn, businessUnit, currentUser);
            
            return new ResponseEntity<>(response, HttpStatus.OK);
            
        } catch (Exception e) {
            logger.error("Error checking lock status", e);
            LockResponseDTO errorResponse = LockResponseDTO.error("Internal server error: " + e.getMessage());
            return new ResponseEntity<>(errorResponse, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    
    /**
     * Force release a lock (admin function)
     */
    @RequestMapping(value = "/force-release", method = RequestMethod.POST)
    public ResponseEntity<LockResponseDTO> forceReleaseLock(@RequestParam String moduleCode,
                                                            @RequestParam Long recordSn,
                                                            @RequestParam String businessUnit,
                                                            @RequestParam(required = false) String reason,
                                                            HttpServletRequest httpRequest) {
        
        logger.warn("Force release request for: {}:{}:{} with reason: {}", moduleCode, recordSn, businessUnit, reason);
        
        try {
            HttpSession session = httpRequest.getSession(false);
            if (session == null) {
                LockResponseDTO response = LockResponseDTO.error("No active session found");
                return new ResponseEntity<>(response, HttpStatus.UNAUTHORIZED);
            }
            
            String adminUser = getUserFromSession(session);
            
            // TODO: Add proper admin authorization check
            if (!isAuthorizedForForceRelease(adminUser)) {
                LockResponseDTO response = LockResponseDTO.error("Insufficient privileges for force release");
                return new ResponseEntity<>(response, HttpStatus.FORBIDDEN);
            }
            
            LockResponseDTO response = lockManagementService.forceReleaseLock(
                moduleCode, recordSn, businessUnit, adminUser, reason);
            
            HttpStatus status = response.isSuccess() ? HttpStatus.OK : HttpStatus.BAD_REQUEST;
            return new ResponseEntity<>(response, status);
            
        } catch (Exception e) {
            logger.error("Error processing force release request", e);
            LockResponseDTO errorResponse = LockResponseDTO.error("Internal server error: " + e.getMessage());
            return new ResponseEntity<>(errorResponse, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    
    /**
     * Get all locks for current user session
     */
    @RequestMapping(value = "/my-locks", method = RequestMethod.GET)
    public ResponseEntity<Map<String, Object>> getMyLocks(@RequestParam String businessUnit,
                                                          HttpServletRequest httpRequest) {
        
        logger.debug("Get my locks request for business unit: {}", businessUnit);
        
        try {
            HttpSession session = httpRequest.getSession(false);
            if (session == null) {
                Map<String, Object> response = new HashMap<>();
                response.put("error", "No active session found");
                return new ResponseEntity<>(response, HttpStatus.UNAUTHORIZED);
            }
            
            String loginId = getUserFromSession(session);
            String sessionId = session.getId();
            
            List<GLockRecord> locks = lockManagementService.getUserSessionLocks(loginId, sessionId, businessUnit);
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("locks", locks);
            response.put("count", locks.size());
            response.put("user", loginId);
            response.put("sessionId", sessionId);
            
            return new ResponseEntity<>(response, HttpStatus.OK);
            
        } catch (Exception e) {
            logger.error("Error getting user locks", e);
            Map<String, Object> response = new HashMap<>();
            response.put("error", "Internal server error: " + e.getMessage());
            return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    
    /**
     * Release all locks for current user session
     */
    @RequestMapping(value = "/release-all", method = RequestMethod.POST)
    public ResponseEntity<Map<String, Object>> releaseAllLocks(@RequestParam String businessUnit,
                                                               @RequestParam(required = false) String reason,
                                                               HttpServletRequest httpRequest) {
        
        logger.info("Release all locks request for business unit: {} with reason: {}", businessUnit, reason);
        
        try {
            HttpSession session = httpRequest.getSession(false);
            if (session == null) {
                Map<String, Object> response = new HashMap<>();
                response.put("error", "No active session found");
                return new ResponseEntity<>(response, HttpStatus.UNAUTHORIZED);
            }
            
            String sessionId = session.getId();
            String releaseReason = reason != null ? reason : "User requested release all";
            
            int releasedCount = lockManagementService.releaseAllSessionLocks(sessionId, businessUnit, releaseReason);
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("releasedCount", releasedCount);
            response.put("reason", releaseReason);
            
            return new ResponseEntity<>(response, HttpStatus.OK);
            
        } catch (Exception e) {
            logger.error("Error releasing all locks", e);
            Map<String, Object> response = new HashMap<>();
            response.put("error", "Internal server error: " + e.getMessage());
            return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    
    /**
     * Get lock management system status
     */
    @RequestMapping(value = "/system-status", method = RequestMethod.GET)
    public ResponseEntity<Map<String, Object>> getSystemStatus() {
        
        logger.debug("System status request");
        
        try {
            Map<String, Object> status = new HashMap<>();
            status.put("lockManagementActive", true);
            status.put("redisStatus", redisNotificationService.getRedisStatus());
            status.put("redisConnected", redisNotificationService.isRedisAvailable());
            status.put("timestamp", System.currentTimeMillis());
            
            return new ResponseEntity<>(status, HttpStatus.OK);
            
        } catch (Exception e) {
            logger.error("Error getting system status", e);
            Map<String, Object> response = new HashMap<>();
            response.put("error", "Internal server error: " + e.getMessage());
            return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    
    /**
     * Handle lock conflicts - provides conflict resolution options
     */
    @RequestMapping(value = "/resolve-conflict", method = RequestMethod.POST)
    public ResponseEntity<Map<String, Object>> resolveConflict(@RequestParam String moduleCode,
                                                               @RequestParam Long recordSn,
                                                               @RequestParam String businessUnit,
                                                               @RequestParam String action, // "wait", "force", "cancel"
                                                               HttpServletRequest httpRequest) {
        
        logger.debug("Conflict resolution request for: {}:{}:{} with action: {}", moduleCode, recordSn, businessUnit, action);
        
        try {
            HttpSession session = httpRequest.getSession(false);
            if (session == null) {
                Map<String, Object> response = new HashMap<>();
                response.put("error", "No active session found");
                return new ResponseEntity<>(response, HttpStatus.UNAUTHORIZED);
            }
            
            String currentUser = getUserFromSession(session);
            Map<String, Object> response = new HashMap<>();
            
            switch (action.toLowerCase()) {
                case "wait":
                    // Return current lock status for polling
                    LockResponseDTO statusResponse = lockManagementService.checkLockStatus(
                        moduleCode, recordSn, businessUnit, currentUser);
                    response.put("action", "wait");
                    response.put("lockStatus", statusResponse);
                    response.put("recommendedRetrySeconds", 30);
                    break;
                    
                case "force":
                    // Attempt force acquisition if authorized
                    if (!isAuthorizedForForceRelease(currentUser)) {
                        response.put("error", "Insufficient privileges for force acquisition");
                        return new ResponseEntity<>(response, HttpStatus.FORBIDDEN);
                    }
                    
                    LockRequestDTO forceRequest = new LockRequestDTO(moduleCode, recordSn, businessUnit, currentUser);
                    enrichRequestWithSessionInfo(forceRequest, httpRequest);
                    forceRequest.setForceAcquire(true);
                    forceRequest.setReason("User requested force acquisition");
                    
                    LockResponseDTO forceResponse = lockManagementService.acquireLock(forceRequest);
                    response.put("action", "force");
                    response.put("result", forceResponse);
                    break;
                    
                case "cancel":
                    // User chose to cancel the operation
                    response.put("action", "cancel");
                    response.put("message", "User cancelled lock acquisition");
                    break;
                    
                default:
                    response.put("error", "Invalid action: " + action);
                    return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
            }
            
            return new ResponseEntity<>(response, HttpStatus.OK);
            
        } catch (Exception e) {
            logger.error("Error resolving lock conflict", e);
            Map<String, Object> response = new HashMap<>();
            response.put("error", "Internal server error: " + e.getMessage());
            return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    
    // Private helper methods
    
    private void enrichRequestWithSessionInfo(LockRequestDTO request, HttpServletRequest httpRequest) {
        HttpSession session = httpRequest.getSession(true);
        
        if (request.getLoginId() == null) {
            request.setLoginId(getUserFromSession(session));
        }
        
        request.setSessionId(session.getId());
        request.setClientInfo(getClientInfo(httpRequest));
        request.setUserAgent(httpRequest.getHeader("User-Agent"));
    }
    
    private String getUserFromSession(HttpSession session) {
        // TODO: Implement proper user extraction from session
        // This should integrate with existing TIP authentication system
        Object userObj = session.getAttribute("loginId");
        if (userObj != null) {
            return userObj.toString();
        }
        
        // Fallback - try common session attributes
        userObj = session.getAttribute("user");
        if (userObj != null) {
            return userObj.toString();
        }
        
        // Default fallback
        return "unknown_user";
    }
    
    private String getClientInfo(HttpServletRequest request) {
        String remoteAddr = request.getRemoteAddr();
        String remoteHost = request.getRemoteHost();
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
        if (!remoteAddr.equals(remoteHost)) {
            clientInfo.append(",Host:").append(remoteHost);
        }
        
        return clientInfo.toString();
    }
    
    private boolean isAuthorizedForForceRelease(String user) {
        // TODO: Implement proper role-based authorization
        // For now, allow force release for admin users or users with "admin" in their name
        return user != null && (
            user.toLowerCase().contains("admin") ||
            user.toLowerCase().equals("system") ||
            user.toLowerCase().startsWith("admin_")
        );
    }
}
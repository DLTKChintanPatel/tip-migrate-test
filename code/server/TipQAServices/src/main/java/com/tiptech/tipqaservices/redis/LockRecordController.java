package com.tiptech.tipqaservices.redis;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpSession;
import java.util.HashMap;
import java.util.Map;

/**
 * REST Controller for Record Lock Operations
 * 
 * Provides HTTP endpoints for:
 * - Acquiring and releasing record locks
 * - Checking lock status
 * - Managing lock lifecycle
 */
@RestController
@RequestMapping("/api/record-lock")
@CrossOrigin(origins = "*", maxAge = 3600)
public class LockRecordController {

    private static final Logger logger = LoggerFactory.getLogger(LockRecordController.class);

    @Autowired
    private WebSocketLockIntegrationService lockIntegrationService;

    /**
     * Acquire lock on a record
     */
    @PostMapping("/acquire")
    public ResponseEntity<Map<String, Object>> acquireLock(
            @RequestParam String recordId,
            @RequestParam String userId,
            HttpServletRequest request) {
        
        HttpSession session = request.getSession();
        String sessionId = session.getId();
        
        logger.info("Lock acquisition request for record {} by user {} from session {}", 
            recordId, userId, sessionId);

        WebSocketLockIntegrationService.LockResult result = 
            lockIntegrationService.handleRecordAccess(recordId, userId, sessionId);

        Map<String, Object> response = new HashMap<>();
        response.put("success", result.isSuccess());
        response.put("message", result.getMessage());
        response.put("recordId", recordId);
        response.put("userId", userId);
        response.put("sessionId", sessionId);
        response.put("serverInstance", lockIntegrationService.getServerInstanceId());

        if (result.getExistingLock() != null) {
            Map<String, Object> lockInfo = new HashMap<>();
            lockInfo.put("lockedBy", result.getExistingLock().getUserId());
            lockInfo.put("lockedAt", result.getExistingLock().getTimestamp().toString());
            lockInfo.put("serverInstance", result.getExistingLock().getServerInstance());
            response.put("existingLock", lockInfo);
        }

        return result.isSuccess() ? 
            ResponseEntity.ok(response) : 
            ResponseEntity.status(409).body(response); // 409 Conflict
    }

    /**
     * Release lock on a record
     */
    @PostMapping("/release")
    public ResponseEntity<Map<String, Object>> releaseLock(
            @RequestParam String recordId,
            @RequestParam String userId,
            @RequestParam(defaultValue = "false") boolean saveData,
            HttpServletRequest request) {
        
        HttpSession session = request.getSession();
        String sessionId = session.getId();
        
        logger.info("Lock release request for record {} by user {} from session {} (save: {})", 
            recordId, userId, sessionId, saveData);

        boolean released = lockIntegrationService.handleRecordRelease(recordId, userId, sessionId, saveData);

        Map<String, Object> response = new HashMap<>();
        response.put("success", released);
        response.put("message", released ? "Lock released successfully" : "Failed to release lock");
        response.put("recordId", recordId);
        response.put("userId", userId);
        response.put("sessionId", sessionId);
        response.put("saveData", saveData);

        return released ? 
            ResponseEntity.ok(response) : 
            ResponseEntity.badRequest().body(response);
    }

    /**
     * Check lock status for a record
     */
    @GetMapping("/status/{recordId}")
    public ResponseEntity<Map<String, Object>> getLockStatus(@PathVariable String recordId) {
        
        logger.debug("Lock status check for record {}", recordId);

        LockRecordRedisService.LockRecordData lockData = lockIntegrationService.getLockStatus(recordId);

        Map<String, Object> response = new HashMap<>();
        response.put("recordId", recordId);
        response.put("locked", lockData != null);

        if (lockData != null) {
            response.put("lockedBy", lockData.getUserId());
            response.put("lockedAt", lockData.getTimestamp().toString());
            response.put("serverInstance", lockData.getServerInstance());
            response.put("sessionId", lockData.getSessionId());
        }

        return ResponseEntity.ok(response);
    }

    /**
     * Extend lock TTL for a record
     */
    @PostMapping("/extend")
    public ResponseEntity<Map<String, Object>> extendLock(
            @RequestParam String recordId,
            @RequestParam String userId,
            @RequestParam(defaultValue = "1800") long additionalSeconds,
            HttpServletRequest request) {
        
        HttpSession session = request.getSession();
        String sessionId = session.getId();
        
        logger.info("Lock extension request for record {} by user {} from session {} (+{} seconds)", 
            recordId, userId, sessionId, additionalSeconds);

        // TODO: Implement lock extension in the service layer
        // For now, we'll just check if the lock exists and belongs to the user
        LockRecordRedisService.LockRecordData lockData = lockIntegrationService.getLockStatus(recordId);
        
        Map<String, Object> response = new HashMap<>();
        response.put("recordId", recordId);
        response.put("userId", userId);
        response.put("sessionId", sessionId);

        if (lockData == null) {
            response.put("success", false);
            response.put("message", "No lock found for record");
            return ResponseEntity.notFound().build();
        }

        if (!lockData.getUserId().equals(userId) || !lockData.getSessionId().equals(sessionId)) {
            response.put("success", false);
            response.put("message", "Lock not owned by requesting user/session");
            return ResponseEntity.status(403).body(response); // 403 Forbidden
        }

        // For now, just return success (actual extension would require service method)
        response.put("success", true);
        response.put("message", "Lock extension acknowledged");
        
        return ResponseEntity.ok(response);
    }

    /**
     * Force release a lock (admin operation)
     */
    @PostMapping("/force-release")
    public ResponseEntity<Map<String, Object>> forceReleaseLock(
            @RequestParam String recordId,
            @RequestParam String adminUserId,
            HttpServletRequest request) {
        
        HttpSession session = request.getSession();
        String sessionId = session.getId();
        
        logger.warn("Force lock release request for record {} by admin user {} from session {}", 
            recordId, adminUserId, sessionId);

        LockRecordRedisService.LockRecordData lockData = lockIntegrationService.getLockStatus(recordId);
        
        Map<String, Object> response = new HashMap<>();
        response.put("recordId", recordId);
        response.put("adminUserId", adminUserId);

        if (lockData == null) {
            response.put("success", false);
            response.put("message", "No lock found for record");
            return ResponseEntity.notFound().build();
        }

        // Force release by using the original lock owner's credentials
        boolean released = lockIntegrationService.handleRecordRelease(
            recordId, lockData.getUserId(), lockData.getSessionId(), false);

        response.put("success", released);
        response.put("message", released ? 
            "Lock forcibly released by admin" : 
            "Failed to force release lock");
        
        if (released) {
            response.put("originalOwner", lockData.getUserId());
            response.put("originalSession", lockData.getSessionId());
        }

        return released ? 
            ResponseEntity.ok(response) : 
            ResponseEntity.internalServerError().body(response);
    }

    /**
     * Get server instance information
     */
    @GetMapping("/server-info")
    public ResponseEntity<Map<String, Object>> getServerInfo(HttpServletRequest request) {
        Map<String, Object> response = new HashMap<>();
        response.put("serverInstance", lockIntegrationService.getServerInstanceId());
        response.put("sessionId", request.getSession().getId());
        
        return ResponseEntity.ok(response);
    }
}
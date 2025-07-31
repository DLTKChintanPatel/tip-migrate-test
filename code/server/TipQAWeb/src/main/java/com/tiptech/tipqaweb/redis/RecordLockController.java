package com.tiptech.tipqaweb.redis;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import java.util.HashMap;
import java.util.Map;

/**
 * Record Lock Controller for TIP QA System
 * 
 * Provides REST API endpoints for record lock management.
 * This controller integrates with the RecordLockService to handle
 * lock acquisition, release, and status checking operations.
 * 
 * Key Endpoints:
 * - POST /api/locks/acquire - Acquire a lock on a record
 * - POST /api/locks/release - Release a lock on a record
 * - GET /api/locks/check/{recordType}/{recordId} - Check lock status
 * - POST /api/locks/refresh - Refresh an existing lock
 */
@RestController
@RequestMapping("/api/locks")
@CrossOrigin(origins = "*")
public class RecordLockController {
    
    private static final Logger logger = LogManager.getLogger(RecordLockController.class);
    
    @Autowired
    private RecordLockService recordLockService;
    
    /**
     * Acquire a lock on a record
     */
    @PostMapping("/acquire")
    public ResponseEntity<Map<String, Object>> acquireLock(
            @RequestBody LockRequest request,
            HttpServletRequest httpRequest) {
        
        logger.debug("Lock acquisition request - Record: {}, User: {}", 
                    request.getRecordId(), request.getUserId());
        
        Map<String, Object> response = new HashMap<>();
        
        try {
            // Validate request
            if (request.getRecordId() == null || request.getRecordId().trim().isEmpty()) {
                response.put("success", false);
                response.put("message", "Record ID is required");
                return ResponseEntity.badRequest().body(response);
            }
            
            if (request.getUserId() == null || request.getUserId().trim().isEmpty()) {
                response.put("success", false);
                response.put("message", "User ID is required");
                return ResponseEntity.badRequest().body(response);
            }
            
            // Get session ID
            HttpSession session = httpRequest.getSession();
            String sessionId = session.getId();
            
            // Set defaults
            if (request.getRecordType() == null) {
                request.setRecordType("NC"); // Default to NonConformance
            }
            if (request.getPhase() == null) {
                request.setPhase("General");
            }
            if (request.getUserName() == null) {
                request.setUserName(request.getUserId());
            }
            
            // Attempt to acquire lock
            RecordLockService.LockResult result = recordLockService.acquireLock(
                request.getRecordId(),
                request.getRecordType(),
                request.getUserId(),
                request.getUserName(),
                sessionId,
                request.getPhase()
            );
            
            response.put("success", result.isSuccess());
            response.put("message", result.getMessage());
            response.put("conflict", result.isConflict());
            
            if (result.getLockInfo() != null) {
                response.put("lockInfo", createLockInfoResponse(result.getLockInfo()));
            }
            
            if (result.isSuccess()) {
                logger.info("Lock acquired successfully - Record: {}, User: {}", 
                           request.getRecordId(), request.getUserName());
                return ResponseEntity.ok(response);
            } else if (result.isConflict()) {
                logger.warn("Lock conflict - Record: {}, Requested by: {}, Locked by: {}", 
                           request.getRecordId(), request.getUserName(), 
                           result.getLockInfo().getUserName());
                return ResponseEntity.status(HttpStatus.CONFLICT).body(response);
            } else {
                logger.error("Lock acquisition failed - Record: {}, Error: {}", 
                            request.getRecordId(), result.getMessage());
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
            }
            
        } catch (Exception e) {
            logger.error("Unexpected error during lock acquisition: {}", e.getMessage(), e);
            response.put("success", false);
            response.put("message", "Internal server error: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
        }
    }
    
    /**
     * Release a lock on a record
     */
    @PostMapping("/release")
    public ResponseEntity<Map<String, Object>> releaseLock(
            @RequestBody LockRequest request,
            HttpServletRequest httpRequest) {
        
        logger.debug("Lock release request - Record: {}, User: {}", 
                    request.getRecordId(), request.getUserId());
        
        Map<String, Object> response = new HashMap<>();
        
        try {
            // Validate request
            if (request.getRecordId() == null || request.getRecordId().trim().isEmpty()) {
                response.put("success", false);
                response.put("message", "Record ID is required");
                return ResponseEntity.badRequest().body(response);
            }
            
            if (request.getUserId() == null || request.getUserId().trim().isEmpty()) {
                response.put("success", false);
                response.put("message", "User ID is required");
                return ResponseEntity.badRequest().body(response);
            }
            
            // Get session ID
            HttpSession session = httpRequest.getSession();
            String sessionId = session.getId();
            
            // Set default record type
            if (request.getRecordType() == null) {
                request.setRecordType("NC");
            }
            
            // Attempt to release lock
            RecordLockService.LockResult result = recordLockService.releaseLock(
                request.getRecordId(),
                request.getRecordType(),
                request.getUserId(),
                sessionId
            );
            
            response.put("success", result.isSuccess());
            response.put("message", result.getMessage());
            
            if (result.getLockInfo() != null) {
                response.put("lockInfo", createLockInfoResponse(result.getLockInfo()));
            }
            
            if (result.isSuccess()) {
                logger.info("Lock released successfully - Record: {}, User: {}", 
                           request.getRecordId(), request.getUserId());
                return ResponseEntity.ok(response);
            } else {
                logger.error("Lock release failed - Record: {}, Error: {}", 
                            request.getRecordId(), result.getMessage());
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
            }
            
        } catch (Exception e) {
            logger.error("Unexpected error during lock release: {}", e.getMessage(), e);
            response.put("success", false);
            response.put("message", "Internal server error: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
        }
    }
    
    /**
     * Check lock status on a record
     */
    @GetMapping("/check/{recordType}/{recordId}")
    public ResponseEntity<Map<String, Object>> checkLock(
            @PathVariable String recordType,
            @PathVariable String recordId) {
        
        logger.debug("Lock status check - Record: {}, Type: {}", recordId, recordType);
        
        Map<String, Object> response = new HashMap<>();
        
        try {
            RecordLockService.LockInfo lockInfo = recordLockService.checkLock(recordId, recordType);
            
            response.put("success", true);
            response.put("locked", lockInfo != null);
            
            if (lockInfo != null) {
                response.put("lockInfo", createLockInfoResponse(lockInfo));
            }
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            logger.error("Error checking lock status: {}", e.getMessage(), e);
            response.put("success", false);
            response.put("message", "Internal server error: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
        }
    }
    
    /**
     * Refresh an existing lock
     */
    @PostMapping("/refresh")
    public ResponseEntity<Map<String, Object>> refreshLock(
            @RequestBody LockRequest request,
            HttpServletRequest httpRequest) {
        
        logger.debug("Lock refresh request - Record: {}, User: {}", 
                    request.getRecordId(), request.getUserId());
        
        Map<String, Object> response = new HashMap<>();
        
        try {
            // Get session ID
            HttpSession session = httpRequest.getSession();
            String sessionId = session.getId();
            
            // Set defaults
            if (request.getRecordType() == null) {
                request.setRecordType("NC");
            }
            
            // Try to acquire lock (this will refresh if already owned)
            RecordLockService.LockResult result = recordLockService.acquireLock(
                request.getRecordId(),
                request.getRecordType(),
                request.getUserId(),
                request.getUserName(),
                sessionId,
                request.getPhase()
            );
            
            response.put("success", result.isSuccess());
            response.put("message", result.getMessage());
            
            if (result.getLockInfo() != null) {
                response.put("lockInfo", createLockInfoResponse(result.getLockInfo()));
            }
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            logger.error("Error refreshing lock: {}", e.getMessage(), e);
            response.put("success", false);
            response.put("message", "Internal server error: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
        }
    }
    
    /**
     * Create a lock info response object (excluding sensitive information)
     */
    private Map<String, Object> createLockInfoResponse(RecordLockService.LockInfo lockInfo) {
        Map<String, Object> lockInfoMap = new HashMap<>();
        lockInfoMap.put("recordId", lockInfo.getRecordId());
        lockInfoMap.put("recordType", lockInfo.getRecordType());
        lockInfoMap.put("userId", lockInfo.getUserId());
        lockInfoMap.put("userName", lockInfo.getUserName());
        lockInfoMap.put("lockTime", lockInfo.getLockTime());
        lockInfoMap.put("lastActivity", lockInfo.getLastActivity());
        lockInfoMap.put("phase", lockInfo.getPhase());
        return lockInfoMap;
    }
    
    /**
     * Lock Request DTO
     */
    public static class LockRequest {
        private String recordId;
        private String recordType;
        private String userId;
        private String userName;
        private String phase;
        
        // Constructors
        public LockRequest() {}
        
        // Getters and setters
        public String getRecordId() { return recordId; }
        public void setRecordId(String recordId) { this.recordId = recordId; }
        
        public String getRecordType() { return recordType; }
        public void setRecordType(String recordType) { this.recordType = recordType; }
        
        public String getUserId() { return userId; }
        public void setUserId(String userId) { this.userId = userId; }
        
        public String getUserName() { return userName; }
        public void setUserName(String userName) { this.userName = userName; }
        
        public String getPhase() { return phase; }
        public void setPhase(String phase) { this.phase = phase; }
    }
}
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaweb.service.DistributedLockService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.messaging.simp.SimpMessageHeaderAccessor;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.messaging.simp.annotation.SubscribeMapping;
import org.springframework.stereotype.Controller;

import java.security.Principal;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.HashMap;
import java.util.Map;

/**
 * WebSocket controller for handling distributed record lock operations
 * Manages lock acquisition, release, and status notifications across multiple WebSocket servers
 */
@Controller
public class WebSocketLockController {

    private static final Logger logger = LoggerFactory.getLogger(WebSocketLockController.class);

    @Autowired
    private DistributedLockService distributedLockService;

    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    /**
     * Handle lock acquisition requests from WebSocket clients
     * @param lockRequest The lock request containing recordId and other details
     * @param headerAccessor WebSocket session information
     * @param principal User principal (if available)
     * @return Lock acquisition result
     */
    @MessageMapping("/lock/acquire")
    @SendTo("/topics/lock-responses")
    public Map<String, Object> acquireLock(@Payload Map<String, Object> lockRequest,
                                          SimpMessageHeaderAccessor headerAccessor,
                                          Principal principal) {
        
        String sessionId = headerAccessor.getSessionId();
        String recordId = (String) lockRequest.get("recordId");
        String userId = getUserId(lockRequest, principal);
        
        logger.info("Lock acquisition request for record {} by user {} (session: {})", 
                   recordId, userId, sessionId);
        
        try {
            DistributedLockService.LockResult result = distributedLockService.acquireLock(recordId, userId, sessionId);
            
            Map<String, Object> response = createLockResponse("ACQUIRE", result, recordId, userId, sessionId);
            
            // Send targeted response to the requesting user
            messagingTemplate.convertAndSendToUser(sessionId, "/queue/lock-response", response);
            
            // If lock was acquired, notify all users interested in this record
            if (result.isSuccess()) {
                notifyRecordLockChange(recordId, "LOCKED", result.getLock(), userId);
            }
            
            return response;
            
        } catch (Exception e) {
            logger.error("Error processing lock acquisition request", e);
            return createErrorResponse("ACQUIRE", recordId, userId, sessionId, e.getMessage());
        }
    }

    /**
     * Handle lock release requests from WebSocket clients
     */
    @MessageMapping("/lock/release")
    @SendTo("/topics/lock-responses")
    public Map<String, Object> releaseLock(@Payload Map<String, Object> lockRequest,
                                          SimpMessageHeaderAccessor headerAccessor,
                                          Principal principal) {
        
        String sessionId = headerAccessor.getSessionId();
        String recordId = (String) lockRequest.get("recordId");
        String userId = getUserId(lockRequest, principal);
        
        logger.info("Lock release request for record {} by user {} (session: {})", 
                   recordId, userId, sessionId);
        
        try {
            DistributedLockService.LockResult result = distributedLockService.releaseLock(recordId, userId, sessionId);
            
            Map<String, Object> response = createLockResponse("RELEASE", result, recordId, userId, sessionId);
            
            // Send targeted response to the requesting user
            messagingTemplate.convertAndSendToUser(sessionId, "/queue/lock-response", response);
            
            // If lock was released, notify all users interested in this record
            if (result.isSuccess()) {
                notifyRecordLockChange(recordId, "UNLOCKED", result.getLock(), userId);
            }
            
            return response;
            
        } catch (Exception e) {
            logger.error("Error processing lock release request", e);
            return createErrorResponse("RELEASE", recordId, userId, sessionId, e.getMessage());
        }
    }

    /**
     * Handle lock status check requests
     */
    @MessageMapping("/lock/check")
    public void checkLock(@Payload Map<String, Object> lockRequest,
                         SimpMessageHeaderAccessor headerAccessor,
                         Principal principal) {
        
        String sessionId = headerAccessor.getSessionId();
        String recordId = (String) lockRequest.get("recordId");
        String userId = getUserId(lockRequest, principal);
        
        logger.debug("Lock check request for record {} by user {} (session: {})", 
                    recordId, userId, sessionId);
        
        try {
            DistributedLockService.LockResult result = distributedLockService.checkLock(recordId);
            
            Map<String, Object> response = createLockResponse("CHECK", result, recordId, userId, sessionId);
            
            // Send response directly to the requesting user
            messagingTemplate.convertAndSendToUser(sessionId, "/queue/lock-response", response);
            
        } catch (Exception e) {
            logger.error("Error processing lock check request", e);
            Map<String, Object> errorResponse = createErrorResponse("CHECK", recordId, userId, sessionId, e.getMessage());
            messagingTemplate.convertAndSendToUser(sessionId, "/queue/lock-response", errorResponse);
        }
    }

    /**
     * Handle lock extension requests (heartbeat)
     */
    @MessageMapping("/lock/extend")
    public void extendLock(@Payload Map<String, Object> lockRequest,
                          SimpMessageHeaderAccessor headerAccessor,
                          Principal principal) {
        
        String sessionId = headerAccessor.getSessionId();
        String recordId = (String) lockRequest.get("recordId");
        String userId = getUserId(lockRequest, principal);
        
        logger.debug("Lock extension request for record {} by user {} (session: {})", 
                    recordId, userId, sessionId);
        
        try {
            DistributedLockService.LockResult result = distributedLockService.extendLock(recordId, userId, sessionId);
            
            Map<String, Object> response = createLockResponse("EXTEND", result, recordId, userId, sessionId);
            
            // Send response directly to the requesting user
            messagingTemplate.convertAndSendToUser(sessionId, "/queue/lock-response", response);
            
        } catch (Exception e) {
            logger.error("Error processing lock extension request", e);
            Map<String, Object> errorResponse = createErrorResponse("EXTEND", recordId, userId, sessionId, e.getMessage());
            messagingTemplate.convertAndSendToUser(sessionId, "/queue/lock-response", errorResponse);
        }
    }

    /**
     * Handle subscription to record-specific lock notifications
     */
    @SubscribeMapping("/topics/record-lock-{recordId}")
    public Map<String, Object> subscribeToRecordLock(@DestinationVariable String recordId,
                                                     SimpMessageHeaderAccessor headerAccessor,
                                                     Principal principal) {
        
        String sessionId = headerAccessor.getSessionId();
        String userId = getUserId(null, principal);
        
        logger.debug("User {} (session: {}) subscribed to lock notifications for record {}", 
                    userId, sessionId, recordId);
        
        // Send current lock status for the record
        try {
            DistributedLockService.LockResult currentStatus = distributedLockService.checkLock(recordId);
            
            Map<String, Object> statusUpdate = new HashMap<>();
            statusUpdate.put("type", "LOCK_STATUS_SUBSCRIPTION");
            statusUpdate.put("recordId", recordId);
            statusUpdate.put("isLocked", currentStatus.isSuccess());
            statusUpdate.put("timestamp", LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
            
            if (currentStatus.isSuccess() && currentStatus.getLock() != null) {
                statusUpdate.put("lockedBy", currentStatus.getLock().getUserId());
                statusUpdate.put("lockTime", currentStatus.getLock().getLockTime().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
                statusUpdate.put("expirationTime", currentStatus.getLock().getExpirationTime().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
            }
            
            return statusUpdate;
            
        } catch (Exception e) {
            logger.error("Error getting initial lock status for record {}", recordId, e);
            
            Map<String, Object> errorStatus = new HashMap<>();
            errorStatus.put("type", "LOCK_STATUS_ERROR");
            errorStatus.put("recordId", recordId);
            errorStatus.put("error", e.getMessage());
            errorStatus.put("timestamp", LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
            
            return errorStatus;
        }
    }

    /**
     * Create standardized lock response
     */
    private Map<String, Object> createLockResponse(String operation, 
                                                  DistributedLockService.LockResult result,
                                                  String recordId, 
                                                  String userId, 
                                                  String sessionId) {
        Map<String, Object> response = new HashMap<>();
        response.put("operation", operation);
        response.put("success", result.isSuccess());
        response.put("message", result.getMessage());
        response.put("recordId", recordId);
        response.put("userId", userId);
        response.put("sessionId", sessionId);
        response.put("timestamp", LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
        
        if (result.getLock() != null) {
            Map<String, Object> lockInfo = new HashMap<>();
            lockInfo.put("recordId", result.getLock().getRecordId());
            lockInfo.put("userId", result.getLock().getUserId());
            lockInfo.put("serverId", result.getLock().getServerId());
            lockInfo.put("lockTime", result.getLock().getLockTime().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
            lockInfo.put("expirationTime", result.getLock().getExpirationTime().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
            response.put("lockInfo", lockInfo);
        }
        
        return response;
    }

    /**
     * Create error response
     */
    private Map<String, Object> createErrorResponse(String operation, 
                                                   String recordId, 
                                                   String userId, 
                                                   String sessionId, 
                                                   String errorMessage) {
        Map<String, Object> response = new HashMap<>();
        response.put("operation", operation);
        response.put("success", false);
        response.put("message", errorMessage);
        response.put("recordId", recordId);
        response.put("userId", userId);
        response.put("sessionId", sessionId);
        response.put("timestamp", LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
        
        return response;
    }

    /**
     * Notify all subscribers about record lock changes
     */
    private void notifyRecordLockChange(String recordId, 
                                       String lockStatus, 
                                       DistributedLockService.RecordLock lock, 
                                       String actionUserId) {
        try {
            Map<String, Object> notification = new HashMap<>();
            notification.put("type", "RECORD_LOCK_CHANGE");
            notification.put("recordId", recordId);
            notification.put("lockStatus", lockStatus);
            notification.put("actionUserId", actionUserId);
            notification.put("timestamp", LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
            
            if (lock != null) {
                notification.put("lockedBy", lock.getUserId());
                notification.put("serverId", lock.getServerId());
                notification.put("lockTime", lock.getLockTime().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
                notification.put("expirationTime", lock.getExpirationTime().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
            }
            
            // Send to record-specific topic
            messagingTemplate.convertAndSend("/topics/record-lock-" + recordId, notification);
            
            // Also send to general lock notifications topic
            messagingTemplate.convertAndSend("/topics/lock-notifications", notification);
            
        } catch (Exception e) {
            logger.error("Error sending lock change notification for record {}", recordId, e);
        }
    }

    /**
     * Extract user ID from request or principal
     */
    private String getUserId(Map<String, Object> request, Principal principal) {
        if (request != null && request.containsKey("userId")) {
            return (String) request.get("userId");
        }
        
        if (principal != null) {
            return principal.getName();
        }
        
        return "anonymous";
    }
}
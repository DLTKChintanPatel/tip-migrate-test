// LINT_TAG 935A2230339EE16581DE79E8B68D8D8E35701EC9151248329A6D0E99F08B0643
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaweb.service.WebSocketLockSyncService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessageHeaderAccessor;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;

import java.security.Principal;
import java.util.Map;

@Controller
public class WebSocketLockController {
    
    private static final Logger logger = LogManager.getLogger(WebSocketLockController.class);
    
    @Autowired
    private WebSocketLockSyncService lockSyncService;
    
    @Autowired
    private SimpMessagingTemplate messagingTemplate;
    
    @MessageMapping("/lock/acquire")
    public void acquireLock(@Payload LockRequest request, SimpMessageHeaderAccessor headerAccessor, Principal principal) {
        try {
            String sessionId = headerAccessor.getSessionId();
            String userId = extractUserId(principal, headerAccessor);
            
            if (userId == null) {
                sendErrorResponse(sessionId, "User not authenticated");
                return;
            }
            
            boolean success = lockSyncService.acquireLock(
                request.getRecordId(),
                request.getModuleCode(),
                userId,
                sessionId,
                request.getBusinessUnit()
            );
            
            LockResponse response = new LockResponse();
            response.setSuccess(success);
            response.setAction("ACQUIRE");
            response.setRecordId(request.getRecordId());
            response.setModuleCode(request.getModuleCode());
            response.setBusinessUnit(request.getBusinessUnit());
            
            if (success) {
                response.setMessage("Lock acquired successfully");
                response.setUserId(userId);
                response.setSessionId(sessionId);
            } else {
                response.setMessage("Failed to acquire lock - record may be locked by another user");
            }
            
            messagingTemplate.convertAndSendToUser(sessionId, "/queues/lock-response", response);
            
        } catch (Exception e) {
            logger.error("Error acquiring lock", e);
            sendErrorResponse(headerAccessor.getSessionId(), "Internal error acquiring lock");
        }
    }
    
    @MessageMapping("/lock/release")
    public void releaseLock(@Payload LockRequest request, SimpMessageHeaderAccessor headerAccessor, Principal principal) {
        try {
            String sessionId = headerAccessor.getSessionId();
            String userId = extractUserId(principal, headerAccessor);
            
            if (userId == null) {
                sendErrorResponse(sessionId, "User not authenticated");
                return;
            }
            
            boolean success = lockSyncService.releaseLock(
                request.getRecordId(),
                request.getModuleCode(),
                userId,
                sessionId,
                request.getBusinessUnit()
            );
            
            LockResponse response = new LockResponse();
            response.setSuccess(success);
            response.setAction("RELEASE");
            response.setRecordId(request.getRecordId());
            response.setModuleCode(request.getModuleCode());
            response.setBusinessUnit(request.getBusinessUnit());
            response.setUserId(userId);
            response.setSessionId(sessionId);
            
            if (success) {
                response.setMessage("Lock released successfully");
            } else {
                response.setMessage("Failed to release lock");
            }
            
            messagingTemplate.convertAndSendToUser(sessionId, "/queues/lock-response", response);
            
        } catch (Exception e) {
            logger.error("Error releasing lock", e);
            sendErrorResponse(headerAccessor.getSessionId(), "Internal error releasing lock");
        }
    }
    
    @MessageMapping("/lock/status")
    public void getLockStatus(@Payload LockRequest request, SimpMessageHeaderAccessor headerAccessor, Principal principal) {
        try {
            String sessionId = headerAccessor.getSessionId();
            
            WebSocketLockSyncService.LockStatus status = lockSyncService.getLockStatus(
                request.getRecordId(),
                request.getModuleCode(),
                request.getBusinessUnit()
            );
            
            LockStatusResponse response = new LockStatusResponse();
            response.setRecordId(request.getRecordId());
            response.setModuleCode(request.getModuleCode());
            response.setBusinessUnit(request.getBusinessUnit());
            response.setLocked(status.isLocked());
            response.setLockedBy(status.getUserId());
            response.setLockedAt(status.getAcquiredAt());
            response.setSessionId(status.getSessionId());
            
            messagingTemplate.convertAndSendToUser(sessionId, "/queues/lock-status", response);
            
        } catch (Exception e) {
            logger.error("Error getting lock status", e);
            sendErrorResponse(headerAccessor.getSessionId(), "Internal error getting lock status");
        }
    }
    
    @MessageMapping("/lock/refresh")
    public void refreshRecord(@Payload RefreshRequest request, SimpMessageHeaderAccessor headerAccessor, Principal principal) {
        try {
            String sessionId = headerAccessor.getSessionId();
            String userId = extractUserId(principal, headerAccessor);
            
            RefreshResponse response = new RefreshResponse();
            response.setRecordId(request.getRecordId());
            response.setModuleCode(request.getModuleCode());
            response.setBusinessUnit(request.getBusinessUnit());
            response.setSuccess(true);
            response.setMessage("Please refresh your screen to see the latest changes");
            response.setRequiresRefresh(true);
            
            messagingTemplate.convertAndSendToUser(sessionId, "/queues/refresh-notification", response);
            
            logger.info("Refresh notification sent for record: {} to user: {}", 
                request.getRecordId(), userId);
            
        } catch (Exception e) {
            logger.error("Error sending refresh notification", e);
            sendErrorResponse(headerAccessor.getSessionId(), "Internal error sending refresh notification");
        }
    }
    
    private String extractUserId(Principal principal, SimpMessageHeaderAccessor headerAccessor) {
        if (principal != null) {
            return principal.getName();
        }
        
        Map<String, Object> sessionAttributes = headerAccessor.getSessionAttributes();
        if (sessionAttributes != null) {
            Object userId = sessionAttributes.get("userId");
            if (userId != null) {
                return userId.toString();
            }
        }
        
        return null;
    }
    
    private void sendErrorResponse(String sessionId, String message) {
        if (sessionId != null) {
            ErrorResponse error = new ErrorResponse(message, EnumTypes.MESSAGE_TYPE.ERROR);
            messagingTemplate.convertAndSendToUser(sessionId, "/queues/error", error);
        }
    }
    
    public static class LockRequest {
        private String recordId;
        private String moduleCode;
        private String businessUnit;
        
        public String getRecordId() { return recordId; }
        public void setRecordId(String recordId) { this.recordId = recordId; }
        
        public String getModuleCode() { return moduleCode; }
        public void setModuleCode(String moduleCode) { this.moduleCode = moduleCode; }
        
        public String getBusinessUnit() { return businessUnit; }
        public void setBusinessUnit(String businessUnit) { this.businessUnit = businessUnit; }
    }
    
    public static class LockResponse {
        private boolean success;
        private String action;
        private String recordId;
        private String moduleCode;
        private String businessUnit;
        private String userId;
        private String sessionId;
        private String message;
        
        public boolean isSuccess() { return success; }
        public void setSuccess(boolean success) { this.success = success; }
        
        public String getAction() { return action; }
        public void setAction(String action) { this.action = action; }
        
        public String getRecordId() { return recordId; }
        public void setRecordId(String recordId) { this.recordId = recordId; }
        
        public String getModuleCode() { return moduleCode; }
        public void setModuleCode(String moduleCode) { this.moduleCode = moduleCode; }
        
        public String getBusinessUnit() { return businessUnit; }
        public void setBusinessUnit(String businessUnit) { this.businessUnit = businessUnit; }
        
        public String getUserId() { return userId; }
        public void setUserId(String userId) { this.userId = userId; }
        
        public String getSessionId() { return sessionId; }
        public void setSessionId(String sessionId) { this.sessionId = sessionId; }
        
        public String getMessage() { return message; }
        public void setMessage(String message) { this.message = message; }
    }
    
    public static class LockStatusResponse {
        private String recordId;
        private String moduleCode;
        private String businessUnit;
        private boolean locked;
        private String lockedBy;
        private String sessionId;
        private Long lockedAt;
        
        public String getRecordId() { return recordId; }
        public void setRecordId(String recordId) { this.recordId = recordId; }
        
        public String getModuleCode() { return moduleCode; }
        public void setModuleCode(String moduleCode) { this.moduleCode = moduleCode; }
        
        public String getBusinessUnit() { return businessUnit; }
        public void setBusinessUnit(String businessUnit) { this.businessUnit = businessUnit; }
        
        public boolean isLocked() { return locked; }
        public void setLocked(boolean locked) { this.locked = locked; }
        
        public String getLockedBy() { return lockedBy; }
        public void setLockedBy(String lockedBy) { this.lockedBy = lockedBy; }
        
        public String getSessionId() { return sessionId; }
        public void setSessionId(String sessionId) { this.sessionId = sessionId; }
        
        public Long getLockedAt() { return lockedAt; }
        public void setLockedAt(Long lockedAt) { this.lockedAt = lockedAt; }
    }
    
    public static class RefreshRequest {
        private String recordId;
        private String moduleCode;
        private String businessUnit;
        
        public String getRecordId() { return recordId; }
        public void setRecordId(String recordId) { this.recordId = recordId; }
        
        public String getModuleCode() { return moduleCode; }
        public void setModuleCode(String moduleCode) { this.moduleCode = moduleCode; }
        
        public String getBusinessUnit() { return businessUnit; }
        public void setBusinessUnit(String businessUnit) { this.businessUnit = businessUnit; }
    }
    
    public static class RefreshResponse {
        private String recordId;
        private String moduleCode;
        private String businessUnit;
        private boolean success;
        private String message;
        private boolean requiresRefresh;
        
        public String getRecordId() { return recordId; }
        public void setRecordId(String recordId) { this.recordId = recordId; }
        
        public String getModuleCode() { return moduleCode; }
        public void setModuleCode(String moduleCode) { this.moduleCode = moduleCode; }
        
        public String getBusinessUnit() { return businessUnit; }
        public void setBusinessUnit(String businessUnit) { this.businessUnit = businessUnit; }
        
        public boolean isSuccess() { return success; }
        public void setSuccess(boolean success) { this.success = success; }
        
        public String getMessage() { return message; }
        public void setMessage(String message) { this.message = message; }
        
        public boolean isRequiresRefresh() { return requiresRefresh; }
        public void setRequiresRefresh(boolean requiresRefresh) { this.requiresRefresh = requiresRefresh; }
    }
    
    public static class ErrorResponse {
        private String message;
        private EnumTypes.MESSAGE_TYPE messageType;
        
        public ErrorResponse(String message, EnumTypes.MESSAGE_TYPE messageType) {
            this.message = message;
            this.messageType = messageType;
        }
        
        public String getMessage() { return message; }
        public EnumTypes.MESSAGE_TYPE getMessageType() { return messageType; }
    }
}
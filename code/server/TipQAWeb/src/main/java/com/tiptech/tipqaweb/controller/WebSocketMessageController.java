// LINT_TAG WEBSOCKET_MESSAGE_CONTROLLER_FOR_STOMP_COMPATIBILITY
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaweb.service.EnhancedPushNotificationService;
import com.tiptech.tipqaweb.service.WebSocketSessionRegistry;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.messaging.simp.SimpMessageHeaderAccessor;
import org.springframework.messaging.simp.annotation.SendToUser;
import org.springframework.stereotype.Controller;

import java.util.Map;

@Controller
public class WebSocketMessageController {

    private static final Logger logger = LoggerFactory.getLogger(WebSocketMessageController.class);

    private final EnhancedPushNotificationService notificationService;
    private final WebSocketSessionRegistry sessionRegistry;

    @Autowired
    public WebSocketMessageController(
            EnhancedPushNotificationService notificationService,
            WebSocketSessionRegistry sessionRegistry) {
        this.notificationService = notificationService;
        this.sessionRegistry = sessionRegistry;
    }

    @MessageMapping("/heartbeat")
    @SendToUser("/queue/heartbeat")
    public HeartbeatResponse handleHeartbeat(
            @Payload HeartbeatMessage message,
            SimpMessageHeaderAccessor headerAccessor) {
        
        try {
            String sessionId = headerAccessor.getSessionId();
            Object usernameObj = headerAccessor.getSessionAttributes().get("USERNAME");
            String username = usernameObj != null ? usernameObj.toString() : "anonymous";
            
            // Update session heartbeat
            sessionRegistry.updateSessionHeartbeat(sessionId);
            
            logger.debug("Received heartbeat from session {} ({})", sessionId, username);
            
            return new HeartbeatResponse(sessionId, System.currentTimeMillis(), "OK");
            
        } catch (Exception e) {
            logger.error("Error handling heartbeat: {}", e.getMessage(), e);
            return new HeartbeatResponse("unknown", System.currentTimeMillis(), "ERROR");
        }
    }

    @MessageMapping("/record/lock")
    public void handleRecordLockRequest(
            @Payload RecordLockRequest request,
            SimpMessageHeaderAccessor headerAccessor) {
        
        try {
            String sessionId = headerAccessor.getSessionId();
            Object userIdObj = headerAccessor.getSessionAttributes().get("USER_ID");
            String userId = userIdObj != null ? userIdObj.toString() : "anonymous";
            
            // Publish lock event via Redis to all nodes
            notificationService.publishLockEvent(
                request.getRecordId(),
                request.getRecordType(),
                request.getAction(),
                userId,
                sessionId
            );
            
            logger.info("Processed lock request: {} {} {} from user {} in session {}", 
                request.getAction(), request.getRecordType(), request.getRecordId(), userId, sessionId);
                
        } catch (Exception e) {
            logger.error("Error handling record lock request: {}", e.getMessage(), e);
        }
    }

    @MessageMapping("/record/refresh")
    public void handleRecordRefreshRequest(
            @Payload RecordRefreshRequest request,
            SimpMessageHeaderAccessor headerAccessor) {
        
        try {
            String sessionId = headerAccessor.getSessionId();
            Object userIdObj = headerAccessor.getSessionAttributes().get("USER_ID");
            String userId = userIdObj != null ? userIdObj.toString() : "anonymous";
            
            // Publish refresh notification
            notificationService.publishRefreshNotification(
                request.getRecordId(),
                request.getRecordType(),
                userId,
                sessionId
            );
            
            logger.info("Processed refresh request for {} {} from user {} in session {}", 
                request.getRecordType(), request.getRecordId(), userId, sessionId);
                
        } catch (Exception e) {
            logger.error("Error handling record refresh request: {}", e.getMessage(), e);
        }
    }

    @MessageMapping("/broadcast")
    @SendTo("/topics/broadcast")
    public BroadcastMessage handleBroadcastMessage(
            @Payload BroadcastMessage message,
            SimpMessageHeaderAccessor headerAccessor) {
        
        try {
            String sessionId = headerAccessor.getSessionId();
            Object usernameObj = headerAccessor.getSessionAttributes().get("USERNAME");
            String username = usernameObj != null ? usernameObj.toString() : "anonymous";
            
            message.setSenderSession(sessionId);
            message.setSenderUsername(username);
            message.setTimestamp(System.currentTimeMillis());
            
            logger.debug("Broadcasting message from {} ({}): {}", username, sessionId, message.getContent());
            
            return message;
            
        } catch (Exception e) {
            logger.error("Error handling broadcast message: {}", e.getMessage(), e);
            return null;
        }
    }

    @MessageMapping("/session/status")
    @SendToUser("/queue/session/status")
    public SessionStatusResponse handleSessionStatusRequest(
            SimpMessageHeaderAccessor headerAccessor) {
        
        try {
            String sessionId = headerAccessor.getSessionId();
            Object userIdObj = headerAccessor.getSessionAttributes().get("USER_ID");
            Object usernameObj = headerAccessor.getSessionAttributes().get("USERNAME");
            
            String userId = userIdObj != null ? userIdObj.toString() : "anonymous";
            String username = usernameObj != null ? usernameObj.toString() : "anonymous";
            
            boolean isActive = sessionRegistry.isSessionActive(sessionId);
            int globalSessionCount = sessionRegistry.getGlobalSessionCount();
            
            return new SessionStatusResponse(sessionId, userId, username, isActive, globalSessionCount);
            
        } catch (Exception e) {
            logger.error("Error handling session status request: {}", e.getMessage(), e);
            return null;
        }
    }

    // Message classes
    public static class HeartbeatMessage {
        private String clientId;
        private long timestamp;

        public HeartbeatMessage() {}

        public String getClientId() { return clientId; }
        public void setClientId(String clientId) { this.clientId = clientId; }
        
        public long getTimestamp() { return timestamp; }
        public void setTimestamp(long timestamp) { this.timestamp = timestamp; }
    }

    public static class HeartbeatResponse {
        private String sessionId;
        private long serverTimestamp;
        private String status;

        public HeartbeatResponse() {}

        public HeartbeatResponse(String sessionId, long serverTimestamp, String status) {
            this.sessionId = sessionId;
            this.serverTimestamp = serverTimestamp;
            this.status = status;
        }

        public String getSessionId() { return sessionId; }
        public void setSessionId(String sessionId) { this.sessionId = sessionId; }
        
        public long getServerTimestamp() { return serverTimestamp; }
        public void setServerTimestamp(long serverTimestamp) { this.serverTimestamp = serverTimestamp; }
        
        public String getStatus() { return status; }
        public void setStatus(String status) { this.status = status; }
    }

    public static class RecordLockRequest {
        private String recordId;
        private String recordType;
        private String action; // LOCK, UNLOCK, REFRESH
        private Map<String, Object> metadata;

        public RecordLockRequest() {}

        public String getRecordId() { return recordId; }
        public void setRecordId(String recordId) { this.recordId = recordId; }
        
        public String getRecordType() { return recordType; }
        public void setRecordType(String recordType) { this.recordType = recordType; }
        
        public String getAction() { return action; }
        public void setAction(String action) { this.action = action; }
        
        public Map<String, Object> getMetadata() { return metadata; }
        public void setMetadata(Map<String, Object> metadata) { this.metadata = metadata; }
    }

    public static class RecordRefreshRequest {
        private String recordId;
        private String recordType;

        public RecordRefreshRequest() {}

        public String getRecordId() { return recordId; }
        public void setRecordId(String recordId) { this.recordId = recordId; }
        
        public String getRecordType() { return recordType; }
        public void setRecordType(String recordType) { this.recordType = recordType; }
    }

    public static class BroadcastMessage {
        private String content;
        private String messageType;
        private String senderSession;
        private String senderUsername;
        private long timestamp;

        public BroadcastMessage() {}

        public String getContent() { return content; }
        public void setContent(String content) { this.content = content; }
        
        public String getMessageType() { return messageType; }
        public void setMessageType(String messageType) { this.messageType = messageType; }
        
        public String getSenderSession() { return senderSession; }
        public void setSenderSession(String senderSession) { this.senderSession = senderSession; }
        
        public String getSenderUsername() { return senderUsername; }
        public void setSenderUsername(String senderUsername) { this.senderUsername = senderUsername; }
        
        public long getTimestamp() { return timestamp; }
        public void setTimestamp(long timestamp) { this.timestamp = timestamp; }
    }

    public static class SessionStatusResponse {
        private String sessionId;
        private String userId;
        private String username;
        private boolean active;
        private int globalSessionCount;

        public SessionStatusResponse() {}

        public SessionStatusResponse(String sessionId, String userId, String username, boolean active, int globalSessionCount) {
            this.sessionId = sessionId;
            this.userId = userId;
            this.username = username;
            this.active = active;
            this.globalSessionCount = globalSessionCount;
        }

        public String getSessionId() { return sessionId; }
        public void setSessionId(String sessionId) { this.sessionId = sessionId; }
        
        public String getUserId() { return userId; }
        public void setUserId(String userId) { this.userId = userId; }
        
        public String getUsername() { return username; }
        public void setUsername(String username) { this.username = username; }
        
        public boolean isActive() { return active; }
        public void setActive(boolean active) { this.active = active; }
        
        public int getGlobalSessionCount() { return globalSessionCount; }
        public void setGlobalSessionCount(int globalSessionCount) { this.globalSessionCount = globalSessionCount; }
    }
}
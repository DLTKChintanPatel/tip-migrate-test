package com.tiptech.tipqaweb;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.GLockRecord;
import com.tiptech.tipqaservices.LockManagementService;
import com.tiptech.tipqaservices.dto.LockResponseDTO;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.*;

import java.io.IOException;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/**
 * WebSocket handler for real-time lock notifications.
 * Provides instant notification to clients about lock status changes.
 * Supports push notifications for lock conflicts and availability.
 * 
 * @author Agent 3 - Server-Side Lock Management Implementation
 * @version 10.19
 * @issue 2224393
 */
@Component
public class LockWebSocketHandler implements WebSocketHandler {
    
    private static final Logger logger = LoggerFactory.getLogger(LockWebSocketHandler.class);
    
    @Autowired
    private LockManagementService lockManagementService;
    
    private final ObjectMapper objectMapper = new ObjectMapper();
    
    // Store active WebSocket sessions by user
    private final ConcurrentHashMap<String, WebSocketSession> userSessions = new ConcurrentHashMap<>();
    
    // Store session to user mapping
    private final ConcurrentHashMap<String, String> sessionToUser = new ConcurrentHashMap<>();
    
    @Override
    public void afterConnectionEstablished(WebSocketSession session) throws Exception {
        String userId = getUserFromSession(session);
        String sessionId = session.getId();
        
        logger.info("WebSocket connection established for user: {} (session: {})", userId, sessionId);
        
        userSessions.put(userId + "_" + sessionId, session);
        sessionToUser.put(sessionId, userId);
        
        // Send initial connection confirmation
        sendMessage(session, "CONNECTION_ESTABLISHED", "Lock management WebSocket connected", null);
    }
    
    @Override
    public void handleMessage(WebSocketSession session, WebSocketMessage<?> message) throws Exception {
        String payload = message.getPayload().toString();
        logger.debug("Received WebSocket message: {}", payload);
        
        try {
            @SuppressWarnings("unchecked")
            Map<String, Object> messageData = objectMapper.readValue(payload, Map.class);
            
            String messageType = (String) messageData.get("type");
            
            switch (messageType) {
                case "PING":
                    handlePing(session);
                    break;
                    
                case "SUBSCRIBE_LOCK":
                    handleSubscribeLock(session, messageData);
                    break;
                    
                case "UNSUBSCRIBE_LOCK":
                    handleUnsubscribeLock(session, messageData);
                    break;
                    
                case "GET_MY_LOCKS":
                    handleGetMyLocks(session, messageData);
                    break;
                    
                default:
                    logger.warn("Unknown WebSocket message type: {}", messageType);
                    sendError(session, "Unknown message type: " + messageType);
                    break;
            }
            
        } catch (Exception e) {
            logger.error("Error processing WebSocket message: {}", payload, e);
            sendError(session, "Error processing message: " + e.getMessage());
        }
    }
    
    @Override
    public void handleTransportError(WebSocketSession session, Throwable exception) throws Exception {
        String userId = sessionToUser.get(session.getId());
        logger.error("WebSocket transport error for user: {} (session: {})", userId, session.getId(), exception);
    }
    
    @Override
    public void afterConnectionClosed(WebSocketSession session, CloseStatus closeStatus) throws Exception {
        String userId = sessionToUser.get(session.getId());
        String sessionId = session.getId();
        
        logger.info("WebSocket connection closed for user: {} (session: {}) - Status: {}", 
            userId, sessionId, closeStatus);
        
        // Clean up session mappings
        if (userId != null) {
            userSessions.remove(userId + "_" + sessionId);
        }
        sessionToUser.remove(sessionId);
    }
    
    @Override
    public boolean supportsPartialMessages() {
        return false;
    }
    
    // Message handlers
    
    private void handlePing(WebSocketSession session) throws IOException {
        sendMessage(session, "PONG", "Connection alive", null);
    }
    
    private void handleSubscribeLock(WebSocketSession session, Map<String, Object> messageData) throws IOException {
        String moduleCode = (String) messageData.get("moduleCode");
        Object recordSnObj = messageData.get("recordSn");
        String businessUnit = (String) messageData.get("businessUnit");
        
        if (moduleCode == null || recordSnObj == null || businessUnit == null) {
            sendError(session, "Missing required parameters for lock subscription");
            return;
        }
        
        Long recordSn = Long.valueOf(recordSnObj.toString());
        String userId = sessionToUser.get(session.getId());
        
        logger.debug("User {} subscribing to lock notifications for: {}:{}:{}", 
            userId, moduleCode, recordSn, businessUnit);
        
        // Check current lock status and send to client
        LockResponseDTO lockStatus = lockManagementService.checkLockStatus(moduleCode, recordSn, businessUnit, userId);
        
        Map<String, Object> responseData = Map.of(
            "moduleCode", moduleCode,
            "recordSn", recordSn,
            "businessUnit", businessUnit,
            "lockStatus", lockStatus
        );
        
        sendMessage(session, "LOCK_STATUS", "Current lock status", responseData);
    }
    
    private void handleUnsubscribeLock(WebSocketSession session, Map<String, Object> messageData) throws IOException {
        String moduleCode = (String) messageData.get("moduleCode");
        Object recordSnObj = messageData.get("recordSn");
        String businessUnit = (String) messageData.get("businessUnit");
        
        String userId = sessionToUser.get(session.getId());
        
        logger.debug("User {} unsubscribing from lock notifications for: {}:{}:{}", 
            userId, moduleCode, recordSnObj, businessUnit);
        
        sendMessage(session, "UNSUBSCRIBED", "Unsubscribed from lock notifications", null);
    }
    
    private void handleGetMyLocks(WebSocketSession session, Map<String, Object> messageData) throws IOException {
        String businessUnit = (String) messageData.get("businessUnit");
        if (businessUnit == null) {
            businessUnit = "PRD"; // Default business unit
        }
        
        String userId = sessionToUser.get(session.getId());
        String httpSessionId = getHttpSessionId(session);
        
        try {
            var myLocks = lockManagementService.getUserSessionLocks(userId, httpSessionId, businessUnit);
            
            Map<String, Object> responseData = Map.of(
                "locks", myLocks,
                "count", myLocks.size(),
                "user", userId,
                "businessUnit", businessUnit
            );
            
            sendMessage(session, "MY_LOCKS", "Your current locks", responseData);
            
        } catch (Exception e) {
            logger.error("Error getting user locks via WebSocket", e);
            sendError(session, "Error retrieving your locks: " + e.getMessage());
        }
    }
    
    // Public methods for sending notifications from other components
    
    /**
     * Notify all interested clients about a lock being acquired
     */
    public void notifyLockAcquired(GLockRecord lock) {
        Map<String, Object> notification = Map.of(
            "lockKey", lock.getLockKey(),
            "lockOwner", lock.getLoginId(),
            "lockTimestamp", lock.getLockTimestamp(),
            "lockDetails", lock
        );
        
        broadcastLockEvent("LOCK_ACQUIRED", "Lock acquired", notification, lock);
    }
    
    /**
     * Notify all interested clients about a lock being released
     */
    public void notifyLockReleased(GLockRecord lock) {
        Map<String, Object> notification = Map.of(
            "lockKey", lock.getLockKey(),
            "previousOwner", lock.getLoginId(),
            "lockDetails", lock
        );
        
        broadcastLockEvent("LOCK_RELEASED", "Lock released", notification, lock);
    }
    
    /**
     * Notify clients about a lock conflict
     */
    public void notifyLockConflict(String requestingUser, GLockRecord existingLock, String conflictReason) {
        Map<String, Object> notification = Map.of(
            "lockKey", existingLock.getLockKey(),
            "lockOwner", existingLock.getLoginId(),
            "requestingUser", requestingUser,
            "conflictReason", conflictReason,
            "lockDetails", existingLock
        );
        
        // Send to requesting user
        sendToUser(requestingUser, "LOCK_CONFLICT", "Lock conflict detected", notification);
        
        // Optionally notify lock owner about conflict attempt
        Map<String, Object> ownerNotification = Map.of(
            "lockKey", existingLock.getLockKey(),
            "requestingUser", requestingUser,
            "message", "Another user attempted to acquire your lock"
        );
        
        sendToUser(existingLock.getLoginId(), "LOCK_CONFLICT_ATTEMPT", "Lock acquisition attempt", ownerNotification);
    }
    
    /**
     * Notify clients about a lock expiring soon
     */
    public void notifyLockExpiringSoon(GLockRecord lock, long minutesRemaining) {
        Map<String, Object> notification = Map.of(
            "lockKey", lock.getLockKey(),
            "minutesRemaining", minutesRemaining,
            "lockDetails", lock
        );
        
        sendToUser(lock.getLoginId(), "LOCK_EXPIRING_SOON", 
            String.format("Lock expires in %d minutes", minutesRemaining), notification);
    }
    
    // Private helper methods
    
    private void broadcastLockEvent(String type, String message, Map<String, Object> data, GLockRecord lock) {
        // For now, just send to lock owner and any subscribers
        // In a full implementation, we'd track subscriptions per lock
        
        sendToUser(lock.getLoginId(), type, message, data);
        
        // TODO: Implement subscription tracking and send to subscribers
    }
    
    private void sendToUser(String userId, String type, String message, Map<String, Object> data) {
        userSessions.entrySet().stream()
            .filter(entry -> entry.getKey().startsWith(userId + "_"))
            .forEach(entry -> {
                try {
                    sendMessage(entry.getValue(), type, message, data);
                } catch (IOException e) {
                    logger.error("Error sending WebSocket message to user: {}", userId, e);
                }
            });
    }
    
    private void sendMessage(WebSocketSession session, String type, String message, Map<String, Object> data) throws IOException {
        if (!session.isOpen()) {
            logger.warn("Attempted to send message to closed WebSocket session: {}", session.getId());
            return;
        }
        
        Map<String, Object> response = Map.of(
            "type", type,
            "message", message,
            "timestamp", System.currentTimeMillis(),
            "data", data != null ? data : Map.of()
        );
        
        String responseJson = objectMapper.writeValueAsString(response);
        session.sendMessage(new TextMessage(responseJson));
        
        logger.debug("Sent WebSocket message: {} to session: {}", type, session.getId());
    }
    
    private void sendError(WebSocketSession session, String errorMessage) throws IOException {
        sendMessage(session, "ERROR", errorMessage, null);
    }
    
    private String getUserFromSession(WebSocketSession session) {
        // Extract user from WebSocket session attributes
        Object userObj = session.getAttributes().get("loginId");
        if (userObj != null) {
            return userObj.toString();
        }
        
        // Try HTTP session if available
        Object httpSessionObj = session.getAttributes().get("HTTP.SESSION.ID");
        if (httpSessionObj != null) {
            // TODO: Look up user from HTTP session ID
            return "session_" + httpSessionObj.toString();
        }
        
        // Fallback to session ID
        return "ws_" + session.getId();
    }
    
    private String getHttpSessionId(WebSocketSession session) {
        Object httpSessionObj = session.getAttributes().get("HTTP.SESSION.ID");
        return httpSessionObj != null ? httpSessionObj.toString() : null;
    }
}
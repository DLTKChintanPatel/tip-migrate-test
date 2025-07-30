// LINT_TAG WEBSOCKET_EVENT_LISTENER_FOR_SESSION_LIFECYCLE
package com.tiptech.tipqaweb.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.event.EventListener;
import org.springframework.messaging.simp.stomp.StompHeaderAccessor;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.messaging.SessionConnectedEvent;
import org.springframework.web.socket.messaging.SessionDisconnectEvent;
import org.springframework.web.socket.messaging.SessionSubscribeEvent;
import org.springframework.web.socket.messaging.SessionUnsubscribeEvent;

@Component
public class WebSocketEventListener {

    private static final Logger logger = LoggerFactory.getLogger(WebSocketEventListener.class);

    private final WebSocketSessionRegistry sessionRegistry;
    private final EnhancedPushNotificationService notificationService;

    @Autowired
    public WebSocketEventListener(
            WebSocketSessionRegistry sessionRegistry,
            EnhancedPushNotificationService notificationService) {
        this.sessionRegistry = sessionRegistry;
        this.notificationService = notificationService;
    }

    @EventListener
    public void handleWebSocketConnectListener(SessionConnectedEvent event) {
        try {
            StompHeaderAccessor headerAccessor = StompHeaderAccessor.wrap(event.getMessage());
            String sessionId = headerAccessor.getSessionId();
            
            // Extract user information from session attributes
            Object userIdObj = headerAccessor.getSessionAttributes().get("USER_ID");
            Object usernameObj = headerAccessor.getSessionAttributes().get("USERNAME");
            Object remoteAddressObj = headerAccessor.getSessionAttributes().get("REMOTE_ADDRESS");
            
            String userId = userIdObj != null ? userIdObj.toString() : "anonymous";
            String username = usernameObj != null ? usernameObj.toString() : "anonymous";
            String remoteAddress = remoteAddressObj != null ? remoteAddressObj.toString() : "unknown";
            
            // Register the session
            sessionRegistry.registerSession(sessionId, userId);
            
            logger.info("WebSocket session connected: {} for user '{}' ({}) from {}", 
                sessionId, username, userId, remoteAddress);
            
            // Send welcome message to the connected user
            notificationService.publishToUser(sessionId, "/queue/welcome", 
                new WelcomeMessage(username, sessionId, System.currentTimeMillis()));
                
        } catch (Exception e) {
            logger.error("Error handling WebSocket connect event: {}", e.getMessage(), e);
        }
    }

    @EventListener
    public void handleWebSocketDisconnectListener(SessionDisconnectEvent event) {
        try {
            StompHeaderAccessor headerAccessor = StompHeaderAccessor.wrap(event.getMessage());
            String sessionId = headerAccessor.getSessionId();
            
            Object userIdObj = headerAccessor.getSessionAttributes().get("USER_ID");
            Object usernameObj = headerAccessor.getSessionAttributes().get("USERNAME");
            
            String userId = userIdObj != null ? userIdObj.toString() : "anonymous";
            String username = usernameObj != null ? usernameObj.toString() : "anonymous";
            
            // Unregister the session
            sessionRegistry.unregisterSession(sessionId);
            
            logger.info("WebSocket session disconnected: {} for user '{}' ({})", 
                sessionId, username, userId);
                
        } catch (Exception e) {
            logger.error("Error handling WebSocket disconnect event: {}", e.getMessage(), e);
        }
    }

    @EventListener
    public void handleWebSocketSubscribeListener(SessionSubscribeEvent event) {
        try {
            StompHeaderAccessor headerAccessor = StompHeaderAccessor.wrap(event.getMessage());
            String sessionId = headerAccessor.getSessionId();
            String destination = headerAccessor.getDestination();
            
            Object usernameObj = headerAccessor.getSessionAttributes().get("USERNAME");
            String username = usernameObj != null ? usernameObj.toString() : "anonymous";
            
            logger.debug("WebSocket session {} ({}) subscribed to destination: {}", 
                sessionId, username, destination);
            
            // Update session heartbeat on subscription
            sessionRegistry.updateSessionHeartbeat(sessionId);
            
        } catch (Exception e) {
            logger.error("Error handling WebSocket subscribe event: {}", e.getMessage(), e);
        }
    }

    @EventListener
    public void handleWebSocketUnsubscribeListener(SessionUnsubscribeEvent event) {
        try {
            StompHeaderAccessor headerAccessor = StompHeaderAccessor.wrap(event.getMessage());
            String sessionId = headerAccessor.getSessionId();
            String subscriptionId = headerAccessor.getSubscriptionId();
            
            Object usernameObj = headerAccessor.getSessionAttributes().get("USERNAME");
            String username = usernameObj != null ? usernameObj.toString() : "anonymous";
            
            logger.debug("WebSocket session {} ({}) unsubscribed from subscription: {}", 
                sessionId, username, subscriptionId);
                
        } catch (Exception e) {
            logger.error("Error handling WebSocket unsubscribe event: {}", e.getMessage(), e);
        }
    }

    // Welcome message class
    public static class WelcomeMessage {
        private String username;
        private String sessionId;
        private long timestamp;
        private String message;

        public WelcomeMessage() {
        }

        public WelcomeMessage(String username, String sessionId, long timestamp) {
            this.username = username;
            this.sessionId = sessionId;
            this.timestamp = timestamp;
            this.message = String.format("Welcome %s! Your session %s is now connected to the WebSocket server.", 
                username, sessionId);
        }

        // Getters and setters
        public String getUsername() { return username; }
        public void setUsername(String username) { this.username = username; }
        
        public String getSessionId() { return sessionId; }
        public void setSessionId(String sessionId) { this.sessionId = sessionId; }
        
        public long getTimestamp() { return timestamp; }
        public void setTimestamp(long timestamp) { this.timestamp = timestamp; }
        
        public String getMessage() { return message; }
        public void setMessage(String message) { this.message = message; }
    }
}
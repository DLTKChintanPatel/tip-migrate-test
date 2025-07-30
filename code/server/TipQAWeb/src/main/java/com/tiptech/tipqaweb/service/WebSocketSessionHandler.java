// LINT_TAG 935A2230339EE16581DE79E8B68D8D8E35701EC9151248329A6D0E99F08B0643
package com.tiptech.tipqaweb.service;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.event.EventListener;
import org.springframework.messaging.simp.SimpMessageHeaderAccessor;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.messaging.SessionConnectEvent;
import org.springframework.web.socket.messaging.SessionDisconnectEvent;
import org.springframework.web.socket.messaging.SessionSubscribeEvent;
import org.springframework.web.socket.messaging.SessionUnsubscribeEvent;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Component
public class WebSocketSessionHandler {
    
    private static final Logger logger = LogManager.getLogger(WebSocketSessionHandler.class);
    
    @Autowired
    private WebSocketLockSyncService lockSyncService;
    
    private final Map<String, SessionInfo> activeSessions = new ConcurrentHashMap<>();
    
    @EventListener
    public void handleSessionConnect(SessionConnectEvent event) {
        SimpMessageHeaderAccessor headers = SimpMessageHeaderAccessor.wrap(event.getMessage());
        String sessionId = headers.getSessionId();
        
        if (sessionId != null) {
            SessionInfo sessionInfo = new SessionInfo(sessionId, System.currentTimeMillis());
            activeSessions.put(sessionId, sessionInfo);
            
            logger.info("WebSocket session connected: {}", sessionId);
        }
    }
    
    @EventListener
    public void handleSessionDisconnect(SessionDisconnectEvent event) {
        SimpMessageHeaderAccessor headers = SimpMessageHeaderAccessor.wrap(event.getMessage());
        String sessionId = headers.getSessionId();
        
        if (sessionId != null) {
            activeSessions.remove(sessionId);
            
            lockSyncService.cleanupSessionLocks(sessionId);
            
            logger.info("WebSocket session disconnected and locks cleaned up: {}", sessionId);
        }
    }
    
    @EventListener
    public void handleSessionSubscribe(SessionSubscribeEvent event) {
        SimpMessageHeaderAccessor headers = SimpMessageHeaderAccessor.wrap(event.getMessage());
        String sessionId = headers.getSessionId();
        String destination = headers.getDestination();
        
        if (sessionId != null && destination != null) {
            SessionInfo sessionInfo = activeSessions.get(sessionId);
            if (sessionInfo != null) {
                sessionInfo.addSubscription(destination);
            }
            
            logger.debug("Session {} subscribed to {}", sessionId, destination);
        }
    }
    
    @EventListener
    public void handleSessionUnsubscribe(SessionUnsubscribeEvent event) {
        SimpMessageHeaderAccessor headers = SimpMessageHeaderAccessor.wrap(event.getMessage());
        String sessionId = headers.getSessionId();
        String subscriptionId = headers.getSubscriptionId();
        
        if (sessionId != null) {
            SessionInfo sessionInfo = activeSessions.get(sessionId);
            if (sessionInfo != null) {
                sessionInfo.removeSubscription(subscriptionId);
            }
            
            logger.debug("Session {} unsubscribed from subscription {}", sessionId, subscriptionId);
        }
    }
    
    public boolean isSessionActive(String sessionId) {
        return activeSessions.containsKey(sessionId);
    }
    
    public SessionInfo getSessionInfo(String sessionId) {
        return activeSessions.get(sessionId);
    }
    
    public int getActiveSessionCount() {
        return activeSessions.size();
    }
    
    public static class SessionInfo {
        private final String sessionId;
        private final long connectedAt;
        private final Map<String, String> subscriptions = new ConcurrentHashMap<>();
        private long lastActivity;
        
        public SessionInfo(String sessionId, long connectedAt) {
            this.sessionId = sessionId;
            this.connectedAt = connectedAt;
            this.lastActivity = connectedAt;
        }
        
        public void addSubscription(String destination) {
            String subscriptionId = "sub_" + System.currentTimeMillis();
            subscriptions.put(subscriptionId, destination);
            updateLastActivity();
        }
        
        public void removeSubscription(String subscriptionId) {
            subscriptions.remove(subscriptionId);
            updateLastActivity();
        }
        
        public void updateLastActivity() {
            this.lastActivity = System.currentTimeMillis();
        }
        
        public String getSessionId() { return sessionId; }
        public long getConnectedAt() { return connectedAt; }
        public long getLastActivity() { return lastActivity; }
        public Map<String, String> getSubscriptions() { return subscriptions; }
        
        public long getSessionDuration() {
            return System.currentTimeMillis() - connectedAt;
        }
        
        public long getIdleTime() {
            return System.currentTimeMillis() - lastActivity;
        }
    }
}
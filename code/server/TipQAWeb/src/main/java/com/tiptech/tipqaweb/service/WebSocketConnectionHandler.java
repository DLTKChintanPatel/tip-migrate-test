package com.tiptech.tipqaweb.service;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.event.EventListener;
import org.springframework.messaging.simp.stomp.StompHeaderAccessor;
import org.springframework.stereotype.Service;
import org.springframework.web.socket.messaging.SessionConnectEvent;
import org.springframework.web.socket.messaging.SessionDisconnectEvent;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class WebSocketConnectionHandler {
    
    private static final Logger logger = LogManager.getLogger(WebSocketConnectionHandler.class);
    
    @Autowired
    private DistributedLockService distributedLockService;
    
    private final Map<String, SessionInfo> activeSessions = new ConcurrentHashMap<>();
    
    public static class SessionInfo {
        private final String sessionId;
        private final String loginId;
        private final long connectTime;
        
        public SessionInfo(String sessionId, String loginId) {
            this.sessionId = sessionId;
            this.loginId = loginId;
            this.connectTime = System.currentTimeMillis();
        }
        
        public String getSessionId() { return sessionId; }
        public String getLoginId() { return loginId; }
        public long getConnectTime() { return connectTime; }
    }
    
    @EventListener
    public void handleWebSocketConnectListener(SessionConnectEvent event) {
        StompHeaderAccessor headerAccessor = StompHeaderAccessor.wrap(event.getMessage());
        String sessionId = headerAccessor.getSessionId();
        
        String loginId = extractLoginId(headerAccessor);
        
        if (sessionId != null && loginId != null) {
            SessionInfo sessionInfo = new SessionInfo(sessionId, loginId);
            activeSessions.put(sessionId, sessionInfo);
            
            logger.info("WebSocket connection established - SessionId: {}, LoginId: {}", sessionId, loginId);
        } else {
            logger.warn("WebSocket connection without proper session or login information");
        }
    }
    
    @EventListener
    public void handleWebSocketDisconnectListener(SessionDisconnectEvent event) {
        StompHeaderAccessor headerAccessor = StompHeaderAccessor.wrap(event.getMessage());
        String sessionId = headerAccessor.getSessionId();
        
        if (sessionId != null) {
            SessionInfo sessionInfo = activeSessions.remove(sessionId);
            if (sessionInfo != null) {
                logger.info("WebSocket connection closed - SessionId: {}, LoginId: {}", sessionId, sessionInfo.getLoginId());
                
                cleanupSessionLocks(sessionInfo);
            } else {
                logger.warn("WebSocket disconnection for unknown session: {}", sessionId);
            }
        }
    }
    
    private void cleanupSessionLocks(SessionInfo sessionInfo) {
        try {
            logger.info("Cleaning up locks for disconnected session: {} (LoginId: {})", 
                sessionInfo.getSessionId(), sessionInfo.getLoginId());
            
        } catch (Exception e) {
            logger.error("Error cleaning up locks for session: {}", sessionInfo.getSessionId(), e);
        }
    }
    
    private String extractLoginId(StompHeaderAccessor headerAccessor) {
        Object principal = headerAccessor.getUser();
        if (principal != null) {
            return principal.toString();
        }
        
        String authHeader = headerAccessor.getFirstNativeHeader("Authorization");
        if (authHeader != null) {
            return authHeader;
        }
        
        String loginHeader = headerAccessor.getFirstNativeHeader("LoginId");
        if (loginHeader != null) {
            return loginHeader;
        }
        
        return "anonymous";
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
    
    public Map<String, SessionInfo> getActiveSessions() {
        return new ConcurrentHashMap<>(activeSessions);
    }
}
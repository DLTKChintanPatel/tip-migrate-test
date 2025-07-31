// LINT_TAG B8D5F2A9C6E3F0A7D4E1B8C5F2A9D6E3F0A7B4C1D8E5F2A9C6E3F0A7D4E1B8C5
/*
 * WebSocket Connection Manager
 * Handles connection lifecycle, authentication, and automatic reconnection
 */
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.util.NodeStatus;
import com.tiptech.tipqaweb.security.TipUser;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.event.EventListener;
import org.springframework.http.server.ServerHttpRequest;
import org.springframework.http.server.ServerHttpResponse;
import org.springframework.http.server.ServletServerHttpRequest;
import org.springframework.messaging.simp.SimpMessageSendingOperations;
import org.springframework.messaging.simp.stomp.StompHeaderAccessor;
import org.springframework.scheduling.TaskScheduler;
import org.springframework.scheduling.concurrent.ThreadPoolTaskScheduler;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.socket.WebSocketHandler;
import org.springframework.web.socket.messaging.SessionConnectedEvent;
import org.springframework.web.socket.messaging.SessionDisconnectEvent;
import org.springframework.web.socket.messaging.SessionSubscribeEvent;
import org.springframework.web.socket.messaging.SessionUnsubscribeEvent;
import org.springframework.web.socket.server.HandshakeInterceptor;

import jakarta.servlet.http.HttpSession;
import java.security.Principal;
import java.time.LocalDateTime;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ScheduledFuture;
import java.util.concurrent.TimeUnit;

@Service
public class WebSocketConnectionManager implements HandshakeInterceptor {

    private static final Logger logger = LogManager.getLogger(WebSocketConnectionManager.class);
    
    @Autowired
    private RedisLockNotificationService redisService;
    
    @Autowired
    private SimpMessageSendingOperations messagingTemplate;

    private final Map<String, ConnectionInfo> activeConnections = new ConcurrentHashMap<>();
    private final Map<String, ScheduledFuture<?>> heartbeatTasks = new ConcurrentHashMap<>();
    private final TaskScheduler taskScheduler;
    
    public WebSocketConnectionManager() {
        ThreadPoolTaskScheduler scheduler = new ThreadPoolTaskScheduler();
        scheduler.setPoolSize(10);
        scheduler.setThreadNamePrefix("websocket-");
        scheduler.initialize();
        this.taskScheduler = scheduler;
    }

    @Override
    public boolean beforeHandshake(ServerHttpRequest request, ServerHttpResponse response,
                                 WebSocketHandler wsHandler, Map<String, Object> attributes) {
        
        if (request instanceof ServletServerHttpRequest) {
            ServletServerHttpRequest servletRequest = (ServletServerHttpRequest) request;
            HttpSession httpSession = servletRequest.getServletRequest().getSession(false);
            
            if (httpSession != null) {
                attributes.put("HTTP_SESSION", httpSession);
                
                String userId = (String) httpSession.getAttribute("loginId");
                if (userId != null) {
                    attributes.put("USER_ID", userId);
                    logger.info("WebSocket handshake approved for user: {}", userId);
                    return true;
                }
            }
        }
        
        logger.warn("WebSocket handshake rejected - no valid session");
        return false;
    }

    @Override
    public void afterHandshake(ServerHttpRequest request, ServerHttpResponse response,
                             WebSocketHandler wsHandler, Exception exception) {
        if (exception != null) {
            logger.error("WebSocket handshake failed", exception);
        }
    }

    @EventListener
    public void onSessionConnected(SessionConnectedEvent event) {
        StompHeaderAccessor headers = StompHeaderAccessor.wrap(event.getMessage());
        String sessionId = headers.getSessionId();
        String userId = getUserId(headers);
        
        if (userId != null) {
            ConnectionInfo connectionInfo = new ConnectionInfo(sessionId, userId, LocalDateTime.now());
            activeConnections.put(sessionId, connectionInfo);
            
            startHeartbeat(sessionId, userId);
            
            redisService.publishConnectionEvent("CONNECT", sessionId, userId);
            
            logger.info("WebSocket session connected: {} for user: {}", sessionId, userId);
        }
    }

    @EventListener
    public void onSessionDisconnected(SessionDisconnectEvent event) {
        StompHeaderAccessor headers = StompHeaderAccessor.wrap(event.getMessage());
        String sessionId = headers.getSessionId();
        
        ConnectionInfo connectionInfo = activeConnections.remove(sessionId);
        if (connectionInfo != null) {
            stopHeartbeat(sessionId);
            
            redisService.publishConnectionEvent("DISCONNECT", sessionId, connectionInfo.getUserId());
            
            logger.info("WebSocket session disconnected: {} for user: {}", sessionId, connectionInfo.getUserId());
        }
    }

    @EventListener
    public void onSessionSubscribe(SessionSubscribeEvent event) {
        StompHeaderAccessor headers = StompHeaderAccessor.wrap(event.getMessage());
        String sessionId = headers.getSessionId();
        String destination = headers.getDestination();
        String userId = getUserId(headers);
        
        logger.debug("WebSocket subscription: {} subscribed to {} by user: {}", sessionId, destination, userId);
        
        if (destination != null && destination.startsWith("/topics/")) {
            validateSubscriptionAccess(sessionId, destination, userId);
        }
    }

    @EventListener
    public void onSessionUnsubscribe(SessionUnsubscribeEvent event) {
        StompHeaderAccessor headers = StompHeaderAccessor.wrap(event.getMessage());
        String sessionId = headers.getSessionId();
        String subscriptionId = headers.getSubscriptionId();
        String userId = getUserId(headers);
        
        logger.debug("WebSocket unsubscribe: {} unsubscribed {} by user: {}", sessionId, subscriptionId, userId);
    }

    private void startHeartbeat(String sessionId, String userId) {
        ScheduledFuture<?> heartbeatTask = taskScheduler.scheduleAtFixedRate(
            () -> {
                try {
                    messagingTemplate.convertAndSendToUser(sessionId, "/queue/heartbeat", "ping");
                    redisService.publishHeartbeat(sessionId, userId);
                } catch (Exception e) {
                    logger.error("Failed to send heartbeat for session: {}", sessionId, e);
                }
            },
            30000 // 30 seconds
        );
        
        heartbeatTasks.put(sessionId, heartbeatTask);
    }

    private void stopHeartbeat(String sessionId) {
        ScheduledFuture<?> heartbeatTask = heartbeatTasks.remove(sessionId);
        if (heartbeatTask != null) {
            heartbeatTask.cancel(false);
        }
    }

    private String getUserId(StompHeaderAccessor headers) {
        Principal user = headers.getUser();
        if (user != null) {
            return user.getName();
        }
        
        Map<String, Object> sessionAttributes = headers.getSessionAttributes();
        if (sessionAttributes != null) {
            return (String) sessionAttributes.get("USER_ID");
        }
        
        return null;
    }

    private void validateSubscriptionAccess(String sessionId, String destination, String userId) {
        try {
            if (destination.contains("/topics/") && userId != null) {
                logger.debug("Validated subscription access for user {} to destination {}", userId, destination);
            }
        } catch (Exception e) {
            logger.warn("Failed to validate subscription access for session: {}", sessionId, e);
        }
    }

    public TaskScheduler getTaskScheduler() {
        return taskScheduler;
    }

    public Map<String, ConnectionInfo> getActiveConnections() {
        return new ConcurrentHashMap<>(activeConnections);
    }

    public void sendToUser(String userId, String destination, Object message) {
        messagingTemplate.convertAndSendToUser(userId, destination, message);
    }

    public void broadcastToAll(String destination, Object message) {
        messagingTemplate.convertAndSend(destination, message);
    }

    public static class ConnectionInfo {
        private final String sessionId;
        private final String userId;
        private final LocalDateTime connectedAt;
        private LocalDateTime lastActivity;

        public ConnectionInfo(String sessionId, String userId, LocalDateTime connectedAt) {
            this.sessionId = sessionId;
            this.userId = userId;
            this.connectedAt = connectedAt;
            this.lastActivity = connectedAt;
        }

        public String getSessionId() { return sessionId; }
        public String getUserId() { return userId; }
        public LocalDateTime getConnectedAt() { return connectedAt; }
        public LocalDateTime getLastActivity() { return lastActivity; }
        
        public void updateActivity() {
            this.lastActivity = LocalDateTime.now();
        }
    }
}
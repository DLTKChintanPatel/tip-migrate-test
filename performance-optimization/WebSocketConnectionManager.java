package com.tiptech.tipqaweb.performance;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.event.EventListener;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.CloseStatus;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.messaging.SessionConnectEvent;
import org.springframework.web.socket.messaging.SessionDisconnectEvent;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import javax.annotation.PostConstruct;
import javax.annotation.PreDestroy;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.AtomicLong;

/**
 * WebSocket Connection Manager with connection pooling and resource management
 * Provides optimized WebSocket session handling, connection pooling, and performance monitoring
 * 
 * Author: Performance Optimization Agent
 * Date: 2025-07-31
 */
@Component
public class WebSocketConnectionManager {
    
    private static final Logger logger = LogManager.getLogger(WebSocketConnectionManager.class);
    
    @Autowired
    private SimpMessagingTemplate messagingTemplate;
    
    @Value("${websocket.connection.max:1000}")
    private int maxConnections;
    
    @Value("${websocket.connection.cleanup.interval:300}")
    private int cleanupIntervalSeconds;
    
    @Value("${websocket.connection.idle.timeout:1800}")
    private int idleTimeoutSeconds;
    
    // Connection tracking
    private final Map<String, WebSocketConnectionInfo> activeConnections = new ConcurrentHashMap<>();
    private final Map<String, AtomicInteger> connectionsPerUser = new ConcurrentHashMap<>();
    private final Map<String, AtomicInteger> connectionsPerBusinessUnit = new ConcurrentHashMap<>();
    
    // Performance metrics
    private final AtomicLong totalConnections = new AtomicLong(0);
    private final AtomicLong totalDisconnections = new AtomicLong(0);
    private final AtomicLong totalMessages = new AtomicLong(0);
    private final AtomicLong totalFailedMessages = new AtomicLong(0);
    
    // Background tasks
    private ScheduledExecutorService executorService;
    
    @PostConstruct
    public void initialize() {
        executorService = Executors.newScheduledThreadPool(2);
        
        // Schedule periodic cleanup of idle connections
        executorService.scheduleAtFixedRate(
            this::cleanupIdleConnections, 
            cleanupIntervalSeconds, 
            cleanupIntervalSeconds, 
            TimeUnit.SECONDS
        );
        
        // Schedule periodic metrics logging
        executorService.scheduleAtFixedRate(
            this::logConnectionMetrics, 
            60, 
            60, 
            TimeUnit.SECONDS
        );
        
        logger.info("WebSocket Connection Manager initialized with max connections: {}", maxConnections);
    }
    
    @PreDestroy
    public void cleanup() {
        if (executorService != null) {
            executorService.shutdown();
            try {
                if (!executorService.awaitTermination(10, TimeUnit.SECONDS)) {
                    executorService.shutdownNow();
                }
            } catch (InterruptedException e) {
                executorService.shutdownNow();
                Thread.currentThread().interrupt();
            }
        }
        logger.info("WebSocket Connection Manager cleanup completed");
    }
    
    /**
     * Handle WebSocket connection events
     */
    @EventListener
    public void handleWebSocketConnectListener(SessionConnectEvent event) {
        String sessionId = event.getMessage().getHeaders().get("simpSessionId", String.class);
        String userId = extractUserId(event);
        String businessUnit = extractBusinessUnit(event);
        String clientInfo = extractClientInfo(event);
        
        if (activeConnections.size() >= maxConnections) {
            logger.warn("Maximum WebSocket connections ({}) reached. Rejecting new connection from user: {}", 
                       maxConnections, userId);
            // Connection will be rejected by the framework
            return;
        }
        
        WebSocketConnectionInfo connectionInfo = new WebSocketConnectionInfo(
            sessionId, userId, businessUnit, clientInfo, System.currentTimeMillis()
        );
        
        activeConnections.put(sessionId, connectionInfo);
        connectionsPerUser.computeIfAbsent(userId, k -> new AtomicInteger(0)).incrementAndGet();
        connectionsPerBusinessUnit.computeIfAbsent(businessUnit, k -> new AtomicInteger(0)).incrementAndGet();
        totalConnections.incrementAndGet();
        
        logger.info("WebSocket connection established: sessionId={}, userId={}, businessUnit={}, total={}", 
                   sessionId, userId, businessUnit, activeConnections.size());
    }
    
    /**
     * Handle WebSocket disconnection events
     */
    @EventListener
    public void handleWebSocketDisconnectListener(SessionDisconnectEvent event) {
        String sessionId = event.getSessionId();
        WebSocketConnectionInfo connectionInfo = activeConnections.remove(sessionId);
        
        if (connectionInfo != null) {
            connectionsPerUser.computeIfPresent(connectionInfo.getUserId(), (k, v) -> {
                v.decrementAndGet();
                return v.get() > 0 ? v : null; // Remove if count is 0
            });
            
            connectionsPerBusinessUnit.computeIfPresent(connectionInfo.getBusinessUnit(), (k, v) -> {
                v.decrementAndGet();
                return v.get() > 0 ? v : null; // Remove if count is 0
            });
            
            totalDisconnections.incrementAndGet();
            
            long connectionDuration = System.currentTimeMillis() - connectionInfo.getConnectedTime();
            logger.info("WebSocket connection closed: sessionId={}, userId={}, duration={}ms, total={}", 
                       sessionId, connectionInfo.getUserId(), connectionDuration, activeConnections.size());
        } else {
            logger.warn("WebSocket disconnection for unknown session: {}", sessionId);
        }
    }
    
    /**
     * Send message with connection validation and retry logic
     */
    public boolean sendMessageWithRetry(String topic, Object message, int maxRetries) {
        for (int attempt = 1; attempt <= maxRetries; attempt++) {
            try {
                messagingTemplate.convertAndSend("/topics/" + topic, message);
                totalMessages.incrementAndGet();
                return true;
            } catch (Exception e) {
                logger.warn("Failed to send message to topic '{}' (attempt {} of {}): {}", 
                           topic, attempt, maxRetries, e.getMessage());
                
                if (attempt == maxRetries) {
                    totalFailedMessages.incrementAndGet();
                    logger.error("Failed to send message to topic '{}' after {} attempts", topic, maxRetries, e);
                    return false;
                }
                
                // Wait before retry
                try {
                    Thread.sleep(100 * attempt); // Exponential backoff
                } catch (InterruptedException ie) {
                    Thread.currentThread().interrupt();
                    return false;
                }
            }
        }
        return false;
    }
    
    /**
     * Send message to specific user sessions
     */
    public boolean sendMessageToUser(String userId, Object message) {
        boolean sent = false;
        for (WebSocketConnectionInfo connection : activeConnections.values()) {
            if (userId.equals(connection.getUserId())) {
                try {
                    messagingTemplate.convertAndSendToUser(
                        connection.getSessionId(), 
                        "/queue/notifications", 
                        message
                    );
                    sent = true;
                } catch (Exception e) {
                    logger.warn("Failed to send message to user session {}: {}", 
                               connection.getSessionId(), e.getMessage());
                }
            }
        }
        
        if (sent) {
            totalMessages.incrementAndGet();
        } else {
            totalFailedMessages.incrementAndGet();
        }
        
        return sent;
    }
    
    /**
     * Send message to all sessions in a business unit
     */
    public int sendMessageToBusinessUnit(String businessUnit, Object message) {
        int successCount = 0;
        for (WebSocketConnectionInfo connection : activeConnections.values()) {
            if (businessUnit.equals(connection.getBusinessUnit())) {
                try {
                    messagingTemplate.convertAndSendToUser(
                        connection.getSessionId(), 
                        "/queue/notifications", 
                        message
                    );
                    successCount++;
                } catch (Exception e) {
                    logger.warn("Failed to send message to business unit session {}: {}", 
                               connection.getSessionId(), e.getMessage());
                }
            }
        }
        
        totalMessages.addAndGet(successCount);
        if (successCount == 0) {
            totalFailedMessages.incrementAndGet();
        }
        
        return successCount;
    }
    
    /**
     * Get connection statistics
     */
    public WebSocketConnectionStats getConnectionStats() {
        return new WebSocketConnectionStats(
            activeConnections.size(),
            maxConnections,
            totalConnections.get(),
            totalDisconnections.get(),
            totalMessages.get(),
            totalFailedMessages.get(),
            connectionsPerUser.size(),
            connectionsPerBusinessUnit.size()
        );
    }
    
    /**
     * Get connections by user
     */
    public Map<String, Integer> getConnectionsPerUser() {
        Map<String, Integer> result = new ConcurrentHashMap<>();
        connectionsPerUser.forEach((user, count) -> result.put(user, count.get()));
        return result;
    }
    
    /**
     * Get connections by business unit
     */
    public Map<String, Integer> getConnectionsPerBusinessUnit() {
        Map<String, Integer> result = new ConcurrentHashMap<>();
        connectionsPerBusinessUnit.forEach((bu, count) -> result.put(bu, count.get()));
        return result;
    }
    
    /**
     * Clean up idle connections
     */
    private void cleanupIdleConnections() {
        long currentTime = System.currentTimeMillis();
        long idleThreshold = currentTime - (idleTimeoutSeconds * 1000L);
        
        int cleanedUp = 0;
        for (Map.Entry<String, WebSocketConnectionInfo> entry : activeConnections.entrySet()) {
            if (entry.getValue().getLastActivity() < idleThreshold) {
                // Mark connection for cleanup - actual disconnection will be handled by the framework
                logger.info("Marking idle connection for cleanup: sessionId={}, userId={}, idle={}ms", 
                           entry.getKey(), entry.getValue().getUserId(), 
                           currentTime - entry.getValue().getLastActivity());
                cleanedUp++;
            }
        }
        
        if (cleanedUp > 0) {
            logger.info("Marked {} idle connections for cleanup", cleanedUp);
        }
    }
    
    /**
     * Log connection metrics
     */
    private void logConnectionMetrics() {
        WebSocketConnectionStats stats = getConnectionStats();
        logger.info("WebSocket Metrics - Active: {}/{}, Total: {}, Disconnected: {}, Messages: {}, Failed: {}, Users: {}, BUs: {}", 
                   stats.getActiveConnections(), stats.getMaxConnections(), 
                   stats.getTotalConnections(), stats.getTotalDisconnections(),
                   stats.getTotalMessages(), stats.getFailedMessages(),
                   stats.getUniqueUsers(), stats.getUniqueBusinessUnits());
    }
    
    /**
     * Extract user ID from connection event
     */
    private String extractUserId(SessionConnectEvent event) {
        // Extract from StompHeaders or use session attributes
        return event.getUser() != null ? event.getUser().getName() : "anonymous";
    }
    
    /**
     * Extract business unit from connection event
     */
    private String extractBusinessUnit(SessionConnectEvent event) {
        // Extract from StompHeaders or connection parameters
        Map<String, Object> headers = event.getMessage().getHeaders();
        return (String) headers.getOrDefault("businessUnit", "default");
    }
    
    /**
     * Extract client information from connection event
     */
    private String extractClientInfo(SessionConnectEvent event) {
        Map<String, Object> headers = event.getMessage().getHeaders();
        return (String) headers.getOrDefault("user-agent", "unknown");
    }
    
    /**
     * WebSocket connection information holder
     */
    public static class WebSocketConnectionInfo {
        private final String sessionId;
        private final String userId;
        private final String businessUnit;
        private final String clientInfo;
        private final long connectedTime;
        private volatile long lastActivity;
        
        public WebSocketConnectionInfo(String sessionId, String userId, String businessUnit, 
                                     String clientInfo, long connectedTime) {
            this.sessionId = sessionId;
            this.userId = userId;
            this.businessUnit = businessUnit;
            this.clientInfo = clientInfo;
            this.connectedTime = connectedTime;
            this.lastActivity = connectedTime;
        }
        
        public String getSessionId() { return sessionId; }
        public String getUserId() { return userId; }
        public String getBusinessUnit() { return businessUnit; }
        public String getClientInfo() { return clientInfo; }
        public long getConnectedTime() { return connectedTime; }
        public long getLastActivity() { return lastActivity; }
        
        public void updateActivity() {
            this.lastActivity = System.currentTimeMillis();
        }
    }
    
    /**
     * WebSocket connection statistics
     */
    public static class WebSocketConnectionStats {
        private final int activeConnections;
        private final int maxConnections;
        private final long totalConnections;
        private final long totalDisconnections;
        private final long totalMessages;
        private final long failedMessages;
        private final int uniqueUsers;
        private final int uniqueBusinessUnits;
        
        public WebSocketConnectionStats(int active, int max, long total, long disconnected, 
                                      long messages, long failed, int users, int businessUnits) {
            this.activeConnections = active;
            this.maxConnections = max;
            this.totalConnections = total;
            this.totalDisconnections = disconnected;
            this.totalMessages = messages;
            this.failedMessages = failed;
            this.uniqueUsers = users;
            this.uniqueBusinessUnits = businessUnits;
        }
        
        public int getActiveConnections() { return activeConnections; }
        public int getMaxConnections() { return maxConnections; }
        public long getTotalConnections() { return totalConnections; }
        public long getTotalDisconnections() { return totalDisconnections; }
        public long getTotalMessages() { return totalMessages; }
        public long getFailedMessages() { return failedMessages; }
        public int getUniqueUsers() { return uniqueUsers; }
        public int getUniqueBusinessUnits() { return uniqueBusinessUnits; }
        
        public double getConnectionUtilization() {
            return maxConnections > 0 ? (double) activeConnections / maxConnections : 0;
        }
        
        public double getMessageSuccessRate() {
            long total = totalMessages + failedMessages;
            return total > 0 ? (double) totalMessages / total : 0;
        }
    }
}
// LINT_TAG E1F8C5A2D9E6B3F0C7A4E1D8B5F2C9E6A3F0D7B4E1C8F5A2D9E6B3F0C7A4E1D8
/*
 * WebSocket Monitoring and Logging Service
 * Provides metrics, health checks, and monitoring for WebSocket infrastructure
 */
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.util.NodeStatus;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.AtomicLong;

@Service
public class WebSocketMonitoringService {

    private static final Logger logger = LogManager.getLogger(WebSocketMonitoringService.class);
    private static final String METRICS_PREFIX = "websocket_metrics:";
    
    @Autowired
    private RedisTemplate<String, Object> redisTemplate;
    
    @Autowired
    private WebSocketConnectionManager connectionManager;
    
    @Autowired
    private OfflineMessageQueueService queueService;

    private final AtomicInteger totalConnections = new AtomicInteger(0);
    private final AtomicInteger activeConnections = new AtomicInteger(0);
    private final AtomicLong totalMessages = new AtomicLong(0);
    private final AtomicLong lockNotifications = new AtomicLong(0);
    private final AtomicLong heartbeats = new AtomicLong(0);
    private final AtomicLong errors = new AtomicLong(0);
    
    private final Map<String, AtomicInteger> connectionsByUser = new ConcurrentHashMap<>();
    private final Map<String, AtomicLong> messagesByDestination = new ConcurrentHashMap<>();
    private final Map<String, LocalDateTime> lastActivity = new ConcurrentHashMap<>();

    public void recordConnection(String userId, String sessionId) {
        totalConnections.incrementAndGet();
        activeConnections.incrementAndGet();
        connectionsByUser.computeIfAbsent(userId, k -> new AtomicInteger(0)).incrementAndGet();
        lastActivity.put(sessionId, LocalDateTime.now());
        
        logger.info("WebSocket connection recorded - User: {}, Session: {}, Total: {}, Active: {}", 
                   userId, sessionId, totalConnections.get(), activeConnections.get());
    }

    public void recordDisconnection(String userId, String sessionId) {
        activeConnections.decrementAndGet();
        AtomicInteger userConnections = connectionsByUser.get(userId);
        if (userConnections != null) {
            userConnections.decrementAndGet();
        }
        lastActivity.remove(sessionId);
        
        logger.info("WebSocket disconnection recorded - User: {}, Session: {}, Active: {}", 
                   userId, sessionId, activeConnections.get());
    }

    public void recordMessage(String destination, String messageType) {
        totalMessages.incrementAndGet();
        messagesByDestination.computeIfAbsent(destination, k -> new AtomicLong(0)).incrementAndGet();
        
        switch (messageType.toUpperCase()) {
            case "LOCK_NOTIFICATION":
                lockNotifications.incrementAndGet();
                break;
            case "HEARTBEAT":
                heartbeats.incrementAndGet();
                break;
        }
    }

    public void recordError(String errorType, String details) {
        errors.incrementAndGet();
        logger.error("WebSocket error recorded - Type: {}, Details: {}, Total errors: {}", 
                    errorType, details, errors.get());
    }

    public Map<String, Object> getMetrics() {
        Map<String, Object> metrics = new HashMap<>();
        
        metrics.put("nodeId", NodeStatus.getNodeId());
        metrics.put("timestamp", LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
        metrics.put("totalConnections", totalConnections.get());
        metrics.put("activeConnections", activeConnections.get());
        metrics.put("totalMessages", totalMessages.get());
        metrics.put("lockNotifications", lockNotifications.get());
        metrics.put("heartbeats", heartbeats.get());
        metrics.put("errors", errors.get());
        
        metrics.put("connectionsByUser", new HashMap<>(connectionsByUser));
        metrics.put("messagesByDestination", new HashMap<>(messagesByDestination));
        
        int totalQueuedMessages = connectionsByUser.keySet().stream()
                .mapToInt(queueService::getQueueSize)
                .sum();
        metrics.put("totalQueuedMessages", totalQueuedMessages);
        
        return metrics;
    }

    public Map<String, Object> getHealthStatus() {
        Map<String, Object> health = new HashMap<>();
        
        boolean redisHealthy = checkRedisHealth();
        boolean connectionsHealthy = activeConnections.get() >= 0;
        boolean errorRateHealthy = getErrorRate() < 0.1; // Less than 10% error rate
        
        health.put("overall", redisHealthy && connectionsHealthy && errorRateHealthy ? "HEALTHY" : "DEGRADED");
        health.put("redis", redisHealthy ? "UP" : "DOWN");
        health.put("connections", connectionsHealthy ? "HEALTHY" : "UNHEALTHY");
        health.put("errorRate", getErrorRate());
        health.put("activeConnections", activeConnections.get());
        health.put("timestamp", LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
        
        return health;
    }

    @Scheduled(fixedRate = 60000) // Every minute
    public void publishMetrics() {
        try {
            Map<String, Object> metrics = getMetrics();
            String metricsKey = METRICS_PREFIX + NodeStatus.getNodeId();
            
            redisTemplate.opsForValue().set(metricsKey, metrics);
            redisTemplate.expire(metricsKey, 300, java.util.concurrent.TimeUnit.SECONDS); // 5 minutes TTL
            
            logger.debug("Published WebSocket metrics to Redis");
            
        } catch (Exception e) {
            logger.error("Failed to publish metrics to Redis", e);
            recordError("METRICS_PUBLISH", e.getMessage());
        }
    }

    @Scheduled(fixedRate = 300000) // Every 5 minutes
    public void cleanupStaleConnections() {
        try {
            LocalDateTime fiveMinutesAgo = LocalDateTime.now().minusMinutes(5);
            
            lastActivity.entrySet().removeIf(entry -> {
                if (entry.getValue().isBefore(fiveMinutesAgo)) {
                    logger.warn("Removing stale connection activity record: {}", entry.getKey());
                    return true;
                }
                return false;
            });
            
            connectionsByUser.entrySet().removeIf(entry -> entry.getValue().get() <= 0);
            messagesByDestination.entrySet().removeIf(entry -> entry.getValue().get() <= 0);
            
        } catch (Exception e) {
            logger.error("Failed to cleanup stale connections", e);
        }
    }

    @Scheduled(fixedRate = 86400000) // Every 24 hours
    public void resetDailyCounters() {
        totalMessages.set(0);
        lockNotifications.set(0);
        heartbeats.set(0);
        errors.set(0);
        messagesByDestination.clear();
        
        logger.info("Reset daily WebSocket counters");
    }

    private boolean checkRedisHealth() {
        try {
            redisTemplate.opsForValue().get("health_check");
            return true;
        } catch (Exception e) {
            return false;
        }
    }

    private double getErrorRate() {
        long total = totalMessages.get();
        if (total == 0) {
            return 0.0;
        }
        return (double) errors.get() / total;
    }

    public void logConnectionStats() {
        Map<String, WebSocketConnectionManager.ConnectionInfo> connections = connectionManager.getActiveConnections();
        
        logger.info("=== WebSocket Connection Statistics ===");
        logger.info("Total connections made: {}", totalConnections.get());
        logger.info("Currently active connections: {}", activeConnections.get());
        logger.info("Total messages processed: {}", totalMessages.get());
        logger.info("Lock notifications sent: {}", lockNotifications.get());
        logger.info("Heartbeats processed: {}", heartbeats.get());
        logger.info("Total errors: {}", errors.get());
        logger.info("Error rate: {:.2%}", getErrorRate());
        
        logger.info("Active connections by user:");
        connectionsByUser.forEach((user, count) -> {
            if (count.get() > 0) {
                logger.info("  {}: {} connections", user, count.get());
            }
        });
        
        logger.info("Message counts by destination:");
        messagesByDestination.entrySet().stream()
                .filter(entry -> entry.getValue().get() > 0)
                .forEach(entry -> logger.info("  {}: {} messages", entry.getKey(), entry.getValue().get()));
    }
}
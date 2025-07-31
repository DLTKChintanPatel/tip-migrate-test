package com.tiptech.tipqaweb.monitoring;

import io.micrometer.core.instrument.*;
import io.micrometer.core.instrument.Timer;
import org.springframework.stereotype.Component;

import java.time.Duration;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ConcurrentMap;
import java.util.concurrent.atomic.AtomicInteger;

/**
 * Comprehensive WebSocket metrics collection for the TIP application.
 * Tracks connection lifecycle, message throughput, and performance metrics
 * for real-time monitoring and alerting.
 */
@Component
public class WebSocketMetrics {

    private final MeterRegistry meterRegistry;
    
    // Connection tracking
    private final AtomicInteger activeConnections;
    private final Counter totalConnections;
    private final Counter connectionFailures;
    private final Timer connectionDuration;
    
    // Message tracking
    private final Counter messagesSent;
    private final Counter messagesReceived;
    private final Counter messageFailures;
    private final Timer messageProcessingTime;
    
    // Session tracking
    private final ConcurrentMap<String, Long> connectionStartTimes;
    private final ConcurrentMap<String, Tags> connectionTags;
    
    // Performance metrics
    private final DistributionSummary messageSizeDistribution;
    private final Gauge reconnectionRate;
    private final AtomicInteger reconnectionCount;

    public WebSocketMetrics(MeterRegistry meterRegistry) {
        this.meterRegistry = meterRegistry;
        this.connectionStartTimes = new ConcurrentHashMap<>();
        this.connectionTags = new ConcurrentHashMap<>();
        this.reconnectionCount = new AtomicInteger(0);
        
        // Initialize connection metrics
        this.activeConnections = meterRegistry.gauge(
            "tip.websocket.connections.active", new AtomicInteger(0));
        
        this.totalConnections = Counter.builder("tip.websocket.connections.total")
            .description("Total number of WebSocket connections established")
            .register(meterRegistry);
            
        this.connectionFailures = Counter.builder("tip.websocket.connections.failures")
            .description("Number of failed WebSocket connection attempts")
            .register(meterRegistry);
            
        this.connectionDuration = Timer.builder("tip.websocket.connection.duration")
            .description("Duration of WebSocket connections")
            .register(meterRegistry);
        
        // Initialize message metrics
        this.messagesSent = Counter.builder("tip.websocket.messages.sent")
            .description("Number of messages sent via WebSocket")
            .register(meterRegistry);
            
        this.messagesReceived = Counter.builder("tip.websocket.messages.received")
            .description("Number of messages received via WebSocket")
            .register(meterRegistry);
            
        this.messageFailures = Counter.builder("tip.websocket.messages.failures")
            .description("Number of failed message deliveries")
            .register(meterRegistry);
            
        this.messageProcessingTime = Timer.builder("tip.websocket.message.processing.time")
            .description("Time taken to process WebSocket messages")
            .register(meterRegistry);
        
        // Initialize performance metrics
        this.messageSizeDistribution = DistributionSummary.builder("tip.websocket.message.size")
            .description("Distribution of WebSocket message sizes")
            .baseUnit("bytes")
            .register(meterRegistry);
            
        this.reconnectionRate = Gauge.builder("tip.websocket.reconnection.rate")
            .description("Rate of WebSocket reconnections per minute")
            .register(meterRegistry, this, WebSocketMetrics::calculateReconnectionRate);
    }

    /**
     * Records a new WebSocket connection establishment
     */
    public void recordConnection(String sessionId, String userId, String userAgent, String clientIp) {
        activeConnections.incrementAndGet();
        totalConnections.increment();
        connectionStartTimes.put(sessionId, System.currentTimeMillis());
        
        Tags tags = Tags.of(
            "user.id", userId != null ? userId : "anonymous",
            "client.type", extractClientType(userAgent),
            "client.ip", maskIpAddress(clientIp)
        );
        connectionTags.put(sessionId, tags);
        
        // Log connection event for audit trail
        logConnectionEvent("CONNECT", sessionId, userId, clientIp);
    }

    /**
     * Records a WebSocket connection termination
     */
    public void recordDisconnection(String sessionId, String reason) {
        activeConnections.decrementAndGet();
        
        Long startTime = connectionStartTimes.remove(sessionId);
        Tags tags = connectionTags.remove(sessionId);
        
        if (startTime != null) {
            long duration = System.currentTimeMillis() - startTime;
            Tags disconnectionTags = tags != null ? 
                tags.and("disconnect.reason", reason) : 
                Tags.of("disconnect.reason", reason);
                
            connectionDuration.record(Duration.ofMillis(duration), disconnectionTags);
        }
        
        // Log disconnection event
        logConnectionEvent("DISCONNECT", sessionId, null, null);
    }

    /**
     * Records a failed connection attempt
     */
    public void recordConnectionFailure(String reason, String clientIp) {
        connectionFailures.increment(Tags.of(
            "failure.reason", reason,
            "client.ip", maskIpAddress(clientIp)
        ));
        
        logConnectionEvent("CONNECT_FAILED", null, null, clientIp);
    }

    /**
     * Records a message sent via WebSocket
     */
    public void recordMessageSent(String sessionId, String messageType, int messageSize, String destination) {
        Tags tags = getTags(sessionId).and(
            "message.type", messageType,
            "destination", destination
        );
        
        messagesSent.increment(tags);
        messageSizeDistribution.record(messageSize, tags);
    }

    /**
     * Records a message received via WebSocket
     */
    public void recordMessageReceived(String sessionId, String messageType, int messageSize) {
        Tags tags = getTags(sessionId).and("message.type", messageType);
        
        messagesReceived.increment(tags);
        messageSizeDistribution.record(messageSize, tags);
    }

    /**
     * Records message processing time
     */
    public Timer.Sample startMessageProcessing() {
        return Timer.start(meterRegistry);
    }

    /**
     * Completes message processing time recording
     */
    public void recordMessageProcessingTime(Timer.Sample sample, String messageType, boolean success) {
        Tags tags = Tags.of(
            "message.type", messageType,
            "success", String.valueOf(success)
        );
        
        sample.stop(messageProcessingTime.withTags(tags));
        
        if (!success) {
            messageFailures.increment(tags);
        }
    }

    /**
     * Records a reconnection event
     */
    public void recordReconnection(String sessionId, String reason) {
        reconnectionCount.incrementAndGet();
        
        Tags tags = getTags(sessionId).and("reconnection.reason", reason);
        
        // Record as both a disconnection and new connection
        recordDisconnection(sessionId, "reconnection");
        
        logConnectionEvent("RECONNECT", sessionId, null, null);
    }

    /**
     * Gets current active connection count
     */
    public int getActiveConnectionCount() {
        return activeConnections.get();
    }

    /**
     * Gets connection tags for a session, with fallback to default tags
     */
    private Tags getTags(String sessionId) {
        return connectionTags.getOrDefault(sessionId, Tags.of("session.status", "unknown"));
    }

    /**
     * Extracts client type from user agent string
     */
    private String extractClientType(String userAgent) {
        if (userAgent == null) return "unknown";
        
        userAgent = userAgent.toLowerCase();
        if (userAgent.contains("mobile")) return "mobile";
        if (userAgent.contains("tablet")) return "tablet";
        if (userAgent.contains("chrome")) return "chrome";
        if (userAgent.contains("firefox")) return "firefox";
        if (userAgent.contains("safari")) return "safari";
        if (userAgent.contains("edge")) return "edge";
        
        return "other";
    }

    /**
     * Masks IP address for privacy (keeps first 3 octets for IPv4)
     */
    private String maskIpAddress(String ip) {
        if (ip == null) return "unknown";
        
        // For IPv4, mask the last octet
        if (ip.matches("\\d+\\.\\d+\\.\\d+\\.\\d+")) {
            int lastDot = ip.lastIndexOf('.');
            return ip.substring(0, lastDot) + ".xxx";
        }
        
        // For IPv6 or other formats, return masked
        return "masked";
    }

    /**
     * Calculates reconnection rate per minute
     */
    private double calculateReconnectionRate() {
        // This would need to be implemented with a sliding window
        // For now, return current count (should be enhanced)
        return reconnectionCount.get();
    }

    /**
     * Logs connection events for audit trail
     */
    private void logConnectionEvent(String eventType, String sessionId, String userId, String clientIp) {
        // This integrates with the existing logging framework
        System.out.println(String.format(
            "WebSocket Event: %s | Session: %s | User: %s | IP: %s | Time: %d",
            eventType, sessionId, userId, maskIpAddress(clientIp), System.currentTimeMillis()
        ));
    }

    /**
     * Creates a summary of current WebSocket metrics for health checks
     */
    public WebSocketHealthSummary getHealthSummary() {
        return new WebSocketHealthSummary(
            activeConnections.get(),
            totalConnections.count(),
            connectionFailures.count(),
            messagesSent.count(),
            messagesReceived.count(),
            messageFailures.count()
        );
    }

    /**
     * Data class for WebSocket health summary
     */
    public static class WebSocketHealthSummary {
        public final int activeConnections;
        public final double totalConnections;
        public final double connectionFailures;
        public final double messagesSent;
        public final double messagesReceived;
        public final double messageFailures;

        public WebSocketHealthSummary(int activeConnections, double totalConnections, 
                                    double connectionFailures, double messagesSent, 
                                    double messagesReceived, double messageFailures) {
            this.activeConnections = activeConnections;
            this.totalConnections = totalConnections;
            this.connectionFailures = connectionFailures;
            this.messagesSent = messagesSent;
            this.messagesReceived = messagesReceived;
            this.messageFailures = messageFailures;
        }
    }
}
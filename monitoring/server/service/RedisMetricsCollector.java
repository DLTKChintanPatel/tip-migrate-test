package com.tiptech.tipqaweb.monitoring;

import io.micrometer.core.instrument.*;
import org.springframework.stereotype.Component;

import java.time.Duration;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ConcurrentMap;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.AtomicLong;

/**
 * Redis pub/sub performance metrics collector for the TIP application.
 * Monitors distributed messaging performance, channel utilization,
 * and connection pool metrics for the Redis-based lock synchronization system.
 */
@Component
public class RedisMetricsCollector {

    private final MeterRegistry meterRegistry;
    
    // Connection metrics
    private final AtomicInteger activeConnections;
    private final Counter totalConnections;
    private final Counter connectionFailures;
    private final Timer connectionLatency;
    
    // Publishing metrics
    private final Counter messagesPublished;
    private final Counter publishFailures;
    private final Timer publishLatency;
    private final DistributionSummary messageSize;
    
    // Subscription metrics
    private final Counter messagesConsumed;
    private final Counter subscriptionFailures;
    private final Timer messageProcessingTime;
    
    // Channel metrics
    private final ConcurrentMap<String, AtomicInteger> activeChannels;
    private final ConcurrentMap<String, AtomicLong> channelMessageCounts;
    
    // Performance metrics
    private final Gauge connectionPoolSize;
    private final AtomicInteger poolSize;
    private final Timer redisOperationLatency;
    private final Counter timeoutEvents;
    
    // Lock-specific Redis metrics
    private final Counter lockChannelMessages;
    private final Timer lockSynchronizationTime;

    public RedisMetricsCollector(MeterRegistry meterRegistry) {
        this.meterRegistry = meterRegistry;
        this.activeChannels = new ConcurrentHashMap<>();
        this.channelMessageCounts = new ConcurrentHashMap<>();
        this.poolSize = new AtomicInteger(0);
        
        // Initialize connection metrics
        this.activeConnections = meterRegistry.gauge(
            "tip.redis.connections.active", new AtomicInteger(0));
            
        this.totalConnections = Counter.builder("tip.redis.connections.total")
            .description("Total Redis connections established")
            .register(meterRegistry);
            
        this.connectionFailures = Counter.builder("tip.redis.connections.failures")
            .description("Failed Redis connection attempts")
            .register(meterRegistry);
            
        this.connectionLatency = Timer.builder("tip.redis.connection.latency")
            .description("Redis connection establishment time")
            .register(meterRegistry);
        
        // Initialize publishing metrics
        this.messagesPublished = Counter.builder("tip.redis.messages.published")
            .description("Messages published to Redis channels")
            .register(meterRegistry);
            
        this.publishFailures = Counter.builder("tip.redis.publish.failures")
            .description("Failed message publish attempts")
            .register(meterRegistry);
            
        this.publishLatency = Timer.builder("tip.redis.publish.latency")
            .description("Time to publish messages to Redis")
            .register(meterRegistry);
            
        this.messageSize = DistributionSummary.builder("tip.redis.message.size")
            .description("Size distribution of Redis messages")
            .baseUnit("bytes")
            .publishPercentiles(0.5, 0.75, 0.95, 0.99)
            .register(meterRegistry);
        
        // Initialize subscription metrics
        this.messagesConsumed = Counter.builder("tip.redis.messages.consumed")
            .description("Messages consumed from Redis channels")
            .register(meterRegistry);
            
        this.subscriptionFailures = Counter.builder("tip.redis.subscription.failures")
            .description("Failed subscription attempts")
            .register(meterRegistry);
            
        this.messageProcessingTime = Timer.builder("tip.redis.message.processing.time")
            .description("Time to process consumed messages")
            .register(meterRegistry);
        
        // Initialize performance metrics
        this.connectionPoolSize = Gauge.builder("tip.redis.connection.pool.size")
            .description("Current Redis connection pool size")
            .register(meterRegistry, poolSize, AtomicInteger::get);
            
        this.redisOperationLatency = Timer.builder("tip.redis.operation.latency")
            .description("Redis operation execution time")
            .register(meterRegistry);
            
        this.timeoutEvents = Counter.builder("tip.redis.timeouts")
            .description("Redis operation timeout events")
            .register(meterRegistry);
        
        // Initialize lock-specific metrics
        this.lockChannelMessages = Counter.builder("tip.redis.lock.channel.messages")
            .description("Messages sent/received on lock synchronization channels")
            .register(meterRegistry);
            
        this.lockSynchronizationTime = Timer.builder("tip.redis.lock.synchronization.time")
            .description("Time for lock state synchronization across servers")
            .register(meterRegistry);
    }

    /**
     * Records a Redis connection establishment
     */
    public void recordConnection(String connectionId, String host, int port) {
        activeConnections.incrementAndGet();
        totalConnections.increment(Tags.of("host", host, "port", String.valueOf(port)));
        
        logRedisEvent("CONNECTION_ESTABLISHED", connectionId, host + ":" + port);
    }

    /**
     * Records a Redis connection failure
     */
    public void recordConnectionFailure(String host, int port, String reason, Duration attemptDuration) {
        Tags tags = Tags.of(
            "host", host,
            "port", String.valueOf(port),
            "failure.reason", reason
        );
        
        connectionFailures.increment(tags);
        connectionLatency.record(attemptDuration, tags);
        
        logRedisEvent("CONNECTION_FAILED", null, host + ":" + port);
    }

    /**
     * Records a Redis connection termination
     */
    public void recordDisconnection(String connectionId, String reason) {
        activeConnections.decrementAndGet();
        
        logRedisEvent("CONNECTION_CLOSED", connectionId, reason);
    }

    /**
     * Records a message publication to Redis
     */
    public void recordMessagePublished(String channel, int messageSize, Duration publishTime, boolean success) {
        Tags tags = Tags.of(
            "channel", sanitizeChannelName(channel),
            "success", String.valueOf(success)
        );
        
        if (success) {
            messagesPublished.increment(tags);
            publishLatency.record(publishTime, tags);
            this.messageSize.record(messageSize, tags);
            
            // Update channel metrics
            updateChannelMetrics(channel, true);
            
            // Track lock channel specifically
            if (isLockChannel(channel)) {
                lockChannelMessages.increment(Tags.of("operation", "publish"));
            }
        } else {
            publishFailures.increment(tags);
        }
        
        logRedisEvent("MESSAGE_PUBLISHED", channel, success ? "SUCCESS" : "FAILED");
    }

    /**
     * Records a message consumption from Redis
     */
    public void recordMessageConsumed(String channel, int messageSize, Duration processingTime, boolean success) {
        Tags tags = Tags.of(
            "channel", sanitizeChannelName(channel),
            "success", String.valueOf(success)
        );
        
        messagesConsumed.increment(tags);
        
        if (success) {
            messageProcessingTime.record(processingTime, tags);
            this.messageSize.record(messageSize, tags);
            
            // Update channel metrics
            updateChannelMetrics(channel, false);
            
            // Track lock channel specifically
            if (isLockChannel(channel)) {
                lockChannelMessages.increment(Tags.of("operation", "consume"));
            }
        } else {
            // Record processing failure but still count as consumed
            subscriptionFailures.increment(tags);
        }
        
        logRedisEvent("MESSAGE_CONSUMED", channel, success ? "SUCCESS" : "FAILED");
    }

    /**
     * Records Redis operation latency (GET, SET, etc.)
     */
    public void recordOperationLatency(String operation, Duration latency, boolean success) {
        Tags tags = Tags.of(
            "operation", operation,
            "success", String.valueOf(success)
        );
        
        redisOperationLatency.record(latency, tags);
        
        if (!success) {
            logRedisEvent("OPERATION_FAILED", operation, "TIMEOUT_OR_ERROR");
        }
    }

    /**
     * Records a Redis operation timeout
     */
    public void recordTimeout(String operation, String context) {
        Tags tags = Tags.of(
            "operation", operation,
            "context", context
        );
        
        timeoutEvents.increment(tags);
        
        logRedisEvent("OPERATION_TIMEOUT", operation, context);
    }

    /**
     * Records lock synchronization metrics
     */
    public void recordLockSynchronization(String lockKey, Duration synchronizationTime, 
                                        int serverCount, boolean success) {
        Tags tags = Tags.of(
            "servers.count", String.valueOf(serverCount),
            "success", String.valueOf(success)
        );
        
        if (success) {
            lockSynchronizationTime.record(synchronizationTime, tags);
        }
        
        logRedisEvent("LOCK_SYNCHRONIZATION", lockKey, 
                     success ? "SUCCESS" : "FAILED");
    }

    /**
     * Updates connection pool size
     */
    public void updateConnectionPoolSize(int newSize) {
        poolSize.set(newSize);
    }

    /**
     * Records subscription to a Redis channel
     */
    public void recordSubscription(String channel, boolean success) {
        if (success) {
            activeChannels.computeIfAbsent(channel, k -> 
                meterRegistry.gauge("tip.redis.channels.active", 
                                  Tags.of("channel", sanitizeChannelName(k)), 
                                  new AtomicInteger(0))
            ).incrementAndGet();
        } else {
            subscriptionFailures.increment(Tags.of("channel", sanitizeChannelName(channel)));
        }
        
        logRedisEvent("CHANNEL_SUBSCRIPTION", channel, success ? "SUCCESS" : "FAILED");
    }

    /**
     * Records unsubscription from a Redis channel
     */
    public void recordUnsubscription(String channel) {
        AtomicInteger channelCounter = activeChannels.get(channel);
        if (channelCounter != null) {
            channelCounter.decrementAndGet();
        }
        
        logRedisEvent("CHANNEL_UNSUBSCRIPTION", channel, "SUCCESS");
    }

    /**
     * Gets current Redis metrics summary
     */
    public RedisHealthSummary getHealthSummary() {
        return new RedisHealthSummary(
            activeConnections.get(),
            totalConnections.count(),
            connectionFailures.count(),
            messagesPublished.count(),
            messagesConsumed.count(),
            publishFailures.count() + subscriptionFailures.count(),
            poolSize.get(),
            activeChannels.size()
        );
    }

    /**
     * Gets channel-specific statistics
     */
    public java.util.Map<String, ChannelStats> getChannelStatistics() {
        java.util.Map<String, ChannelStats> stats = new java.util.HashMap<>();
        
        activeChannels.forEach((channel, activeCount) -> {
            AtomicLong messageCount = channelMessageCounts.get(channel);
            stats.put(channel, new ChannelStats(
                channel,
                activeCount.get(),
                messageCount != null ? messageCount.get() : 0
            ));
        });
        
        return stats;
    }

    /**
     * Updates channel-specific metrics
     */
    private void updateChannelMetrics(String channel, boolean isPublish) {
        channelMessageCounts.computeIfAbsent(channel, k -> new AtomicLong(0))
                           .incrementAndGet();
    }

    /**
     * Checks if a channel is used for lock synchronization
     */
    private boolean isLockChannel(String channel) {
        return channel != null && channel.contains("lock_record");
    }

    /**
     * Sanitizes channel name for metrics (removes sensitive data)
     */
    private String sanitizeChannelName(String channel) {
        if (channel == null) return "unknown";
        
        // Keep only the channel pattern, remove specific IDs
        if (channel.matches(".*\\d+.*")) {
            return channel.replaceAll("\\d+", "XXX");
        }
        
        return channel;
    }

    /**
     * Logs Redis events for audit trail
     */
    private void logRedisEvent(String eventType, String context, String details) {
        System.out.println(String.format(
            "Redis Event: %s | Context: %s | Details: %s | Time: %d",
            eventType, context, details, System.currentTimeMillis()
        ));
    }

    /**
     * Data class for Redis health summary
     */
    public static class RedisHealthSummary {
        public final int activeConnections;
        public final double totalConnections;
        public final double connectionFailures;
        public final double messagesPublished;
        public final double messagesConsumed;
        public final double totalFailures;
        public final int connectionPoolSize;
        public final int activeChannels;

        public RedisHealthSummary(int activeConnections, double totalConnections, 
                                double connectionFailures, double messagesPublished, 
                                double messagesConsumed, double totalFailures, 
                                int connectionPoolSize, int activeChannels) {
            this.activeConnections = activeConnections;
            this.totalConnections = totalConnections;
            this.connectionFailures = connectionFailures;
            this.messagesPublished = messagesPublished;
            this.messagesConsumed = messagesConsumed;
            this.totalFailures = totalFailures;
            this.connectionPoolSize = connectionPoolSize;
            this.activeChannels = activeChannels;
        }
    }

    /**
     * Data class for channel-specific statistics
     */
    public static class ChannelStats {
        public final String channelName;
        public final int activeSubscriptions;
        public final long totalMessages;

        public ChannelStats(String channelName, int activeSubscriptions, long totalMessages) {
            this.channelName = channelName;
            this.activeSubscriptions = activeSubscriptions;
            this.totalMessages = totalMessages;
        }
    }
}
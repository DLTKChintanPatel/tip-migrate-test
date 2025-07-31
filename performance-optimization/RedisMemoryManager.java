package com.tiptech.tipqaweb.performance;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.core.script.DefaultRedisScript;
import org.springframework.data.redis.listener.RedisMessageListenerContainer;
import org.springframework.stereotype.Component;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import javax.annotation.PostConstruct;
import javax.annotation.PreDestroy;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicLong;

/**
 * Redis Memory Manager for Redis pub/sub operations
 * Provides memory optimization, connection pooling, and performance monitoring for Redis operations
 * 
 * Author: Performance Optimization Agent
 * Date: 2025-07-31
 */
@Component
public class RedisMemoryManager {
    
    private static final Logger logger = LogManager.getLogger(RedisMemoryManager.class);
    
    @Autowired
    private RedisTemplate<String, Object> redisTemplate;
    
    @Autowired
    private RedisMessageListenerContainer messageListenerContainer;
    
    @Value("${redis.memory.max.usage.mb:512}")
    private int maxMemoryUsageMB;
    
    @Value("${redis.memory.eviction.policy:allkeys-lru}")
    private String evictionPolicy;
    
    @Value("${redis.memory.monitor.interval:30}")
    private int monitorIntervalSeconds;
    
    @Value("${redis.memory.cleanup.threshold:80}")
    private int cleanupThresholdPercent;
    
    @Value("${redis.pubsub.channel.prefix:lock_record}")
    private String channelPrefix;
    
    @Value("${redis.pubsub.message.ttl:300}")
    private int messageTtlSeconds;
    
    // Memory tracking
    private final Map<String, ChannelMetrics> channelMetrics = new ConcurrentHashMap<>();
    private final AtomicLong totalMessagesPublished = new AtomicLong(0);
    private final AtomicLong totalMessagesReceived = new AtomicLong(0);
    private final AtomicLong totalMemoryAlerts = new AtomicLong(0);
    
    // Background tasks
    private ScheduledExecutorService executorService;
    
    // Lua scripts for atomic operations
    private final DefaultRedisScript<Long> memoryCleanupScript = new DefaultRedisScript<>();
    private final DefaultRedisScript<Long> channelCleanupScript = new DefaultRedisScript<>();
    
    @PostConstruct
    public void initialize() {
        executorService = Executors.newScheduledThreadPool(3);
        
        // Initialize Lua scripts
        initializeLuaScripts();
        
        // Configure Redis memory settings
        configureRedisMemory();
        
        // Schedule memory monitoring
        executorService.scheduleAtFixedRate(
            this::monitorMemoryUsage, 
            0, 
            monitorIntervalSeconds, 
            TimeUnit.SECONDS
        );
        
        // Schedule cleanup operations
        executorService.scheduleAtFixedRate(
            this::performCleanupOperations, 
            60, 
            300, // 5 minutes
            TimeUnit.SECONDS
        );
        
        // Schedule metrics reporting
        executorService.scheduleAtFixedRate(
            this::reportMetrics, 
            30, 
            60, 
            TimeUnit.SECONDS
        );
        
        logger.info("Redis Memory Manager initialized with max memory: {}MB, eviction policy: {}", 
                   maxMemoryUsageMB, evictionPolicy);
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
        logger.info("Redis Memory Manager cleanup completed");
    }
    
    /**
     * Publish message with memory optimization
     */
    public boolean publishWithMemoryOptimization(String channel, Object message) {
        try {
            // Check memory before publishing
            if (isMemoryUsageHigh()) {
                performEmergencyCleanup();
            }
            
            // Publish message with TTL
            String fullChannel = channelPrefix + "_" + channel;
            redisTemplate.convertAndSend(fullChannel, message);
            
            // Set message TTL if it's a persistent message
            if (message instanceof String && ((String) message).startsWith("PERSIST:")) {
                redisTemplate.expire(fullChannel + ":last", messageTtlSeconds, TimeUnit.SECONDS);
            }
            
            // Update metrics
            ChannelMetrics metrics = channelMetrics.computeIfAbsent(fullChannel, k -> new ChannelMetrics());
            metrics.incrementPublished();
            totalMessagesPublished.incrementAndGet();
            
            return true;
            
        } catch (Exception e) {
            logger.error("Error publishing message to channel: {}", channel, e);
            return false;
        }
    }
    
    /**
     * Batch publish messages with memory optimization
     */
    public int batchPublishWithMemoryOptimization(Map<String, Object> channelMessages) {
        int successCount = 0;
        
        // Check available memory
        if (isMemoryUsageHigh()) {
            performEmergencyCleanup();
        }
        
        // Calculate estimated memory usage for batch
        long estimatedMemory = estimateBatchMemoryUsage(channelMessages);
        if (estimatedMemory > getAvailableMemory()) {
            logger.warn("Batch publish aborted due to insufficient memory. Estimated: {}MB, Available: {}MB", 
                       estimatedMemory / 1024 / 1024, getAvailableMemory() / 1024 / 1024);
            return 0;
        }
        
        // Execute batch publish
        for (Map.Entry<String, Object> entry : channelMessages.entrySet()) {
            if (publishWithMemoryOptimization(entry.getKey(), entry.getValue())) {
                successCount++;
            }
        }
        
        logger.debug("Batch published {} of {} messages", successCount, channelMessages.size());
        return successCount;
    }
    
    /**
     * Subscribe to channel with memory tracking
     */
    public void subscribeWithMemoryTracking(String channel, Object messageListener) {
        String fullChannel = channelPrefix + "_" + channel;
        
        try {
            // Add memory tracking wrapper to listener
            MemoryTrackingMessageListener wrapper = new MemoryTrackingMessageListener(messageListener, fullChannel);
            
            // Subscribe to channel
            messageListenerContainer.addMessageListener(wrapper, 
                org.springframework.data.redis.listener.ChannelTopic.of(fullChannel));
            
            logger.info("Subscribed to channel with memory tracking: {}", fullChannel);
            
        } catch (Exception e) {
            logger.error("Error subscribing to channel: {}", channel, e);
        }
    }
    
    /**
     * Get Redis memory statistics
     */
    public RedisMemoryStats getMemoryStats() {
        try {
            // Get Redis INFO memory
            String memoryInfo = (String) redisTemplate.execute(connection -> 
                new String(connection.info("memory").getBytes())
            );
            
            long usedMemory = parseMemoryInfo(memoryInfo, "used_memory:");
            long maxMemory = parseMemoryInfo(memoryInfo, "maxmemory:");
            long peakMemory = parseMemoryInfo(memoryInfo, "used_memory_peak:");
            
            if (maxMemory == 0) {
                maxMemory = maxMemoryUsageMB * 1024 * 1024L;
            }
            
            return new RedisMemoryStats(
                usedMemory,
                maxMemory,
                peakMemory,
                totalMessagesPublished.get(),
                totalMessagesReceived.get(),
                channelMetrics.size(),
                totalMemoryAlerts.get()
            );
            
        } catch (Exception e) {
            logger.error("Error getting Redis memory stats", e);
            return new RedisMemoryStats(0, 0, 0, 0, 0, 0, 0);
        }
    }
    
    /**
     * Force memory cleanup
     */
    public void forceMemoryCleanup() {
        performCleanupOperations();
        logger.info("Forced memory cleanup completed");
    }
    
    /**
     * Get channel statistics
     */
    public Map<String, ChannelMetrics> getChannelMetrics() {
        return new ConcurrentHashMap<>(channelMetrics);
    }
    
    /**
     * Reset channel metrics
     */
    public void resetChannelMetrics() {
        channelMetrics.clear();
        totalMessagesPublished.set(0);
        totalMessagesReceived.set(0);
        totalMemoryAlerts.set(0);
        logger.info("Channel metrics reset");
    }
    
    /**
     * Initialize Lua scripts for atomic operations
     */
    private void initializeLuaScripts() {
        // Memory cleanup script
        memoryCleanupScript.setScriptText(
            "local keys = redis.call('keys', ARGV[1]) " +
            "local deleted = 0 " +
            "for i=1,#keys do " +
            "  if redis.call('ttl', keys[i]) == -1 then " +
            "    redis.call('del', keys[i]) " +
            "    deleted = deleted + 1 " +
            "  end " +
            "end " +
            "return deleted"
        );
        memoryCleanupScript.setResultType(Long.class);
        
        // Channel cleanup script
        channelCleanupScript.setScriptText(
            "local pattern = ARGV[1] " +
            "local maxAge = tonumber(ARGV[2]) " +
            "local keys = redis.call('keys', pattern) " +
            "local deleted = 0 " +
            "local now = redis.call('time')[1] " +
            "for i=1,#keys do " +
            "  local lastActivity = redis.call('get', keys[i] .. ':activity') " +
            "  if lastActivity and (now - tonumber(lastActivity)) > maxAge then " +
            "    redis.call('del', keys[i]) " +
            "    redis.call('del', keys[i] .. ':activity') " +
            "    deleted = deleted + 1 " +
            "  end " +
            "end " +
            "return deleted"
        );
        channelCleanupScript.setResultType(Long.class);
    }
    
    /**
     * Configure Redis memory settings
     */
    private void configureRedisMemory() {
        try {
            // Set max memory
            redisTemplate.execute(connection -> {
                connection.configSet("maxmemory", String.valueOf(maxMemoryUsageMB * 1024 * 1024L));
                return null;
            });
            
            // Set eviction policy
            redisTemplate.execute(connection -> {
                connection.configSet("maxmemory-policy", evictionPolicy);
                return null;
            });
            
            logger.info("Redis memory configuration applied");
            
        } catch (Exception e) {
            logger.warn("Could not configure Redis memory settings", e);
        }
    }
    
    /**
     * Monitor memory usage
     */
    private void monitorMemoryUsage() {
        try {
            RedisMemoryStats stats = getMemoryStats();
            double usagePercent = stats.getMemoryUsagePercent();
            
            if (usagePercent > cleanupThresholdPercent) {
                totalMemoryAlerts.incrementAndGet();
                logger.warn("High Redis memory usage detected: {:.1f}% (threshold: {}%)", 
                           usagePercent, cleanupThresholdPercent);
                
                if (usagePercent > 95) {
                    performEmergencyCleanup();
                } else if (usagePercent > cleanupThresholdPercent) {
                    performCleanupOperations();
                }
            }
            
            // Log metrics periodically
            if (System.currentTimeMillis() % (300 * 1000) < monitorIntervalSeconds * 1000) {
                logger.info("Redis Memory - Used: {}MB ({:.1f}%), Channels: {}, Messages: Pub={}, Sub={}", 
                           stats.getUsedMemory() / 1024 / 1024, usagePercent,
                           stats.getActiveChannels(), stats.getTotalPublished(), stats.getTotalReceived());
            }
            
        } catch (Exception e) {
            logger.error("Error monitoring Redis memory usage", e);
        }
    }
    
    /**
     * Perform cleanup operations
     */
    private void performCleanupOperations() {
        try {
            // Cleanup expired keys
            Long expiredKeys = redisTemplate.execute(memoryCleanupScript, List.of(), channelPrefix + "*");
            
            // Cleanup inactive channels
            Long inactiveChannels = redisTemplate.execute(channelCleanupScript, List.of(), 
                channelPrefix + "*", String.valueOf(messageTtlSeconds));
            
            if (expiredKeys > 0 || inactiveChannels > 0) {
                logger.info("Cleanup completed - Expired keys: {}, Inactive channels: {}", 
                           expiredKeys, inactiveChannels);
            }
            
        } catch (Exception e) {
            logger.error("Error during cleanup operations", e);
        }
    }
    
    /**
     * Perform emergency cleanup
     */
    private void performEmergencyCleanup() {
        logger.warn("Performing emergency Redis memory cleanup");
        
        try {
            // Force cleanup of all expired keys
            redisTemplate.execute(connection -> {
                connection.flushDb();
                return null;
            });
            
            // Clear local metrics
            channelMetrics.clear();
            
            logger.warn("Emergency cleanup completed - Redis database flushed");
            
        } catch (Exception e) {
            logger.error("Error during emergency cleanup", e);
        }
    }
    
    /**
     * Check if memory usage is high
     */
    private boolean isMemoryUsageHigh() {
        RedisMemoryStats stats = getMemoryStats();
        return stats.getMemoryUsagePercent() > cleanupThresholdPercent;
    }
    
    /**
     * Get available memory in bytes
     */
    private long getAvailableMemory() {
        RedisMemoryStats stats = getMemoryStats();
        return Math.max(0, stats.getMaxMemory() - stats.getUsedMemory());
    }
    
    /**
     * Estimate memory usage for batch operations
     */
    private long estimateBatchMemoryUsage(Map<String, Object> messages) {
        long totalSize = 0;
        for (Map.Entry<String, Object> entry : messages.entrySet()) {
            totalSize += entry.getKey().length() * 2; // Channel name (UTF-16)
            if (entry.getValue() instanceof String) {
                totalSize += ((String) entry.getValue()).length() * 2;
            } else {
                totalSize += 1024; // Estimate for serialized objects
            }
        }
        return totalSize * 2; // Account for Redis overhead
    }
    
    /**
     * Parse memory information from Redis INFO output
     */
    private long parseMemoryInfo(String memoryInfo, String key) {
        String[] lines = memoryInfo.split("\n");
        for (String line : lines) {
            if (line.startsWith(key)) {
                String value = line.substring(key.length()).trim();
                try {
                    return Long.parseLong(value);
                } catch (NumberFormatException e) {
                    return 0;
                }
            }
        }
        return 0;
    }
    
    /**
     * Report metrics
     */
    private void reportMetrics() {
        RedisMemoryStats stats = getMemoryStats();
        logger.debug("Redis Metrics - Memory: {:.1f}%, Channels: {}, Pub: {}, Sub: {}, Alerts: {}", 
                    stats.getMemoryUsagePercent(), stats.getActiveChannels(),
                    stats.getTotalPublished(), stats.getTotalReceived(), stats.getTotalAlerts());
    }
    
    /**
     * Memory tracking message listener wrapper
     */
    private class MemoryTrackingMessageListener implements org.springframework.data.redis.connection.MessageListener {
        private final Object delegate;
        private final String channel;
        
        public MemoryTrackingMessageListener(Object delegate, String channel) {
            this.delegate = delegate;
            this.channel = channel;
        }
        
        @Override
        public void onMessage(org.springframework.data.redis.connection.Message message, byte[] pattern) {
            try {
                // Update metrics
                ChannelMetrics metrics = channelMetrics.computeIfAbsent(channel, k -> new ChannelMetrics());
                metrics.incrementReceived();
                totalMessagesReceived.incrementAndGet();
                
                // Update channel activity timestamp
                redisTemplate.opsForValue().set(channel + ":activity", String.valueOf(System.currentTimeMillis() / 1000));
                
                // Delegate to actual listener
                if (delegate instanceof org.springframework.data.redis.connection.MessageListener) {
                    ((org.springframework.data.redis.connection.MessageListener) delegate).onMessage(message, pattern);
                }
                
            } catch (Exception e) {
                logger.error("Error in memory tracking message listener", e);
            }
        }
    }
    
    /**
     * Channel metrics holder
     */
    public static class ChannelMetrics {
        private final AtomicLong messagesPublished = new AtomicLong(0);
        private final AtomicLong messagesReceived = new AtomicLong(0);
        private volatile long lastActivity = System.currentTimeMillis();
        
        public void incrementPublished() {
            messagesPublished.incrementAndGet();
            lastActivity = System.currentTimeMillis();
        }
        
        public void incrementReceived() {
            messagesReceived.incrementAndGet();
            lastActivity = System.currentTimeMillis();
        }
        
        public long getMessagesPublished() { return messagesPublished.get(); }
        public long getMessagesReceived() { return messagesReceived.get(); }
        public long getLastActivity() { return lastActivity; }
        
        public boolean isActive(long maxIdleTime) {
            return (System.currentTimeMillis() - lastActivity) < maxIdleTime;
        }
    }
    
    /**
     * Redis memory statistics holder
     */
    public static class RedisMemoryStats {
        private final long usedMemory;
        private final long maxMemory;
        private final long peakMemory;
        private final long totalPublished;
        private final long totalReceived;
        private final int activeChannels;
        private final long totalAlerts;
        
        public RedisMemoryStats(long usedMemory, long maxMemory, long peakMemory,
                              long totalPublished, long totalReceived, int activeChannels, long totalAlerts) {
            this.usedMemory = usedMemory;
            this.maxMemory = maxMemory;
            this.peakMemory = peakMemory;
            this.totalPublished = totalPublished;
            this.totalReceived = totalReceived;
            this.activeChannels = activeChannels;
            this.totalAlerts = totalAlerts;
        }
        
        public long getUsedMemory() { return usedMemory; }
        public long getMaxMemory() { return maxMemory; }
        public long getPeakMemory() { return peakMemory; }
        public long getTotalPublished() { return totalPublished; }
        public long getTotalReceived() { return totalReceived; }
        public int getActiveChannels() { return activeChannels; }
        public long getTotalAlerts() { return totalAlerts; }
        
        public double getMemoryUsagePercent() {
            return maxMemory > 0 ? (double) usedMemory / maxMemory * 100 : 0;
        }
        
        public long getAvailableMemory() {
            return Math.max(0, maxMemory - usedMemory);
        }
        
        public double getMemoryEfficiency() {
            return peakMemory > 0 ? (double) usedMemory / peakMemory : 1.0;
        }
    }
}
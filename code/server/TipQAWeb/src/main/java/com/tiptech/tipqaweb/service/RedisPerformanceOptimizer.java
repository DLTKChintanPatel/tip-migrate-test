package com.tiptech.tipqaweb.service;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

import jakarta.annotation.PostConstruct;
import java.time.Duration;
import java.util.concurrent.*;
import java.util.concurrent.atomic.AtomicLong;

@Service
public class RedisPerformanceOptimizer {
    
    private static final Logger logger = LogManager.getLogger(RedisPerformanceOptimizer.class);
    
    @Autowired(required = false)
    private RedisTemplate<String, Object> redisTemplate;
    
    @Value("${redis.performance.batch-size:100}")
    private int batchSize;
    
    @Value("${redis.performance.flush-interval:1000}")
    private long flushIntervalMs;
    
    @Value("${redis.performance.max-queue-size:10000}")
    private int maxQueueSize;
    
    @Value("${redis.performance.enabled:true}")
    private boolean performanceOptimizationEnabled;
    
    private BlockingQueue<PerformanceOperation> operationQueue;
    private ScheduledExecutorService scheduler;
    private ExecutorService batchProcessor;
    private final AtomicLong totalOperations = new AtomicLong(0);
    private final AtomicLong batchedOperations = new AtomicLong(0);
    private final AtomicLong failedOperations = new AtomicLong(0);
    
    @PostConstruct
    public void initialize() {
        if (!performanceOptimizationEnabled || redisTemplate == null) {
            logger.info("Redis performance optimization disabled or Redis not available");
            return;
        }
        
        operationQueue = new LinkedBlockingQueue<>(maxQueueSize);
        scheduler = Executors.newScheduledThreadPool(1, r -> {
            Thread t = new Thread(r, "Redis-Performance-Scheduler");
            t.setDaemon(true);
            return t;
        });
        
        batchProcessor = Executors.newFixedThreadPool(2, r -> {
            Thread t = new Thread(r, "Redis-Batch-Processor");
            t.setDaemon(true);
            return t;
        });
        
        startBatchProcessor();
        startPerformanceMonitoring();
        
        logger.info("Redis performance optimizer initialized - batch size: {}, flush interval: {}ms", 
                   batchSize, flushIntervalMs);
    }
    
    private void startBatchProcessor() {
        scheduler.scheduleAtFixedRate(() -> {
            try {
                processBatch();
            } catch (Exception e) {
                logger.error("Error in batch processing", e);
            }
        }, flushIntervalMs, flushIntervalMs, TimeUnit.MILLISECONDS);
    }
    
    private void startPerformanceMonitoring() {
        scheduler.scheduleAtFixedRate(() -> {
            try {
                logPerformanceMetrics();
            } catch (Exception e) {
                logger.error("Error in performance monitoring", e);
            }
        }, 60000, 60000, TimeUnit.MILLISECONDS); // Every minute
    }
    
    public boolean enqueueOperation(PerformanceOperation operation) {
        if (!performanceOptimizationEnabled || operationQueue == null) {
            return false;
        }
        
        boolean queued = operationQueue.offer(operation);
        if (queued) {
            totalOperations.incrementAndGet();
        } else {
            failedOperations.incrementAndGet();
            logger.warn("Operation queue full, dropping operation: {}", operation.getType());
        }
        
        return queued;
    }
    
    private void processBatch() {
        if (operationQueue.isEmpty()) {
            return;
        }
        
        batchProcessor.submit(() -> {
            try {
                java.util.List<PerformanceOperation> batch = new java.util.ArrayList<>();
                operationQueue.drainTo(batch, batchSize);
                
                if (!batch.isEmpty()) {
                    executeBatch(batch);
                    batchedOperations.addAndGet(batch.size());
                }
            } catch (Exception e) {
                logger.error("Error executing batch operations", e);
            }
        });
    }
    
    private void executeBatch(java.util.List<PerformanceOperation> batch) {
        long startTime = System.currentTimeMillis();
        
        try {
            redisTemplate.executePipelined((org.springframework.data.redis.core.RedisCallback<Object>) connection -> {
                for (PerformanceOperation operation : batch) {
                    switch (operation.getType()) {
                        case INCREMENT_METRIC:
                            redisTemplate.opsForValue().increment(operation.getKey(), operation.getValue());
                            break;
                        case SET_WITH_EXPIRY:
                            redisTemplate.opsForValue().set(operation.getKey(), operation.getData());
                            redisTemplate.expire(operation.getKey(), Duration.ofMillis(operation.getTtlMs()));
                            break;
                        case DELETE_KEY:
                            redisTemplate.delete(operation.getKey());
                            break;
                        case HASH_SET:
                            redisTemplate.opsForHash().put(operation.getKey(), operation.getHashKey(), operation.getData());
                            break;
                        default:
                            logger.warn("Unknown operation type: {}", operation.getType());
                    }
                }
                return null;
            });
            
            long duration = System.currentTimeMillis() - startTime;
            logger.debug("Executed batch of {} operations in {}ms", batch.size(), duration);
            
        } catch (Exception e) {
            logger.error("Failed to execute batch operations", e);
            failedOperations.addAndGet(batch.size());
        }
    }
    
    private void logPerformanceMetrics() {
        long total = totalOperations.get();
        long batched = batchedOperations.get();
        long failed = failedOperations.get();
        int queueSize = operationQueue != null ? operationQueue.size() : 0;
        
        logger.info("Redis Performance Metrics - Total: {}, Batched: {}, Failed: {}, Queue: {}", 
                   total, batched, failed, queueSize);
        
        if (total > 0) {
            double batchEfficiency = (double) batched / total * 100;
            double failureRate = (double) failed / total * 100;
            
            logger.info("Batch Efficiency: {:.2f}%, Failure Rate: {:.2f}%", batchEfficiency, failureRate);
        }
    }
    
    public void incrementMetric(String metricKey, long value) {
        PerformanceOperation operation = new PerformanceOperation(
            OperationType.INCREMENT_METRIC, metricKey, value, null, null, 0
        );
        enqueueOperation(operation);
    }
    
    public void setWithExpiry(String key, Object data, long ttlMs) {
        PerformanceOperation operation = new PerformanceOperation(
            OperationType.SET_WITH_EXPIRY, key, 0, data, null, ttlMs
        );
        enqueueOperation(operation);
    }
    
    public void deleteKey(String key) {
        PerformanceOperation operation = new PerformanceOperation(
            OperationType.DELETE_KEY, key, 0, null, null, 0
        );
        enqueueOperation(operation);
    }
    
    public void setHash(String key, String hashKey, Object data) {
        PerformanceOperation operation = new PerformanceOperation(
            OperationType.HASH_SET, key, 0, data, hashKey, 0
        );
        enqueueOperation(operation);
    }
    
    public PerformanceStats getPerformanceStats() {
        return new PerformanceStats(
            totalOperations.get(),
            batchedOperations.get(),
            failedOperations.get(),
            operationQueue != null ? operationQueue.size() : 0,
            maxQueueSize
        );
    }
    
    public void shutdown() {
        if (scheduler != null) {
            scheduler.shutdown();
        }
        if (batchProcessor != null) {
            batchProcessor.shutdown();
        }
        
        try {
            processBatch(); // Process remaining operations
        } catch (Exception e) {
            logger.error("Error processing final batch during shutdown", e);
        }
        
        logger.info("Redis performance optimizer shutdown completed");
    }
    
    public static class PerformanceOperation {
        private final OperationType type;
        private final String key;
        private final long value;
        private final Object data;
        private final String hashKey;
        private final long ttlMs;
        
        public PerformanceOperation(OperationType type, String key, long value, Object data, String hashKey, long ttlMs) {
            this.type = type;
            this.key = key;
            this.value = value;
            this.data = data;
            this.hashKey = hashKey;
            this.ttlMs = ttlMs;
        }
        
        // Getters
        public OperationType getType() { return type; }
        public String getKey() { return key; }
        public long getValue() { return value; }
        public Object getData() { return data; }
        public String getHashKey() { return hashKey; }
        public long getTtlMs() { return ttlMs; }
    }
    
    public enum OperationType {
        INCREMENT_METRIC,
        SET_WITH_EXPIRY,
        DELETE_KEY,
        HASH_SET
    }
    
    public static class PerformanceStats {
        private final long totalOperations;
        private final long batchedOperations;
        private final long failedOperations;
        private final int currentQueueSize;
        private final int maxQueueSize;
        
        public PerformanceStats(long totalOperations, long batchedOperations, long failedOperations, 
                              int currentQueueSize, int maxQueueSize) {
            this.totalOperations = totalOperations;
            this.batchedOperations = batchedOperations;
            this.failedOperations = failedOperations;
            this.currentQueueSize = currentQueueSize;
            this.maxQueueSize = maxQueueSize;
        }
        
        // Getters
        public long getTotalOperations() { return totalOperations; }
        public long getBatchedOperations() { return batchedOperations; }
        public long getFailedOperations() { return failedOperations; }
        public int getCurrentQueueSize() { return currentQueueSize; }
        public int getMaxQueueSize() { return maxQueueSize; }
        public double getBatchEfficiency() { 
            return totalOperations > 0 ? (double) batchedOperations / totalOperations * 100 : 0; 
        }
        public double getFailureRate() { 
            return totalOperations > 0 ? (double) failedOperations / totalOperations * 100 : 0; 
        }
    }
}
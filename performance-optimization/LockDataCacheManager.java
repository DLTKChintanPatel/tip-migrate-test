package com.tiptech.tipqadatamodel.performance;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.cache.annotation.CachePut;
import org.springframework.stereotype.Component;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import com.tiptech.tipqadatamodel.domain.GLockFile;
import com.tiptech.tipqaservices.dto.RecordLockStatusDTO;

import javax.annotation.PostConstruct;
import javax.annotation.PreDestroy;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicLong;

/**
 * Lock Data Cache Manager for frequently accessed lock data
 * Provides multi-level caching with automatic expiration and cache warming strategies
 * 
 * Author: Performance Optimization Agent
 * Date: 2025-07-31
 */
@Component
public class LockDataCacheManager {
    
    private static final Logger logger = LogManager.getLogger(LockDataCacheManager.class);
    
    @Value("${cache.lock.ttl.seconds:300}")
    private int lockCacheTtlSeconds;
    
    @Value("${cache.lock.max.size:10000}")
    private int maxCacheSize;
    
    @Value("${cache.lock.cleanup.interval:60}")
    private int cleanupIntervalSeconds;
    
    @Value("${cache.lock.preload.enabled:true}")
    private boolean preloadEnabled;
    
    // In-memory cache for lock status with TTL
    private final Map<String, CachedLockData> lockStatusCache = new ConcurrentHashMap<>();
    private final Map<String, CachedLockData> lockInfoCache = new ConcurrentHashMap<>();
    
    // Cache statistics
    private final AtomicLong cacheHits = new AtomicLong(0);
    private final AtomicLong cacheMisses = new AtomicLong(0);
    private final AtomicLong cacheEvictions = new AtomicLong(0);
    private final AtomicLong cacheSize = new AtomicLong(0);
    
    // Background tasks
    private ScheduledExecutorService executorService;
    
    @PostConstruct
    public void initialize() {
        executorService = Executors.newScheduledThreadPool(2);
        
        // Schedule periodic cache cleanup
        executorService.scheduleAtFixedRate(
            this::cleanupExpiredEntries, 
            cleanupIntervalSeconds, 
            cleanupIntervalSeconds, 
            TimeUnit.SECONDS
        );
        
        // Schedule periodic cache statistics logging
        executorService.scheduleAtFixedRate(
            this::logCacheStatistics, 
            60, 
            60, 
            TimeUnit.SECONDS
        );
        
        // Preload frequently accessed lock data if enabled
        if (preloadEnabled) {
            executorService.schedule(this::preloadFrequentlyAccessedLocks, 10, TimeUnit.SECONDS);
        }
        
        logger.info("Lock Data Cache Manager initialized with TTL: {}s, Max Size: {}", 
                   lockCacheTtlSeconds, maxCacheSize);
    }
    
    @PreDestroy
    public void cleanup() {
        if (executorService != null) {
            executorService.shutdown();
            try {
                if (!executorService.awaitTermination(5, TimeUnit.SECONDS)) {
                    executorService.shutdownNow();
                }
            } catch (InterruptedException e) {
                executorService.shutdownNow();
                Thread.currentThread().interrupt();
            }
        }
        logger.info("Lock Data Cache Manager cleanup completed");
    }
    
    /**
     * Get cached lock status with automatic cache population
     */
    @Cacheable(value = "lockStatus", key = "#lockSN + '_' + #moduleCode + '_' + #businessUnit")
    public RecordLockStatusDTO getCachedLockStatus(Long lockSN, String moduleCode, String businessUnit) {
        String cacheKey = generateLockKey(lockSN, moduleCode, businessUnit);
        CachedLockData cachedData = lockStatusCache.get(cacheKey);
        
        if (cachedData != null && !isExpired(cachedData)) {
            cacheHits.incrementAndGet();
            cachedData.updateAccessTime();
            return (RecordLockStatusDTO) cachedData.getData();
        }
        
        cacheMisses.incrementAndGet();
        return null; // Cache miss - caller should fetch from database
    }
    
    /**
     * Cache lock status data
     */
    @CachePut(value = "lockStatus", key = "#lockSN + '_' + #moduleCode + '_' + #businessUnit")
    public RecordLockStatusDTO cacheLockStatus(Long lockSN, String moduleCode, String businessUnit, 
                                              RecordLockStatusDTO lockStatus) {
        String cacheKey = generateLockKey(lockSN, moduleCode, businessUnit);
        
        // Check cache size limit
        if (lockStatusCache.size() >= maxCacheSize) {
            evictLeastRecentlyUsed(lockStatusCache);
        }
        
        CachedLockData cachedData = new CachedLockData(lockStatus, System.currentTimeMillis());
        lockStatusCache.put(cacheKey, cachedData);
        cacheSize.incrementAndGet();
        
        logger.debug("Cached lock status for key: {}", cacheKey);
        return lockStatus;
    }
    
    /**
     * Get cached lock file information
     */
    public GLockFile getCachedLockFile(Long lockSN, String moduleCode, String businessUnit) {
        String cacheKey = generateLockKey(lockSN, moduleCode, businessUnit);
        CachedLockData cachedData = lockInfoCache.get(cacheKey);
        
        if (cachedData != null && !isExpired(cachedData)) {
            cacheHits.incrementAndGet();
            cachedData.updateAccessTime();
            return (GLockFile) cachedData.getData();
        }
        
        cacheMisses.incrementAndGet();
        return null; // Cache miss
    }
    
    /**
     * Cache lock file information
     */
    public GLockFile cacheLockFile(Long lockSN, String moduleCode, String businessUnit, GLockFile lockFile) {
        String cacheKey = generateLockKey(lockSN, moduleCode, businessUnit);
        
        // Check cache size limit
        if (lockInfoCache.size() >= maxCacheSize) {
            evictLeastRecentlyUsed(lockInfoCache);
        }
        
        CachedLockData cachedData = new CachedLockData(lockFile, System.currentTimeMillis());
        lockInfoCache.put(cacheKey, cachedData);
        cacheSize.incrementAndGet();
        
        logger.debug("Cached lock file for key: {}", cacheKey);
        return lockFile;
    }
    
    /**
     * Invalidate cache entry for specific lock
     */
    @CacheEvict(value = "lockStatus", key = "#lockSN + '_' + #moduleCode + '_' + #businessUnit")
    public void invalidateLockCache(Long lockSN, String moduleCode, String businessUnit) {
        String cacheKey = generateLockKey(lockSN, moduleCode, businessUnit);
        
        boolean removedStatus = lockStatusCache.remove(cacheKey) != null;
        boolean removedInfo = lockInfoCache.remove(cacheKey) != null;
        
        if (removedStatus || removedInfo) {
            cacheEvictions.incrementAndGet();
            cacheSize.decrementAndGet();
            logger.debug("Invalidated cache for key: {}", cacheKey);
        }
    }
    
    /**
     * Invalidate all cache entries for a user
     */
    public void invalidateUserLocks(String userId) {
        int invalidated = 0;
        
        // Remove from lock status cache
        invalidated += invalidateUserFromCache(lockStatusCache, userId);
        
        // Remove from lock info cache  
        invalidated += invalidateUserFromCache(lockInfoCache, userId);
        
        cacheEvictions.addAndGet(invalidated);
        cacheSize.addAndGet(-invalidated);
        
        logger.info("Invalidated {} cache entries for user: {}", invalidated, userId);
    }
    
    /**
     * Invalidate all cache entries for a business unit
     */
    public void invalidateBusinessUnitLocks(String businessUnit) {
        int invalidated = 0;
        
        // Remove from lock status cache
        invalidated += invalidateBusinessUnitFromCache(lockStatusCache, businessUnit);
        
        // Remove from lock info cache
        invalidated += invalidateBusinessUnitFromCache(lockInfoCache, businessUnit);
        
        cacheEvictions.addAndGet(invalidated);
        cacheSize.addAndGet(-invalidated);
        
        logger.info("Invalidated {} cache entries for business unit: {}", invalidated, businessUnit);
    }
    
    /**
     * Get cache statistics
     */
    public CacheStatistics getCacheStatistics() {
        return new CacheStatistics(
            cacheHits.get(),
            cacheMisses.get(),
            cacheEvictions.get(),
            lockStatusCache.size() + lockInfoCache.size(),
            maxCacheSize,
            calculateHitRate()
        );
    }
    
    /**
     * Clear all caches
     */
    @CacheEvict(value = "lockStatus", allEntries = true)
    public void clearAllCaches() {
        int totalCleared = lockStatusCache.size() + lockInfoCache.size();
        
        lockStatusCache.clear();
        lockInfoCache.clear();
        cacheSize.set(0);
        
        logger.info("Cleared all cache entries: {}", totalCleared);
    }
    
    /**
     * Warm up cache with frequently accessed locks
     */
    public void warmUpCache(Map<String, Object> frequentLocks) {
        int warmedUp = 0;
        for (Map.Entry<String, Object> entry : frequentLocks.entrySet()) {
            String[] keyParts = entry.getKey().split("_");
            if (keyParts.length == 3) {
                try {
                    Long lockSN = Long.parseLong(keyParts[0]);
                    String moduleCode = keyParts[1];
                    String businessUnit = keyParts[2];
                    
                    if (entry.getValue() instanceof RecordLockStatusDTO) {
                        cacheLockStatus(lockSN, moduleCode, businessUnit, (RecordLockStatusDTO) entry.getValue());
                        warmedUp++;
                    } else if (entry.getValue() instanceof GLockFile) {
                        cacheLockFile(lockSN, moduleCode, businessUnit, (GLockFile) entry.getValue());
                        warmedUp++;
                    }
                } catch (NumberFormatException e) {
                    logger.warn("Invalid cache key format: {}", entry.getKey());
                }
            }
        }
        
        logger.info("Cache warm-up completed: {} entries loaded", warmedUp);
    }
    
    /**
     * Generate cache key
     */
    private String generateLockKey(Long lockSN, String moduleCode, String businessUnit) {
        return lockSN + "_" + moduleCode + "_" + businessUnit;
    }
    
    /**
     * Check if cached data is expired
     */
    private boolean isExpired(CachedLockData cachedData) {
        long ttlMillis = lockCacheTtlSeconds * 1000L;
        return (System.currentTimeMillis() - cachedData.getCachedTime()) > ttlMillis;
    }
    
    /**
     * Evict least recently used entry from cache
     */
    private void evictLeastRecentlyUsed(Map<String, CachedLockData> cache) {
        String lruKey = null;
        long oldestAccess = Long.MAX_VALUE;
        
        for (Map.Entry<String, CachedLockData> entry : cache.entrySet()) {
            if (entry.getValue().getLastAccessTime() < oldestAccess) {
                oldestAccess = entry.getValue().getLastAccessTime();
                lruKey = entry.getKey();
            }
        }
        
        if (lruKey != null) {
            cache.remove(lruKey);
            cacheEvictions.incrementAndGet();
            logger.debug("Evicted LRU cache entry: {}", lruKey);
        }
    }
    
    /**
     * Clean up expired cache entries
     */
    private void cleanupExpiredEntries() {
        int cleaned = 0;
        long currentTime = System.currentTimeMillis();
        long ttlMillis = lockCacheTtlSeconds * 1000L;
        
        // Clean lock status cache
        cleaned += cleanupExpiredFromCache(lockStatusCache, currentTime, ttlMillis);
        
        // Clean lock info cache
        cleaned += cleanupExpiredFromCache(lockInfoCache, currentTime, ttlMillis);
        
        if (cleaned > 0) {
            cacheEvictions.addAndGet(cleaned);
            cacheSize.addAndGet(-cleaned);
            logger.debug("Cleaned up {} expired cache entries", cleaned);
        }
    }
    
    /**
     * Clean up expired entries from specific cache
     */
    private int cleanupExpiredFromCache(Map<String, CachedLockData> cache, long currentTime, long ttlMillis) {
        return (int) cache.entrySet().removeIf(entry -> 
            (currentTime - entry.getValue().getCachedTime()) > ttlMillis
        );
    }
    
    /**
     * Invalidate user entries from specific cache
     */
    private int invalidateUserFromCache(Map<String, CachedLockData> cache, String userId) {
        int count = 0;
        for (Map.Entry<String, CachedLockData> entry : cache.entrySet()) {
            Object data = entry.getValue().getData();
            if ((data instanceof RecordLockStatusDTO && userId.equals(((RecordLockStatusDTO) data).getLockBy())) ||
                (data instanceof GLockFile && userId.equals(((GLockFile) data).getLockBy()))) {
                cache.remove(entry.getKey());
                count++;
            }
        }
        return count;
    }
    
    /**
     * Invalidate business unit entries from specific cache
     */
    private int invalidateBusinessUnitFromCache(Map<String, CachedLockData> cache, String businessUnit) {
        return (int) cache.entrySet().removeIf(entry -> 
            entry.getKey().endsWith("_" + businessUnit)
        );
    }
    
    /**
     * Calculate cache hit rate
     */
    private double calculateHitRate() {
        long totalRequests = cacheHits.get() + cacheMisses.get();
        return totalRequests > 0 ? (double) cacheHits.get() / totalRequests : 0.0;
    }
    
    /**
     * Log cache statistics
     */
    private void logCacheStatistics() {
        CacheStatistics stats = getCacheStatistics();
        logger.info("Cache Statistics - Hits: {}, Misses: {}, Hit Rate: {:.2f}%, Size: {}/{}, Evictions: {}", 
                   stats.getHits(), stats.getMisses(), stats.getHitRate() * 100,
                   stats.getCurrentSize(), stats.getMaxSize(), stats.getEvictions());
    }
    
    /**
     * Preload frequently accessed locks
     */
    private void preloadFrequentlyAccessedLocks() {
        logger.info("Preloading frequently accessed locks...");
        // This would typically query the database for frequently accessed locks
        // and populate the cache - implementation depends on available analytics data
    }
    
    /**
     * Cached lock data wrapper
     */
    private static class CachedLockData {
        private final Object data;
        private final long cachedTime;
        private volatile long lastAccessTime;
        
        public CachedLockData(Object data, long cachedTime) {
            this.data = data;
            this.cachedTime = cachedTime;
            this.lastAccessTime = cachedTime;
        }
        
        public Object getData() { return data; }
        public long getCachedTime() { return cachedTime; }
        public long getLastAccessTime() { return lastAccessTime; }
        
        public void updateAccessTime() {
            this.lastAccessTime = System.currentTimeMillis();
        }
    }
    
    /**
     * Cache statistics holder
     */
    public static class CacheStatistics {
        private final long hits;
        private final long misses;
        private final long evictions;
        private final int currentSize;
        private final int maxSize;
        private final double hitRate;
        
        public CacheStatistics(long hits, long misses, long evictions, int currentSize, int maxSize, double hitRate) {
            this.hits = hits;
            this.misses = misses;
            this.evictions = evictions;
            this.currentSize = currentSize;
            this.maxSize = maxSize;
            this.hitRate = hitRate;
        }
        
        public long getHits() { return hits; }
        public long getMisses() { return misses; }
        public long getEvictions() { return evictions; }
        public int getCurrentSize() { return currentSize; }
        public int getMaxSize() { return maxSize; }
        public double getHitRate() { return hitRate; }
        public double getUtilization() { return maxSize > 0 ? (double) currentSize / maxSize : 0; }
    }
}
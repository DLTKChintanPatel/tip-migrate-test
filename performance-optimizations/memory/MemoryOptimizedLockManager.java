/**
 * Memory-Optimized Lock State Management
 * Minimizes memory usage through efficient data structures and cleanup strategies
 */
package com.tiptech.tipqaweb.performance.memory;

import org.springframework.stereotype.Service;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ConcurrentLinkedQueue;
import java.lang.ref.WeakReference;
import java.util.concurrent.atomic.AtomicLong;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;
import java.time.LocalDateTime;

@Service
public class MemoryOptimizedLockManager {
    
    private static final Logger logger = LoggerFactory.getLogger(MemoryOptimizedLockManager.class);
    
    // Memory-efficient lock storage using flyweight pattern
    private final ConcurrentHashMap<String, LockStateRef> activeLocks = new ConcurrentHashMap<>();
    private final ConcurrentHashMap<String, WeakReference<LockState>> lockPool = new ConcurrentHashMap<>();
    
    // Memory usage tracking
    private final AtomicLong memoryUsage = new AtomicLong(0);
    private final MemoryStats stats = new MemoryStats();
    
    // Cleanup scheduler
    private final ScheduledExecutorService cleanupExecutor = Executors.newSingleThreadScheduledExecutor();
    
    // Configuration
    private static final int MAX_LOCK_STATES = 10000;
    private static final long CLEANUP_INTERVAL_MS = 30000;
    private static final long LOCK_EXPIRY_MS = 900000; // 15 minutes
    
    public MemoryOptimizedLockManager() {
        scheduleCleanup();
    }
    
    /**
     * Get or create lock state with memory optimization
     */
    public LockState getLockState(String moduleName, Long recordId, String businessUnit) {
        String lockKey = buildLockKey(moduleName, recordId, businessUnit);
        
        LockStateRef lockRef = activeLocks.get(lockKey);
        if (lockRef != null && lockRef.isValid()) {
            stats.incrementCacheHits();
            return lockRef.getLockState();
        }
        
        // Create new lock state with memory optimization
        LockState lockState = createOptimizedLockState(moduleName, recordId, businessUnit);
        LockStateRef newRef = new LockStateRef(lockState, System.currentTimeMillis());
        
        activeLocks.put(lockKey, newRef);
        updateMemoryUsage();
        stats.incrementCacheMisses();
        
        return lockState;
    }
    
    /**
     * Create memory-optimized lock state using object pooling
     */
    private LockState createOptimizedLockState(String moduleName, Long recordId, String businessUnit) {
        String poolKey = moduleName; // Pool by module for reuse
        
        WeakReference<LockState> pooledRef = lockPool.get(poolKey);
        LockState pooledState = (pooledRef != null) ? pooledRef.get() : null;
        
        if (pooledState != null && !pooledState.isInUse()) {
            // Reuse pooled object
            pooledState.reset(moduleName, recordId, businessUnit);
            stats.incrementObjectReuse();
            return pooledState;
        }
        
        // Create new optimized lock state
        LockState newState = new CompactLockState(moduleName, recordId, businessUnit);
        lockPool.put(poolKey, new WeakReference<>(newState));
        stats.incrementObjectCreation();
        
        return newState;
    }
    
    /**
     * Release lock state and optimize memory
     */
    public void releaseLockState(String moduleName, Long recordId, String businessUnit) {
        String lockKey = buildLockKey(moduleName, recordId, businessUnit);
        
        LockStateRef lockRef = activeLocks.remove(lockKey);
        if (lockRef != null) {
            LockState lockState = lockRef.getLockState();
            lockState.markNotInUse();
            
            // Return to pool for reuse
            String poolKey = moduleName;
            lockPool.put(poolKey, new WeakReference<>(lockState));
            
            updateMemoryUsage();
            stats.incrementReleasedLocks();
        }
    }
    
    /**
     * Schedule memory cleanup tasks
     */
    private void scheduleCleanup() {
        cleanupExecutor.scheduleAtFixedRate(this::performMemoryCleanup, 
            CLEANUP_INTERVAL_MS, CLEANUP_INTERVAL_MS, TimeUnit.MILLISECONDS);
    }
    
    /**
     * Perform memory cleanup and optimization
     */
    private void performMemoryCleanup() {
        try {
            long currentTime = System.currentTimeMillis();
            int cleanedUp = 0;
            
            // Clean up expired lock states
            activeLocks.entrySet().removeIf(entry -> {
                LockStateRef lockRef = entry.getValue();
                if (!lockRef.isValid() || (currentTime - lockRef.getCreatedTime()) > LOCK_EXPIRY_MS) {
                    LockState lockState = lockRef.getLockState();
                    lockState.markNotInUse();
                    return true;
                }
                return false;
            });
            
            // Clean up weak references in pool
            lockPool.entrySet().removeIf(entry -> {
                WeakReference<LockState> ref = entry.getValue();
                return ref.get() == null;
            });
            
            // Force garbage collection if memory usage is high
            if (activeLocks.size() > MAX_LOCK_STATES * 0.8) {
                System.gc();
                stats.incrementGcCalls();
            }
            
            updateMemoryUsage();
            
            if (cleanedUp > 0) {
                logger.debug("Memory cleanup completed. Cleaned up {} expired locks", cleanedUp);
            }
            
        } catch (Exception e) {
            logger.error("Error during memory cleanup", e);
        }
    }
    
    /**
     * Update memory usage statistics
     */
    private void updateMemoryUsage() {
        Runtime runtime = Runtime.getRuntime();
        long usedMemory = runtime.totalMemory() - runtime.freeMemory();
        memoryUsage.set(usedMemory);
        
        stats.setCurrentMemoryUsage(usedMemory);
        stats.setActiveLockCount(activeLocks.size());
        stats.setPooledObjectCount(lockPool.size());
    }
    
    private String buildLockKey(String moduleName, Long recordId, String businessUnit) {
        return moduleName + "_" + recordId + "_" + businessUnit;
    }
    
    public MemoryStats getMemoryStats() {
        updateMemoryUsage();
        return stats;
    }
    
    public void shutdown() {
        cleanupExecutor.shutdown();
        activeLocks.clear();
        lockPool.clear();
    }
}

/**
 * Memory-efficient lock state reference
 */
class LockStateRef {
    private final LockState lockState;
    private final long createdTime;
    
    public LockStateRef(LockState lockState, long createdTime) {
        this.lockState = lockState;
        this.createdTime = createdTime;
    }
    
    public LockState getLockState() { return lockState; }
    public long getCreatedTime() { return createdTime; }
    
    public boolean isValid() {
        return lockState != null && lockState.isInUse();
    }
}

/**
 * Compact lock state implementation to minimize memory footprint
 */
class CompactLockState implements LockState {
    private String moduleName;
    private Long recordId;
    private String businessUnit;
    private volatile boolean inUse = true;
    private volatile boolean locked = false;
    private String lockedBy;
    private LocalDateTime lockTime;
    
    public CompactLockState(String moduleName, Long recordId, String businessUnit) {
        this.moduleName = moduleName;
        this.recordId = recordId;
        this.businessUnit = businessUnit;
    }
    
    @Override
    public void reset(String moduleName, Long recordId, String businessUnit) {
        this.moduleName = moduleName;
        this.recordId = recordId;
        this.businessUnit = businessUnit;
        this.inUse = true;
        this.locked = false;
        this.lockedBy = null;
        this.lockTime = null;
    }
    
    @Override
    public boolean isInUse() { return inUse; }
    
    @Override
    public void markNotInUse() { this.inUse = false; }
    
    // Other getter/setter methods...
    public boolean isLocked() { return locked; }
    public void setLocked(boolean locked) { this.locked = locked; }
    public String getLockedBy() { return lockedBy; }
    public void setLockedBy(String lockedBy) { this.lockedBy = lockedBy; }
}

/**
 * Lock state interface for memory optimization
 */
interface LockState {
    void reset(String moduleName, Long recordId, String businessUnit);
    boolean isInUse();
    void markNotInUse();
}

/**
 * Memory usage statistics
 */
class MemoryStats {
    private long currentMemoryUsage;
    private int activeLockCount;
    private int pooledObjectCount;
    private long cacheHits;
    private long cacheMisses;
    private long objectReuse;
    private long objectCreation;
    private long releasedLocks;
    private long gcCalls;
    
    public void incrementCacheHits() { cacheHits++; }
    public void incrementCacheMisses() { cacheMisses++; }
    public void incrementObjectReuse() { objectReuse++; }
    public void incrementObjectCreation() { objectCreation++; }
    public void incrementReleasedLocks() { releasedLocks++; }
    public void incrementGcCalls() { gcCalls++; }
    
    // Getters and setters...
    public long getCurrentMemoryUsage() { return currentMemoryUsage; }
    public void setCurrentMemoryUsage(long usage) { this.currentMemoryUsage = usage; }
    public int getActiveLockCount() { return activeLockCount; }
    public void setActiveLockCount(int count) { this.activeLockCount = count; }
    public int getPooledObjectCount() { return pooledObjectCount; }
    public void setPooledObjectCount(int count) { this.pooledObjectCount = count; }
}
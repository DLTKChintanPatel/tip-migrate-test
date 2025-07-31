package com.tiptech.tipqaweb.monitoring;

import io.micrometer.core.instrument.*;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.time.LocalDateTime;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ConcurrentMap;
import java.util.concurrent.atomic.AtomicInteger;

/**
 * Comprehensive record lock metrics service for the TIP application.
 * Tracks lock operations, contention, performance, and usage patterns
 * across all TIP modules (NC, IP, RI, GT, CA, etc.).
 */
@Service
public class LockMetricsService {

    private final MeterRegistry meterRegistry;
    
    // Lock operation metrics
    private final Counter locksAcquired;
    private final Counter locksFailed;
    private final Counter locksReleased;
    private final Timer lockAcquisitionTime;
    private final Timer lockDuration;
    
    // Lock contention metrics
    private final AtomicInteger activeLocks;
    private final Gauge lockContentionGauge;
    private final Counter lockContention;
    
    // Lock analytics
    private final ConcurrentMap<String, LockSession> activeLockSessions;
    private final DistributionSummary lockDurationDistribution;
    
    // Module-specific metrics
    private final ConcurrentMap<String, AtomicInteger> locksByModule;
    
    // Performance metrics
    private final Timer lockOperationLatency;
    private final Counter timeoutEvents;
    private final Counter forcedUnlocks;

    public LockMetricsService(MeterRegistry meterRegistry) {
        this.meterRegistry = meterRegistry;
        this.activeLockSessions = new ConcurrentHashMap<>();
        this.locksByModule = new ConcurrentHashMap<>();
        
        // Initialize lock operation counters
        this.locksAcquired = Counter.builder("tip.locks.acquired")
            .description("Total number of locks successfully acquired")
            .register(meterRegistry);
            
        this.locksFailed = Counter.builder("tip.locks.failed")
            .description("Number of failed lock acquisition attempts")
            .register(meterRegistry);
            
        this.locksReleased = Counter.builder("tip.locks.released")
            .description("Total number of locks released")
            .register(meterRegistry);
        
        // Initialize timing metrics
        this.lockAcquisitionTime = Timer.builder("tip.locks.acquisition.time")
            .description("Time taken to acquire a lock")
            .register(meterRegistry);
            
        this.lockDuration = Timer.builder("tip.locks.duration")
            .description("Duration locks are held")
            .register(meterRegistry);
            
        this.lockOperationLatency = Timer.builder("tip.locks.operation.latency")
            .description("Latency of lock operations (acquire/release)")
            .register(meterRegistry);
        
        // Initialize contention metrics
        this.activeLocks = meterRegistry.gauge("tip.locks.active", new AtomicInteger(0));
        
        this.lockContentionGauge = Gauge.builder("tip.locks.contention.level")
            .description("Current lock contention level (0-1)")
            .register(meterRegistry, this, LockMetricsService::calculateContentionLevel);
            
        this.lockContention = Counter.builder("tip.locks.contention.events")
            .description("Number of lock contention events")
            .register(meterRegistry);
        
        // Initialize distribution metrics
        this.lockDurationDistribution = DistributionSummary.builder("tip.locks.duration.distribution")
            .description("Distribution of lock durations")
            .baseUnit("milliseconds")
            .publishPercentiles(0.5, 0.75, 0.95, 0.99)
            .register(meterRegistry);
        
        // Initialize error metrics
        this.timeoutEvents = Counter.builder("tip.locks.timeout")
            .description("Number of lock timeout events")
            .register(meterRegistry);
            
        this.forcedUnlocks = Counter.builder("tip.locks.forced.unlock")
            .description("Number of forced unlock operations")
            .register(meterRegistry);
    }

    /**
     * Records the start of a lock acquisition attempt
     */
    public Timer.Sample startLockAcquisition() {
        return Timer.start(meterRegistry);
    }

    /**
     * Records a successful lock acquisition
     */
    public void recordLockAcquired(Timer.Sample acquisitionSample, String moduleCode, 
                                 String recordSN, String userId, String sessionId, 
                                 String businessUnit) {
        
        Tags tags = createLockTags(moduleCode, userId, businessUnit);
        
        // Record acquisition metrics
        locksAcquired.increment(tags);
        activeLocks.incrementAndGet();
        acquisitionSample.stop(lockAcquisitionTime.withTags(tags));
        
        // Track lock session
        String lockKey = createLockKey(moduleCode, recordSN, businessUnit);
        LockSession session = new LockSession(
            lockKey, moduleCode, recordSN, userId, sessionId, 
            businessUnit, System.currentTimeMillis()
        );
        activeLockSessions.put(lockKey, session);
        
        // Update module-specific counters
        locksByModule.computeIfAbsent(moduleCode, k -> 
            meterRegistry.gauge("tip.locks.by.module", Tags.of("module", k), new AtomicInteger(0))
        ).incrementAndGet();
        
        // Log lock acquisition for audit
        logLockEvent("LOCK_ACQUIRED", lockKey, userId, sessionId);
    }

    /**
     * Records a failed lock acquisition attempt
     */
    public void recordLockFailed(Timer.Sample acquisitionSample, String moduleCode, 
                                String recordSN, String userId, String reason, 
                                String businessUnit) {
        
        Tags tags = createLockTags(moduleCode, userId, businessUnit)
            .and("failure.reason", reason);
        
        locksFailed.increment(tags);
        acquisitionSample.stop(lockAcquisitionTime.withTags(tags));
        
        // Record contention if failure was due to existing lock
        if ("ALREADY_LOCKED".equals(reason)) {
            lockContention.increment(tags);
        }
        
        String lockKey = createLockKey(moduleCode, recordSN, businessUnit);
        logLockEvent("LOCK_FAILED", lockKey, userId, null);
    }

    /**
     * Records a lock release
     */
    public void recordLockReleased(String moduleCode, String recordSN, 
                                 String userId, String businessUnit, String reason) {
        
        String lockKey = createLockKey(moduleCode, recordSN, businessUnit);
        LockSession session = activeLockSessions.remove(lockKey);
        
        Tags tags = createLockTags(moduleCode, userId, businessUnit)
            .and("release.reason", reason);
        
        locksReleased.increment(tags);
        activeLocks.decrementAndGet();
        
        if (session != null) {
            long duration = System.currentTimeMillis() - session.startTime;
            
            // Record lock duration metrics
            lockDuration.record(Duration.ofMillis(duration), tags);
            lockDurationDistribution.record(duration, tags);
            
            // Update module counters
            AtomicInteger moduleCounter = locksByModule.get(moduleCode);
            if (moduleCounter != null) {
                moduleCounter.decrementAndGet();
            }
        }
        
        // Track forced unlocks separately
        if ("FORCED".equals(reason)) {
            forcedUnlocks.increment(tags);
        }
        
        logLockEvent("LOCK_RELEASED", lockKey, userId, null);
    }

    /**
     * Records a lock timeout event
     */
    public void recordLockTimeout(String moduleCode, String recordSN, 
                                String userId, String businessUnit, long timeoutDuration) {
        
        Tags tags = createLockTags(moduleCode, userId, businessUnit);
        timeoutEvents.increment(tags);
        
        String lockKey = createLockKey(moduleCode, recordSN, businessUnit);
        
        // Clean up session if it exists
        LockSession session = activeLockSessions.remove(lockKey);
        if (session != null) {
            activeLocks.decrementAndGet();
            
            AtomicInteger moduleCounter = locksByModule.get(moduleCode);
            if (moduleCounter != null) {
                moduleCounter.decrementAndGet();
            }
        }
        
        logLockEvent("LOCK_TIMEOUT", lockKey, userId, null);
    }

    /**
     * Records lock operation latency (for database operations)
     */
    public void recordLockOperationLatency(Duration latency, String operation, 
                                         String moduleCode, boolean success) {
        
        Tags tags = Tags.of(
            "operation", operation,
            "module", moduleCode,
            "success", String.valueOf(success)
        );
        
        lockOperationLatency.record(latency, tags);
    }

    /**
     * Gets current lock statistics for a specific module
     */
    public LockModuleStats getModuleStats(String moduleCode) {
        AtomicInteger moduleCounter = locksByModule.get(moduleCode);
        int currentLocks = moduleCounter != null ? moduleCounter.get() : 0;
        
        return new LockModuleStats(
            moduleCode,
            currentLocks,
            getCounterValue(locksAcquired, "module", moduleCode),
            getCounterValue(locksFailed, "module", moduleCode),
            getCounterValue(locksReleased, "module", moduleCode)
        );
    }

    /**
     * Gets overall lock system health summary
     */
    public LockSystemHealth getSystemHealth() {
        return new LockSystemHealth(
            activeLocks.get(),
            locksAcquired.count(),
            locksFailed.count(),
            locksReleased.count(),
            lockContention.count(),
            calculateContentionLevel(),
            getAverageLockDuration()
        );
    }

    /**
     * Gets detailed information about active locks
     */
    public java.util.List<LockSession> getActiveLockSessions() {
        return new java.util.ArrayList<>(activeLockSessions.values());
    }

    /**
     * Creates standardized tags for lock metrics
     */
    private Tags createLockTags(String moduleCode, String userId, String businessUnit) {
        return Tags.of(
            "module", moduleCode,
            "user.type", classifyUser(userId),
            "business.unit", businessUnit != null ? businessUnit : "default"
        );
    }

    /**
     * Creates a unique lock key
     */
    private String createLockKey(String moduleCode, String recordSN, String businessUnit) {
        return String.format("%s:%s:%s", moduleCode, recordSN, 
                           businessUnit != null ? businessUnit : "default");
    }

    /**
     * Classifies user type for metrics (keeping privacy)
     */
    private String classifyUser(String userId) {
        if (userId == null) return "anonymous";
        if (userId.startsWith("admin")) return "admin";
        if (userId.startsWith("system")) return "system";
        return "user";
    }

    /**
     * Calculates current contention level (0.0 to 1.0)
     */
    private double calculateContentionLevel() {
        int active = activeLocks.get();
        if (active == 0) return 0.0;
        
        // Simple contention calculation based on active locks
        // Could be enhanced with more sophisticated algorithms
        double contentionRatio = Math.min(active / 100.0, 1.0);  // Assume 100 is high contention
        return contentionRatio;
    }

    /**
     * Gets counter value for specific tag combination
     */
    private double getCounterValue(Counter counter, String tagKey, String tagValue) {
        // This would need to be implemented with meter registry search
        // For now, return the total counter value
        return counter.count();
    }

    /**
     * Calculates average lock duration from recent samples
     */
    private double getAverageLockDuration() {
        return lockDuration.mean(java.util.concurrent.TimeUnit.MILLISECONDS);
    }

    /**
     * Logs lock events for audit trail
     */
    private void logLockEvent(String eventType, String lockKey, String userId, String sessionId) {
        System.out.println(String.format(
            "Lock Event: %s | Key: %s | User: %s | Session: %s | Time: %d",
            eventType, lockKey, userId, sessionId, System.currentTimeMillis()
        ));
    }

    /**
     * Data class for lock session tracking
     */
    public static class LockSession {
        public final String lockKey;
        public final String moduleCode;
        public final String recordSN;
        public final String userId;
        public final String sessionId;
        public final String businessUnit;
        public final long startTime;

        public LockSession(String lockKey, String moduleCode, String recordSN, 
                         String userId, String sessionId, String businessUnit, long startTime) {
            this.lockKey = lockKey;
            this.moduleCode = moduleCode;
            this.recordSN = recordSN;
            this.userId = userId;
            this.sessionId = sessionId;
            this.businessUnit = businessUnit;
            this.startTime = startTime;
        }
    }

    /**
     * Data class for module-specific lock statistics
     */
    public static class LockModuleStats {
        public final String moduleCode;
        public final int activeLocks;
        public final double totalAcquired;
        public final double totalFailed;
        public final double totalReleased;

        public LockModuleStats(String moduleCode, int activeLocks, double totalAcquired, 
                             double totalFailed, double totalReleased) {
            this.moduleCode = moduleCode;
            this.activeLocks = activeLocks;
            this.totalAcquired = totalAcquired;
            this.totalFailed = totalFailed;
            this.totalReleased = totalReleased;
        }
    }

    /**
     * Data class for overall system health
     */
    public static class LockSystemHealth {
        public final int activeLocks;
        public final double totalAcquired;
        public final double totalFailed;
        public final double totalReleased;
        public final double contentionEvents;
        public final double contentionLevel;
        public final double averageLockDuration;

        public LockSystemHealth(int activeLocks, double totalAcquired, double totalFailed, 
                              double totalReleased, double contentionEvents, 
                              double contentionLevel, double averageLockDuration) {
            this.activeLocks = activeLocks;
            this.totalAcquired = totalAcquired;
            this.totalFailed = totalFailed;
            this.totalReleased = totalReleased;
            this.contentionEvents = contentionEvents;
            this.contentionLevel = contentionLevel;
            this.averageLockDuration = averageLockDuration;
        }
    }
}
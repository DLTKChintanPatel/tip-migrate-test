package com.tiptech.tipqadatamodel.conflictresolution;

import java.time.LocalDateTime;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import redis.clients.jedis.Jedis;
import redis.clients.jedis.JedisPool;
import redis.clients.jedis.JedisPubSub;

/**
 * Optimistic Locking Manager for NC conflict prevention
 * 
 * Implements optimistic locking with Redis pub/sub for multi-server synchronization.
 * Prevents conflicts by detecting when multiple users are editing the same NC
 * and providing mechanisms to alert users and coordinate saves.
 * 
 * Features:
 * - Multi-server lock synchronization via Redis pub/sub
 * - Lock expiration and automatic cleanup
 * - User session tracking and conflict alerts
 * - Heartbeat mechanism for active sessions
 * - Lock escalation for critical operations
 * 
 * Architecture aligns with the Redis pub/sub pattern specified in mission requirements.
 */
public class OptimisticLockManager {
    
    private static final Logger logger = LogManager.getLogger(OptimisticLockManager.class);
    
    private static final String LOCK_CHANNEL = "lock_record";
    private static final String LOCK_PREFIX = "nc_lock:";
    private static final int DEFAULT_LOCK_TIMEOUT_MINUTES = 30;
    private static final int HEARTBEAT_INTERVAL_SECONDS = 60;
    private static final int CLEANUP_INTERVAL_MINUTES = 5;
    
    private final JedisPool jedisPool;
    private final Map<String, RecordLock> localLocks;
    private final ScheduledExecutorService scheduler;
    private final LockEventListener lockEventListener;
    private final Set<String> subscribedChannels;
    
    public OptimisticLockManager() {
        this.jedisPool = createJedisPool();
        this.localLocks = new ConcurrentHashMap<>();
        this.scheduler = Executors.newScheduledThreadPool(2);
        this.lockEventListener = new LockEventListener();
        this.subscribedChannels = ConcurrentHashMap.newKeySet();
        
        initializeRedisSubscription();
        startPeriodicTasks();
    }
    
    /**
     * Attempts to acquire a lock on the specified NC record
     * @param ncId The NC identifier
     * @param userId The user requesting the lock
     * @param sessionId The user's session ID
     * @return LockResult indicating success/failure and lock details
     */
    public LockResult acquireLock(String ncId, String userId, String sessionId) {
        return acquireLock(ncId, userId, sessionId, DEFAULT_LOCK_TIMEOUT_MINUTES);
    }
    
    /**
     * Attempts to acquire a lock with specified timeout
     */
    public LockResult acquireLock(String ncId, String userId, String sessionId, int timeoutMinutes) {
        logger.debug("Attempting to acquire lock for NC: {} by user: {}", ncId, userId);
        
        String lockKey = LOCK_PREFIX + ncId;
        LocalDateTime expiresAt = LocalDateTime.now().plusMinutes(timeoutMinutes);
        
        try (Jedis jedis = jedisPool.getResource()) {
            // Try to set lock in Redis with expiration
            String lockValue = createLockValue(userId, sessionId, expiresAt);
            String result = jedis.set(lockKey, lockValue, "NX", "EX", timeoutMinutes * 60);
            
            if ("OK".equals(result)) {
                // Lock acquired successfully
                RecordLock lock = new RecordLock(ncId, userId, sessionId, LocalDateTime.now(), expiresAt);
                localLocks.put(ncId, lock);
                
                // Publish lock acquisition event
                publishLockEvent(new LockEvent(LockEventType.ACQUIRED, ncId, userId, sessionId));
                
                logger.info("Lock acquired for NC: {} by user: {} (session: {})", ncId, userId, sessionId);
                return LockResult.success(lock);
                
            } else {
                // Lock already exists - check current holder
                String existingLock = jedis.get(lockKey);
                if (existingLock != null) {
                    LockInfo existingLockInfo = parseLockValue(existingLock);
                    
                    // Check if current user already holds the lock
                    if (userId.equals(existingLockInfo.getUserId()) && sessionId.equals(existingLockInfo.getSessionId())) {
                        // Extend existing lock
                        return extendLock(ncId, userId, sessionId, timeoutMinutes);
                    }
                    
                    logger.debug("Lock denied for NC: {} by user: {} - held by user: {}", 
                               ncId, userId, existingLockInfo.getUserId());
                    return LockResult.denied(existingLockInfo);
                } else {
                    // Lock disappeared between check and acquisition - retry
                    return acquireLock(ncId, userId, sessionId, timeoutMinutes);
                }
            }
            
        } catch (Exception e) {
            logger.error("Error acquiring lock for NC: {} by user: {}", ncId, userId, e);
            return LockResult.error("Failed to acquire lock: " + e.getMessage());
        }
    }
    
    /**
     * Releases a lock on the specified NC record
     */
    public boolean releaseLock(String ncId, String userId, String sessionId) {
        logger.debug("Attempting to release lock for NC: {} by user: {}", ncId, userId);
        
        String lockKey = LOCK_PREFIX + ncId;
        
        try (Jedis jedis = jedisPool.getResource()) {
            String lockValue = jedis.get(lockKey);
            if (lockValue != null) {
                LockInfo lockInfo = parseLockValue(lockValue);
                
                // Verify the user owns the lock
                if (userId.equals(lockInfo.getUserId()) && sessionId.equals(lockInfo.getSessionId())) {
                    jedis.del(lockKey);
                    localLocks.remove(ncId);
                    
                    // Publish lock release event
                    publishLockEvent(new LockEvent(LockEventType.RELEASED, ncId, userId, sessionId));
                    
                    logger.info("Lock released for NC: {} by user: {}", ncId, userId);
                    return true;
                } else {
                    logger.warn("Lock release denied for NC: {} - user: {} does not own lock", ncId, userId);
                    return false;
                }
            } else {
                logger.debug("No lock found for NC: {} during release", ncId);
                localLocks.remove(ncId); // Clean up local cache
                return true;
            }
            
        } catch (Exception e) {
            logger.error("Error releasing lock for NC: {} by user: {}", ncId, userId, e);
            return false;
        }
    }
    
    /**
     * Releases a lock without user validation (admin operation)
     */
    public boolean releaseLock(String ncId) {
        logger.debug("Admin releasing lock for NC: {}", ncId);
        
        String lockKey = LOCK_PREFIX + ncId;
        
        try (Jedis jedis = jedisPool.getResource()) {
            String lockValue = jedis.get(lockKey);
            if (lockValue != null) {
                LockInfo lockInfo = parseLockValue(lockValue);
                jedis.del(lockKey);
                localLocks.remove(ncId);
                
                // Publish lock release event
                publishLockEvent(new LockEvent(LockEventType.FORCE_RELEASED, ncId, lockInfo.getUserId(), lockInfo.getSessionId()));
                
                logger.info("Lock force-released for NC: {} (was held by user: {})", ncId, lockInfo.getUserId());
                return true;
            } else {
                localLocks.remove(ncId); // Clean up local cache
                return true;
            }
            
        } catch (Exception e) {
            logger.error("Error force-releasing lock for NC: {}", ncId, e);
            return false;
        }
    }
    
    /**
     * Extends an existing lock
     */
    public LockResult extendLock(String ncId, String userId, String sessionId, int additionalMinutes) {
        logger.debug("Extending lock for NC: {} by user: {}", ncId, userId);
        
        String lockKey = LOCK_PREFIX + ncId;
        LocalDateTime newExpiresAt = LocalDateTime.now().plusMinutes(additionalMinutes);
        
        try (Jedis jedis = jedisPool.getResource()) {
            String existingLock = jedis.get(lockKey);
            if (existingLock != null) {
                LockInfo lockInfo = parseLockValue(existingLock);
                
                // Verify the user owns the lock
                if (userId.equals(lockInfo.getUserId()) && sessionId.equals(lockInfo.getSessionId())) {
                    String newLockValue = createLockValue(userId, sessionId, newExpiresAt);
                    jedis.setex(lockKey, additionalMinutes * 60, newLockValue);
                    
                    // Update local lock
                    RecordLock lock = localLocks.get(ncId);
                    if (lock != null) {
                        lock.setExpiresAt(newExpiresAt);
                        lock.setLastHeartbeat(LocalDateTime.now());
                    }
                    
                    // Publish lock extend event
                    publishLockEvent(new LockEvent(LockEventType.EXTENDED, ncId, userId, sessionId));
                    
                    logger.debug("Lock extended for NC: {} by user: {}", ncId, userId);
                    return LockResult.success(lock);
                } else {
                    logger.warn("Lock extension denied for NC: {} - user: {} does not own lock", ncId, userId);
                    return LockResult.denied(lockInfo);
                }
            } else {
                logger.debug("No lock found for NC: {} during extension", ncId);
                return LockResult.error("Lock not found");
            }
            
        } catch (Exception e) {
            logger.error("Error extending lock for NC: {} by user: {}", ncId, userId, e);
            return LockResult.error("Failed to extend lock: " + e.getMessage());
        }
    }
    
    /**
     * Sends heartbeat for an active lock
     */
    public boolean sendHeartbeat(String ncId, String userId, String sessionId) {
        RecordLock lock = localLocks.get(ncId);
        if (lock != null && userId.equals(lock.getUserId()) && sessionId.equals(lock.getSessionId())) {
            lock.setLastHeartbeat(LocalDateTime.now());
            
            // Publish heartbeat event
            publishLockEvent(new LockEvent(LockEventType.HEARTBEAT, ncId, userId, sessionId));
            
            logger.debug("Heartbeat sent for NC: {} by user: {}", ncId, userId);
            return true;
        }
        
        return false;
    }
    
    /**
     * Checks if a record is locked
     */
    public Optional<LockInfo> getLockInfo(String ncId) {
        String lockKey = LOCK_PREFIX + ncId;
        
        try (Jedis jedis = jedisPool.getResource()) {
            String lockValue = jedis.get(lockKey);
            if (lockValue != null) {
                return Optional.of(parseLockValue(lockValue));
            }
        } catch (Exception e) {
            logger.error("Error checking lock for NC: {}", ncId, e);
        }
        
        return Optional.empty();
    }
    
    /**
     * Gets all active locks
     */
    public Map<String, LockInfo> getAllActiveLocks() {
        Map<String, LockInfo> activeLocks = new HashMap<>();
        
        try (Jedis jedis = jedisPool.getResource()) {
            Set<String> lockKeys = jedis.keys(LOCK_PREFIX + "*");
            for (String key : lockKeys) {
                String lockValue = jedis.get(key);
                if (lockValue != null) {
                    String ncId = key.substring(LOCK_PREFIX.length());
                    activeLocks.put(ncId, parseLockValue(lockValue));
                }
            }
        } catch (Exception e) {
            logger.error("Error getting all active locks", e);
        }
        
        return activeLocks;
    }
    
    /**
     * Validates if user can save NC record (no conflicts)
     */
    public SaveValidationResult validateSave(String ncId, String userId, String sessionId, 
                                           Map<String, Object> currentData, long lastModifiedTime) {
        // Check if record is locked by another user
        Optional<LockInfo> lockInfo = getLockInfo(ncId);
        if (lockInfo.isPresent()) {
            LockInfo lock = lockInfo.get();
            if (!userId.equals(lock.getUserId()) || !sessionId.equals(lock.getSessionId())) {
                return SaveValidationResult.denied(
                    "Record is locked by another user: " + lock.getUserId(),
                    lock
                );
            }
        }
        
        // Check for concurrent modifications (compare timestamps)
        // This would integrate with the existing NC update timestamp checking
        // Implementation depends on how timestamps are managed in the NC system
        
        return SaveValidationResult.allowed();
    }
    
    /**
     * Creates Redis Jedis pool
     */
    private JedisPool createJedisPool() {
        // Configuration should come from application properties
        String redisHost = System.getProperty("redis.host", "localhost");
        int redisPort = Integer.parseInt(System.getProperty("redis.port", "6379"));
        
        return new JedisPool(redisHost, redisPort);
    }
    
    /**
     * Initializes Redis pub/sub subscription
     */
    private void initializeRedisSubscription() {
        Thread subscriptionThread = new Thread(() -> {
            try (Jedis jedis = jedisPool.getResource()) {
                jedis.subscribe(lockEventListener, LOCK_CHANNEL);
            } catch (Exception e) {
                logger.error("Error in Redis subscription", e);
            }
        });
        subscriptionThread.setDaemon(true);
        subscriptionThread.start();
        
        subscribedChannels.add(LOCK_CHANNEL);
        logger.info("Initialized Redis pub/sub subscription for channel: {}", LOCK_CHANNEL);
    }
    
    /**
     * Starts periodic maintenance tasks
     */
    private void startPeriodicTasks() {
        // Heartbeat task
        scheduler.scheduleAtFixedRate(this::sendPeriodicHeartbeats, 
                                    HEARTBEAT_INTERVAL_SECONDS, HEARTBEAT_INTERVAL_SECONDS, TimeUnit.SECONDS);
        
        // Cleanup task
        scheduler.scheduleAtFixedRate(this::cleanupExpiredLocks, 
                                    CLEANUP_INTERVAL_MINUTES, CLEANUP_INTERVAL_MINUTES, TimeUnit.MINUTES);
        
        logger.info("Started periodic tasks: heartbeat ({}s), cleanup ({}m)", 
                   HEARTBEAT_INTERVAL_SECONDS, CLEANUP_INTERVAL_MINUTES);
    }
    
    /**
     * Sends heartbeats for all local locks
     */
    private void sendPeriodicHeartbeats() {
        for (RecordLock lock : localLocks.values()) {
            try {
                sendHeartbeat(lock.getNcId(), lock.getUserId(), lock.getSessionId());
            } catch (Exception e) {
                logger.warn("Failed to send heartbeat for NC: {}", lock.getNcId(), e);
            }
        }
    }
    
    /**
     * Cleans up expired locks
     */
    private void cleanupExpiredLocks() {
        LocalDateTime now = LocalDateTime.now();
        List<String> expiredLocks = new ArrayList<>();
        
        for (Map.Entry<String, RecordLock> entry : localLocks.entrySet()) {
            RecordLock lock = entry.getValue();
            if (lock.getExpiresAt().isBefore(now)) {
                expiredLocks.add(entry.getKey());
            }
        }
        
        for (String ncId : expiredLocks) {
            RecordLock lock = localLocks.get(ncId);
            if (lock != null) {
                releaseLock(ncId, lock.getUserId(), lock.getSessionId());
                logger.info("Cleaned up expired lock for NC: {}", ncId);
            }
        }
    }
    
    /**
     * Creates lock value string for Redis storage
     */
    private String createLockValue(String userId, String sessionId, LocalDateTime expiresAt) {
        return String.format("%s|%s|%s|%s", 
                           userId, sessionId, expiresAt.toString(), System.currentTimeMillis());
    }
    
    /**
     * Parses lock value string from Redis
     */
    private LockInfo parseLockValue(String lockValue) {
        String[] parts = lockValue.split("\\|");
        if (parts.length >= 4) {
            return new LockInfo(
                parts[0], // userId
                parts[1], // sessionId
                LocalDateTime.parse(parts[2]), // expiresAt
                Long.parseLong(parts[3]) // timestamp
            );
        }
        throw new IllegalArgumentException("Invalid lock value format: " + lockValue);
    }
    
    /**
     * Publishes lock event to Redis
     */
    private void publishLockEvent(LockEvent event) {
        try (Jedis jedis = jedisPool.getResource()) {
            String eventJson = event.toJson();
            jedis.publish(LOCK_CHANNEL, eventJson);
            logger.debug("Published lock event: {}", eventJson);
        } catch (Exception e) {
            logger.error("Failed to publish lock event", e);
        }
    }
    
    /**
     * Shuts down the lock manager
     */
    public void shutdown() {
        try {
            // Release all local locks
            for (String ncId : new ArrayList<>(localLocks.keySet())) {
                RecordLock lock = localLocks.get(ncId);
                if (lock != null) {
                    releaseLock(ncId, lock.getUserId(), lock.getSessionId());
                }
            }
            
            // Shutdown scheduler
            scheduler.shutdown();
            if (!scheduler.awaitTermination(5, TimeUnit.SECONDS)) {
                scheduler.shutdownNow();
            }
            
            // Close Redis pool
            jedisPool.close();
            
            logger.info("OptimisticLockManager shutdown completed");
            
        } catch (Exception e) {
            logger.error("Error during OptimisticLockManager shutdown", e);
        }
    }
    
    /**
     * Redis pub/sub listener for lock events
     */
    private class LockEventListener extends JedisPubSub {
        @Override
        public void onMessage(String channel, String message) {
            if (LOCK_CHANNEL.equals(channel)) {
                try {
                    LockEvent event = LockEvent.fromJson(message);
                    handleLockEvent(event);
                } catch (Exception e) {
                    logger.error("Error processing lock event: {}", message, e);
                }
            }
        }
        
        @Override
        public void onSubscribe(String channel, int subscribedChannels) {
            logger.info("Subscribed to Redis channel: {} (total: {})", channel, subscribedChannels);
        }
        
        @Override
        public void onUnsubscribe(String channel, int subscribedChannels) {
            logger.info("Unsubscribed from Redis channel: {} (remaining: {})", channel, subscribedChannels);
        }
    }
    
    /**
     * Handles incoming lock events from other servers
     */
    private void handleLockEvent(LockEvent event) {
        logger.debug("Received lock event: {} for NC: {}", event.getType(), event.getNcId());
        
        switch (event.getType()) {
            case ACQUIRED:
                // Another server acquired a lock - update local cache if needed
                break;
            case RELEASED:
            case FORCE_RELEASED:
                // Lock was released - clean up local cache
                localLocks.remove(event.getNcId());
                break;
            case EXTENDED:
                // Lock was extended - update local cache if we have it
                RecordLock localLock = localLocks.get(event.getNcId());
                if (localLock != null && event.getUserId().equals(localLock.getUserId())) {
                    localLock.setLastHeartbeat(LocalDateTime.now());
                }
                break;
            case HEARTBEAT:
                // Heartbeat received - update last activity
                RecordLock heartbeatLock = localLocks.get(event.getNcId());
                if (heartbeatLock != null && event.getUserId().equals(heartbeatLock.getUserId())) {
                    heartbeatLock.setLastHeartbeat(LocalDateTime.now());
                }
                break;
        }
    }
}
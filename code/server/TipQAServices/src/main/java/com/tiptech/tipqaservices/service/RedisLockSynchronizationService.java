// LINT_TAG GENERATED_BY_AGENT_7_LOCK_CLEANUP_SERVICE
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.RecordLockStatusDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.listener.ChannelTopic;
import org.springframework.data.redis.listener.RedisMessageListenerContainer;
import org.springframework.data.redis.listener.adapter.MessageListenerAdapter;
import org.springframework.stereotype.Service;

import jakarta.annotation.PostConstruct;
import jakarta.annotation.PreDestroy;
import java.util.*;
import java.util.concurrent.TimeUnit;

/**
 * Redis-based lock synchronization service for multi-server environments
 * Handles WebSocket server coordination for lock/unlock events using Redis Pub/Sub
 */
@Service
public class RedisLockSynchronizationService {

    private static final Logger logger = LogManager.getLogger(RedisLockSynchronizationService.class);

    @Autowired(required = false)
    private RedisTemplate<String, Object> redisTemplate;

    @Autowired(required = false)
    private RedisMessageListenerContainer redisMessageListenerContainer;

    @Autowired
    private DateUtils dateUtils;

    @Value("${server.port:8080}")
    private String serverPort;

    @Value("${server.instance.id:default}")
    private String serverInstanceId;

    @Value("${lock.redis.enabled:true}")
    private boolean redisEnabled;

    @Value("${lock.redis.ttl.hours:4}")
    private int lockTtlHours;

    private static final String LOCK_CHANNEL = "lock_record";
    private static final String LOCK_KEY_PREFIX = "lock_";
    private static final String SESSION_LOCKS_PREFIX = "session_locks_";
    private static final String SERVER_LOCKS_PREFIX = "server_locks_";

    private MessageListenerAdapter lockMessageListener;
    private ChannelTopic lockTopic;

    @PostConstruct
    public void initialize() {
        if (!redisEnabled || redisTemplate == null) {
            logger.info("Redis lock synchronization is disabled or Redis is not available");
            return;
        }

        try {
            setupRedisListeners();
            registerServerInstance();
            logger.info("Redis lock synchronization service initialized for server instance: {}", serverInstanceId);
        } catch (Exception e) {
            logger.error("Failed to initialize Redis lock synchronization service", e);
        }
    }

    @PreDestroy
    public void cleanup() {
        if (redisEnabled && redisTemplate != null) {
            try {
                unregisterServerInstance();
                logger.info("Redis lock synchronization service cleaned up");
            } catch (Exception e) {
                logger.error("Error during Redis cleanup", e);
            }
        }
    }

    /**
     * Publish lock event to other servers
     */
    public void publishLockEvent(String moduleCode, Long lockSn, String businessUnit, String lockBy, String sessionId, String action) {
        if (!redisEnabled || redisTemplate == null) {
            return;
        }

        try {
            Map<String, Object> lockEvent = new HashMap<>();
            lockEvent.put("action", action); // "lock" or "unlock"
            lockEvent.put("moduleCode", moduleCode);
            lockEvent.put("lockSn", lockSn);
            lockEvent.put("businessUnit", businessUnit);
            lockEvent.put("lockBy", lockBy);
            lockEvent.put("sessionId", sessionId);
            lockEvent.put("serverInstanceId", serverInstanceId);
            lockEvent.put("timestamp", dateUtils.getCurrentUTCDate().getTime());

            redisTemplate.convertAndSend(LOCK_CHANNEL, lockEvent);
            
            // Store lock state in Redis for synchronization
            if ("lock".equals(action)) {
                storeLockState(moduleCode, lockSn, businessUnit, lockBy, sessionId);
            } else if ("unlock".equals(action)) {
                removeLockState(moduleCode, lockSn, businessUnit);
            }

            logger.debug("Published {} event for record {}-{}-{}", action, moduleCode, lockSn, businessUnit);

        } catch (Exception e) {
            logger.error("Error publishing lock event", e);
        }
    }

    /**
     * Check if record is locked by querying Redis first, then fallback to database
     */
    public RecordLockStatusDTO getDistributedLockStatus(String moduleCode, Long lockSn, String businessUnit) {
        if (!redisEnabled || redisTemplate == null) {
            return null; // Fallback to database check
        }

        try {
            String lockKey = generateLockKey(moduleCode, lockSn, businessUnit);
            Map<Object, Object> lockData = redisTemplate.opsForHash().entries(lockKey);

            if (!lockData.isEmpty()) {
                RecordLockStatusDTO status = new RecordLockStatusDTO();
                status.setLockSn(lockSn);
                status.setModuleCode(moduleCode);
                status.setBusinessUnit(businessUnit);
                status.setLockBy((String) lockData.get("lockBy"));
                status.setIsLocked(true);
                
                Long timestamp = (Long) lockData.get("timestamp");
                if (timestamp != null) {
                    status.setLockDate(new Date(timestamp));
                }

                String fullName = (String) lockData.get("fullName");
                if (fullName != null) {
                    status.setFullName(fullName);
                }

                logger.debug("Found distributed lock status for {}-{}-{}", moduleCode, lockSn, businessUnit);
                return status;
            }

        } catch (Exception e) {
            logger.error("Error checking distributed lock status", e);
        }

        return null; // No lock found in Redis, fallback to database
    }

    /**
     * Store lock state in Redis for multi-server synchronization
     */
    private void storeLockState(String moduleCode, Long lockSn, String businessUnit, String lockBy, String sessionId) {
        try {
            String lockKey = generateLockKey(moduleCode, lockSn, businessUnit);
            
            Map<String, Object> lockData = new HashMap<>();
            lockData.put("moduleCode", moduleCode);
            lockData.put("lockSn", lockSn);
            lockData.put("businessUnit", businessUnit);
            lockData.put("lockBy", lockBy);
            lockData.put("sessionId", sessionId);
            lockData.put("serverInstanceId", serverInstanceId);
            lockData.put("timestamp", dateUtils.getCurrentUTCDate().getTime());

            redisTemplate.opsForHash().putAll(lockKey, lockData);
            redisTemplate.expire(lockKey, lockTtlHours, TimeUnit.HOURS);

            // Track locks by session for cleanup
            String sessionKey = SESSION_LOCKS_PREFIX + sessionId;
            redisTemplate.opsForSet().add(sessionKey, lockKey);
            redisTemplate.expire(sessionKey, lockTtlHours, TimeUnit.HOURS);

            // Track locks by server instance
            String serverKey = SERVER_LOCKS_PREFIX + serverInstanceId;
            redisTemplate.opsForSet().add(serverKey, lockKey);
            redisTemplate.expire(serverKey, lockTtlHours, TimeUnit.HOURS);

        } catch (Exception e) {
            logger.error("Error storing lock state in Redis", e);
        }
    }

    /**
     * Remove lock state from Redis
     */
    private void removeLockState(String moduleCode, Long lockSn, String businessUnit) {
        try {
            String lockKey = generateLockKey(moduleCode, lockSn, businessUnit);
            
            // Get session ID before deleting
            String sessionId = (String) redisTemplate.opsForHash().get(lockKey, "sessionId");
            
            // Remove lock data
            redisTemplate.delete(lockKey);

            // Remove from session tracking
            if (sessionId != null) {
                String sessionKey = SESSION_LOCKS_PREFIX + sessionId;
                redisTemplate.opsForSet().remove(sessionKey, lockKey);
            }

            // Remove from server tracking
            String serverKey = SERVER_LOCKS_PREFIX + serverInstanceId;
            redisTemplate.opsForSet().remove(serverKey, lockKey);

        } catch (Exception e) {
            logger.error("Error removing lock state from Redis", e);
        }
    }

    /**
     * Clean up locks for a specific session
     */
    public void cleanupSessionLocks(String sessionId) {
        if (!redisEnabled || redisTemplate == null) {
            return;
        }

        try {
            String sessionKey = SESSION_LOCKS_PREFIX + sessionId;
            Set<Object> lockKeys = redisTemplate.opsForSet().members(sessionKey);

            if (lockKeys != null && !lockKeys.isEmpty()) {
                logger.info("Cleaning up {} Redis locks for session {}", lockKeys.size(), sessionId);
                
                for (Object lockKey : lockKeys) {
                    redisTemplate.delete((String) lockKey);
                }
                
                redisTemplate.delete(sessionKey);
            }

        } catch (Exception e) {
            logger.error("Error cleaning up session locks from Redis", e);
        }
    }

    /**
     * Handle incoming lock events from other servers
     */
    public void handleLockEvent(Map<String, Object> lockEvent) {
        try {
            String action = (String) lockEvent.get("action");
            String sourceServer = (String) lockEvent.get("serverInstanceId");
            
            // Ignore events from our own server
            if (serverInstanceId.equals(sourceServer)) {
                return;
            }

            String moduleCode = (String) lockEvent.get("moduleCode");
            Long lockSn = ((Number) lockEvent.get("lockSn")).longValue();
            String businessUnit = (String) lockEvent.get("businessUnit");
            String lockBy = (String) lockEvent.get("lockBy");
            
            logger.debug("Received {} event from server {} for record {}-{}-{}", 
                        action, sourceServer, moduleCode, lockSn, businessUnit);

            // Here you can notify WebSocket clients or update local caches
            // This is where you'd integrate with your WebSocket notification system
            notifyWebSocketClients(lockEvent);

        } catch (Exception e) {
            logger.error("Error handling lock event", e);
        }
    }

    /**
     * Get all active locks for the current server instance
     */
    public Set<String> getServerLocks() {
        if (!redisEnabled || redisTemplate == null) {
            return Collections.emptySet();
        }

        try {
            String serverKey = SERVER_LOCKS_PREFIX + serverInstanceId;
            Set<Object> lockKeys = redisTemplate.opsForSet().members(serverKey);
            
            if (lockKeys != null) {
                return lockKeys.stream()
                    .map(Object::toString)
                    .collect(java.util.stream.Collectors.toSet());
            }

        } catch (Exception e) {
            logger.error("Error getting server locks", e);
        }

        return Collections.emptySet();
    }

    // Helper methods

    private void setupRedisListeners() {
        if (redisMessageListenerContainer == null) {
            logger.warn("Redis message listener container not available");
            return;
        }

        lockTopic = new ChannelTopic(LOCK_CHANNEL);
        lockMessageListener = new MessageListenerAdapter(this, "handleLockEvent");
        
        redisMessageListenerContainer.addMessageListener(lockMessageListener, lockTopic);
        logger.info("Redis lock event listener registered for channel: {}", LOCK_CHANNEL);
    }

    private void registerServerInstance() {
        try {
            String serverKey = "active_servers";
            Map<String, Object> serverInfo = new HashMap<>();
            serverInfo.put("instanceId", serverInstanceId);
            serverInfo.put("port", serverPort);
            serverInfo.put("startTime", dateUtils.getCurrentUTCDate().getTime());
            
            redisTemplate.opsForHash().putAll(serverKey + ":" + serverInstanceId, serverInfo);
            redisTemplate.expire(serverKey + ":" + serverInstanceId, 1, TimeUnit.HOURS);
            
            logger.info("Registered server instance {} with Redis", serverInstanceId);
            
        } catch (Exception e) {
            logger.error("Error registering server instance", e);
        }
    }

    private void unregisterServerInstance() {
        try {
            String serverKey = "active_servers:" + serverInstanceId;
            redisTemplate.delete(serverKey);
            
            // Clean up server locks
            String serverLocksKey = SERVER_LOCKS_PREFIX + serverInstanceId;
            redisTemplate.delete(serverLocksKey);
            
            logger.info("Unregistered server instance {} from Redis", serverInstanceId);
            
        } catch (Exception e) {
            logger.error("Error unregistering server instance", e);
        }
    }

    private String generateLockKey(String moduleCode, Long lockSn, String businessUnit) {
        return LOCK_KEY_PREFIX + moduleCode + "_" + lockSn + "_" + businessUnit;
    }

    private void notifyWebSocketClients(Map<String, Object> lockEvent) {
        // This is where you'd integrate with your WebSocket notification system
        // For example, using Spring WebSocket STOMP messaging
        // messagingTemplate.convertAndSend("/topic/lock-events", lockEvent);
        
        // Placeholder for WebSocket notification
        logger.debug("Would notify WebSocket clients about lock event: {}", lockEvent);
    }
}
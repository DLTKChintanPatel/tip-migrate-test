package com.tiptech.tipqaservices.redis.service;

import com.tiptech.tipqaservices.redis.model.LockConflictEvent;
import com.tiptech.tipqaservices.redis.model.LockRecordEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.listener.ChannelTopic;
import org.springframework.data.redis.listener.RedisMessageListenerContainer;
import org.springframework.retry.annotation.Backoff;
import org.springframework.retry.annotation.Retryable;
import org.springframework.stereotype.Service;

import javax.annotation.PostConstruct;
import javax.annotation.PreDestroy;
import java.time.LocalDateTime;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;
import java.util.function.Consumer;

@Service
public class RedisLockEventService {
    
    private static final Logger logger = LoggerFactory.getLogger(RedisLockEventService.class);
    
    public static final String LOCK_RECORD_CHANNEL = "lock_record";
    public static final String LOCK_CONFLICT_CHANNEL = "lock_conflict";
    public static final String LOCK_HEARTBEAT_CHANNEL = "lock_heartbeat";
    
    @Autowired
    private RedisTemplate<String, Object> redisTemplate;
    
    @Autowired
    private RedisMessageListenerContainer messageListenerContainer;
    
    @Value("${redis.server.instance.id:${HOSTNAME:unknown}}")
    private String serverInstanceId;
    
    @Value("${redis.lock.heartbeat.interval:30}")
    private int heartbeatIntervalSeconds;
    
    private final Set<Consumer<LockRecordEvent>> lockEventListeners = ConcurrentHashMap.newKeySet();
    private final Set<Consumer<LockConflictEvent>> conflictEventListeners = ConcurrentHashMap.newKeySet();
    
    private ScheduledExecutorService heartbeatScheduler;
    private final Set<String> activeLocks = ConcurrentHashMap.newKeySet();
    
    @PostConstruct
    public void initialize() {
        setupMessageListeners();
        startHeartbeatScheduler();
        logger.info("Redis Lock Event Service initialized for server instance: {}", serverInstanceId);
    }
    
    @PreDestroy
    public void shutdown() {
        if (heartbeatScheduler != null && !heartbeatScheduler.isShutdown()) {
            heartbeatScheduler.shutdown();
            try {
                if (!heartbeatScheduler.awaitTermination(10, TimeUnit.SECONDS)) {
                    heartbeatScheduler.shutdownNow();
                }
            } catch (InterruptedException e) {
                heartbeatScheduler.shutdownNow();
                Thread.currentThread().interrupt();
            }
        }
        logger.info("Redis Lock Event Service shutdown completed");
    }
    
    private void setupMessageListeners() {
        ChannelTopic lockRecordTopic = new ChannelTopic(LOCK_RECORD_CHANNEL);
        ChannelTopic lockConflictTopic = new ChannelTopic(LOCK_CONFLICT_CHANNEL);
        
        messageListenerContainer.addMessageListener((message, pattern) -> {
            try {
                LockRecordEvent event = (LockRecordEvent) redisTemplate
                    .getValueSerializer().deserialize(message.getBody());
                if (event != null && !serverInstanceId.equals(event.getServerInstanceId())) {
                    handleIncomingLockEvent(event);
                }
            } catch (Exception e) {
                logger.error("Error processing lock record event", e);
            }
        }, lockRecordTopic);
        
        messageListenerContainer.addMessageListener((message, pattern) -> {
            try {
                LockConflictEvent event = (LockConflictEvent) redisTemplate
                    .getValueSerializer().deserialize(message.getBody());
                if (event != null && !serverInstanceId.equals(event.getServerInstanceId())) {
                    handleIncomingConflictEvent(event);
                }
            } catch (Exception e) {
                logger.error("Error processing lock conflict event", e);
            }
        }, lockConflictTopic);
    }
    
    private void startHeartbeatScheduler() {
        heartbeatScheduler = Executors.newSingleThreadScheduledExecutor(r -> {
            Thread t = new Thread(r, "redis-lock-heartbeat");
            t.setDaemon(true);
            return t;
        });
        
        heartbeatScheduler.scheduleAtFixedRate(
            this::sendHeartbeats,
            heartbeatIntervalSeconds,
            heartbeatIntervalSeconds,
            TimeUnit.SECONDS
        );
    }
    
    private void sendHeartbeats() {
        for (String recordId : activeLocks) {
            try {
                publishLockHeartbeat(recordId);
            } catch (Exception e) {
                logger.warn("Failed to send heartbeat for record: {}", recordId, e);
            }
        }
    }
    
    @Retryable(value = {Exception.class}, maxAttempts = 3, backoff = @Backoff(delay = 1000, multiplier = 2))
    public void publishLockAcquired(String recordId, String userId, String sessionId, 
                                   String recordType, Long recordVersion) {
        LockRecordEvent event = new LockRecordEvent(
            recordId, userId, sessionId, LockRecordEvent.EventType.LOCK_ACQUIRED,
            LocalDateTime.now(), serverInstanceId, recordType, recordVersion
        );
        
        redisTemplate.convertAndSend(LOCK_RECORD_CHANNEL, event);
        activeLocks.add(recordId);
        
        logger.debug("Published lock acquired event for record: {} by user: {}", recordId, userId);
    }
    
    @Retryable(value = {Exception.class}, maxAttempts = 3, backoff = @Backoff(delay = 1000, multiplier = 2))
    public void publishLockReleased(String recordId, String userId, String sessionId, 
                                   String recordType, Long recordVersion) {
        LockRecordEvent event = new LockRecordEvent(
            recordId, userId, sessionId, LockRecordEvent.EventType.LOCK_RELEASED,
            LocalDateTime.now(), serverInstanceId, recordType, recordVersion
        );
        
        redisTemplate.convertAndSend(LOCK_RECORD_CHANNEL, event);
        activeLocks.remove(recordId);
        
        logger.debug("Published lock released event for record: {} by user: {}", recordId, userId);
    }
    
    @Retryable(value = {Exception.class}, maxAttempts = 3, backoff = @Backoff(delay = 1000, multiplier = 2))
    public void publishLockConflict(String recordId, String conflictingUserId, String conflictingSessionId,
                                   String currentLockOwnerUserId, String currentLockOwnerSessionId,
                                   LockConflictEvent.ConflictType conflictType, String recordType,
                                   Long attemptedVersion, Long currentVersion, String conflictMessage) {
        LockConflictEvent event = new LockConflictEvent(
            recordId, conflictingUserId, conflictingSessionId, currentLockOwnerUserId, 
            currentLockOwnerSessionId, conflictType, LocalDateTime.now(), serverInstanceId,
            recordType, attemptedVersion, currentVersion, conflictMessage
        );
        
        redisTemplate.convertAndSend(LOCK_CONFLICT_CHANNEL, event);
        
        logger.warn("Published lock conflict event for record: {} - {}", recordId, conflictMessage);
    }
    
    private void publishLockHeartbeat(String recordId) {
        LockRecordEvent event = new LockRecordEvent(
            recordId, null, null, LockRecordEvent.EventType.LOCK_HEARTBEAT,
            LocalDateTime.now(), serverInstanceId, null, null
        );
        
        redisTemplate.convertAndSend(LOCK_HEARTBEAT_CHANNEL, event);
    }
    
    private void handleIncomingLockEvent(LockRecordEvent event) {
        logger.debug("Received lock event from server {}: {} for record {}", 
                    event.getServerInstanceId(), event.getEventType(), event.getRecordId());
        
        for (Consumer<LockRecordEvent> listener : lockEventListeners) {
            try {
                listener.accept(event);
            } catch (Exception e) {
                logger.error("Error in lock event listener", e);
            }
        }
    }
    
    private void handleIncomingConflictEvent(LockConflictEvent event) {
        logger.warn("Received conflict event from server {}: {} for record {}", 
                   event.getServerInstanceId(), event.getConflictType(), event.getRecordId());
        
        for (Consumer<LockConflictEvent> listener : conflictEventListeners) {
            try {
                listener.accept(event);
            } catch (Exception e) {
                logger.error("Error in conflict event listener", e);
            }
        }
    }
    
    public void addLockEventListener(Consumer<LockRecordEvent> listener) {
        lockEventListeners.add(listener);
    }
    
    public void removeLockEventListener(Consumer<LockRecordEvent> listener) {
        lockEventListeners.remove(listener);
    }
    
    public void addConflictEventListener(Consumer<LockConflictEvent> listener) {
        conflictEventListeners.add(listener);
    }
    
    public void removeConflictEventListener(Consumer<LockConflictEvent> listener) {
        conflictEventListeners.remove(listener);
    }
    
    public boolean isConnected() {
        try {
            redisTemplate.hasKey("connection_test");
            return true;
        } catch (Exception e) {
            logger.error("Redis connection test failed", e);
            return false;
        }
    }
    
    public Set<String> getActiveLocks() {
        return Set.copyOf(activeLocks);
    }
}
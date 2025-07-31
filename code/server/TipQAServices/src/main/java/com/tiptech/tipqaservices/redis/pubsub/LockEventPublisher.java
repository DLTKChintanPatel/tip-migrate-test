package com.tiptech.tipqaservices.redis.pubsub;

import com.tiptech.tipqaservices.redis.service.LockSynchronizationService.LockInfo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Component;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

/**
 * Publisher for lock-related events to Redis pub/sub
 * Notifies all WebSocket servers about lock state changes
 */
@Component
public class LockEventPublisher {

    private static final Logger logger = LogManager.getLogger(LockEventPublisher.class);
    
    private static final String LOCK_RECORD_CHANNEL = "lock_record";
    
    @Autowired
    private RedisTemplate<String, Object> redisTemplate;

    /**
     * Publishes a lock acquired event
     * @param recordId The ID of the locked record
     * @param lockInfo Information about the lock holder
     */
    public void publishLockAcquired(String recordId, LockInfo lockInfo) {
        try {
            LockEvent event = new LockEvent("LOCK_ACQUIRED", recordId, lockInfo);
            String eventJson = serializeLockEvent(event);
            
            Long subscriberCount = redisTemplate.convertAndSend(LOCK_RECORD_CHANNEL, eventJson);
            logger.debug("Published LOCK_ACQUIRED event for record {} to {} subscribers", recordId, subscriberCount);
        } catch (Exception e) {
            logger.error("Error publishing lock acquired event for record {}: {}", recordId, e.getMessage(), e);
        }
    }

    /**
     * Publishes a lock released event
     * @param recordId The ID of the unlocked record
     * @param lockInfo Information about the previous lock holder
     */
    public void publishLockReleased(String recordId, LockInfo lockInfo) {
        try {
            LockEvent event = new LockEvent("LOCK_RELEASED", recordId, lockInfo);
            String eventJson = serializeLockEvent(event);
            
            Long subscriberCount = redisTemplate.convertAndSend(LOCK_RECORD_CHANNEL, eventJson);
            logger.debug("Published LOCK_RELEASED event for record {} to {} subscribers", recordId, subscriberCount);
        } catch (Exception e) {
            logger.error("Error publishing lock released event for record {}: {}", recordId, e.getMessage(), e);
        }
    }

    /**
     * Publishes a lock refresh event
     * @param recordId The ID of the record
     * @param lockInfo Information about the lock holder
     */
    public void publishLockRefreshed(String recordId, LockInfo lockInfo) {
        try {
            LockEvent event = new LockEvent("LOCK_REFRESHED", recordId, lockInfo);
            String eventJson = serializeLockEvent(event);
            
            Long subscriberCount = redisTemplate.convertAndSend(LOCK_RECORD_CHANNEL, eventJson);
            logger.debug("Published LOCK_REFRESHED event for record {} to {} subscribers", recordId, subscriberCount);
        } catch (Exception e) {
            logger.error("Error publishing lock refreshed event for record {}: {}", recordId, e.getMessage(), e);
        }
    }

    /**
     * Publishes a user session ended event (to clean up locks)
     * @param userId The ID of the user whose session ended
     * @param sessionId The session ID that ended
     * @param serverInstance The server instance where the session ended
     */
    public void publishSessionEnded(String userId, String sessionId, String serverInstance) {
        try {
            SessionEvent event = new SessionEvent("SESSION_ENDED", userId, sessionId, serverInstance);
            String eventJson = serializeSessionEvent(event);
            
            Long subscriberCount = redisTemplate.convertAndSend(LOCK_RECORD_CHANNEL, eventJson);
            logger.debug("Published SESSION_ENDED event for user {} session {} to {} subscribers", 
                userId, sessionId, subscriberCount);
        } catch (Exception e) {
            logger.error("Error publishing session ended event for user {}: {}", userId, e.getMessage(), e);
        }
    }

    /**
     * Publishes a server health check event
     * @param serverInstance The server instance identifier
     * @param status The health status (HEALTHY, UNHEALTHY, SHUTTING_DOWN)
     */
    public void publishServerHealthCheck(String serverInstance, String status) {
        try {
            ServerHealthEvent event = new ServerHealthEvent("SERVER_HEALTH", serverInstance, status);
            String eventJson = serializeServerHealthEvent(event);
            
            Long subscriberCount = redisTemplate.convertAndSend(LOCK_RECORD_CHANNEL, eventJson);
            logger.debug("Published SERVER_HEALTH event for server {} with status {} to {} subscribers", 
                serverInstance, status, subscriberCount);
        } catch (Exception e) {
            logger.error("Error publishing server health event for server {}: {}", serverInstance, e.getMessage(), e);
        }
    }

    private String serializeLockEvent(LockEvent event) {
        return String.format("{\"type\":\"%s\",\"recordId\":\"%s\",\"userId\":\"%s\",\"sessionId\":\"%s\",\"serverInstance\":\"%s\",\"timestamp\":\"%s\"}", 
            event.getType(), event.getRecordId(), event.getLockInfo().getUserId(), 
            event.getLockInfo().getSessionId(), event.getLockInfo().getServerInstance(), 
            System.currentTimeMillis());
    }

    private String serializeSessionEvent(SessionEvent event) {
        return String.format("{\"type\":\"%s\",\"userId\":\"%s\",\"sessionId\":\"%s\",\"serverInstance\":\"%s\",\"timestamp\":\"%s\"}", 
            event.getType(), event.getUserId(), event.getSessionId(), event.getServerInstance(), 
            System.currentTimeMillis());
    }

    private String serializeServerHealthEvent(ServerHealthEvent event) {
        return String.format("{\"type\":\"%s\",\"serverInstance\":\"%s\",\"status\":\"%s\",\"timestamp\":\"%s\"}", 
            event.getType(), event.getServerInstance(), event.getStatus(), System.currentTimeMillis());
    }

    /**
     * Lock event for pub/sub messaging
     */
    public static class LockEvent {
        private final String type;
        private final String recordId;
        private final LockInfo lockInfo;

        public LockEvent(String type, String recordId, LockInfo lockInfo) {
            this.type = type;
            this.recordId = recordId;
            this.lockInfo = lockInfo;
        }

        public String getType() { return type; }
        public String getRecordId() { return recordId; }
        public LockInfo getLockInfo() { return lockInfo; }
    }

    /**
     * Session event for pub/sub messaging
     */
    public static class SessionEvent {
        private final String type;
        private final String userId;
        private final String sessionId;
        private final String serverInstance;

        public SessionEvent(String type, String userId, String sessionId, String serverInstance) {
            this.type = type;
            this.userId = userId;
            this.sessionId = sessionId;
            this.serverInstance = serverInstance;
        }

        public String getType() { return type; }
        public String getUserId() { return userId; }
        public String getSessionId() { return sessionId; }
        public String getServerInstance() { return serverInstance; }
    }

    /**
     * Server health event for pub/sub messaging
     */
    public static class ServerHealthEvent {
        private final String type;
        private final String serverInstance;
        private final String status;

        public ServerHealthEvent(String type, String serverInstance, String status) {
            this.type = type;
            this.serverInstance = serverInstance;
            this.status = status;
        }

        public String getType() { return type; }
        public String getServerInstance() { return serverInstance; }
        public String getStatus() { return status; }
    }
}
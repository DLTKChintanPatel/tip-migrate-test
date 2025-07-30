package com.tiptech.tipqaservices.redis;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import javax.annotation.PostConstruct;
import javax.annotation.PreDestroy;
import java.net.InetAddress;
import java.util.concurrent.ConcurrentHashMap;

/**
 * WebSocket Lock Integration Service
 * 
 * This service bridges WebSocket communications with Redis lock management:
 * - Integrates with existing WebSocket infrastructure
 * - Handles lock notifications to connected clients
 * - Manages server instance identification
 * - Provides conflict resolution for concurrent access
 */
@Service
public class WebSocketLockIntegrationService implements LockRecordRedisService.LockRecordListener {

    private static final Logger logger = LoggerFactory.getLogger(WebSocketLockIntegrationService.class);

    @Autowired
    private LockRecordRedisService lockRecordService;

    @Autowired(required = false)
    private SimpMessagingTemplate messagingTemplate;

    @Value("${server.port:8080}")
    private int serverPort;

    @Value("${app.server.instance.id:}")
    private String configuredInstanceId;

    private String serverInstanceId;

    // Track active sessions and their locked records
    private final ConcurrentHashMap<String, String> sessionToUser = new ConcurrentHashMap<>();
    private final ConcurrentHashMap<String, String> sessionToRecord = new ConcurrentHashMap<>();

    @PostConstruct
    public void initialize() {
        // Generate unique server instance identifier
        try {
            if (configuredInstanceId != null && !configuredInstanceId.trim().isEmpty()) {
                serverInstanceId = configuredInstanceId.trim();
            } else {
                String hostname = InetAddress.getLocalHost().getHostName();
                serverInstanceId = hostname + ":" + serverPort;
            }
        } catch (Exception e) {
            serverInstanceId = "server-" + System.currentTimeMillis();
            logger.warn("Could not determine server instance ID, using generated ID: {}", serverInstanceId);
        }

        // Register as listener for lock events
        lockRecordService.addLockRecordListener("websocket-integration", this);
        
        logger.info("WebSocket Lock Integration Service initialized with instance ID: {}", serverInstanceId);
    }

    @PreDestroy
    public void cleanup() {
        lockRecordService.removeLockRecordListener("websocket-integration");
        logger.info("WebSocket Lock Integration Service cleaned up");
    }

    /**
     * Handles record access request from WebSocket client
     */
    public LockResult handleRecordAccess(String recordId, String userId, String sessionId) {
        if (recordId == null || userId == null || sessionId == null) {
            return new LockResult(false, "Invalid parameters", null);
        }

        // Check if record is already locked
        LockRecordRedisService.LockRecordData existingLock = lockRecordService.getLockStatus(recordId);
        
        if (existingLock != null) {
            // Record is locked, check if it's by the same user/session
            if (existingLock.getUserId().equals(userId) && existingLock.getSessionId().equals(sessionId)) {
                // Same user/session, extend the lock
                lockRecordService.extendLock(recordId, userId, sessionId, 1800); // 30 minutes
                trackSession(sessionId, userId, recordId);
                return new LockResult(true, "Lock extended", existingLock);
            } else {
                // Different user has the lock
                return new LockResult(false, 
                    String.format("Record is currently being edited by another user (User: %s, Server: %s)", 
                        existingLock.getUserId(), existingLock.getServerInstance()), 
                    existingLock);
            }
        }

        // Try to acquire new lock
        boolean lockAcquired = lockRecordService.acquireLock(recordId, userId, sessionId, serverInstanceId);
        
        if (lockAcquired) {
            trackSession(sessionId, userId, recordId);
            return new LockResult(true, "Lock acquired successfully", null);
        } else {
            // Race condition - someone else got the lock
            existingLock = lockRecordService.getLockStatus(recordId);
            return new LockResult(false, 
                existingLock != null ? 
                    String.format("Record was just locked by another user (User: %s, Server: %s)", 
                        existingLock.getUserId(), existingLock.getServerInstance()) :
                    "Failed to acquire lock", 
                existingLock);
        }
    }

    /**
     * Handles record release from WebSocket client
     */
    public boolean handleRecordRelease(String recordId, String userId, String sessionId, boolean saveData) {
        if (recordId == null || userId == null || sessionId == null) {
            return false;
        }

        // Release the lock
        boolean released = lockRecordService.releaseLock(recordId, userId, sessionId, serverInstanceId);
        
        if (released) {
            untrackSession(sessionId);
            logger.info("Record {} released by user {} from session {} (save: {})", 
                recordId, userId, sessionId, saveData);
        }
        
        return released;
    }

    /**
     * Handles WebSocket session disconnect
     */
    public void handleSessionDisconnect(String sessionId) {
        String userId = sessionToUser.get(sessionId);
        String recordId = sessionToRecord.get(sessionId);
        
        if (userId != null && recordId != null) {
            // Release any locks held by this session
            handleRecordRelease(recordId, userId, sessionId, false);
            logger.info("Auto-released lock for disconnected session: {} (user: {}, record: {})", 
                sessionId, userId, recordId);
        }
        
        untrackSession(sessionId);
    }

    /**
     * Handles lock record events from Redis pub/sub
     */
    @Override
    public void onLockRecordEvent(LockRecordRedisService.LockRecordData lockData) {
        // Don't process events from our own server instance
        if (serverInstanceId.equals(lockData.getServerInstance())) {
            return;
        }

        logger.debug("Processing lock event from server {}: {} {} for record {}", 
            lockData.getServerInstance(), lockData.getAction(), lockData.getRecordId(), lockData.getUserId());

        // Send notification to WebSocket clients
        if (messagingTemplate != null) {
            try {
                LockNotification notification = new LockNotification(
                    lockData.getRecordId(),
                    lockData.getUserId(),
                    lockData.getAction().toString(),
                    lockData.getServerInstance(),
                    lockData.getTimestamp().toString()
                );

                // Broadcast to all clients interested in this record
                messagingTemplate.convertAndSend("/topics/lock-events/" + lockData.getRecordId(), notification);
                
                // Also send to general lock events topic
                messagingTemplate.convertAndSend("/topics/lock-events", notification);
                
                logger.debug("Sent WebSocket notification for lock event: {}", notification);
                
            } catch (Exception e) {
                logger.error("Error sending WebSocket lock notification", e);
            }
        }
    }

    /**
     * Gets current server instance ID
     */
    public String getServerInstanceId() {
        return serverInstanceId;
    }

    /**
     * Gets lock status for a record
     */
    public LockRecordRedisService.LockRecordData getLockStatus(String recordId) {
        return lockRecordService.getLockStatus(recordId);
    }

    private void trackSession(String sessionId, String userId, String recordId) {
        sessionToUser.put(sessionId, userId);
        sessionToRecord.put(sessionId, recordId);
    }

    private void untrackSession(String sessionId) {
        sessionToUser.remove(sessionId);
        sessionToRecord.remove(sessionId);
    }

    /**
     * Result of lock operation
     */
    public static class LockResult {
        private final boolean success;
        private final String message;
        private final LockRecordRedisService.LockRecordData existingLock;

        public LockResult(boolean success, String message, LockRecordRedisService.LockRecordData existingLock) {
            this.success = success;
            this.message = message;
            this.existingLock = existingLock;
        }

        public boolean isSuccess() { return success; }
        public String getMessage() { return message; }
        public LockRecordRedisService.LockRecordData getExistingLock() { return existingLock; }
    }

    /**
     * Lock notification for WebSocket clients
     */
    public static class LockNotification {
        private String recordId;
        private String userId;
        private String action;
        private String serverInstance;
        private String timestamp;

        public LockNotification(String recordId, String userId, String action, String serverInstance, String timestamp) {
            this.recordId = recordId;
            this.userId = userId;
            this.action = action;
            this.serverInstance = serverInstance;
            this.timestamp = timestamp;
        }

        // Getters
        public String getRecordId() { return recordId; }
        public String getUserId() { return userId; }
        public String getAction() { return action; }
        public String getServerInstance() { return serverInstance; }
        public String getTimestamp() { return timestamp; }

        @Override
        public String toString() {
            return String.format("LockNotification{recordId='%s', userId='%s', action='%s', server='%s'}", 
                recordId, userId, action, serverInstance);
        }
    }
}
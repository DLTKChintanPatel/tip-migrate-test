// LINT_TAG 935A2230339EE16581DE79E8B68D8D8E35701EC9151248329A6D0E99F08B0643
/*
 * Lock Record Message Service
 * Handles Redis Pub/Sub messages for lock record synchronization across WebSocket servers
 */
package com.tiptech.tipqaweb.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class LockRecordMessageService {

    private static final String LOCK_RECORD_CHANNEL = "lock_record";
    private static final String LOCK_ACTION = "LOCK";
    private static final String UNLOCK_ACTION = "UNLOCK";
    private static final String REFRESH_ACTION = "REFRESH";

    @Autowired
    private RedisTemplate<String, String> stringRedisTemplate;

    private final ObjectMapper objectMapper = new ObjectMapper();
    
    // Local cache of locked records for this server instance
    private final Map<String, LockInfo> localLockCache = new ConcurrentHashMap<>();

    public static class LockInfo {
        private String recordId;
        private String userId;
        private long timestamp;
        private String serverId;

        public LockInfo() {}

        public LockInfo(String recordId, String userId, long timestamp, String serverId) {
            this.recordId = recordId;
            this.userId = userId;
            this.timestamp = timestamp;
            this.serverId = serverId;
        }

        public String getRecordId() { return recordId; }
        public void setRecordId(String recordId) { this.recordId = recordId; }
        
        public String getUserId() { return userId; }
        public void setUserId(String userId) { this.userId = userId; }
        
        public long getTimestamp() { return timestamp; }
        public void setTimestamp(long timestamp) { this.timestamp = timestamp; }
        
        public String getServerId() { return serverId; }
        public void setServerId(String serverId) { this.serverId = serverId; }
    }

    public static class LockMessage {
        private String action;
        private String recordId;
        private String userId;
        private long timestamp;
        private String serverId;

        public LockMessage() {}

        public LockMessage(String action, String recordId, String userId, long timestamp, String serverId) {
            this.action = action;
            this.recordId = recordId;
            this.userId = userId;
            this.timestamp = timestamp;
            this.serverId = serverId;
        }

        public String getAction() { return action; }
        public void setAction(String action) { this.action = action; }
        
        public String getRecordId() { return recordId; }
        public void setRecordId(String recordId) { this.recordId = recordId; }
        
        public String getUserId() { return userId; }
        public void setUserId(String userId) { this.userId = userId; }
        
        public long getTimestamp() { return timestamp; }
        public void setTimestamp(long timestamp) { this.timestamp = timestamp; }
        
        public String getServerId() { return serverId; }
        public void setServerId(String serverId) { this.serverId = serverId; }
    }

    /**
     * Handles incoming Redis Pub/Sub messages for lock record synchronization
     */
    public void handleLockRecordMessage(String message) {
        try {
            LockMessage lockMessage = objectMapper.readValue(message, LockMessage.class);
            
            switch (lockMessage.getAction()) {
                case LOCK_ACTION:
                    handleLockMessage(lockMessage);
                    break;
                case UNLOCK_ACTION:
                    handleUnlockMessage(lockMessage);
                    break;
                case REFRESH_ACTION:
                    handleRefreshMessage(lockMessage);
                    break;
                default:
                    System.err.println("Unknown lock message action: " + lockMessage.getAction());
            }
        } catch (Exception e) {
            System.err.println("Error processing lock record message: " + e.getMessage());
            e.printStackTrace();
        }
    }

    /**
     * Publishes a lock message to Redis Pub/Sub
     */
    public void publishLockMessage(String recordId, String userId, String serverId) {
        try {
            LockMessage message = new LockMessage(LOCK_ACTION, recordId, userId, System.currentTimeMillis(), serverId);
            String jsonMessage = objectMapper.writeValueAsString(message);
            stringRedisTemplate.convertAndSend(LOCK_RECORD_CHANNEL, jsonMessage);
            
            // Update local cache
            localLockCache.put(recordId, new LockInfo(recordId, userId, message.getTimestamp(), serverId));
        } catch (Exception e) {
            System.err.println("Error publishing lock message: " + e.getMessage());
            e.printStackTrace();
        }
    }

    /**
     * Publishes an unlock message to Redis Pub/Sub
     */
    public void publishUnlockMessage(String recordId, String userId, String serverId) {
        try {
            LockMessage message = new LockMessage(UNLOCK_ACTION, recordId, userId, System.currentTimeMillis(), serverId);
            String jsonMessage = objectMapper.writeValueAsString(message);
            stringRedisTemplate.convertAndSend(LOCK_RECORD_CHANNEL, jsonMessage);
            
            // Remove from local cache
            localLockCache.remove(recordId);
        } catch (Exception e) {
            System.err.println("Error publishing unlock message: " + e.getMessage());
            e.printStackTrace();
        }
    }

    /**
     * Publishes a refresh message to request current lock state
     */
    public void publishRefreshMessage(String recordId, String serverId) {
        try {
            LockMessage message = new LockMessage(REFRESH_ACTION, recordId, null, System.currentTimeMillis(), serverId);
            String jsonMessage = objectMapper.writeValueAsString(message);
            stringRedisTemplate.convertAndSend(LOCK_RECORD_CHANNEL, jsonMessage);
        } catch (Exception e) {
            System.err.println("Error publishing refresh message: " + e.getMessage());
            e.printStackTrace();
        }
    }

    /**
     * Checks if a record is locked
     */
    public boolean isRecordLocked(String recordId) {
        return localLockCache.containsKey(recordId);
    }

    /**
     * Gets lock information for a record
     */
    public LockInfo getLockInfo(String recordId) {
        return localLockCache.get(recordId);
    }

    /**
     * Gets all currently locked records
     */
    public Map<String, LockInfo> getAllLockedRecords() {
        return new HashMap<>(localLockCache);
    }

    private void handleLockMessage(LockMessage message) {
        LockInfo lockInfo = new LockInfo(
            message.getRecordId(), 
            message.getUserId(), 
            message.getTimestamp(), 
            message.getServerId()
        );
        localLockCache.put(message.getRecordId(), lockInfo);
        
        System.out.println("Record locked: " + message.getRecordId() + " by user: " + message.getUserId() + 
                          " on server: " + message.getServerId());
    }

    private void handleUnlockMessage(LockMessage message) {
        localLockCache.remove(message.getRecordId());
        
        System.out.println("Record unlocked: " + message.getRecordId() + " by user: " + message.getUserId() + 
                          " on server: " + message.getServerId());
    }

    private void handleRefreshMessage(LockMessage message) {
        // This server should respond with its current lock state for the requested record
        LockInfo lockInfo = localLockCache.get(message.getRecordId());
        if (lockInfo != null) {
            // Re-publish the lock message to inform other servers
            publishLockMessage(lockInfo.getRecordId(), lockInfo.getUserId(), lockInfo.getServerId());
        }
    }
}
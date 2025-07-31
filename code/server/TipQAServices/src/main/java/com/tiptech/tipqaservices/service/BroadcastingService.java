package com.tiptech.tipqaservices.service;

import com.tiptech.tipqaservices.dto.SyncMessageDTO;
import java.util.List;
import java.util.Set;

public interface BroadcastingService {
    
    /**
     * Broadcast message to all connected clients
     */
    void broadcastToAll(SyncMessageDTO message);
    
    /**
     * Broadcast message to specific users
     */
    void broadcastToUsers(SyncMessageDTO message, Set<String> userIds);
    
    /**
     * Broadcast message to connections subscribed to a channel
     */
    void broadcastToChannel(SyncMessageDTO message, String channel);
    
    /**
     * Broadcast message to specific connections
     */
    void broadcastToConnections(SyncMessageDTO message, Set<String> connectionIds);
    
    /**
     * Broadcast record lock notification
     */
    void broadcastRecordLock(String recordId, String recordType, String userId, String lockType);
    
    /**
     * Broadcast record unlock notification
     */
    void broadcastRecordUnlock(String recordId, String recordType, String userId);
    
    /**
     * Broadcast record update notification
     */
    void broadcastRecordUpdate(SyncMessageDTO message);
    
    /**
     * Broadcast conflict resolution notification
     */
    void broadcastConflictResolution(SyncMessageDTO message, List<String> affectedUsers);
    
    /**
     * Broadcast system notification
     */
    void broadcastSystemNotification(String message, String severity);
    
    /**
     * Broadcast server maintenance notification
     */
    void broadcastMaintenanceNotification(String message, long maintenanceStartTime);
    
    /**
     * Broadcast to Redis pub/sub for cross-server communication
     */
    void publishToRedis(SyncMessageDTO message, String channel);
    
    /**
     * Subscribe to Redis pub/sub channel
     */
    void subscribeToRedisChannel(String channel);
    
    /**
     * Handle Redis message and broadcast to local connections
     */
    void handleRedisMessage(String channel, SyncMessageDTO message);
    
    /**
     * Get active broadcast channels
     */
    Set<String> getActiveBroadcastChannels();
    
    /**
     * Get subscriber count for channel
     */
    int getChannelSubscriberCount(String channel);
    
    /**
     * Broadcast with message filtering based on permissions
     */
    void broadcastWithPermissionFilter(SyncMessageDTO message, String requiredPermission);
    
    /**
     * Broadcast batch of messages efficiently
     */
    void broadcastBatch(List<SyncMessageDTO> messages, String channel);
    
    /**
     * Schedule delayed broadcast
     */
    void scheduleDelayedBroadcast(SyncMessageDTO message, String channel, long delayMs);
}
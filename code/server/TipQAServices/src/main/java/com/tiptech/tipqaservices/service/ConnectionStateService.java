package com.tiptech.tipqaservices.service;

import com.tiptech.tipqaservices.dto.ConnectionStateDTO;
import java.util.List;
import java.util.Map;

public interface ConnectionStateService {
    
    /**
     * Register new connection
     */
    void registerConnection(ConnectionStateDTO connectionState);
    
    /**
     * Update existing connection state
     */
    void updateConnectionState(ConnectionStateDTO connectionState);
    
    /**
     * Remove connection (on disconnect)
     */
    void removeConnection(String connectionId);
    
    /**
     * Get connection state by connection ID
     */
    ConnectionStateDTO getConnectionState(String connectionId);
    
    /**
     * Get all connections for a user
     */
    List<ConnectionStateDTO> getUserConnections(String userId);
    
    /**
     * Get all active connections
     */
    List<ConnectionStateDTO> getAllActiveConnections();
    
    /**
     * Update heartbeat for connection
     */
    void updateHeartbeat(String connectionId);
    
    /**
     * Check for expired connections
     */
    List<ConnectionStateDTO> getExpiredConnections(int timeoutMinutes);
    
    /**
     * Clean up expired connections
     */
    void cleanupExpiredConnections(int timeoutMinutes);
    
    /**
     * Subscribe connection to channel
     */
    void subscribeToChannel(String connectionId, String channel);
    
    /**
     * Unsubscribe connection from channel
     */
    void unsubscribeFromChannel(String connectionId, String channel);
    
    /**
     * Get all connections subscribed to a channel
     */
    List<ConnectionStateDTO> getChannelSubscribers(String channel);
    
    /**
     * Add record lock for connection
     */
    void addRecordLock(String connectionId, String recordId, String recordType, 
                      ConnectionStateDTO.RecordLockInfo.LockType lockType);
    
    /**
     * Remove record lock for connection
     */
    void removeRecordLock(String connectionId, String recordId, String recordType);
    
    /**
     * Get all connections with locks on a record
     */
    List<ConnectionStateDTO> getRecordLockHolders(String recordId, String recordType);
    
    /**
     * Handle server restart recovery
     */
    void recoverConnectionsAfterRestart(String serverId);
    
    /**
     * Transfer connections from failed server
     */
    void transferConnectionsFromFailedServer(String failedServerId, String newServerId);
    
    /**
     * Get server load distribution
     */
    Map<String, Integer> getServerLoadDistribution();
    
    /**
     * Update connection permissions
     */
    void updateConnectionPermissions(String connectionId, Map<String, Boolean> permissions);
    
    /**
     * Check if connection has permission for operation
     */
    boolean hasPermission(String connectionId, String operation);
}
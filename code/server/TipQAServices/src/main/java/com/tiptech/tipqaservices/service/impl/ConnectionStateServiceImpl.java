package com.tiptech.tipqaservices.service.impl;

import com.tiptech.tipqaservices.dto.ConnectionStateDTO;
import com.tiptech.tipqaservices.service.ConnectionStateService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.*;
import java.util.concurrent.TimeUnit;
import java.util.stream.Collectors;

@Service
public class ConnectionStateServiceImpl implements ConnectionStateService {

    @Autowired
    private RedisTemplate<String, Object> redisTemplate;

    @Value("${server.id:server-1}")
    private String serverId;

    private static final String CONNECTION_KEY_PREFIX = "connection:";
    private static final String USER_CONNECTIONS_KEY_PREFIX = "user_connections:";
    private static final String CHANNEL_SUBSCRIBERS_KEY_PREFIX = "channel_subscribers:";
    private static final String RECORD_LOCKS_KEY_PREFIX = "record_locks:";
    private static final String SERVER_CONNECTIONS_KEY_PREFIX = "server_connections:";
    private static final int CONNECTION_TTL_MINUTES = 30;

    @Override
    public void registerConnection(ConnectionStateDTO connectionState) {
        connectionState.setServerId(serverId);
        connectionState.setStatus(ConnectionStateDTO.ConnectionStatus.CONNECTED);
        connectionState.setConnectedAt(LocalDateTime.now());
        connectionState.updateLastHeartbeat();
        connectionState.updateLastActivity();

        String connectionKey = getConnectionKey(connectionState.getConnectionId());
        String userConnectionsKey = getUserConnectionsKey(connectionState.getUserId());
        String serverConnectionsKey = getServerConnectionsKey(serverId);

        // Store connection state
        redisTemplate.opsForValue().set(connectionKey, connectionState, CONNECTION_TTL_MINUTES, TimeUnit.MINUTES);

        // Add to user's connections
        redisTemplate.opsForSet().add(userConnectionsKey, connectionState.getConnectionId());
        redisTemplate.expire(userConnectionsKey, CONNECTION_TTL_MINUTES, TimeUnit.MINUTES);

        // Add to server's connections
        redisTemplate.opsForSet().add(serverConnectionsKey, connectionState.getConnectionId());
        redisTemplate.expire(serverConnectionsKey, CONNECTION_TTL_MINUTES, TimeUnit.MINUTES);
    }

    @Override
    public void updateConnectionState(ConnectionStateDTO connectionState) {
        connectionState.updateLastActivity();
        String connectionKey = getConnectionKey(connectionState.getConnectionId());
        redisTemplate.opsForValue().set(connectionKey, connectionState, CONNECTION_TTL_MINUTES, TimeUnit.MINUTES);
    }

    @Override
    public void removeConnection(String connectionId) {
        ConnectionStateDTO connectionState = getConnectionState(connectionId);
        if (connectionState == null) {
            return;
        }

        String connectionKey = getConnectionKey(connectionId);
        String userConnectionsKey = getUserConnectionsKey(connectionState.getUserId());
        String serverConnectionsKey = getServerConnectionsKey(connectionState.getServerId());

        // Clean up subscriptions
        for (String channel : connectionState.getSubscribedChannels().keySet()) {
            unsubscribeFromChannel(connectionId, channel);
        }

        // Clean up record locks
        for (String recordKey : connectionState.getLockedRecords().keySet()) {
            ConnectionStateDTO.RecordLockInfo lockInfo = connectionState.getLockedRecords().get(recordKey);
            removeRecordLock(connectionId, lockInfo.getRecordId(), lockInfo.getRecordType());
        }

        // Remove from Redis
        redisTemplate.delete(connectionKey);
        redisTemplate.opsForSet().remove(userConnectionsKey, connectionId);
        redisTemplate.opsForSet().remove(serverConnectionsKey, connectionId);
    }

    @Override
    public ConnectionStateDTO getConnectionState(String connectionId) {
        String connectionKey = getConnectionKey(connectionId);
        Object result = redisTemplate.opsForValue().get(connectionKey);
        return result != null ? (ConnectionStateDTO) result : null;
    }

    @Override
    public List<ConnectionStateDTO> getUserConnections(String userId) {
        String userConnectionsKey = getUserConnectionsKey(userId);
        Set<Object> connectionIds = redisTemplate.opsForSet().members(userConnectionsKey);
        
        if (connectionIds == null || connectionIds.isEmpty()) {
            return new ArrayList<>();
        }

        List<ConnectionStateDTO> connections = new ArrayList<>();
        for (Object connectionId : connectionIds) {
            ConnectionStateDTO connection = getConnectionState((String) connectionId);
            if (connection != null) {
                connections.add(connection);
            }
        }
        
        return connections;
    }

    @Override
    public List<ConnectionStateDTO> getAllActiveConnections() {
        String pattern = CONNECTION_KEY_PREFIX + "*";
        Set<String> keys = redisTemplate.keys(pattern);
        
        if (keys == null || keys.isEmpty()) {
            return new ArrayList<>();
        }

        List<ConnectionStateDTO> connections = new ArrayList<>();
        for (String key : keys) {
            Object result = redisTemplate.opsForValue().get(key);
            if (result != null) {
                ConnectionStateDTO connection = (ConnectionStateDTO) result;
                if (connection.getStatus() == ConnectionStateDTO.ConnectionStatus.CONNECTED) {
                    connections.add(connection);
                }
            }
        }
        
        return connections;
    }

    @Override
    public void updateHeartbeat(String connectionId) {
        ConnectionStateDTO connectionState = getConnectionState(connectionId);
        if (connectionState != null) {
            connectionState.updateLastHeartbeat();
            updateConnectionState(connectionState);
        }
    }

    @Override
    public List<ConnectionStateDTO> getExpiredConnections(int timeoutMinutes) {
        List<ConnectionStateDTO> allConnections = getAllActiveConnections();
        return allConnections.stream()
                .filter(conn -> conn.isExpired(timeoutMinutes))
                .collect(Collectors.toList());
    }

    @Override
    public void cleanupExpiredConnections(int timeoutMinutes) {
        List<ConnectionStateDTO> expiredConnections = getExpiredConnections(timeoutMinutes);
        for (ConnectionStateDTO connection : expiredConnections) {
            connection.setStatus(ConnectionStateDTO.ConnectionStatus.TIMEOUT);
            removeConnection(connection.getConnectionId());
        }
    }

    @Override
    public void subscribeToChannel(String connectionId, String channel) {
        ConnectionStateDTO connectionState = getConnectionState(connectionId);
        if (connectionState != null) {
            connectionState.getSubscribedChannels().put(channel, LocalDateTime.now());
            updateConnectionState(connectionState);

            // Add to channel subscribers
            String channelKey = getChannelSubscribersKey(channel);
            redisTemplate.opsForSet().add(channelKey, connectionId);
            redisTemplate.expire(channelKey, CONNECTION_TTL_MINUTES, TimeUnit.MINUTES);
        }
    }

    @Override
    public void unsubscribeFromChannel(String connectionId, String channel) {
        ConnectionStateDTO connectionState = getConnectionState(connectionId);
        if (connectionState != null) {
            connectionState.getSubscribedChannels().remove(channel);
            updateConnectionState(connectionState);

            // Remove from channel subscribers
            String channelKey = getChannelSubscribersKey(channel);
            redisTemplate.opsForSet().remove(channelKey, connectionId);
        }
    }

    @Override
    public List<ConnectionStateDTO> getChannelSubscribers(String channel) {
        String channelKey = getChannelSubscribersKey(channel);
        Set<Object> connectionIds = redisTemplate.opsForSet().members(channelKey);
        
        if (connectionIds == null || connectionIds.isEmpty()) {
            return new ArrayList<>();
        }

        List<ConnectionStateDTO> subscribers = new ArrayList<>();
        for (Object connectionId : connectionIds) {
            ConnectionStateDTO connection = getConnectionState((String) connectionId);
            if (connection != null && connection.getStatus() == ConnectionStateDTO.ConnectionStatus.CONNECTED) {
                subscribers.add(connection);
            }
        }
        
        return subscribers;
    }

    @Override
    public void addRecordLock(String connectionId, String recordId, String recordType, 
                             ConnectionStateDTO.RecordLockInfo.LockType lockType) {
        ConnectionStateDTO connectionState = getConnectionState(connectionId);
        if (connectionState != null) {
            ConnectionStateDTO.RecordLockInfo lockInfo = new ConnectionStateDTO.RecordLockInfo();
            lockInfo.setRecordId(recordId);
            lockInfo.setRecordType(recordType);
            lockInfo.setLockType(lockType);
            lockInfo.setLockedAt(LocalDateTime.now());
            lockInfo.setExpiresAt(LocalDateTime.now().plusMinutes(CONNECTION_TTL_MINUTES));

            String lockKey = recordType + ":" + recordId;
            connectionState.getLockedRecords().put(lockKey, lockInfo);
            updateConnectionState(connectionState);

            // Add to global record locks
            String recordLocksKey = getRecordLocksKey(recordId, recordType);
            redisTemplate.opsForSet().add(recordLocksKey, connectionId);
            redisTemplate.expire(recordLocksKey, CONNECTION_TTL_MINUTES, TimeUnit.MINUTES);
        }
    }

    @Override
    public void removeRecordLock(String connectionId, String recordId, String recordType) {
        ConnectionStateDTO connectionState = getConnectionState(connectionId);
        if (connectionState != null) {
            String lockKey = recordType + ":" + recordId;
            connectionState.getLockedRecords().remove(lockKey);
            updateConnectionState(connectionState);

            // Remove from global record locks
            String recordLocksKey = getRecordLocksKey(recordId, recordType);
            redisTemplate.opsForSet().remove(recordLocksKey, connectionId);
        }
    }

    @Override
    public List<ConnectionStateDTO> getRecordLockHolders(String recordId, String recordType) {
        String recordLocksKey = getRecordLocksKey(recordId, recordType);
        Set<Object> connectionIds = redisTemplate.opsForSet().members(recordLocksKey);
        
        if (connectionIds == null || connectionIds.isEmpty()) {
            return new ArrayList<>();
        }

        List<ConnectionStateDTO> lockHolders = new ArrayList<>();
        for (Object connectionId : connectionIds) {
            ConnectionStateDTO connection = getConnectionState((String) connectionId);
            if (connection != null && connection.getStatus() == ConnectionStateDTO.ConnectionStatus.CONNECTED) {
                lockHolders.add(connection);
            }
        }
        
        return lockHolders;
    }

    @Override
    public void recoverConnectionsAfterRestart(String serverId) {
        String serverConnectionsKey = getServerConnectionsKey(serverId);
        Set<Object> connectionIds = redisTemplate.opsForSet().members(serverConnectionsKey);
        
        if (connectionIds == null || connectionIds.isEmpty()) {
            return;
        }

        // Mark all connections from this server as reconnecting
        for (Object connectionId : connectionIds) {
            ConnectionStateDTO connection = getConnectionState((String) connectionId);
            if (connection != null) {
                connection.setStatus(ConnectionStateDTO.ConnectionStatus.RECONNECTING);
                updateConnectionState(connection);
            }
        }
    }

    @Override
    public void transferConnectionsFromFailedServer(String failedServerId, String newServerId) {
        String failedServerConnectionsKey = getServerConnectionsKey(failedServerId);
        String newServerConnectionsKey = getServerConnectionsKey(newServerId);
        
        Set<Object> connectionIds = redisTemplate.opsForSet().members(failedServerConnectionsKey);
        
        if (connectionIds == null || connectionIds.isEmpty()) {
            return;
        }

        // Transfer connections to new server
        for (Object connectionId : connectionIds) {
            ConnectionStateDTO connection = getConnectionState((String) connectionId);
            if (connection != null) {
                connection.setServerId(newServerId);
                connection.setStatus(ConnectionStateDTO.ConnectionStatus.RECONNECTING);
                updateConnectionState(connection);
                
                // Move to new server set
                redisTemplate.opsForSet().remove(failedServerConnectionsKey, connectionId);
                redisTemplate.opsForSet().add(newServerConnectionsKey, connectionId);
            }
        }
    }

    @Override
    public Map<String, Integer> getServerLoadDistribution() {
        String pattern = SERVER_CONNECTIONS_KEY_PREFIX + "*";
        Set<String> serverKeys = redisTemplate.keys(pattern);
        
        Map<String, Integer> distribution = new HashMap<>();
        
        if (serverKeys != null) {
            for (String serverKey : serverKeys) {
                String serverId = serverKey.substring(SERVER_CONNECTIONS_KEY_PREFIX.length());
                Long connectionCount = redisTemplate.opsForSet().size(serverKey);
                distribution.put(serverId, connectionCount != null ? connectionCount.intValue() : 0);
            }
        }
        
        return distribution;
    }

    @Override
    public void updateConnectionPermissions(String connectionId, Map<String, Boolean> permissions) {
        ConnectionStateDTO connectionState = getConnectionState(connectionId);
        if (connectionState != null) {
            connectionState.getPermissions().putAll(permissions);
            updateConnectionState(connectionState);
        }
    }

    @Override
    public boolean hasPermission(String connectionId, String operation) {
        ConnectionStateDTO connectionState = getConnectionState(connectionId);
        if (connectionState == null) {
            return false;
        }
        
        Boolean permission = connectionState.getPermissions().get(operation);
        return Boolean.TRUE.equals(permission);
    }

    // Helper methods
    private String getConnectionKey(String connectionId) {
        return CONNECTION_KEY_PREFIX + connectionId;
    }

    private String getUserConnectionsKey(String userId) {
        return USER_CONNECTIONS_KEY_PREFIX + userId;
    }

    private String getChannelSubscribersKey(String channel) {
        return CHANNEL_SUBSCRIBERS_KEY_PREFIX + channel;
    }

    private String getRecordLocksKey(String recordId, String recordType) {
        return RECORD_LOCKS_KEY_PREFIX + recordType + ":" + recordId;
    }

    private String getServerConnectionsKey(String serverId) {
        return SERVER_CONNECTIONS_KEY_PREFIX + serverId;
    }
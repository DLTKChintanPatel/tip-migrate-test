package com.tiptech.tipqaservices.service.impl;

import com.tiptech.tipqaservices.dto.ConnectionStateDTO;
import com.tiptech.tipqaservices.dto.SyncMessageDTO;
import com.tiptech.tipqaservices.service.BroadcastingService;
import com.tiptech.tipqaservices.service.ConnectionStateService;
import com.tiptech.tipqaservices.service.MessageTransformationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.listener.ChannelTopic;
import org.springframework.data.redis.listener.RedisMessageListenerContainer;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.scheduling.annotation.Async;
import org.springframework.scheduling.concurrent.ThreadPoolTaskScheduler;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.TimeUnit;
import java.util.stream.Collectors;

@Service
public class BroadcastingServiceImpl implements BroadcastingService {

    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    @Autowired
    private RedisTemplate<String, Object> redisTemplate;

    @Autowired
    private RedisMessageListenerContainer messageListenerContainer;

    @Autowired
    private ConnectionStateService connectionStateService;

    @Autowired
    private MessageTransformationService transformationService;

    @Autowired
    private ThreadPoolTaskScheduler taskScheduler;

    private final Set<String> subscribedChannels = ConcurrentHashMap.newKeySet();
    private static final String REDIS_CHANNEL_PREFIX = "sync_broadcast_";

    @Override
    @Async
    public void broadcastToAll(SyncMessageDTO message) {
        List<ConnectionStateDTO> activeConnections = connectionStateService.getAllActiveConnections();
        
        Set<String> connectionIds = activeConnections.stream()
                .map(ConnectionStateDTO::getConnectionId)
                .collect(Collectors.toSet());
        
        broadcastToConnections(message, connectionIds);
        
        // Also publish to Redis for cross-server broadcasting
        publishToRedis(message, "global");
    }

    @Override
    @Async
    public void broadcastToUsers(SyncMessageDTO message, Set<String> userIds) {
        List<ConnectionStateDTO> targetConnections = new ArrayList<>();
        
        for (String userId : userIds) {
            List<ConnectionStateDTO> userConnections = connectionStateService.getUserConnections(userId);
            targetConnections.addAll(userConnections);
        }
        
        Set<String> connectionIds = targetConnections.stream()
                .map(ConnectionStateDTO::getConnectionId)
                .collect(Collectors.toSet());
        
        broadcastToConnections(message, connectionIds);
    }

    @Override
    @Async
    public void broadcastToChannel(SyncMessageDTO message, String channel) {
        List<ConnectionStateDTO> subscribers = connectionStateService.getChannelSubscribers(channel);
        
        Set<String> connectionIds = subscribers.stream()
                .map(ConnectionStateDTO::getConnectionId)
                .collect(Collectors.toSet());
        
        broadcastToConnections(message, connectionIds);
        
        // Publish to Redis for cross-server broadcasting
        publishToRedis(message, channel);
    }

    @Override
    @Async
    public void broadcastToConnections(SyncMessageDTO message, Set<String> connectionIds) {
        // Group connections by user for efficient WebSocket messaging
        Map<String, List<String>> userConnectionMap = new HashMap<>();
        
        for (String connectionId : connectionIds) {
            ConnectionStateDTO connection = connectionStateService.getConnectionState(connectionId);
            if (connection != null && connection.getStatus() == ConnectionStateDTO.ConnectionStatus.CONNECTED) {
                userConnectionMap.computeIfAbsent(connection.getUserId(), k -> new ArrayList<>())
                        .add(connectionId);
            }
        }
        
        // Send to each user's connections
        for (Map.Entry<String, List<String>> entry : userConnectionMap.entrySet()) {
            String userId = entry.getKey();
            List<String> userConnections = entry.getValue();
            
            try {
                // Send to user queue (all user's connections will receive)
                messagingTemplate.convertAndSendToUser(userId, "/queue/sync", message);
                
                // Also send to specific connection queues if needed
                for (String connectionId : userConnections) {
                    messagingTemplate.convertAndSend("/queue/sync/" + connectionId, message);
                }
                
            } catch (Exception e) {
                System.err.println("Failed to broadcast to user " + userId + ": " + e.getMessage());
            }
        }
    }

    @Override
    public void broadcastRecordLock(String recordId, String recordType, String userId, String lockType) {
        SyncMessageDTO message = new SyncMessageDTO();
        message.setRecordId(recordId);
        message.setRecordType(recordType);
        message.setOperation(SyncMessageDTO.SyncOperation.LOCK_ACQUIRE);
        message.setUserId(userId);
        message.setPriority(SyncMessageDTO.MessagePriority.HIGH);
        
        Map<String, Object> data = new HashMap<>();
        data.put("lockType", lockType);
        data.put("lockedBy", userId);
        data.put("lockedAt", LocalDateTime.now());
        message.setData(data);
        
        String channel = message.getChannelName();
        broadcastToChannel(message, channel);
    }

    @Override
    public void broadcastRecordUnlock(String recordId, String recordType, String userId) {
        SyncMessageDTO message = new SyncMessageDTO();
        message.setRecordId(recordId);
        message.setRecordType(recordType);
        message.setOperation(SyncMessageDTO.SyncOperation.LOCK_RELEASE);
        message.setUserId(userId);
        message.setPriority(SyncMessageDTO.MessagePriority.HIGH);
        
        Map<String, Object> data = new HashMap<>();
        data.put("unlockedBy", userId);
        data.put("unlockedAt", LocalDateTime.now());
        message.setData(data);
        
        String channel = message.getChannelName();
        broadcastToChannel(message, channel);
    }

    @Override
    public void broadcastRecordUpdate(SyncMessageDTO message) {
        // Set priority to high for record updates
        message.setPriority(SyncMessageDTO.MessagePriority.HIGH);
        
        String channel = message.getChannelName();
        broadcastToChannel(message, channel);
        
        // Also notify users who have the record locked
        List<ConnectionStateDTO> lockHolders = connectionStateService.getRecordLockHolders(
                message.getRecordId(), message.getRecordType());
        
        Set<String> lockHolderUsers = lockHolders.stream()
                .map(ConnectionStateDTO::getUserId)
                .collect(Collectors.toSet());
        
        if (!lockHolderUsers.isEmpty()) {
            broadcastToUsers(message, lockHolderUsers);
        }
    }

    @Override
    public void broadcastConflictResolution(SyncMessageDTO message, List<String> affectedUsers) {
        message.setOperation(SyncMessageDTO.SyncOperation.CONFLICT_RESOLUTION);
        message.setPriority(SyncMessageDTO.MessagePriority.HIGH);
        
        // Broadcast to affected users
        broadcastToUsers(message, new HashSet<>(affectedUsers));
        
        // Also broadcast to record channel
        String channel = message.getChannelName();
        broadcastToChannel(message, channel);
    }

    @Override
    public void broadcastSystemNotification(String messageText, String severity) {
        SyncMessageDTO message = new SyncMessageDTO();
        message.setRecordId("system");
        message.setRecordType("notification");
        message.setOperation(SyncMessageDTO.SyncOperation.FORCE_REFRESH);
        message.setUserId("system");
        
        Map<String, Object> data = new HashMap<>();
        data.put("message", messageText);
        data.put("severity", severity);
        data.put("timestamp", LocalDateTime.now());
        message.setData(data);
        
        // High priority for system messages
        message.setPriority(SyncMessageDTO.MessagePriority.HIGH);
        
        broadcastToAll(message);
    }

    @Override
    public void broadcastMaintenanceNotification(String messageText, long maintenanceStartTime) {
        SyncMessageDTO message = new SyncMessageDTO();
        message.setRecordId("maintenance");
        message.setRecordType("system");
        message.setOperation(SyncMessageDTO.SyncOperation.FORCE_REFRESH);
        message.setUserId("system");
        
        Map<String, Object> data = new HashMap<>();
        data.put("message", messageText);
        data.put("maintenanceStart", maintenanceStartTime);
        data.put("timestamp", LocalDateTime.now());
        message.setData(data);
        
        message.setPriority(SyncMessageDTO.MessagePriority.HIGH);
        
        broadcastToAll(message);
    }

    @Override
    public void publishToRedis(SyncMessageDTO message, String channel) {
        try {
            String redisChannel = REDIS_CHANNEL_PREFIX + channel;
            String serializedMessage = transformationService.transformWebSocketToRedis(message);
            
            redisTemplate.convertAndSend(redisChannel, serializedMessage);
            
        } catch (Exception e) {
            System.err.println("Failed to publish to Redis channel " + channel + ": " + e.getMessage());
        }
    }

    @Override
    public void subscribeToRedisChannel(String channel) {
        String redisChannel = REDIS_CHANNEL_PREFIX + channel;
        
        if (!subscribedChannels.contains(redisChannel)) {
            ChannelTopic topic = new ChannelTopic(redisChannel);
            
            messageListenerContainer.addMessageListener((message, pattern) -> {
                try {
                    String serializedMessage = new String(message.getBody());
                    SyncMessageDTO syncMessage = transformationService.transformRedisToWebSocket(serializedMessage);
                    handleRedisMessage(channel, syncMessage);
                } catch (Exception e) {
                    System.err.println("Failed to handle Redis message: " + e.getMessage());
                }
            }, topic);
            
            subscribedChannels.add(redisChannel);
        }
    }

    @Override
    public void handleRedisMessage(String channel, SyncMessageDTO message) {
        // This message came from another server, broadcast to local connections only
        List<ConnectionStateDTO> subscribers = connectionStateService.getChannelSubscribers(channel);
        
        Set<String> connectionIds = subscribers.stream()
                .map(ConnectionStateDTO::getConnectionId)
                .collect(Collectors.toSet());
        
        // Don't publish back to Redis to avoid loops
        if (!connectionIds.isEmpty()) {
            broadcastToConnections(message, connectionIds);
        }
    }

    @Override
    public Set<String> getActiveBroadcastChannels() {
        return new HashSet<>(subscribedChannels);
    }

    @Override
    public int getChannelSubscriberCount(String channel) {
        List<ConnectionStateDTO> subscribers = connectionStateService.getChannelSubscribers(channel);
        return subscribers.size();
    }

    @Override
    public void broadcastWithPermissionFilter(SyncMessageDTO message, String requiredPermission) {
        List<ConnectionStateDTO> allConnections = connectionStateService.getAllActiveConnections();
        
        Set<String> authorizedConnections = allConnections.stream()
                .filter(conn -> connectionStateService.hasPermission(conn.getConnectionId(), requiredPermission))
                .map(ConnectionStateDTO::getConnectionId)
                .collect(Collectors.toSet());
        
        if (!authorizedConnections.isEmpty()) {
            broadcastToConnections(message, authorizedConnections);
        }
    }

    @Override
    @Async
    public void broadcastBatch(List<SyncMessageDTO> messages, String channel) {
        if (messages.isEmpty()) {
            return;
        }
        
        List<ConnectionStateDTO> subscribers = connectionStateService.getChannelSubscribers(channel);
        
        if (subscribers.isEmpty()) {
            return;
        }
        
        // Group connections by user for efficient batching
        Map<String, List<String>> userConnectionMap = new HashMap<>();
        
        for (ConnectionStateDTO connection : subscribers) {
            if (connection.getStatus() == ConnectionStateDTO.ConnectionStatus.CONNECTED) {
                userConnectionMap.computeIfAbsent(connection.getUserId(), k -> new ArrayList<>())
                        .add(connection.getConnectionId());
            }
        }
        
        // Send batch to each user
        for (Map.Entry<String, List<String>> entry : userConnectionMap.entrySet()) {
            String userId = entry.getKey();
            
            try {
                // Send as batch message
                Map<String, Object> batchMessage = new HashMap<>();
                batchMessage.put("type", "batch");
                batchMessage.put("messages", messages);
                batchMessage.put("count", messages.size());
                
                messagingTemplate.convertAndSendToUser(userId, "/queue/sync/batch", batchMessage);
                
            } catch (Exception e) {
                System.err.println("Failed to send batch to user " + userId + ": " + e.getMessage());
            }
        }
        
        // Also publish batch to Redis
        SyncMessageDTO batchContainer = new SyncMessageDTO();
        batchContainer.setOperation(SyncMessageDTO.SyncOperation.FORCE_REFRESH);
        batchContainer.setRecordType("batch");
        batchContainer.setData(messages);
        
        publishToRedis(batchContainer, channel);
    }

    @Override
    public void scheduleDelayedBroadcast(SyncMessageDTO message, String channel, long delayMs) {
        taskScheduler.schedule(() -> {
            broadcastToChannel(message, channel);
        }, new Date(System.currentTimeMillis() + delayMs));
    }
}
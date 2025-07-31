package com.tiptech.tipqaservices.service.impl;

import com.tiptech.tipqaservices.dto.SyncMessageDTO;
import com.tiptech.tipqaservices.service.MessageAckRetryService;
import com.tiptech.tipqaservices.service.MessageTransformationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.*;
import java.util.concurrent.TimeUnit;
import java.util.stream.Collectors;

@Service
public class MessageAckRetryServiceImpl implements MessageAckRetryService {

    @Autowired
    private RedisTemplate<String, Object> redisTemplate;

    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    @Autowired
    private MessageTransformationService transformationService;

    private static final String PENDING_ACK_KEY_PREFIX = "pending_ack:";
    private static final String RETRY_QUEUE_KEY = "retry_queue";
    private static final String FAILED_MESSAGES_KEY = "failed_messages";
    private static final String DELIVERY_STATS_KEY = "delivery_stats";
    private static final String MESSAGE_TRACKING_KEY_PREFIX = "msg_track:";
    
    // Default retry policy
    private int maxRetries = 3;
    private long initialDelayMs = 1000;
    private double backoffMultiplier = 2.0;
    private long ackTimeoutMs = 30000; // 30 seconds

    @Override
    public void sendMessageWithTracking(SyncMessageDTO message, String connectionId) {
        try {
            // Create tracking record
            MessageTrackingRecord tracking = new MessageTrackingRecord();
            tracking.setMessageId(message.getMessageId());
            tracking.setConnectionId(connectionId);
            tracking.setSentAt(LocalDateTime.now());
            tracking.setStatus(TrackingStatus.SENT);
            tracking.setRetryCount(0);
            
            // Store tracking record
            String trackingKey = getMessageTrackingKey(message.getMessageId());
            redisTemplate.opsForValue().set(trackingKey, tracking, 1, TimeUnit.HOURS);
            
            // Add to pending acknowledgments
            String pendingKey = getPendingAckKey(connectionId);
            redisTemplate.opsForZSet().add(pendingKey, message.getMessageId(), 
                System.currentTimeMillis() + ackTimeoutMs);
            
            // Send message via WebSocket
            messagingTemplate.convertAndSendToUser(connectionId, "/queue/sync", message);
            
            // Update stats
            incrementStat("total_sent");
            
        } catch (Exception e) {
            // On send failure, add to retry queue immediately
            addToRetryQueue(message);
            throw new RuntimeException("Failed to send message with tracking", e);
        }
    }

    @Override
    public void acknowledgeMessage(String messageId, String connectionId) {
        try {
            // Update tracking record
            String trackingKey = getMessageTrackingKey(messageId);
            MessageTrackingRecord tracking = (MessageTrackingRecord) redisTemplate.opsForValue().get(trackingKey);
            
            if (tracking != null) {
                tracking.setStatus(TrackingStatus.ACKNOWLEDGED);
                tracking.setAcknowledgedAt(LocalDateTime.now());
                redisTemplate.opsForValue().set(trackingKey, tracking, 24, TimeUnit.HOURS);
                
                // Remove from pending acknowledgments
                String pendingKey = getPendingAckKey(connectionId);
                redisTemplate.opsForZSet().remove(pendingKey, messageId);
                
                // Update stats
                incrementStat("total_acknowledged");
                
                // Calculate delivery time for metrics
                if (tracking.getSentAt() != null) {
                    long deliveryTime = ChronoUnit.MILLIS.between(tracking.getSentAt(), tracking.getAcknowledgedAt());
                    updateAverageDeliveryTime(deliveryTime);
                }
            }
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to acknowledge message", e);
        }
    }

    @Override
    public List<SyncMessageDTO> getPendingAcknowledgments(String connectionId) {
        String pendingKey = getPendingAckKey(connectionId);
        Set<Object> messageIds = redisTemplate.opsForZSet().range(pendingKey, 0, -1);
        
        List<SyncMessageDTO> pendingMessages = new ArrayList<>();
        if (messageIds != null) {
            for (Object messageId : messageIds) {
                String trackingKey = getMessageTrackingKey((String) messageId);
                MessageTrackingRecord tracking = (MessageTrackingRecord) redisTemplate.opsForValue().get(trackingKey);
                if (tracking != null && tracking.getOriginalMessage() != null) {
                    pendingMessages.add(tracking.getOriginalMessage());
                }
            }
        }
        
        return pendingMessages;
    }

    @Override
    public void retryMessage(String messageId) {
        String trackingKey = getMessageTrackingKey(messageId);
        MessageTrackingRecord tracking = (MessageTrackingRecord) redisTemplate.opsForValue().get(trackingKey);
        
        if (tracking != null && tracking.getRetryCount() < maxRetries) {
            tracking.setRetryCount(tracking.getRetryCount() + 1);
            tracking.setStatus(TrackingStatus.RETRYING);
            tracking.setLastRetryAt(LocalDateTime.now());
            
            // Calculate next retry delay with exponential backoff
            long delay = (long) (initialDelayMs * Math.pow(backoffMultiplier, tracking.getRetryCount() - 1));
            tracking.setNextRetryAt(LocalDateTime.now().plus(delay, ChronoUnit.MILLIS));
            
            redisTemplate.opsForValue().set(trackingKey, tracking, 1, TimeUnit.HOURS);
            
            // Add to retry queue with score as next retry time
            redisTemplate.opsForZSet().add(RETRY_QUEUE_KEY, messageId, 
                System.currentTimeMillis() + delay);
            
            incrementStat("total_retried");
            
        } else {
            // Max retries exceeded, mark as failed
            markMessageFailed(messageId, "Max retries exceeded");
        }
    }

    @Override
    public List<SyncMessageDTO> getRetryQueue() {
        // Get messages ready for retry (score <= current time)
        Set<Object> messageIds = redisTemplate.opsForZSet().rangeByScore(RETRY_QUEUE_KEY, 0, System.currentTimeMillis());
        
        List<SyncMessageDTO> retryMessages = new ArrayList<>();
        if (messageIds != null) {
            for (Object messageId : messageIds) {
                String trackingKey = getMessageTrackingKey((String) messageId);
                MessageTrackingRecord tracking = (MessageTrackingRecord) redisTemplate.opsForValue().get(trackingKey);
                if (tracking != null && tracking.getOriginalMessage() != null) {
                    retryMessages.add(tracking.getOriginalMessage());
                }
            }
        }
        
        return retryMessages;
    }

    @Override
    @Scheduled(fixedDelay = 5000) // Every 5 seconds
    public void processRetryQueue() {
        List<SyncMessageDTO> retryMessages = getRetryQueue();
        
        for (SyncMessageDTO message : retryMessages) {
            try {
                String trackingKey = getMessageTrackingKey(message.getMessageId());
                MessageTrackingRecord tracking = (MessageTrackingRecord) redisTemplate.opsForValue().get(trackingKey);
                
                if (tracking != null) {
                    // Remove from retry queue
                    redisTemplate.opsForZSet().remove(RETRY_QUEUE_KEY, message.getMessageId());
                    
                    // Resend message
                    sendMessageWithTracking(message, tracking.getConnectionId());
                }
                
            } catch (Exception e) {
                // If retry fails, it will be added back to retry queue by sendMessageWithTracking
                System.err.println("Failed to retry message " + message.getMessageId() + ": " + e.getMessage());
            }
        }
    }

    @Override
    public void markMessageFailed(String messageId, String reason) {
        String trackingKey = getMessageTrackingKey(messageId);
        MessageTrackingRecord tracking = (MessageTrackingRecord) redisTemplate.opsForValue().get(trackingKey);
        
        if (tracking != null) {
            tracking.setStatus(TrackingStatus.FAILED);
            tracking.setFailureReason(reason);
            tracking.setFailedAt(LocalDateTime.now());
            
            redisTemplate.opsForValue().set(trackingKey, tracking, 24, TimeUnit.HOURS);
            
            // Add to failed messages list
            redisTemplate.opsForList().leftPush(FAILED_MESSAGES_KEY, messageId);
            
            // Remove from retry queue and pending acks
            redisTemplate.opsForZSet().remove(RETRY_QUEUE_KEY, messageId);
            String pendingKey = getPendingAckKey(tracking.getConnectionId());
            redisTemplate.opsForZSet().remove(pendingKey, messageId);
            
            incrementStat("total_failed");
        }
    }

    @Override
    public List<SyncMessageDTO> getFailedMessages() {
        List<Object> failedMessageIds = redisTemplate.opsForList().range(FAILED_MESSAGES_KEY, 0, -1);
        
        List<SyncMessageDTO> failedMessages = new ArrayList<>();
        if (failedMessageIds != null) {
            for (Object messageId : failedMessageIds) {
                String trackingKey = getMessageTrackingKey((String) messageId);
                MessageTrackingRecord tracking = (MessageTrackingRecord) redisTemplate.opsForValue().get(trackingKey);
                if (tracking != null && tracking.getOriginalMessage() != null) {
                    failedMessages.add(tracking.getOriginalMessage());
                }
            }
        }
        
        return failedMessages;
    }

    @Override
    public void setRetryPolicy(int maxRetries, long initialDelayMs, double backoffMultiplier) {
        this.maxRetries = maxRetries;
        this.initialDelayMs = initialDelayMs;
        this.backoffMultiplier = backoffMultiplier;
    }

    @Override
    @Scheduled(fixedDelay = 300000) // Every 5 minutes
    public void cleanupOldTrackingRecords() {
        // This is a simplified cleanup - in production, would use a more efficient approach
        String pattern = MESSAGE_TRACKING_KEY_PREFIX + "*";
        Set<String> keys = redisTemplate.keys(pattern);
        
        if (keys != null) {
            LocalDateTime cutoff = LocalDateTime.now().minusHours(24);
            
            for (String key : keys) {
                MessageTrackingRecord tracking = (MessageTrackingRecord) redisTemplate.opsForValue().get(key);
                if (tracking != null && tracking.getSentAt() != null && tracking.getSentAt().isBefore(cutoff)) {
                    redisTemplate.delete(key);
                }
            }
        }
    }

    @Override
    public DeliveryStats getDeliveryStats() {
        DeliveryStats stats = new DeliveryStats();
        
        Object statsObj = redisTemplate.opsForValue().get(DELIVERY_STATS_KEY);
        if (statsObj instanceof Map) {
            @SuppressWarnings("unchecked")
            Map<String, Object> statsMap = (Map<String, Object>) statsObj;
            
            stats.setTotalSent(getLongValue(statsMap, "total_sent"));
            stats.setTotalAcknowledged(getLongValue(statsMap, "total_acknowledged"));
            stats.setTotalRetried(getLongValue(statsMap, "total_retried"));
            stats.setTotalFailed(getLongValue(statsMap, "total_failed"));
            stats.setAverageDeliveryTime(getLongValue(statsMap, "average_delivery_time"));
            
            // Calculate success rate
            if (stats.getTotalSent() > 0) {
                stats.setSuccessRate((double) stats.getTotalAcknowledged() / stats.getTotalSent() * 100);
            }
        }
        
        return stats;
    }

    @Override
    public void handleConnectionFailure(String connectionId) {
        // Get all pending acknowledgments for this connection
        List<SyncMessageDTO> pendingMessages = getPendingAcknowledgments(connectionId);
        
        // Add all pending messages to retry queue
        for (SyncMessageDTO message : pendingMessages) {
            addToRetryQueue(message);
        }
        
        // Clear pending acknowledgments for this connection
        String pendingKey = getPendingAckKey(connectionId);
        redisTemplate.delete(pendingKey);
    }

    @Override
    public void bulkAcknowledgeMessages(List<String> messageIds, String connectionId) {
        for (String messageId : messageIds) {
            acknowledgeMessage(messageId, connectionId);
        }
    }

    @Override
    @Scheduled(fixedDelay = 10000) // Every 10 seconds
    public void checkDeliveryTimeouts() {
        // Check all pending acknowledgments for timeouts
        String pattern = PENDING_ACK_KEY_PREFIX + "*";
        Set<String> pendingKeys = redisTemplate.keys(pattern);
        
        if (pendingKeys != null) {
            long currentTime = System.currentTimeMillis();
            
            for (String pendingKey : pendingKeys) {
                // Get expired messages (score < current time)
                Set<Object> expiredMessageIds = redisTemplate.opsForZSet().rangeByScore(pendingKey, 0, currentTime);
                
                if (expiredMessageIds != null) {
                    for (Object messageId : expiredMessageIds) {
                        // Remove from pending and add to retry queue
                        redisTemplate.opsForZSet().remove(pendingKey, messageId);
                        retryMessage((String) messageId);
                    }
                }
            }
        }
    }

    // Helper methods
    private String getPendingAckKey(String connectionId) {
        return PENDING_ACK_KEY_PREFIX + connectionId;
    }

    private String getMessageTrackingKey(String messageId) {
        return MESSAGE_TRACKING_KEY_PREFIX + messageId;
    }

    private void addToRetryQueue(SyncMessageDTO message) {
        // Add immediately to retry queue
        redisTemplate.opsForZSet().add(RETRY_QUEUE_KEY, message.getMessageId(), System.currentTimeMillis());
    }

    private void incrementStat(String statName) {
        redisTemplate.opsForHash().increment(DELIVERY_STATS_KEY, statName, 1);
    }

    private void updateAverageDeliveryTime(long deliveryTime) {
        // Simple moving average - in production, would use more sophisticated approach
        Object currentAvg = redisTemplate.opsForHash().get(DELIVERY_STATS_KEY, "average_delivery_time");
        Object totalAck = redisTemplate.opsForHash().get(DELIVERY_STATS_KEY, "total_acknowledged");
        
        long currentAvgTime = currentAvg != null ? Long.parseLong(currentAvg.toString()) : 0;
        long totalAckCount = totalAck != null ? Long.parseLong(totalAck.toString()) : 1;
        
        long newAverage = (currentAvgTime * (totalAckCount - 1) + deliveryTime) / totalAckCount;
        redisTemplate.opsForHash().put(DELIVERY_STATS_KEY, "average_delivery_time", newAverage);
    }

    private long getLongValue(Map<String, Object> map, String key) {
        Object value = map.get(key);
        return value != null ? Long.parseLong(value.toString()) : 0;
    }

    // Inner classes
    public static class MessageTrackingRecord {
        private String messageId;
        private String connectionId;
        private LocalDateTime sentAt;
        private LocalDateTime acknowledgedAt;
        private LocalDateTime lastRetryAt;
        private LocalDateTime nextRetryAt;
        private LocalDateTime failedAt;
        private TrackingStatus status;
        private int retryCount;
        private String failureReason;
        private SyncMessageDTO originalMessage;

        // Getters and Setters
        public String getMessageId() { return messageId; }
        public void setMessageId(String messageId) { this.messageId = messageId; }

        public String getConnectionId() { return connectionId; }
        public void setConnectionId(String connectionId) { this.connectionId = connectionId; }

        public LocalDateTime getSentAt() { return sentAt; }
        public void setSentAt(LocalDateTime sentAt) { this.sentAt = sentAt; }

        public LocalDateTime getAcknowledgedAt() { return acknowledgedAt; }
        public void setAcknowledgedAt(LocalDateTime acknowledgedAt) { this.acknowledgedAt = acknowledgedAt; }

        public LocalDateTime getLastRetryAt() { return lastRetryAt; }
        public void setLastRetryAt(LocalDateTime lastRetryAt) { this.lastRetryAt = lastRetryAt; }

        public LocalDateTime getNextRetryAt() { return nextRetryAt; }
        public void setNextRetryAt(LocalDateTime nextRetryAt) { this.nextRetryAt = nextRetryAt; }

        public LocalDateTime getFailedAt() { return failedAt; }
        public void setFailedAt(LocalDateTime failedAt) { this.failedAt = failedAt; }

        public TrackingStatus getStatus() { return status; }
        public void setStatus(TrackingStatus status) { this.status = status; }

        public int getRetryCount() { return retryCount; }
        public void setRetryCount(int retryCount) { this.retryCount = retryCount; }

        public String getFailureReason() { return failureReason; }
        public void setFailureReason(String failureReason) { this.failureReason = failureReason; }

        public SyncMessageDTO getOriginalMessage() { return originalMessage; }
        public void setOriginalMessage(SyncMessageDTO originalMessage) { this.originalMessage = originalMessage; }
    }

    public enum TrackingStatus {
        SENT,
        ACKNOWLEDGED,
        RETRYING,
        FAILED
    }
}
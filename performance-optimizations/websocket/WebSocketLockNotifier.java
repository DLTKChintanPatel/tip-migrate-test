/**
 * Optimized WebSocket Lock Notifier
 * Provides intelligent notification routing and connection management
 */
package com.tiptech.tipqaweb.performance.websocket;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.messaging.simp.user.SimpUserRegistry;
import org.springframework.stereotype.Service;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ConcurrentLinkedQueue;
import java.util.Map;
import java.util.Set;
import java.util.Queue;
import java.util.List;
import java.util.ArrayList;
import java.util.stream.Collectors;

@Service
public class WebSocketLockNotifier {
    
    private static final Logger logger = LoggerFactory.getLogger(WebSocketLockNotifier.class);
    
    @Autowired
    private WebSocketMessageBatcher messageBatcher;
    
    @Autowired
    private SimpUserRegistry userRegistry;
    
    // Track active subscriptions by topic
    private final Map<String, Set<String>> topicSubscriptions = new ConcurrentHashMap<>();
    
    // Track user sessions and their subscribed topics
    private final Map<String, Set<String>> userTopics = new ConcurrentHashMap<>();
    
    // Queue for offline users (messages to deliver when they reconnect)
    private final Map<String, Queue<LockNotificationMessage>> offlineUserMessages = new ConcurrentHashMap<>();
    
    /**
     * Notify lock acquired with intelligent routing
     */
    public void notifyLockAcquired(LockEvent event) {
        try {
            String topic = buildNotificationTopic(event.getModuleName(), event.getRecordId(), event.getBusinessUnit());
            
            LockNotificationMessage notification = new LockNotificationMessage();
            notification.setEventType("LOCK_ACQUIRED");
            notification.setModuleName(event.getModuleName());
            notification.setRecordId(event.getRecordId());
            notification.setBusinessUnit(event.getBusinessUnit());
            notification.setLockedBy(event.getUserId());
            notification.setLockedByName(event.getUserName());
            notification.setTimestamp(event.getTimestamp());
            notification.setMessage("Record has been locked by " + event.getUserName());
            
            // Send to all users except the one who acquired the lock
            sendNotificationToOthers(topic, notification, event.getUserId());
            
            // Send specific notification to users who have this record open
            notifyUsersWithRecordOpen(event, "RECORD_LOCKED");
            
            logger.debug("Sent lock acquired notification for module: {}, recordId: {}", 
                event.getModuleName(), event.getRecordId());
            
        } catch (Exception e) {
            logger.error("Error notifying lock acquired", e);
        }
    }
    
    /**
     * Notify lock released with intelligent routing
     */
    public void notifyLockReleased(LockEvent event) {
        try {
            String topic = buildNotificationTopic(event.getModuleName(), event.getRecordId(), event.getBusinessUnit());
            
            LockNotificationMessage notification = new LockNotificationMessage();
            notification.setEventType("LOCK_RELEASED");
            notification.setModuleName(event.getModuleName());
            notification.setRecordId(event.getRecordId());
            notification.setBusinessUnit(event.getBusinessUnit());
            notification.setLockedBy(event.getUserId());
            notification.setLockedByName(event.getUserName());
            notification.setTimestamp(event.getTimestamp());
            notification.setMessage("Record is now available for editing");
            
            // Send to all subscribed users
            sendNotificationToTopic(topic, notification, "LOCK_RELEASED");
            
            // Send specific notification to users who were waiting for this record
            notifyWaitingUsers(event);
            
            logger.debug("Sent lock released notification for module: {}, recordId: {}", 
                event.getModuleName(), event.getRecordId());
            
        } catch (Exception e) {
            logger.error("Error notifying lock released", e);
        }
    }
    
    /**
     * Notify lock expired with cleanup
     */
    public void notifyLockExpired(LockEvent event) {
        try {
            String topic = buildNotificationTopic(event.getModuleName(), event.getRecordId(), event.getBusinessUnit());
            
            LockNotificationMessage notification = new LockNotificationMessage();
            notification.setEventType("LOCK_EXPIRED");
            notification.setModuleName(event.getModuleName());
            notification.setRecordId(event.getRecordId());
            notification.setBusinessUnit(event.getBusinessUnit());
            notification.setLockedBy(event.getUserId());
            notification.setLockedByName(event.getUserName());
            notification.setTimestamp(event.getTimestamp());
            notification.setMessage("Record lock has expired and is now available");
            
            // Send to all subscribed users
            sendNotificationToTopic(topic, notification, "LOCK_EXPIRED");
            
            // Send specific notification to the user whose lock expired
            sendDirectUserNotification(event.getUserId(), notification);
            
            logger.debug("Sent lock expired notification for module: {}, recordId: {}", 
                event.getModuleName(), event.getRecordId());
            
        } catch (Exception e) {
            logger.error("Error notifying lock expired", e);
        }
    }
    
    /**
     * Notify lock conflict - critical for preventing data overwrites
     */
    public void notifyLockConflict(LockEvent event) {
        try {
            String topic = buildNotificationTopic(event.getModuleName(), event.getRecordId(), event.getBusinessUnit());
            
            LockNotificationMessage notification = new LockNotificationMessage();
            notification.setEventType("LOCK_CONFLICT");
            notification.setModuleName(event.getModuleName());
            notification.setRecordId(event.getRecordId());
            notification.setBusinessUnit(event.getBusinessUnit());
            notification.setLockedBy(event.getUserId());
            notification.setLockedByName(event.getUserName());
            notification.setTimestamp(event.getTimestamp());
            notification.setMessage("CRITICAL: Record has been modified by another user. Please refresh your data before making changes.");
            notification.setSeverity("ERROR");
            
            // Send immediately as high priority message (no batching)
            messageBatcher.sendUrgentMessage(topic, notification, "LOCK_CONFLICT");
            
            // Also send to all users who have this record open with conflict details
            ConflictDetails conflictDetails = new ConflictDetails();
            conflictDetails.setRecordId(event.getRecordId());
            conflictDetails.setModuleName(event.getModuleName());
            conflictDetails.setBusinessUnit(event.getBusinessUnit());
            conflictDetails.setConflictUser(event.getUserName());
            conflictDetails.setRequiredAction("REFRESH_AND_RETRY");
            
            sendConflictNotification(topic, conflictDetails);
            
            logger.warn("Sent lock conflict notification for module: {}, recordId: {}", 
                event.getModuleName(), event.getRecordId());
            
        } catch (Exception e) {
            logger.error("Error notifying lock conflict", e);
        }
    }
    
    /**
     * Register user subscription to a topic
     */
    public void registerSubscription(String userId, String topic) {
        try {
            // Add user to topic subscribers
            topicSubscriptions.computeIfAbsent(topic, k -> ConcurrentHashMap.newKeySet()).add(userId);
            
            // Add topic to user's subscriptions
            userTopics.computeIfAbsent(userId, k -> ConcurrentHashMap.newKeySet()).add(topic);
            
            // Send any queued offline messages
            deliverOfflineMessages(userId);
            
            logger.debug("Registered subscription for user: {} to topic: {}", userId, topic);
            
        } catch (Exception e) {
            logger.error("Error registering subscription for user: {} to topic: {}", userId, topic, e);
        }
    }
    
    /**
     * Unregister user subscription from a topic
     */
    public void unregisterSubscription(String userId, String topic) {
        try {
            Set<String> subscribers = topicSubscriptions.get(topic);
            if (subscribers != null) {
                subscribers.remove(userId);
                if (subscribers.isEmpty()) {
                    topicSubscriptions.remove(topic);
                }
            }
            
            Set<String> topics = userTopics.get(userId);
            if (topics != null) {
                topics.remove(topic);
                if (topics.isEmpty()) {
                    userTopics.remove(userId);
                }
            }
            
            logger.debug("Unregistered subscription for user: {} from topic: {}", userId, topic);
            
        } catch (Exception e) {
            logger.error("Error unregistering subscription for user: {} from topic: {}", userId, topic, e);
        }
    }
    
    /**
     * Send notification to all users except specified one
     */
    private void sendNotificationToOthers(String topic, LockNotificationMessage notification, String excludeUserId) {
        Set<String> subscribers = topicSubscriptions.get(topic);
        if (subscribers != null) {
            for (String userId : subscribers) {
                if (!userId.equals(excludeUserId)) {
                    if (isUserOnline(userId)) {
                        messageBatcher.queueMessage(topic, notification, notification.getEventType());
                    } else {
                        queueOfflineMessage(userId, notification);
                    }
                }
            }
        }
    }
    
    /**
     * Send notification to all subscribed users of a topic
     */
    private void sendNotificationToTopic(String topic, LockNotificationMessage notification, String messageType) {
        messageBatcher.queueMessage(topic, notification, messageType);
    }
    
    /**
     * Send direct notification to specific user
     */
    private void sendDirectUserNotification(String userId, LockNotificationMessage notification) {
        if (isUserOnline(userId)) {
            messageBatcher.sendUrgentMessage("user_" + userId, notification, notification.getEventType());
        } else {
            queueOfflineMessage(userId, notification);
        }
    }
    
    /**
     * Notify users who have the record open about state changes
     */
    private void notifyUsersWithRecordOpen(LockEvent event, String notificationType) {
        String recordTopic = buildRecordTopic(event.getModuleName(), event.getRecordId(), event.getBusinessUnit());
        
        RecordStateNotification stateNotification = new RecordStateNotification();
        stateNotification.setNotificationType(notificationType);
        stateNotification.setModuleName(event.getModuleName());
        stateNotification.setRecordId(event.getRecordId());
        stateNotification.setBusinessUnit(event.getBusinessUnit());
        stateNotification.setStateChangedBy(event.getUserName());
        stateNotification.setTimestamp(event.getTimestamp());
        
        messageBatcher.queueMessage(recordTopic, stateNotification, notificationType);
    }
    
    /**
     * Notify users who were waiting for a record to become available
     */
    private void notifyWaitingUsers(LockEvent event) {
        String waitingTopic = "waiting_" + buildNotificationTopic(event.getModuleName(), event.getRecordId(), event.getBusinessUnit());
        
        WaitingNotification waitingNotification = new WaitingNotification();
        waitingNotification.setModuleName(event.getModuleName());
        waitingNotification.setRecordId(event.getRecordId());
        waitingNotification.setBusinessUnit(event.getBusinessUnit());
        waitingNotification.setAvailableForEdit(true);
        waitingNotification.setMessage("Record is now available for editing");
        
        messageBatcher.queueMessage(waitingTopic, waitingNotification, "RECORD_AVAILABLE");
    }
    
    /**
     * Send conflict notification with detailed conflict information
     */
    private void sendConflictNotification(String topic, ConflictDetails conflictDetails) {
        messageBatcher.sendUrgentMessage(topic + "_conflict", conflictDetails, "CONFLICT_DETAILS");
    }
    
    /**
     * Check if user is currently online
     */
    private boolean isUserOnline(String userId) {
        return userRegistry.getUser(userId) != null;
    }
    
    /**
     * Queue message for offline user
     */
    private void queueOfflineMessage(String userId, LockNotificationMessage message) {
        Queue<LockNotificationMessage> userQueue = offlineUserMessages.computeIfAbsent(userId, k -> new ConcurrentLinkedQueue<>());
        userQueue.offer(message);
        
        // Limit queue size to prevent memory issues
        while (userQueue.size() > 50) {
            userQueue.poll();
        }
    }
    
    /**
     * Deliver queued messages when user comes online
     */
    private void deliverOfflineMessages(String userId) {
        Queue<LockNotificationMessage> userQueue = offlineUserMessages.get(userId);
        if (userQueue != null && !userQueue.isEmpty()) {
            List<LockNotificationMessage> messages = new ArrayList<>();
            LockNotificationMessage message;
            
            while ((message = userQueue.poll()) != null) {
                messages.add(message);
            }
            
            if (!messages.isEmpty()) {
                OfflineMessagesNotification offlineNotification = new OfflineMessagesNotification();
                offlineNotification.setUserId(userId);
                offlineNotification.setMessageCount(messages.size());
                offlineNotification.setMessages(messages);
                
                messageBatcher.sendUrgentMessage("user_" + userId, offlineNotification, "OFFLINE_MESSAGES");
                
                logger.info("Delivered {} offline messages to user: {}", messages.size(), userId);
            }
            
            offlineUserMessages.remove(userId);
        }
    }
    
    /**
     * Build notification topic for lock events
     */
    private String buildNotificationTopic(String moduleName, Long recordId, String businessUnit) {
        return "lock_" + moduleName + "_" + recordId + "_" + businessUnit;
    }
    
    /**
     * Build record-specific topic
     */
    private String buildRecordTopic(String moduleName, Long recordId, String businessUnit) {
        return "record_" + moduleName + "_" + recordId + "_" + businessUnit;
    }
    
    /**
     * Get notification statistics
     */
    public NotificationStats getNotificationStats() {
        NotificationStats stats = new NotificationStats();
        stats.setActiveTopics(topicSubscriptions.size());
        stats.setActiveUsers(userTopics.size());
        stats.setOfflineUsers(offlineUserMessages.size());
        
        int totalOfflineMessages = offlineUserMessages.values().stream()
            .mapToInt(Queue::size)
            .sum();
        stats.setQueuedOfflineMessages(totalOfflineMessages);
        
        return stats;
    }
}

// Supporting classes for notifications
class ConflictDetails {
    private Long recordId;
    private String moduleName;
    private String businessUnit;
    private String conflictUser;
    private String requiredAction;
    
    // Getters and setters
    public Long getRecordId() { return recordId; }
    public void setRecordId(Long recordId) { this.recordId = recordId; }
    
    public String getModuleName() { return moduleName; }
    public void setModuleName(String moduleName) { this.moduleName = moduleName; }
    
    public String getBusinessUnit() { return businessUnit; }
    public void setBusinessUnit(String businessUnit) { this.businessUnit = businessUnit; }
    
    public String getConflictUser() { return conflictUser; }
    public void setConflictUser(String conflictUser) { this.conflictUser = conflictUser; }
    
    public String getRequiredAction() { return requiredAction; }
    public void setRequiredAction(String requiredAction) { this.requiredAction = requiredAction; }
}

class RecordStateNotification {
    private String notificationType;
    private String moduleName;
    private Long recordId;
    private String businessUnit;
    private String stateChangedBy;
    private long timestamp;
    
    // Getters and setters
    public String getNotificationType() { return notificationType; }
    public void setNotificationType(String notificationType) { this.notificationType = notificationType; }
    
    public String getModuleName() { return moduleName; }
    public void setModuleName(String moduleName) { this.moduleName = moduleName; }
    
    public Long getRecordId() { return recordId; }
    public void setRecordId(Long recordId) { this.recordId = recordId; }
    
    public String getBusinessUnit() { return businessUnit; }
    public void setBusinessUnit(String businessUnit) { this.businessUnit = businessUnit; }
    
    public String getStateChangedBy() { return stateChangedBy; }
    public void setStateChangedBy(String stateChangedBy) { this.stateChangedBy = stateChangedBy; }
    
    public long getTimestamp() { return timestamp; }
    public void setTimestamp(long timestamp) { this.timestamp = timestamp; }
}

class WaitingNotification {
    private String moduleName;
    private Long recordId;
    private String businessUnit;
    private boolean availableForEdit;
    private String message;
    
    // Getters and setters
    public String getModuleName() { return moduleName; }
    public void setModuleName(String moduleName) { this.moduleName = moduleName; }
    
    public Long getRecordId() { return recordId; }
    public void setRecordId(Long recordId) { this.recordId = recordId; }
    
    public String getBusinessUnit() { return businessUnit; }
    public void setBusinessUnit(String businessUnit) { this.businessUnit = businessUnit; }
    
    public boolean isAvailableForEdit() { return availableForEdit; }
    public void setAvailableForEdit(boolean availableForEdit) { this.availableForEdit = availableForEdit; }
    
    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
}

class OfflineMessagesNotification {
    private String userId;
    private int messageCount;
    private List<LockNotificationMessage> messages;
    
    // Getters and setters
    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }
    
    public int getMessageCount() { return messageCount; }
    public void setMessageCount(int messageCount) { this.messageCount = messageCount; }
    
    public List<LockNotificationMessage> getMessages() { return messages; }
    public void setMessages(List<LockNotificationMessage> messages) { this.messages = messages; }
}

class NotificationStats {
    private int activeTopics;
    private int activeUsers;
    private int offlineUsers;
    private int queuedOfflineMessages;
    
    // Getters and setters
    public int getActiveTopics() { return activeTopics; }
    public void setActiveTopics(int activeTopics) { this.activeTopics = activeTopics; }
    
    public int getActiveUsers() { return activeUsers; }
    public void setActiveUsers(int activeUsers) { this.activeUsers = activeUsers; }
    
    public int getOfflineUsers() { return offlineUsers; }
    public void setOfflineUsers(int offlineUsers) { this.offlineUsers = offlineUsers; }
    
    public int getQueuedOfflineMessages() { return queuedOfflineMessages; }
    public void setQueuedOfflineMessages(int queuedOfflineMessages) { this.queuedOfflineMessages = queuedOfflineMessages; }
}
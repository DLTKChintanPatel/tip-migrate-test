/**
 * Redis Message Subscriber for Record Lock Events
 * Handles cross-server synchronization of record lock events via Redis pub/sub
 */
package com.tiptech.tipqaweb.performance.redis;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Component;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import com.fasterxml.jackson.databind.ObjectMapper;

@Component
public class RecordLockMessageSubscriber {
    
    private static final Logger logger = LoggerFactory.getLogger(RecordLockMessageSubscriber.class);
    
    @Autowired
    private SimpMessagingTemplate messagingTemplate;
    
    @Autowired
    private ObjectMapper objectMapper;
    
    @Autowired
    private WebSocketLockNotifier webSocketNotifier;
    
    /**
     * Handle incoming lock events from Redis pub/sub
     * Synchronizes lock status across all WebSocket servers
     */
    public void onMessage(String message) {
        try {
            logger.debug("Received lock event message: {}", message);
            
            // Parse the lock event
            LockEvent lockEvent = objectMapper.readValue(message, LockEvent.class);
            
            // Process the event based on type
            switch (lockEvent.getEventType()) {
                case "ACQUIRED":
                    handleLockAcquired(lockEvent);
                    break;
                case "RELEASED":
                    handleLockReleased(lockEvent);
                    break;
                case "EXPIRED":
                    handleLockExpired(lockEvent);
                    break;
                case "CONFLICT":
                    handleLockConflict(lockEvent);
                    break;
                default:
                    logger.warn("Unknown lock event type: {}", lockEvent.getEventType());
            }
            
        } catch (Exception e) {
            logger.error("Error processing lock event message: {}", message, e);
        }
    }
    
    /**
     * Handle lock acquired event
     */
    private void handleLockAcquired(LockEvent event) {
        try {
            // Create WebSocket notification message
            LockNotificationMessage notification = new LockNotificationMessage();
            notification.setEventType("LOCK_ACQUIRED");
            notification.setModuleName(event.getModuleName());
            notification.setRecordId(event.getRecordId());
            notification.setBusinessUnit(event.getBusinessUnit());
            notification.setLockedBy(event.getUserId());
            notification.setLockedByName(event.getUserName());
            notification.setTimestamp(event.getTimestamp());
            notification.setMessage("Record has been locked by " + event.getUserName());
            
            // Send notification to all connected clients for this record
            String topic = buildWebSocketTopic(event.getModuleName(), event.getRecordId(), event.getBusinessUnit());
            messagingTemplate.convertAndSend("/topics/" + topic, notification);
            
            // Also notify via custom WebSocket notifier for additional processing
            webSocketNotifier.notifyLockAcquired(event);
            
            logger.info("Processed lock acquired event for module: {}, recordId: {}, user: {}", 
                event.getModuleName(), event.getRecordId(), event.getUserId());
            
        } catch (Exception e) {
            logger.error("Error handling lock acquired event", e);
        }
    }
    
    /**
     * Handle lock released event
     */
    private void handleLockReleased(LockEvent event) {
        try {
            // Create WebSocket notification message
            LockNotificationMessage notification = new LockNotificationMessage();
            notification.setEventType("LOCK_RELEASED");
            notification.setModuleName(event.getModuleName());
            notification.setRecordId(event.getRecordId());
            notification.setBusinessUnit(event.getBusinessUnit());
            notification.setLockedBy(event.getUserId());
            notification.setLockedByName(event.getUserName());
            notification.setTimestamp(event.getTimestamp());
            notification.setMessage("Record has been released by " + event.getUserName());
            
            // Send notification to all connected clients for this record
            String topic = buildWebSocketTopic(event.getModuleName(), event.getRecordId(), event.getBusinessUnit());
            messagingTemplate.convertAndSend("/topics/" + topic, notification);
            
            // Also notify via custom WebSocket notifier for additional processing
            webSocketNotifier.notifyLockReleased(event);
            
            logger.info("Processed lock released event for module: {}, recordId: {}, user: {}", 
                event.getModuleName(), event.getRecordId(), event.getUserId());
            
        } catch (Exception e) {
            logger.error("Error handling lock released event", e);
        }
    }
    
    /**
     * Handle lock expired event
     */
    private void handleLockExpired(LockEvent event) {
        try {
            // Create WebSocket notification message
            LockNotificationMessage notification = new LockNotificationMessage();
            notification.setEventType("LOCK_EXPIRED");
            notification.setModuleName(event.getModuleName());
            notification.setRecordId(event.getRecordId());
            notification.setBusinessUnit(event.getBusinessUnit());
            notification.setLockedBy(event.getUserId());
            notification.setLockedByName(event.getUserName());
            notification.setTimestamp(event.getTimestamp());
            notification.setMessage("Record lock has expired for " + event.getUserName());
            
            // Send notification to all connected clients for this record
            String topic = buildWebSocketTopic(event.getModuleName(), event.getRecordId(), event.getBusinessUnit());
            messagingTemplate.convertAndSend("/topics/" + topic, notification);
            
            // Also notify via custom WebSocket notifier for additional processing
            webSocketNotifier.notifyLockExpired(event);
            
            logger.info("Processed lock expired event for module: {}, recordId: {}, user: {}", 
                event.getModuleName(), event.getRecordId(), event.getUserId());
            
        } catch (Exception e) {
            logger.error("Error handling lock expired event", e);
        }
    }
    
    /**
     * Handle lock conflict event (when someone tries to modify a locked record)
     */
    private void handleLockConflict(LockEvent event) {
        try {
            // Create WebSocket notification message for conflict
            LockNotificationMessage notification = new LockNotificationMessage();
            notification.setEventType("LOCK_CONFLICT");
            notification.setModuleName(event.getModuleName());
            notification.setRecordId(event.getRecordId());
            notification.setBusinessUnit(event.getBusinessUnit());
            notification.setLockedBy(event.getUserId());
            notification.setLockedByName(event.getUserName());
            notification.setTimestamp(event.getTimestamp());
            notification.setMessage("Record has been modified by another user. Please refresh your data.");
            notification.setSeverity("WARNING");
            
            // Send notification to all connected clients for this record
            String topic = buildWebSocketTopic(event.getModuleName(), event.getRecordId(), event.getBusinessUnit());
            messagingTemplate.convertAndSend("/topics/" + topic, notification);
            
            // Also notify via custom WebSocket notifier for additional processing
            webSocketNotifier.notifyLockConflict(event);
            
            logger.warn("Processed lock conflict event for module: {}, recordId: {}, user: {}", 
                event.getModuleName(), event.getRecordId(), event.getUserId());
            
        } catch (Exception e) {
            logger.error("Error handling lock conflict event", e);
        }
    }
    
    /**
     * Build standardized WebSocket topic for record notifications
     */
    private String buildWebSocketTopic(String moduleName, Long recordId, String businessUnit) {
        return moduleName + "_" + recordId + "_" + businessUnit;
    }
}

/**
 * WebSocket notification message for lock events
 */
class LockNotificationMessage {
    private String eventType;
    private String moduleName;
    private Long recordId;
    private String businessUnit;
    private String lockedBy;
    private String lockedByName;
    private long timestamp;
    private String message;
    private String severity = "INFO";
    
    // Constructors, getters, and setters
    public String getEventType() { return eventType; }
    public void setEventType(String eventType) { this.eventType = eventType; }
    
    public String getModuleName() { return moduleName; }
    public void setModuleName(String moduleName) { this.moduleName = moduleName; }
    
    public Long getRecordId() { return recordId; }
    public void setRecordId(Long recordId) { this.recordId = recordId; }
    
    public String getBusinessUnit() { return businessUnit; }
    public void setBusinessUnit(String businessUnit) { this.businessUnit = businessUnit; }
    
    public String getLockedBy() { return lockedBy; }
    public void setLockedBy(String lockedBy) { this.lockedBy = lockedBy; }
    
    public String getLockedByName() { return lockedByName; }
    public void setLockedByName(String lockedByName) { this.lockedByName = lockedByName; }
    
    public long getTimestamp() { return timestamp; }
    public void setTimestamp(long timestamp) { this.timestamp = timestamp; }
    
    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
    
    public String getSeverity() { return severity; }
    public void setSeverity(String severity) { this.severity = severity; }
}
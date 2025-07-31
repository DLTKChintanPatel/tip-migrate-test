package com.tiptech.tipqaweb.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqaservices.dto.notification.NotificationDTO;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.connection.Message;
import org.springframework.data.redis.connection.MessageListener;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

@Service
public class NotificationWebSocketService implements MessageListener {
    
    private static final Logger logger = LoggerFactory.getLogger(NotificationWebSocketService.class);
    
    @Autowired
    private SimpMessagingTemplate messagingTemplate;
    
    private final ObjectMapper objectMapper = new ObjectMapper();
    
    @Override
    public void onMessage(Message message, byte[] pattern) {
        try {
            String channel = new String(pattern);
            String messageBody = new String(message.getBody());
            
            if ("notifications".equals(channel)) {
                handleNotificationMessage(messageBody);
            } else if ("lock_record".equals(channel)) {
                handleLockRecordMessage(messageBody);
            }
        } catch (Exception e) {
            logger.error("Error processing Redis message", e);
        }
    }
    
    private void handleNotificationMessage(String messageBody) {
        try {
            NotificationDTO notification = objectMapper.readValue(messageBody, NotificationDTO.class);
            
            // Send to specific user
            messagingTemplate.convertAndSendToUser(
                notification.getTargetUserId(), 
                "/queue/notifications", 
                notification
            );
            
            logger.debug("Sent notification {} via WebSocket to user {}", 
                notification.getId(), notification.getTargetUserId());
                
        } catch (Exception e) {
            logger.error("Error handling notification message", e);
        }
    }
    
    private void handleLockRecordMessage(String messageBody) {
        try {
            // Broadcast lock events to all connected clients
            messagingTemplate.convertAndSend("/topic/lock-events", messageBody);
            
            logger.debug("Broadcasted lock event via WebSocket");
        } catch (Exception e) {
            logger.error("Error handling lock record message", e);
        }
    }
    
    public void sendDirectNotification(String userId, NotificationDTO notification) {
        try {
            messagingTemplate.convertAndSendToUser(
                userId, 
                "/queue/notifications", 
                notification
            );
            
            logger.debug("Sent direct notification {} to user {}", notification.getId(), userId);
        } catch (Exception e) {
            logger.error("Error sending direct notification", e);
        }
    }
}
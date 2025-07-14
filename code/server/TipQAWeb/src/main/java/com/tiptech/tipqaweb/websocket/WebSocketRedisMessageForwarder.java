package com.tiptech.tipqaweb.websocket;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.connection.Message;
import org.springframework.data.redis.connection.MessageListener;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Component;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqaweb.service.LockNotificationPublisher.LockNotificationMessage;

@Component
public class WebSocketRedisMessageForwarder implements MessageListener {

    private static final Logger logger = LogManager.getLogger(WebSocketRedisMessageForwarder.class);

    @Autowired(required = false)
    private SimpMessagingTemplate messagingTemplate;

    private final ObjectMapper objectMapper = new ObjectMapper();

    @Override
    public void onMessage(Message message, byte[] pattern) {
        if (messagingTemplate == null) {
            logger.debug("SimpMessagingTemplate not available, cannot forward to WebSocket clients");
            return;
        }

        try {
            String channel = new String(message.getChannel());
            String messageBody = new String(message.getBody());
            
            logger.debug("Received Redis message on channel '{}': {}", channel, messageBody);

            // Parse the Redis message
            LockNotificationMessage lockMessage = objectMapper.readValue(messageBody, LockNotificationMessage.class);
            
            // Forward to appropriate WebSocket destination based on channel
            String webSocketDestination = mapRedisChannelToWebSocketDestination(channel);
            if (webSocketDestination != null) {
                // Send to all subscribers of the topic
                messagingTemplate.convertAndSend(webSocketDestination, lockMessage);
                logger.debug("Forwarded Redis message to WebSocket destination: {}", webSocketDestination);

                // Optionally send to specific users or sessions
                forwardToSpecificUsers(lockMessage, webSocketDestination);
            }

        } catch (Exception e) {
            logger.error("Error forwarding Redis message to WebSocket clients: {}", new String(message.getBody()), e);
        }
    }

    private String mapRedisChannelToWebSocketDestination(String redisChannel) {
        // Map Redis channels to WebSocket destinations
        switch (redisChannel) {
            case "lock-record":
                return "/topic/lock-notifications";
            default:
                logger.warn("No WebSocket destination mapping found for Redis channel: {}", redisChannel);
                return null;
        }
    }

    private void forwardToSpecificUsers(LockNotificationMessage lockMessage, String baseTopic) {
        try {
            // Send to specific user if loginId is available
            if (lockMessage.getLoginId() != null) {
                String userDestination = "/user/" + lockMessage.getLoginId() + "/queue/lock-updates";
                messagingTemplate.convertAndSendToUser(
                    lockMessage.getLoginId(), 
                    "/queue/lock-updates", 
                    lockMessage
                );
                logger.debug("Sent lock notification to user: {}", lockMessage.getLoginId());
            }

            // Send to module-specific topic
            if (lockMessage.getModuleCode() != null) {
                String moduleDestination = "/topic/lock-notifications/" + lockMessage.getModuleCode();
                messagingTemplate.convertAndSend(moduleDestination, lockMessage);
                logger.debug("Sent lock notification to module topic: {}", moduleDestination);
            }

        } catch (Exception e) {
            logger.error("Error sending targeted lock notifications", e);
        }
    }

    // Method to send custom WebSocket messages
    public void sendLockNotification(String destination, LockNotificationMessage message) {
        if (messagingTemplate != null) {
            messagingTemplate.convertAndSend(destination, message);
            logger.debug("Sent custom lock notification to: {}", destination);
        }
    }

    // Method to send to specific user
    public void sendToUser(String userId, String destination, Object message) {
        if (messagingTemplate != null) {
            messagingTemplate.convertAndSendToUser(userId, destination, message);
            logger.debug("Sent message to user '{}' at destination: {}", userId, destination);
        }
    }
}
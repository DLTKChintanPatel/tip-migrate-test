// LINT_TAG REDIS_MESSAGE_SUBSCRIBER_FOR_WEBSOCKET_DISTRIBUTION
package com.tiptech.tipqaweb.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqaweb.dto.WebSocketMessage;
import com.tiptech.tipqaweb.dto.SessionEvent;
import com.tiptech.tipqaweb.dto.LockRecordEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

@Service
public class RedisMessageSubscriber {

    private static final Logger logger = LoggerFactory.getLogger(RedisMessageSubscriber.class);

    private final SimpMessagingTemplate messagingTemplate;
    private final ObjectMapper objectMapper;
    private final WebSocketSessionRegistry sessionRegistry;

    @Autowired
    public RedisMessageSubscriber(
            SimpMessagingTemplate messagingTemplate,
            ObjectMapper objectMapper,
            WebSocketSessionRegistry sessionRegistry) {
        this.messagingTemplate = messagingTemplate;
        this.objectMapper = objectMapper;
        this.sessionRegistry = sessionRegistry;
    }

    public void receiveMessage(String message, String channel) {
        try {
            logger.debug("Received message on channel '{}': {}", channel, message);

            switch (channel) {
                case "lock_record":
                    handleLockRecordEvent(message);
                    break;
                case "websocket_messages":
                    handleWebSocketMessage(message);
                    break;
                case "session_events":
                    handleSessionEvent(message);
                    break;
                default:
                    logger.warn("Unknown channel: {}", channel);
            }
        } catch (Exception e) {
            logger.error("Error processing Redis message on channel '{}': {}", channel, e.getMessage(), e);
        }
    }

    private void handleLockRecordEvent(String message) {
        try {
            LockRecordEvent event = objectMapper.readValue(message, LockRecordEvent.class);
            
            // Broadcast lock/unlock events to all clients
            String topic = String.format("/topics/lock/%s", event.getRecordType());
            messagingTemplate.convertAndSend(topic, event);
            
            logger.debug("Broadcasted lock record event for {} {}: {}", 
                event.getRecordType(), event.getRecordId(), event.getAction());
                
        } catch (Exception e) {
            logger.error("Error handling lock record event: {}", e.getMessage(), e);
        }
    }

    private void handleWebSocketMessage(String message) {
        try {
            WebSocketMessage wsMessage = objectMapper.readValue(message, WebSocketMessage.class);
            
            if (wsMessage.getTargetSession() != null) {
                // Send to specific session
                messagingTemplate.convertAndSendToUser(
                    wsMessage.getTargetSession(), 
                    wsMessage.getDestination(), 
                    wsMessage.getPayload()
                );
            } else {
                // Broadcast to topic
                messagingTemplate.convertAndSend(wsMessage.getDestination(), wsMessage.getPayload());
            }
            
            logger.debug("Processed WebSocket message to destination: {}", wsMessage.getDestination());
            
        } catch (Exception e) {
            logger.error("Error handling WebSocket message: {}", e.getMessage(), e);
        }
    }

    private void handleSessionEvent(String message) {
        try {
            SessionEvent event = objectMapper.readValue(message, SessionEvent.class);
            
            switch (event.getEventType()) {
                case "SESSION_CREATED":
                    sessionRegistry.registerRemoteSession(event.getSessionId(), event.getNodeId());
                    break;
                case "SESSION_DESTROYED":
                    sessionRegistry.unregisterRemoteSession(event.getSessionId());
                    // Notify other components about session cleanup
                    String topic = String.format("/topics/session/destroyed/%s", event.getSessionId());
                    messagingTemplate.convertAndSend(topic, event);
                    break;
                case "HEARTBEAT":
                    sessionRegistry.updateSessionHeartbeat(event.getSessionId());
                    break;
                default:
                    logger.warn("Unknown session event type: {}", event.getEventType());
            }
            
            logger.debug("Processed session event: {} for session {}", 
                event.getEventType(), event.getSessionId());
                
        } catch (Exception e) {
            logger.error("Error handling session event: {}", e.getMessage(), e);
        }
    }
}
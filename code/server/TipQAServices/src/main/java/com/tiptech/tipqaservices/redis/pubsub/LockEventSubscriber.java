package com.tiptech.tipqaservices.redis.pubsub;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.connection.Message;
import org.springframework.data.redis.connection.MessageListener;
import org.springframework.stereotype.Component;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import java.util.concurrent.ConcurrentHashMap;
import java.util.Set;
import java.util.concurrent.CopyOnWriteArraySet;

/**
 * Subscriber for lock-related events from Redis pub/sub
 * Handles incoming lock state changes from other WebSocket servers
 */
@Component
public class LockEventSubscriber implements MessageListener {

    private static final Logger logger = LogManager.getLogger(LockEventSubscriber.class);
    
    private final Set<LockEventHandler> eventHandlers = new CopyOnWriteArraySet<>();
    private final ConcurrentHashMap<String, String> serverInstances = new ConcurrentHashMap<>();
    
    @Autowired
    private String serverInstanceId; // This should be injected from application configuration

    @Override
    public void onMessage(Message message, byte[] pattern) {
        try {
            String channel = new String(message.getChannel());
            String messageBody = new String(message.getBody());
            
            logger.debug("Received message on channel {}: {}", channel, messageBody);
            
            if ("lock_record".equals(channel)) {
                processLockEvent(messageBody);
            }
        } catch (Exception e) {
            logger.error("Error processing Redis message: {}", e.getMessage(), e);
        }
    }

    /**
     * Registers a handler for lock events
     * @param handler The event handler to register
     */
    public void registerEventHandler(LockEventHandler handler) {
        eventHandlers.add(handler);
        logger.info("Registered lock event handler: {}", handler.getClass().getSimpleName());
    }

    /**
     * Unregisters a handler for lock events
     * @param handler The event handler to unregister
     */
    public void unregisterEventHandler(LockEventHandler handler) {
        eventHandlers.remove(handler);
        logger.info("Unregistered lock event handler: {}", handler.getClass().getSimpleName());
    }

    private void processLockEvent(String messageBody) {
        try {
            LockEventData eventData = parseLockEvent(messageBody);
            
            if (eventData == null) {
                logger.warn("Failed to parse lock event: {}", messageBody);
                return;
            }

            // Skip events from the same server instance to avoid processing our own events
            if (serverInstanceId.equals(eventData.getServerInstance())) {
                logger.debug("Skipping event from same server instance: {}", eventData.getType());
                return;
            }

            // Update server instance tracking
            if (eventData.getServerInstance() != null) {
                serverInstances.put(eventData.getServerInstance(), String.valueOf(System.currentTimeMillis()));
            }

            // Notify all registered handlers
            for (LockEventHandler handler : eventHandlers) {
                try {
                    switch (eventData.getType()) {
                        case "LOCK_ACQUIRED":
                            handler.onLockAcquired(eventData.getRecordId(), eventData.getUserId(), 
                                eventData.getSessionId(), eventData.getServerInstance());
                            break;
                        case "LOCK_RELEASED":
                            handler.onLockReleased(eventData.getRecordId(), eventData.getUserId(), 
                                eventData.getSessionId(), eventData.getServerInstance());
                            break;
                        case "LOCK_REFRESHED":
                            handler.onLockRefreshed(eventData.getRecordId(), eventData.getUserId(), 
                                eventData.getSessionId(), eventData.getServerInstance());
                            break;
                        case "SESSION_ENDED":
                            handler.onSessionEnded(eventData.getUserId(), eventData.getSessionId(), 
                                eventData.getServerInstance());
                            break;
                        case "SERVER_HEALTH":
                            handler.onServerHealthUpdate(eventData.getServerInstance(), eventData.getStatus());
                            break;
                        default:
                            logger.warn("Unknown event type: {}", eventData.getType());
                    }
                } catch (Exception e) {
                    logger.error("Error in event handler {}: {}", handler.getClass().getSimpleName(), e.getMessage(), e);
                }
            }
        } catch (Exception e) {
            logger.error("Error processing lock event: {}", e.getMessage(), e);
        }
    }

    private LockEventData parseLockEvent(String json) {
        try {
            // Simple JSON parsing for the specific format we use
            json = json.replace("{", "").replace("}", "").replace("\"", "");
            String[] pairs = json.split(",");
            
            String type = null, recordId = null, userId = null, sessionId = null, serverInstance = null, status = null;
            
            for (String pair : pairs) {
                String[] keyValue = pair.split(":");
                if (keyValue.length >= 2) {
                    String key = keyValue[0].trim();
                    String value = keyValue[1].trim();
                    
                    switch (key) {
                        case "type":
                            type = value;
                            break;
                        case "recordId":
                            recordId = value;
                            break;
                        case "userId":
                            userId = value;
                            break;
                        case "sessionId":
                            sessionId = value;
                            break;
                        case "serverInstance":
                            serverInstance = value;
                            break;
                        case "status":
                            status = value;
                            break;
                    }
                }
            }
            
            return new LockEventData(type, recordId, userId, sessionId, serverInstance, status);
        } catch (Exception e) {
            logger.error("Error parsing lock event JSON: {}", e.getMessage(), e);
            return null;
        }
    }

    /**
     * Gets the set of known server instances
     * @return Set of server instance identifiers
     */
    public Set<String> getKnownServerInstances() {
        return serverInstances.keySet();
    }

    /**
     * Cleans up old server instance entries
     * @param maxAgeMillis Maximum age for server instance entries
     */
    public void cleanupOldServerInstances(long maxAgeMillis) {
        long currentTime = System.currentTimeMillis();
        serverInstances.entrySet().removeIf(entry -> {
            long lastSeen = Long.parseLong(entry.getValue());
            return (currentTime - lastSeen) > maxAgeMillis;
        });
    }

    /**
     * Interface for handling lock events
     */
    public interface LockEventHandler {
        void onLockAcquired(String recordId, String userId, String sessionId, String serverInstance);
        void onLockReleased(String recordId, String userId, String sessionId, String serverInstance);
        void onLockRefreshed(String recordId, String userId, String sessionId, String serverInstance);
        void onSessionEnded(String userId, String sessionId, String serverInstance);
        void onServerHealthUpdate(String serverInstance, String status);
    }

    /**
     * Default implementation of LockEventHandler that can be extended
     */
    public static abstract class DefaultLockEventHandler implements LockEventHandler {
        @Override
        public void onLockAcquired(String recordId, String userId, String sessionId, String serverInstance) {
            // Default implementation - can be overridden
        }

        @Override
        public void onLockReleased(String recordId, String userId, String sessionId, String serverInstance) {
            // Default implementation - can be overridden
        }

        @Override
        public void onLockRefreshed(String recordId, String userId, String sessionId, String serverInstance) {
            // Default implementation - can be overridden
        }

        @Override
        public void onSessionEnded(String userId, String sessionId, String serverInstance) {
            // Default implementation - can be overridden
        }

        @Override
        public void onServerHealthUpdate(String serverInstance, String status) {
            // Default implementation - can be overridden
        }
    }

    /**
     * Data structure for parsed lock events
     */
    private static class LockEventData {
        private final String type;
        private final String recordId;
        private final String userId;
        private final String sessionId;
        private final String serverInstance;
        private final String status;

        public LockEventData(String type, String recordId, String userId, String sessionId, String serverInstance, String status) {
            this.type = type;
            this.recordId = recordId;
            this.userId = userId;
            this.sessionId = sessionId;
            this.serverInstance = serverInstance;
            this.status = status;
        }

        public String getType() { return type; }
        public String getRecordId() { return recordId; }
        public String getUserId() { return userId; }
        public String getSessionId() { return sessionId; }
        public String getServerInstance() { return serverInstance; }
        public String getStatus() { return status; }
    }
}
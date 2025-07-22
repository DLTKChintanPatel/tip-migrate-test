package com.tiptech.tipqaweb.websocket;

import com.tiptech.tipqaweb.service.RabbitMQHealthCheckService;
import org.springframework.amqp.core.*;
import org.springframework.amqp.rabbit.connection.Connection;
import org.springframework.amqp.rabbit.connection.ConnectionFactory;
import org.springframework.amqp.rabbit.connection.ConnectionListener;
import org.springframework.amqp.rabbit.listener.SimpleMessageListenerContainer;
import org.springframework.amqp.support.converter.Jackson2JsonMessageConverter;
import org.springframework.amqp.support.converter.MessageConverter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.ApplicationListener;
import org.springframework.context.event.EventListener;
import org.springframework.messaging.simp.stomp.StompHeaderAccessor;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.messaging.SessionSubscribeEvent;
import org.springframework.web.socket.messaging.SessionUnsubscribeEvent;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import com.tiptech.tipqaweb.service.LockNotificationSubscriber;
import com.tiptech.tipqaweb.config.RabbitMQConfig;
import com.tiptech.tipqaservices.dto.RecordLockStatusDTO;

import javax.annotation.PostConstruct;
import javax.annotation.PreDestroy;

import java.util.Map;
import java.util.Properties;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicInteger;

@Component
public class DynamicRabbitMQSubscriptionListener implements ApplicationListener<SessionSubscribeEvent> {

    private static final Logger logger = LogManager.getLogger(DynamicRabbitMQSubscriptionListener.class);

    @Autowired(required = false)
    private LockNotificationSubscriber lockNotificationSubscriber;

    @Autowired
    private RabbitMQHealthCheckService rabbitHealthCheckService;

    @Autowired(required = false)
    private AmqpAdmin amqpAdmin;

    @Autowired(required = false)
    private ConnectionFactory rabbitConnectionFactory;


    private final Set<String> subscribedChannels = ConcurrentHashMap.newKeySet();
    private final Map<String, AtomicInteger> channelSubscriptionCount = new ConcurrentHashMap<>();
    private final Map<String, String> sessionChannelMap = new ConcurrentHashMap<>();
    private final Map<String, Queue> dynamicQueues = new ConcurrentHashMap<>();
    private final Map<String, SimpleMessageListenerContainer> dynamicContainers = new ConcurrentHashMap<>();
    private final Map<String, MessageListener> dynamicListeners = new ConcurrentHashMap<>();
    private final MessageConverter messageConverter = new Jackson2JsonMessageConverter();
    
    private volatile boolean isRabbitMQConnected = false;
    private Connection rabbitConnection;
    
    // Connection listener to detect connection failures
    private final ConnectionListener connectionListener = new ConnectionListener() {
        @Override
        public void onCreate(Connection connection) {
            logger.info("RabbitMQ connection created");
            isRabbitMQConnected = true;
        }
        
        @Override
        public void onClose(Connection connection) {
            logger.warn("RabbitMQ connection closed - resetting internal state");
            isRabbitMQConnected = false;
            resetInternalState();
        }
        
        @Override
        public void onShutDown(com.rabbitmq.client.ShutdownSignalException signal) {
            logger.error("RabbitMQ connection shutdown: {}", signal.getReason());
            isRabbitMQConnected = false;
            resetInternalState();
        }
    };

    @Override
    public void onApplicationEvent(SessionSubscribeEvent event) {
        StompHeaderAccessor sha = StompHeaderAccessor.wrap(event.getMessage());
        String destination = sha.getDestination(); // e.g., /topics/record-lock-channel
        String sessionId = sha.getSessionId();
        
        logger.debug("WebSocket subscription request: {} for session: {}", destination, sessionId);
        
        if (destination != null && destination.startsWith("/topics/")) {
            String routingKey = destination.replace("/topics/", "");
            
            // Track session to channel mapping (needed for cleanup regardless of RabbitMQ)
            sessionChannelMap.put(sessionId, routingKey);
            
            if (rabbitConnectionFactory != null && lockNotificationSubscriber != null && rabbitHealthCheckService.isRabbitMQAvailable()) {
                // RabbitMQ is configured and healthy - use RabbitMQ pub/sub
                channelSubscriptionCount.computeIfAbsent(routingKey, k -> new AtomicInteger(0)).incrementAndGet();
                
                if (!subscribedChannels.contains(routingKey)) { // ensure we only subscribe once
                    if (createDynamicQueueAndBinding(routingKey, sessionId)) {
                        // Only add to subscribedChannels if subscription was successful
                        subscribedChannels.add(routingKey);
                        logger.debug("Successfully subscribed to RabbitMQ routing key: {}", routingKey);
                    } else {
                        logger.error("Failed to subscribe to RabbitMQ routing key: {}", routingKey);
                        // Decrement the count since we couldn't complete the subscription
                        AtomicInteger count = channelSubscriptionCount.get(routingKey);
                        if (count != null) {
                            int remainingCount = count.decrementAndGet();
                            if (remainingCount <= 0) {
                                channelSubscriptionCount.remove(routingKey);
                            }
                        }
                    }
                }
            } else {
                // RabbitMQ is not configured or unhealthy - WebSocket subscriptions are handled directly by Spring WebSocket
                String reason = rabbitConnectionFactory == null ? "connection factory not available" :
                              lockNotificationSubscriber == null ? "subscriber not available" : "unhealthy";
                logger.debug("RabbitMQ is {} - WebSocket subscription handled directly for: {}", reason, destination);
            }
        }
    }

    @EventListener
    public void handleUnsubscribeEvent(SessionUnsubscribeEvent event) {
        StompHeaderAccessor sha = StompHeaderAccessor.wrap(event.getMessage());
        String sessionId = sha.getSessionId();
        
        logger.debug("WebSocket session unsubscribed: {}", sessionId);
        
        // Get the channel this session was subscribed to
        String routingKey = sessionChannelMap.remove(sessionId);
        if (routingKey != null) {
            if (rabbitConnectionFactory != null && lockNotificationSubscriber != null) {
                // RabbitMQ is configured - handle RabbitMQ unsubscription (regardless of current health status)
                AtomicInteger count = channelSubscriptionCount.get(routingKey);
                if (count != null) {
                    int remainingCount = count.decrementAndGet();
                    logger.debug("Remaining RabbitMQ subscribers for routing key {}: {}", routingKey, remainingCount);
                    
                    // If no more subscribers, cleanup queue and binding
                    if (remainingCount <= 0) {
                        channelSubscriptionCount.remove(routingKey);
                        subscribedChannels.remove(routingKey);
                        cleanupDynamicQueueAndBinding(routingKey);
                        logger.debug("Unsubscribed from RabbitMQ routing key: {}", routingKey);
                    }
                }
            } else {
                // RabbitMQ is not configured - WebSocket unsubscription handled automatically by Spring WebSocket
                logger.debug("RabbitMQ not configured - WebSocket unsubscription handled directly for routing key: {}", routingKey);
            }
        }
    }

    private boolean createDynamicQueueAndBinding(String routingKey, String sessionId) {
        if (amqpAdmin == null) {
            logger.warn("AmqpAdmin not available, cannot create dynamic queue for routing key: {}", routingKey);
            return false;
        }
        
        Queue queue = null;
        Binding binding = null;
        boolean listenerAdded = false;
        
        try {
            // Create a temporary queue for this routing key
            String queueName = "lock-notification-" + routingKey + "-" + sessionId;
            queue = QueueBuilder.nonDurable(queueName)
                    .autoDelete()
                    .build();
            amqpAdmin.declareQueue(queue);

            TopicExchange exchange = new TopicExchange(RabbitMQConfig.LOCK_NOTIFICATION_EXCHANGE);
            
            // Bind the queue to the exchange with the routing key
            binding = BindingBuilder.bind(queue).to(exchange).with(routingKey);
            amqpAdmin.declareBinding(binding);
            
            // Create dedicated container for this queue
            listenerAdded = createDedicatedContainer(queue, routingKey);
            
            if (listenerAdded) {
                dynamicQueues.put(routingKey, queue);
                logger.debug("Successfully created dynamic queue {} and binding for routing key: {}", queueName, routingKey);
                return true;
            } else {
                throw new RuntimeException("Failed to create dedicated container");
            }
            
        } catch (Exception e) {
            logger.error("Failed to create dynamic queue and binding for routing key: {}, attempting rollback", routingKey, e);
            
            // Rollback: cleanup any partially created resources
            rollbackFailedSubscription(routingKey, queue, listenerAdded);
            return false;
        }
    }

    private void cleanupDynamicQueueAndBinding(String routingKey) {
        if (amqpAdmin == null) {
            return;
        }
        
        try {
            // Stop and remove dedicated container first
            stopDedicatedContainer(routingKey);
            
            // Then cleanup queue
            Queue queue = dynamicQueues.remove(routingKey);
            if (queue != null) {
                amqpAdmin.deleteQueue(queue.getName());
                logger.debug("Cleaned up dynamic queue for routing key: {}", routingKey);
            }
        } catch (Exception e) {
            logger.error("Failed to cleanup dynamic queue for routing key: {}", routingKey, e);
        }
    }

    private boolean createDedicatedContainer(Queue queue, String routingKey) {
        if (rabbitConnectionFactory == null || lockNotificationSubscriber == null) {
            logger.warn("Cannot create dedicated container - connection factory or subscriber not available for routing key: {}", routingKey);
            return false;
        }
        
        try {
            // Create a dedicated message listener for this routing key
            MessageListener messageListener = new MessageListener() {
                @Override
                public void onMessage(Message message) {
                    try {
                        // Convert message to DTO
                        RecordLockStatusDTO lockMessage = (RecordLockStatusDTO) messageConverter.fromMessage(message);
                        // Call our subscriber with the message and routing key
                        lockNotificationSubscriber.onMessage(lockMessage, routingKey);
                    } catch (Exception e) {
                        logger.error("Error processing message for routing key {}: {}", routingKey, e.getMessage(), e);
                    }
                }
            };
            
            // Create dedicated container for this queue
            SimpleMessageListenerContainer container = new SimpleMessageListenerContainer();
            container.setConnectionFactory(rabbitConnectionFactory);
            container.setQueueNames(queue.getName());
            container.setMessageListener(messageListener);
            container.start();
            
            // Track the container and listener for cleanup
            dynamicContainers.put(routingKey, container);
            dynamicListeners.put(routingKey, messageListener);
            
            logger.debug("Successfully created dedicated container for queue {} with routing key: {}", queue.getName(), routingKey);
            return true;
            
        } catch (Exception e) {
            logger.error("Failed to create dedicated container for routing key: {}", routingKey, e);
            return false;
        }
    }

    private void stopDedicatedContainer(String routingKey) {
        try {
            // Stop and remove the dedicated container
            SimpleMessageListenerContainer container = dynamicContainers.remove(routingKey);
            if (container != null) {
                try {
                    if (container.isRunning()) {
                        container.stop();
                    }
                    container.destroy();
                    logger.debug("Stopped and destroyed dedicated container for routing key: {}", routingKey);
                } catch (Exception e) {
                    logger.warn("Error stopping dedicated container for routing key {}: {}", routingKey, e.getMessage());
                }
            }
            
            // Remove the listener reference
            MessageListener listener = dynamicListeners.remove(routingKey);
            if (listener != null) {
                logger.debug("Removed message listener for routing key: {}", routingKey);
            }
            
        } catch (Exception e) {
            logger.error("Failed to stop dedicated container for routing key: {}", routingKey, e);
        }
    }
    

    private void rollbackFailedSubscription(String routingKey, Queue queue, boolean listenerAdded) {
        logger.debug("Rolling back failed subscription for routing key: {}", routingKey);
        
        try {
            // Stop dedicated container if it was created
            if (listenerAdded) {
                stopDedicatedContainer(routingKey);
            }
            
            // Remove queue if it was created
            if (queue != null && amqpAdmin != null) {
                try {
                    amqpAdmin.deleteQueue(queue.getName());
                    logger.debug("Deleted failed queue during rollback: {}", queue.getName());
                } catch (Exception e) {
                    logger.warn("Failed to delete queue during rollback: {}", queue.getName(), e);
                }
            }
            
            // Remove from tracking maps
            dynamicQueues.remove(routingKey);
            
        } catch (Exception e) {
            logger.error("Error during subscription rollback for routing key: {}", routingKey, e);
        }
    }
    
    @PostConstruct
    public void initialize() {
        if (rabbitConnectionFactory != null) {
            try {
                // Add connection listener to detect connection failures
                rabbitConnectionFactory.addConnectionListener(connectionListener);
                logger.info("Added RabbitMQ connection listener for state management");
            } catch (Exception e) {
                logger.error("Failed to add RabbitMQ connection listener", e);
            }
        }
    }
    
    @PreDestroy
    public void cleanup() {
        // Stop all dedicated containers first
        int containerCount = dynamicContainers.size();
        for (Map.Entry<String, SimpleMessageListenerContainer> entry : dynamicContainers.entrySet()) {
            try {
                SimpleMessageListenerContainer container = entry.getValue();
                if (container != null && container.isRunning()) {
                    container.stop();
                    container.destroy();
                }
            } catch (Exception e) {
                logger.warn("Error stopping container for routing key {}: {}", entry.getKey(), e.getMessage());
            }
        }
        dynamicContainers.clear();
        dynamicListeners.clear();
        logger.info("Stopped and destroyed {} dedicated RabbitMQ containers during cleanup", containerCount);
        
        // Remove connection listener
        if (rabbitConnectionFactory != null && connectionListener != null) {
            try {
                rabbitConnectionFactory.removeConnectionListener(connectionListener);
                logger.info("Removed RabbitMQ connection listener");
            } catch (Exception e) {
                logger.error("Failed to remove RabbitMQ connection listener", e);
            }
        }
    }
    
    /**
     * Reset all internal tracking state when RabbitMQ connection is lost.
     * This is necessary because when the connection closes, all non-durable queues
     * are automatically deleted by RabbitMQ, but our internal maps still reference them.
     */
    private void resetInternalState() {
        logger.info("Resetting DynamicRabbitMQSubscriptionListener internal state due to connection loss");
        
        // Clear all tracking collections
        int subscribedCount = subscribedChannels.size();
        int queueCount = dynamicQueues.size();
        int sessionCount = sessionChannelMap.size();
        int subscriptionCount = channelSubscriptionCount.size();
        
        // Stop and destroy all dedicated containers
        int containerCount = dynamicContainers.size();
        for (Map.Entry<String, SimpleMessageListenerContainer> entry : dynamicContainers.entrySet()) {
            try {
                SimpleMessageListenerContainer container = entry.getValue();
                if (container != null && container.isRunning()) {
                    container.stop();
                    container.destroy();
                }
            } catch (Exception e) {
                logger.warn("Error stopping container for routing key {}: {}", entry.getKey(), e.getMessage());
            }
        }
        
        subscribedChannels.clear();
        channelSubscriptionCount.clear();
        dynamicQueues.clear();
        dynamicContainers.clear();
        dynamicListeners.clear();
        // Note: Don't clear sessionChannelMap as WebSocket sessions may still be active
        
        logger.info("Cleared internal state: {} subscribed channels, {} queues, {} containers, {} listeners, {} subscription counts. Kept {} session mappings.", 
                   subscribedCount, queueCount, containerCount, dynamicListeners.size(), subscriptionCount, sessionCount);
    }
    
    /**
     * Public method to manually reset state (useful for testing or administrative purposes)
     */
    public void forceResetState() {
        logger.warn("Forcing reset of DynamicRabbitMQSubscriptionListener state");
        resetInternalState();
    }
    
    /**
     * Get current connection status
     */
    public boolean isConnected() {
        return isRabbitMQConnected && rabbitHealthCheckService.isRabbitMQAvailable();
    }
}
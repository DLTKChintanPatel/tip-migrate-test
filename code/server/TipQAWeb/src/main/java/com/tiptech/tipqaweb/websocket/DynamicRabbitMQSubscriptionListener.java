package com.tiptech.tipqaweb.websocket;

import com.tiptech.tipqaweb.service.RabbitMQHealthCheckService;
import org.springframework.amqp.core.*;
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

import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicInteger;

@Component
public class DynamicRabbitMQSubscriptionListener implements ApplicationListener<SessionSubscribeEvent> {

    private static final Logger logger = LogManager.getLogger(DynamicRabbitMQSubscriptionListener.class);

    @Autowired(required = false)
    private SimpleMessageListenerContainer rabbitMessageListenerContainer;

    @Autowired(required = false)
    private LockNotificationSubscriber lockNotificationSubscriber;

    @Autowired
    private RabbitMQHealthCheckService rabbitHealthCheckService;

    @Autowired(required = false)
    private AmqpAdmin amqpAdmin;


    private final Set<String> subscribedChannels = ConcurrentHashMap.newKeySet();
    private final Map<String, AtomicInteger> channelSubscriptionCount = new ConcurrentHashMap<>();
    private final Map<String, String> sessionChannelMap = new ConcurrentHashMap<>();
    private final Map<String, Queue> dynamicQueues = new ConcurrentHashMap<>();
    private final Map<String, MessageListener> dynamicListeners = new ConcurrentHashMap<>();
    private final MessageConverter messageConverter = new Jackson2JsonMessageConverter();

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
            
            if (rabbitMessageListenerContainer != null && lockNotificationSubscriber != null && rabbitHealthCheckService.isRabbitMQAvailable()) {
                // RabbitMQ is configured and healthy - use RabbitMQ pub/sub
                channelSubscriptionCount.computeIfAbsent(routingKey, k -> new AtomicInteger(0)).incrementAndGet();
                
                if (subscribedChannels.add(routingKey)) { // ensure we only subscribe once
                    createDynamicQueueAndBinding(routingKey);
                    logger.debug("Subscribed to RabbitMQ routing key: {}", routingKey);
                }
            } else {
                // RabbitMQ is not configured or unhealthy - WebSocket subscriptions are handled directly by Spring WebSocket
                String reason = rabbitMessageListenerContainer == null ? "container not available" :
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
            if (rabbitMessageListenerContainer != null && lockNotificationSubscriber != null) {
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

    private void createDynamicQueueAndBinding(String routingKey) {
        if (amqpAdmin == null) {
            logger.warn("AmqpAdmin not available, cannot create dynamic queue for routing key: {}", routingKey);
            return;
        }
        
        try {
            // Create a temporary queue for this routing key
            String queueName = "lock-notification-" + routingKey;
            Queue queue = new AnonymousQueue();
            amqpAdmin.declareQueue(queue);

            TopicExchange exchange = new TopicExchange(RabbitMQConfig.LOCK_NOTIFICATION_EXCHANGE);
            
            // Bind the queue to the exchange with the routing key
            Binding binding = BindingBuilder.bind(queue).to(exchange).with(routingKey);
            amqpAdmin.declareBinding(binding);
            
            // Create and add message listener for this queue
            addMessageListenerToQueue(queue, routingKey);
            
            dynamicQueues.put(routingKey, queue);
            logger.debug("Created dynamic queue {} and binding for routing key: {}", queueName, routingKey);
        } catch (Exception e) {
            logger.error("Failed to create dynamic queue and binding for routing key: {}", routingKey, e);
        }
    }

    private void cleanupDynamicQueueAndBinding(String routingKey) {
        if (amqpAdmin == null) {
            return;
        }
        
        try {
            // Remove message listener first
            removeMessageListenerFromQueue(routingKey);
            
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

    private void addMessageListenerToQueue(Queue queue, String routingKey) {
        if (rabbitMessageListenerContainer == null || lockNotificationSubscriber == null) {
            logger.warn("Cannot add message listener - container or subscriber not available for routing key: {}", routingKey);
            return;
        }
        
        try {
            // Create a message listener that will delegate to our subscriber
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
            
            // Add listener to container
            rabbitMessageListenerContainer.addQueueNames(queue.getName());
            rabbitMessageListenerContainer.setMessageListener(messageListener);

            if (!rabbitMessageListenerContainer.isRunning()) {
                rabbitMessageListenerContainer.start();
            }
            
            // Track the listener for cleanup
            dynamicListeners.put(routingKey, messageListener);
            
            logger.debug("Added message listener for queue {} with routing key: {}", queue.getName(), routingKey);
        } catch (Exception e) {
            logger.error("Failed to add message listener for routing key: {}", routingKey, e);
        }
    }

    private void removeMessageListenerFromQueue(String routingKey) {
        try {
            MessageListener listener = dynamicListeners.remove(routingKey);
            if (listener != null && rabbitMessageListenerContainer != null) {
                Queue queue = dynamicQueues.get(routingKey);
                if (queue != null) {
                    rabbitMessageListenerContainer.removeQueueNames(queue.getName());
                    logger.debug("Removed message listener for routing key: {}", routingKey);
                }
            }
        } catch (Exception e) {
            logger.error("Failed to remove message listener for routing key: {}", routingKey, e);
        }
    }
}
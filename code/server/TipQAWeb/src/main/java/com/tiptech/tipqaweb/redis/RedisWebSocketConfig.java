package com.tiptech.tipqaweb.redis;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.redis.connection.RedisConnectionFactory;
import org.springframework.messaging.simp.config.MessageBrokerRegistry;
import org.springframework.web.socket.config.annotation.EnableWebSocket;
import org.springframework.web.socket.config.annotation.EnableWebSocketMessageBroker;
import org.springframework.web.socket.config.annotation.StompEndpointRegistry;
import org.springframework.web.socket.config.annotation.WebSocketMessageBrokerConfigurer;

/**
 * Redis-Enhanced WebSocket Configuration for TIP QA System
 * 
 * This configuration extends the existing WebSocket infrastructure to use
 * Redis as a message broker, enabling real-time record lock synchronization
 * across multiple WebSocket servers.
 * 
 * Key Features:
 * - Redis-backed message broker for multi-server pub/sub
 * - Optimized for record lock notifications
 * - Backward compatible with existing STOMP client connections
 * - Support for both simple broker (development) and Redis broker (production)
 */
@Configuration(value = "RedisWebSocketConfig")
@EnableWebSocket
@EnableWebSocketMessageBroker
public class RedisWebSocketConfig implements WebSocketMessageBrokerConfigurer {
    
    private static final Logger logger = LogManager.getLogger(RedisWebSocketConfig.class);
    
    @Autowired
    private RedisConnectionFactory redisConnectionFactory;
    
    // Channel names for different types of notifications
    public static final String LOCK_RECORD_CHANNEL = "lock_record";
    public static final String LOCK_RECORD_TOPIC_PREFIX = "/topics/lock_record";
    public static final String USER_NOTIFICATION_TOPIC_PREFIX = "/topics/user_notifications";
    
    @Override
    public void registerStompEndpoints(StompEndpointRegistry registry) {
        logger.info("Registering STOMP endpoints for Redis-enhanced WebSocket communication");
        
        // Keep existing endpoint for backward compatibility
        registry.addEndpoint("/connect")
            .setAllowedOrigins("*")
            .withSockJS()
            .setHeartbeatTime(25000)
            .setDisconnectDelay(5000)
            .setClientLibraryUrl("https://cdn.jsdelivr.net/sockjs/1.4.0/sockjs.min.js");
        
        // Add new endpoint without SockJS for native WebSocket connections
        registry.addEndpoint("/connect")
            .setAllowedOrigins("*");
            
        logger.info("STOMP endpoints registered successfully");
    }
    
    @Override
    public void configureMessageBroker(MessageBrokerRegistry registry) {
        logger.info("Configuring message broker with Redis backend");
        
        try {
            // Configure Redis-backed broker for production use
            registry.enableStompBrokerRelay("/topics/", "/queues/")
                .setRelayHost("localhost") // This will be overridden by Redis configuration
                .setRelayPort(6379)
                .setSystemLogin("guest")
                .setSystemPasscode("guest")
                .setClientLogin("guest")
                .setClientPasscode("guest")
                .setVirtualHost("/")
                .setSystemHeartbeatSendInterval(20000)
                .setSystemHeartbeatReceiveInterval(20000)
                .setUserDestinationBroadcast("/topic/unresolved-user-destination")
                .setUserRegistryBroadcast("/topic/simp-user-registry");
                
            logger.info("Redis STOMP broker relay configured successfully");
            
        } catch (Exception e) {
            logger.warn("Redis broker configuration failed, falling back to simple broker: {}", e.getMessage());
            
            // Fallback to simple broker if Redis is not available
            registry.enableSimpleBroker("/topics/", "/queues/")
                .setHeartbeatValue(new long[]{20000, 20000})
                .setTaskScheduler(null); // Use default task scheduler
        }
        
        // Set application destination prefixes
        registry.setApplicationDestinationPrefixes("/app/");
        
        // Configure user destinations
        registry.setUserDestinationPrefix("/user/");
        
        // Set preserve publish order for consistent message delivery
        registry.setPreservePublishOrder(true);
        
        logger.info("Message broker configuration completed");
    }
    
    /**
     * Get the Redis connection factory for direct Redis operations
     */
    public RedisConnectionFactory getRedisConnectionFactory() {
        return redisConnectionFactory;
    }
    
    /**
     * Channel name for record lock notifications
     */
    public static String getLockRecordChannel() {
        return LOCK_RECORD_CHANNEL;
    }
    
    /**
     * Topic prefix for record lock notifications
     */
    public static String getLockRecordTopicPrefix() {
        return LOCK_RECORD_TOPIC_PREFIX;
    }
    
    /**
     * Topic prefix for user-specific notifications
     */
    public static String getUserNotificationTopicPrefix() {
        return USER_NOTIFICATION_TOPIC_PREFIX;
    }
}
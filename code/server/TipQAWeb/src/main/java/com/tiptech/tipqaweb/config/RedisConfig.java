// LINT_TAG E2A3B4C5D6E7F8A9B0C1D2E3F4A5B6C7D8E9F0A1B2C3D4E5F6A7B8C9D0E1F2A3
package com.tiptech.tipqaweb.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.redis.connection.RedisConnectionFactory;
import org.springframework.data.redis.connection.RedisStandaloneConfiguration;
import org.springframework.data.redis.connection.jedis.JedisConnectionFactory;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.listener.RedisMessageListenerContainer;
import org.springframework.data.redis.serializer.GenericJackson2JsonRedisSerializer;
import org.springframework.data.redis.serializer.StringRedisSerializer;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

/**
 * Redis configuration for cross-server WebSocket message synchronization
 * Implements Redis Pub/Sub for distributed record locking mechanism
 */
@Configuration
public class RedisConfig {

    private static final Logger logger = LogManager.getLogger(RedisConfig.class);

    @Value("${redis.host:localhost}")
    private String redisHost;

    @Value("${redis.port:6379}")
    private int redisPort;

    @Value("${redis.password:}")
    private String redisPassword;

    @Value("${redis.database:0}")
    private int redisDatabase;

    @Value("${redis.enabled:true}")
    private boolean redisEnabled;

    /**
     * Redis connection factory configuration
     * Supports both standalone and clustered Redis deployments
     */
    @Bean
    public RedisConnectionFactory redisConnectionFactory() {
        try {
            RedisStandaloneConfiguration config = new RedisStandaloneConfiguration();
            config.setHostName(redisHost);
            config.setPort(redisPort);
            config.setDatabase(redisDatabase);
            
            if (redisPassword != null && !redisPassword.trim().isEmpty()) {
                config.setPassword(redisPassword);
            }

            JedisConnectionFactory factory = new JedisConnectionFactory(config);
            factory.afterPropertiesSet();
            
            logger.info("Redis connection factory initialized - Host: {}, Port: {}, Database: {}", 
                       redisHost, redisPort, redisDatabase);
            return factory;
        } catch (Exception e) {
            logger.error("Failed to initialize Redis connection factory: {}", e.getMessage(), e);
            throw new RuntimeException("Redis configuration failed", e);
        }
    }

    /**
     * Redis template for data operations
     * Configured with JSON serialization for complex objects
     */
    @Bean
    public RedisTemplate<String, Object> redisTemplate(RedisConnectionFactory connectionFactory) {
        RedisTemplate<String, Object> template = new RedisTemplate<>();
        template.setConnectionFactory(connectionFactory);
        
        // Use String serializer for keys
        template.setKeySerializer(new StringRedisSerializer());
        template.setHashKeySerializer(new StringRedisSerializer());
        
        // Use JSON serializer for values
        template.setValueSerializer(new GenericJackson2JsonRedisSerializer());
        template.setHashValueSerializer(new GenericJackson2JsonRedisSerializer());
        
        template.afterPropertiesSet();
        logger.info("RedisTemplate configured with JSON serialization");
        return template;
    }

    /**
     * Redis message listener container for Pub/Sub functionality
     * Handles subscription to lock_record channel
     */
    @Bean
    public RedisMessageListenerContainer redisMessageListenerContainer(RedisConnectionFactory connectionFactory) {
        RedisMessageListenerContainer container = new RedisMessageListenerContainer();
        container.setConnectionFactory(connectionFactory);
        
        // Configure connection pool settings for better performance
        container.setTaskExecutor(null); // Use default task executor
        container.setErrorHandler(throwable -> {
            logger.error("Redis message listener error: {}", throwable.getMessage(), throwable);
        });
        
        logger.info("Redis message listener container initialized");
        return container;
    }

    /**
     * Check if Redis is enabled and available
     */
    @Bean
    public boolean isRedisEnabled() {
        return redisEnabled;
    }
}
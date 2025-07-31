// LINT_TAG K26F8A0B2C4D6E8F0A2B4C6D8E0F2A4B6C8D0E2F4A6B8C0D2E4F6A8B0C2D4E6F
package com.tiptech.tipqaweb.config;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;

/**
 * Redis configuration for multi-session detection cross-server synchronization
 * This configuration is ready for production use when Redis is available
 */
@Configuration
@Profile("redis") // Only activate when 'redis' profile is active
public class RedisConfig {
    
    final static Logger logger = LogManager.getLogger(RedisConfig.class);
    
    @Value("${redis.host:localhost}")
    private String redisHost;
    
    @Value("${redis.port:6379}")
    private int redisPort;
    
    @Value("${redis.password:}")
    private String redisPassword;
    
    @Value("${redis.database:0}")
    private int redisDatabase;
    
    @Value("${redis.timeout:2000}")
    private int redisTimeout;
    
    @Value("${redis.pool.max-active:50}")
    private int maxActive;
    
    @Value("${redis.pool.max-idle:10}")
    private int maxIdle;
    
    @Value("${redis.pool.min-idle:5}")
    private int minIdle;
    
    @Value("${redis.pool.max-wait:3000}")
    private long maxWait;
    
    /**
     * Redis connection factory
     * Uncomment and configure when Redis is available in production
     */
    /*
    @Bean
    public RedisConnectionFactory connectionFactory() {
        try {
            logger.info("Configuring Redis connection to {}:{}", redisHost, redisPort);
            
            RedisStandaloneConfiguration redisConfig = new RedisStandaloneConfiguration();
            redisConfig.setHostName(redisHost);
            redisConfig.setPort(redisPort);
            redisConfig.setDatabase(redisDatabase);
            
            if (!StringUtils.isEmpty(redisPassword)) {
                redisConfig.setPassword(redisPassword);
            }
            
            LettucePoolingClientConfiguration poolConfig = LettucePoolingClientConfiguration.builder()
                .poolConfig(jedisPoolConfig())
                .commandTimeout(Duration.ofMillis(redisTimeout))
                .build();
            
            LettuceConnectionFactory factory = new LettuceConnectionFactory(redisConfig, poolConfig);
            factory.setValidateConnection(true);
            factory.afterPropertiesSet();
            
            logger.info("Redis connection factory configured successfully");
            return factory;
            
        } catch (Exception e) {
            logger.error("Failed to configure Redis connection factory: " + e.getMessage(), e);
            throw new RuntimeException("Redis configuration failed", e);
        }
    }
    */
    
    /**
     * Redis template for general operations
     */
    /*
    @Bean
    public RedisTemplate<String, Object> redisTemplate(RedisConnectionFactory connectionFactory) {
        try {
            RedisTemplate<String, Object> template = new RedisTemplate<>();
            template.setConnectionFactory(connectionFactory);
            
            // Use Jackson2 JSON serialization
            Jackson2JsonRedisSerializer<Object> jsonSerializer = new Jackson2JsonRedisSerializer<>(Object.class);
            ObjectMapper objectMapper = new ObjectMapper();
            objectMapper.setVisibility(PropertyAccessor.ALL, JsonAutoDetect.Visibility.ANY);
            objectMapper.enableDefaultTyping(ObjectMapper.DefaultTyping.NON_FINAL);
            jsonSerializer.setObjectMapper(objectMapper);
            
            // Set serializers
            template.setDefaultSerializer(jsonSerializer);
            template.setKeySerializer(new StringRedisSerializer());
            template.setHashKeySerializer(new StringRedisSerializer());
            template.setValueSerializer(jsonSerializer);
            template.setHashValueSerializer(jsonSerializer);
            
            template.afterPropertiesSet();
            
            logger.info("Redis template configured successfully");
            return template;
            
        } catch (Exception e) {
            logger.error("Failed to configure Redis template: " + e.getMessage(), e);
            throw new RuntimeException("Redis template configuration failed", e);
        }
    }
    */
    
    /**
     * Redis pub/sub message listener container
     */
    /*
    @Bean
    public RedisMessageListenerContainer messageListenerContainer(
            RedisConnectionFactory connectionFactory,
            RedisSessionSyncService redisSessionSyncService) {
        
        try {
            RedisMessageListenerContainer container = new RedisMessageListenerContainer();
            container.setConnectionFactory(connectionFactory);
            
            // Add message listener for session events
            container.addMessageListener(new MessageListener() {
                @Override
                public void onMessage(Message message, byte[] pattern) {
                    try {
                        String jsonPayload = new String(message.getBody());
                        redisSessionSyncService.handleIncomingSessionEvent(jsonPayload);
                    } catch (Exception e) {
                        logger.error("Error processing Redis message: " + e.getMessage(), e);
                    }
                }
            }, new ChannelTopic("tipqa:session:events"));
            
            // Configure container
            container.setTaskExecutor(Executors.newFixedThreadPool(4));
            container.setSubscriptionExecutor(Executors.newFixedThreadPool(2));
            
            logger.info("Redis message listener container configured successfully");
            return container;
            
        } catch (Exception e) {
            logger.error("Failed to configure Redis message listener: " + e.getMessage(), e);
            throw new RuntimeException("Redis message listener configuration failed", e);
        }
    }
    */
    
    /**
     * Connection pool configuration
     */
    /*
    private GenericObjectPoolConfig jedisPoolConfig() {
        GenericObjectPoolConfig poolConfig = new GenericObjectPoolConfig();
        poolConfig.setMaxTotal(maxActive);
        poolConfig.setMaxIdle(maxIdle);
        poolConfig.setMinIdle(minIdle);
        poolConfig.setMaxWaitMillis(maxWait);
        poolConfig.setTestOnBorrow(true);
        poolConfig.setTestOnReturn(true);
        poolConfig.setTestWhileIdle(true);
        poolConfig.setNumTestsPerEvictionRun(10);
        poolConfig.setTimeBetweenEvictionRunsMillis(60000);
        poolConfig.setMinEvictableIdleTimeMillis(300000);
        
        return poolConfig;
    }
    */
    
    /**
     * Health indicator for Redis connection
     */
    /*
    @Bean
    public HealthIndicator redisHealthIndicator(RedisConnectionFactory connectionFactory) {
        return new RedisHealthIndicator(connectionFactory);
    }
    */
    
    /**
     * Configuration properties logging
     */
    /*
    @PostConstruct
    public void logConfiguration() {
        logger.info("Redis Configuration:");
        logger.info("  Host: {}", redisHost);
        logger.info("  Port: {}", redisPort);
        logger.info("  Database: {}", redisDatabase);
        logger.info("  Timeout: {}ms", redisTimeout);
        logger.info("  Pool Max Active: {}", maxActive);
        logger.info("  Pool Max Idle: {}", maxIdle);
        logger.info("  Pool Min Idle: {}", minIdle);
        logger.info("  Pool Max Wait: {}ms", maxWait);
    }
    */
}
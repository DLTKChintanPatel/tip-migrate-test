package com.tiptech.tipqaweb.redis;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.redis.connection.RedisConnectionFactory;
import org.springframework.data.redis.connection.RedisSentinelConfiguration;
import org.springframework.data.redis.connection.RedisStandaloneConfiguration;
import org.springframework.data.redis.connection.lettuce.LettuceConnectionFactory;
import org.springframework.data.redis.connection.lettuce.LettucePoolingClientConfiguration;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.data.redis.listener.RedisMessageListenerContainer;
import org.springframework.data.redis.serializer.GenericJackson2JsonRedisSerializer;
import org.springframework.data.redis.serializer.StringRedisSerializer;

import io.lettuce.core.ClientOptions;
import io.lettuce.core.SocketOptions;
import io.lettuce.core.TimeoutOptions;
import io.lettuce.core.protocol.ProtocolVersion;
import org.apache.commons.pool2.impl.GenericObjectPoolConfig;

import java.time.Duration;
import java.util.HashSet;
import java.util.Set;

/**
 * Redis Configuration for TIP QA System
 * Provides Redis infrastructure for real-time record lock synchronization
 * across multiple WebSocket servers.
 * 
 * This configuration supports both standalone and high availability modes
 * with connection pooling and optimized settings for pub/sub messaging.
 */
@Configuration
public class RedisConfig {
    
    private static final Logger logger = LogManager.getLogger(RedisConfig.class);
    
    // Redis server configuration
    @Value("${redis.host:localhost}")
    private String redisHost;
    
    @Value("${redis.port:6379}")
    private int redisPort;
    
    @Value("${redis.password:}")
    private String redisPassword;
    
    @Value("${redis.database:0}")
    private int database;
    
    // Connection pool configuration
    @Value("${redis.pool.max-total:20}")
    private int maxTotal;
    
    @Value("${redis.pool.max-idle:10}")
    private int maxIdle;
    
    @Value("${redis.pool.min-idle:2}")
    private int minIdle;
    
    @Value("${redis.pool.max-wait-millis:10000}")
    private long maxWaitMillis;
    
    // Sentinel configuration
    @Value("${redis.sentinel.enabled:false}")
    private boolean sentinelEnabled;
    
    @Value("${redis.sentinel.master:tip-master}")
    private String sentinelMaster;
    
    @Value("${redis.sentinel.nodes:localhost:26379}")
    private String sentinelNodes;
    
    // Timeout configuration
    @Value("${redis.timeout:5000}")
    private int timeout;
    
    @Value("${redis.command-timeout:10000}")
    private int commandTimeout;
    
    /**
     * Redis Connection Factory
     * Configures connection pooling and client options for optimal performance
     */
    @Bean
    public RedisConnectionFactory redisConnectionFactory() {
        logger.info("Configuring Redis connection factory - Sentinel enabled: {}", sentinelEnabled);
        
        LettucePoolingClientConfiguration clientConfig = LettucePoolingClientConfiguration.builder()
            .poolConfig(jedisPoolConfig())
            .clientOptions(clientOptions())
            .commandTimeout(Duration.ofMillis(commandTimeout))
            .build();
        
        LettuceConnectionFactory factory;
        
        if (sentinelEnabled) {
            factory = new LettuceConnectionFactory(redisSentinelConfiguration(), clientConfig);
            logger.info("Redis Sentinel configuration initialized with master: {}", sentinelMaster);
        } else {
            factory = new LettuceConnectionFactory(redisStandaloneConfiguration(), clientConfig);
            logger.info("Redis standalone configuration initialized - Host: {}:{}", redisHost, redisPort);
        }
        
        return factory;
    }
    
    /**
     * Redis Standalone Configuration
     */
    private RedisStandaloneConfiguration redisStandaloneConfiguration() {
        RedisStandaloneConfiguration config = new RedisStandaloneConfiguration();
        config.setHostName(redisHost);
        config.setPort(redisPort);
        config.setDatabase(database);
        
        if (redisPassword != null && !redisPassword.trim().isEmpty()) {
            config.setPassword(redisPassword);
        }
        
        return config;
    }
    
    /**
     * Redis Sentinel Configuration for High Availability
     */
    private RedisSentinelConfiguration redisSentinelConfiguration() {
        RedisSentinelConfiguration sentinelConfig = new RedisSentinelConfiguration();
        sentinelConfig.setMaster(sentinelMaster);
        sentinelConfig.setDatabase(database);
        
        if (redisPassword != null && !redisPassword.trim().isEmpty()) {
            sentinelConfig.setPassword(redisPassword);
        }
        
        // Parse sentinel nodes
        Set<String> sentinelHostsAndPorts = new HashSet<>();
        String[] nodes = sentinelNodes.split(",");
        for (String node : nodes) {
            sentinelHostsAndPorts.add(node.trim());
        }
        sentinelConfig.setSentinels(sentinelHostsAndPorts);
        
        return sentinelConfig;
    }
    
    /**
     * Connection Pool Configuration
     * Optimized for pub/sub messaging with record lock synchronization
     */
    private GenericObjectPoolConfig jedisPoolConfig() {
        GenericObjectPoolConfig poolConfig = new GenericObjectPoolConfig();
        poolConfig.setMaxTotal(maxTotal);
        poolConfig.setMaxIdle(maxIdle);
        poolConfig.setMinIdle(minIdle);
        poolConfig.setMaxWaitMillis(maxWaitMillis);
        poolConfig.setTestOnBorrow(true);
        poolConfig.setTestOnReturn(true);
        poolConfig.setTestWhileIdle(true);
        poolConfig.setMinEvictableIdleTimeMillis(Duration.ofMinutes(1).toMillis());
        poolConfig.setTimeBetweenEvictionRunsMillis(Duration.ofSeconds(30).toMillis());
        poolConfig.setNumTestsPerEvictionRun(3);
        poolConfig.setBlockWhenExhausted(true);
        
        return poolConfig;
    }
    
    /**
     * Lettuce Client Options
     * Configured for low latency pub/sub operations
     */
    private ClientOptions clientOptions() {
        return ClientOptions.builder()
            .autoReconnect(true)
            .pingBeforeActivateConnection(true)
            .protocolVersion(ProtocolVersion.RESP3)
            .socketOptions(SocketOptions.builder()
                .connectTimeout(Duration.ofMillis(timeout))
                .keepAlive(true)
                .tcpNoDelay(true)
                .build())
            .timeoutOptions(TimeoutOptions.builder()
                .fixedTimeout(Duration.ofMillis(commandTimeout))
                .build())
            .build();
    }
    
    /**
     * Redis Template for general operations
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
        GenericJackson2JsonRedisSerializer jsonSerializer = new GenericJackson2JsonRedisSerializer();
        template.setValueSerializer(jsonSerializer);
        template.setHashValueSerializer(jsonSerializer);
        
        template.setDefaultSerializer(jsonSerializer);
        template.afterPropertiesSet();
        
        return template;
    }
    
    /**
     * String Redis Template for string-based operations
     * Optimized for pub/sub messaging
     */
    @Bean
    public StringRedisTemplate stringRedisTemplate(RedisConnectionFactory connectionFactory) {
        StringRedisTemplate template = new StringRedisTemplate();
        template.setConnectionFactory(connectionFactory);
        return template;
    }
    
    /**
     * Redis Message Listener Container
     * Handles pub/sub message processing for record lock notifications
     */
    @Bean
    public RedisMessageListenerContainer redisMessageListenerContainer(RedisConnectionFactory connectionFactory) {
        RedisMessageListenerContainer container = new RedisMessageListenerContainer();
        container.setConnectionFactory(connectionFactory);
        
        // Configure for high-throughput pub/sub
        container.setTaskExecutor(null); // Use default task executor
        container.setSubscriptionExecutor(null); // Use default subscription executor
        
        // Recovery settings
        container.setRecoveryInterval(5000L); // 5 seconds
        
        return container;
    }
}
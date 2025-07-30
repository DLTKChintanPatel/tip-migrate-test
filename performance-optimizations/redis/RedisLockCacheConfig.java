/**
 * Redis Configuration for Record Lock Caching and Pub/Sub
 * Implements high-performance caching and real-time synchronization across WebSocket servers
 */
package com.tiptech.tipqaweb.performance.redis;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.redis.connection.RedisConnectionFactory;
import org.springframework.data.redis.connection.RedisStandaloneConfiguration;
import org.springframework.data.redis.connection.lettuce.LettuceConnectionFactory;
import org.springframework.data.redis.connection.lettuce.LettucePoolingClientConfiguration;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.listener.ChannelTopic;
import org.springframework.data.redis.listener.RedisMessageListenerContainer;
import org.springframework.data.redis.listener.adapter.MessageListenerAdapter;
import org.springframework.data.redis.serializer.GenericJackson2JsonRedisSerializer;
import org.springframework.data.redis.serializer.StringRedisSerializer;
import io.lettuce.core.resource.ClientResources;
import io.lettuce.core.resource.DefaultClientResources;
import org.apache.commons.pool2.impl.GenericObjectPoolConfig;
import org.springframework.beans.factory.annotation.Autowired;

import java.time.Duration;

@Configuration
public class RedisLockCacheConfig {
    
    @Value("${redis.host:localhost}")
    private String redisHost;
    
    @Value("${redis.port:6379}")
    private int redisPort;
    
    @Value("${redis.password:}")
    private String redisPassword;
    
    @Value("${redis.database:0}")
    private int redisDatabase;
    
    @Value("${redis.pool.max-active:20}")
    private int maxActive;
    
    @Value("${redis.pool.max-idle:10}")
    private int maxIdle;
    
    @Value("${redis.pool.min-idle:5}")
    private int minIdle;
    
    @Value("${redis.pool.max-wait:30000}")
    private long maxWait;
    
    @Autowired
    private RecordLockMessageSubscriber recordLockSubscriber;
    
    /**
     * Configure Redis connection factory with connection pooling
     * Optimized for high-performance concurrent access
     */
    @Bean
    public RedisConnectionFactory redisConnectionFactory() {
        // Configure connection pooling for optimal performance
        GenericObjectPoolConfig<?> poolConfig = new GenericObjectPoolConfig<>();
        poolConfig.setMaxTotal(maxActive);
        poolConfig.setMaxIdle(maxIdle);
        poolConfig.setMinIdle(minIdle);
        poolConfig.setMaxWaitMillis(maxWait);
        poolConfig.setTestOnBorrow(true);
        poolConfig.setTestOnReturn(true);
        poolConfig.setTestWhileIdle(true);
        poolConfig.setTimeBetweenEvictionRunsMillis(60000);
        poolConfig.setMinEvictableIdleTimeMillis(300000);
        
        // Configure client resources for optimal performance
        ClientResources clientResources = DefaultClientResources.builder()
            .ioThreadPoolSize(4)
            .computationThreadPoolSize(4)
            .build();
        
        // Configure Lettuce client for connection pooling
        LettucePoolingClientConfiguration clientConfig = LettucePoolingClientConfiguration.builder()
            .poolConfig(poolConfig)
            .clientResources(clientResources)
            .commandTimeout(Duration.ofSeconds(10))
            .shutdownTimeout(Duration.ofSeconds(5))
            .build();
        
        // Configure Redis connection
        RedisStandaloneConfiguration serverConfig = new RedisStandaloneConfiguration();
        serverConfig.setHostName(redisHost);
        serverConfig.setPort(redisPort);
        serverConfig.setDatabase(redisDatabase);
        
        if (!redisPassword.isEmpty()) {
            serverConfig.setPassword(redisPassword);
        }
        
        return new LettuceConnectionFactory(serverConfig, clientConfig);
    }
    
    /**
     * Configure RedisTemplate for record lock operations
     * Optimized serialization for performance
     */
    @Bean
    public RedisTemplate<String, Object> redisTemplate() {
        RedisTemplate<String, Object> template = new RedisTemplate<>();
        template.setConnectionFactory(redisConnectionFactory());
        
        // Use optimized serializers
        StringRedisSerializer stringSerializer = new StringRedisSerializer();
        GenericJackson2JsonRedisSerializer jsonSerializer = new GenericJackson2JsonRedisSerializer();
        
        template.setKeySerializer(stringSerializer);
        template.setHashKeySerializer(stringSerializer);
        template.setValueSerializer(jsonSerializer);
        template.setHashValueSerializer(jsonSerializer);
        
        template.setDefaultSerializer(jsonSerializer);
        template.setEnableTransactionSupport(true);
        
        template.afterPropertiesSet();
        return template;
    }
    
    /**
     * Configure Redis message listener container for pub/sub
     * Handles real-time lock synchronization across servers
     */
    @Bean
    public RedisMessageListenerContainer redisMessageListenerContainer() {
        RedisMessageListenerContainer container = new RedisMessageListenerContainer();
        container.setConnectionFactory(redisConnectionFactory());
        
        // Configure listener for record lock channel
        MessageListenerAdapter lockMessageListener = new MessageListenerAdapter(recordLockSubscriber, "onMessage");
        container.addMessageListener(lockMessageListener, new ChannelTopic("lock_record"));
        
        // Configure thread pool for message processing
        container.setTaskExecutor(new java.util.concurrent.ThreadPoolExecutor(
            2, 10, 60L, java.util.concurrent.TimeUnit.SECONDS,
            new java.util.concurrent.LinkedBlockingQueue<>(1000)
        ));
        
        return container;
    }
    
    /**
     * Topic for record lock events
     */
    @Bean
    public ChannelTopic recordLockTopic() {
        return new ChannelTopic("lock_record");
    }
}
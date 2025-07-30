package com.tiptech.tipqaservices.redis.config;

import com.fasterxml.jackson.annotation.JsonTypeInfo;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.type.TypeFactory;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;
import io.lettuce.core.ClientOptions;
import io.lettuce.core.ReadFrom;
import io.lettuce.core.SocketOptions;
import io.lettuce.core.TimeoutOptions;
import io.lettuce.core.cluster.ClusterClientOptions;
import io.lettuce.core.cluster.ClusterTopologyRefreshOptions;
import org.apache.commons.pool2.impl.GenericObjectPoolConfig;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.redis.connection.RedisClusterConfiguration;
import org.springframework.data.redis.connection.RedisNode;
import org.springframework.data.redis.connection.RedisPassword;
import org.springframework.data.redis.connection.RedisStandaloneConfiguration;
import org.springframework.data.redis.connection.lettuce.LettuceClientConfiguration;
import org.springframework.data.redis.connection.lettuce.LettuceConnectionFactory;
import org.springframework.data.redis.connection.lettuce.LettucePoolingClientConfiguration;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.listener.RedisMessageListenerContainer;
import org.springframework.data.redis.serializer.GenericJackson2JsonRedisSerializer;
import org.springframework.data.redis.serializer.StringRedisSerializer;

import java.time.Duration;
import java.util.Arrays;
import java.util.List;

@Configuration
public class RedisConfig {
    
    @Value("${redis.host:localhost}")
    private String redisHost;
    
    @Value("${redis.port:6379}")
    private int redisPort;
    
    @Value("${redis.password:}")
    private String redisPassword;
    
    @Value("${redis.database:0}")
    private int redisDatabase;
    
    @Value("${redis.cluster.enabled:false}")
    private boolean clusterEnabled;
    
    @Value("${redis.cluster.nodes:}")
    private String clusterNodes;
    
    @Value("${redis.pool.max-total:20}")
    private int maxTotal;
    
    @Value("${redis.pool.max-idle:10}")
    private int maxIdle;
    
    @Value("${redis.pool.min-idle:2}")
    private int minIdle;
    
    @Value("${redis.pool.max-wait-millis:3000}")
    private long maxWaitMillis;
    
    @Value("${redis.timeout.command:5000}")
    private long commandTimeout;
    
    @Value("${redis.timeout.socket:3000}")
    private long socketTimeout;
    
    @Bean
    public LettuceConnectionFactory redisConnectionFactory() {
        GenericObjectPoolConfig<Object> poolConfig = new GenericObjectPoolConfig<>();
        poolConfig.setMaxTotal(maxTotal);
        poolConfig.setMaxIdle(maxIdle);
        poolConfig.setMinIdle(minIdle);
        poolConfig.setMaxWait(Duration.ofMillis(maxWaitMillis));
        poolConfig.setTestOnBorrow(true);
        poolConfig.setTestOnReturn(true);
        poolConfig.setTestWhileIdle(true);
        poolConfig.setBlockWhenExhausted(true);
        
        SocketOptions socketOptions = SocketOptions.builder()
                .connectTimeout(Duration.ofMillis(socketTimeout))
                .keepAlive(true)
                .build();
        
        TimeoutOptions timeoutOptions = TimeoutOptions.builder()
                .fixedTimeout(Duration.ofMillis(commandTimeout))
                .build();
        
        if (clusterEnabled && !clusterNodes.isEmpty()) {
            return createClusterConnectionFactory(poolConfig, socketOptions, timeoutOptions);
        } else {
            return createStandaloneConnectionFactory(poolConfig, socketOptions, timeoutOptions);
        }
    }
    
    private LettuceConnectionFactory createClusterConnectionFactory(
            GenericObjectPoolConfig<Object> poolConfig,
            SocketOptions socketOptions,
            TimeoutOptions timeoutOptions) {
        
        RedisClusterConfiguration clusterConfiguration = new RedisClusterConfiguration();
        
        List<String> nodes = Arrays.asList(clusterNodes.split(","));
        for (String node : nodes) {
            String[] parts = node.trim().split(":");
            String host = parts[0];
            int port = parts.length > 1 ? Integer.parseInt(parts[1]) : 6379;
            clusterConfiguration.addClusterNode(new RedisNode(host, port));
        }
        
        if (!redisPassword.isEmpty()) {
            clusterConfiguration.setPassword(RedisPassword.of(redisPassword));
        }
        
        ClusterTopologyRefreshOptions topologyRefreshOptions = ClusterTopologyRefreshOptions.builder()
                .enablePeriodicRefresh(Duration.ofMinutes(30))
                .enableAllAdaptiveRefreshTriggers()
                .build();
        
        ClusterClientOptions clientOptions = ClusterClientOptions.builder()
                .topologyRefreshOptions(topologyRefreshOptions)
                .socketOptions(socketOptions)
                .timeoutOptions(timeoutOptions)
                .autoReconnect(true)
                .build();
        
        LettuceClientConfiguration clientConfig = LettucePoolingClientConfiguration.builder()
                .poolConfig(poolConfig)
                .clientOptions(clientOptions)
                .readFrom(ReadFrom.REPLICA_PREFERRED)
                .commandTimeout(Duration.ofMillis(commandTimeout))
                .build();
        
        return new LettuceConnectionFactory(clusterConfiguration, clientConfig);
    }
    
    private LettuceConnectionFactory createStandaloneConnectionFactory(
            GenericObjectPoolConfig<Object> poolConfig,
            SocketOptions socketOptions,
            TimeoutOptions timeoutOptions) {
        
        RedisStandaloneConfiguration standaloneConfig = new RedisStandaloneConfiguration();
        standaloneConfig.setHostName(redisHost);
        standaloneConfig.setPort(redisPort);
        standaloneConfig.setDatabase(redisDatabase);
        
        if (!redisPassword.isEmpty()) {
            standaloneConfig.setPassword(RedisPassword.of(redisPassword));
        }
        
        ClientOptions clientOptions = ClientOptions.builder()
                .socketOptions(socketOptions)
                .timeoutOptions(timeoutOptions)
                .autoReconnect(true)
                .build();
        
        LettuceClientConfiguration clientConfig = LettucePoolingClientConfiguration.builder()
                .poolConfig(poolConfig)
                .clientOptions(clientOptions)
                .commandTimeout(Duration.ofMillis(commandTimeout))
                .build();
        
        return new LettuceConnectionFactory(standaloneConfig, clientConfig);
    }
    
    @Bean
    public RedisTemplate<String, Object> redisTemplate(LettuceConnectionFactory connectionFactory) {
        RedisTemplate<String, Object> template = new RedisTemplate<>();
        template.setConnectionFactory(connectionFactory);
        
        ObjectMapper objectMapper = new ObjectMapper();
        objectMapper.registerModule(new JavaTimeModule());
        objectMapper.enableDefaultTyping(ObjectMapper.DefaultTyping.NON_FINAL, JsonTypeInfo.As.PROPERTY);
        
        GenericJackson2JsonRedisSerializer serializer = new GenericJackson2JsonRedisSerializer(objectMapper);
        
        template.setKeySerializer(new StringRedisSerializer());
        template.setHashKeySerializer(new StringRedisSerializer());
        template.setValueSerializer(serializer);
        template.setHashValueSerializer(serializer);
        
        template.setEnableTransactionSupport(true);
        template.afterPropertiesSet();
        
        return template;
    }
    
    @Bean
    public RedisMessageListenerContainer redisMessageListenerContainer(LettuceConnectionFactory connectionFactory) {
        RedisMessageListenerContainer container = new RedisMessageListenerContainer();
        container.setConnectionFactory(connectionFactory);
        container.setErrorHandler(throwable -> {
            System.err.println("Redis listener error: " + throwable.getMessage());
            throwable.printStackTrace();
        });
        return container;
    }
}
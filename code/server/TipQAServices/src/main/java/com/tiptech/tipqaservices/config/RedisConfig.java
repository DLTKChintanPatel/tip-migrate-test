package com.tiptech.tipqaservices.config;

import io.lettuce.core.ClientOptions;
import io.lettuce.core.SocketOptions;
import io.lettuce.core.cluster.ClusterClientOptions;
import io.lettuce.core.cluster.ClusterTopologyRefreshOptions;
import org.apache.commons.pool2.impl.GenericObjectPoolConfig;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.redis.connection.RedisClusterConfiguration;
import org.springframework.data.redis.connection.RedisConnectionFactory;
import org.springframework.data.redis.connection.RedisStandaloneConfiguration;
import org.springframework.data.redis.connection.lettuce.LettuceClientConfiguration;
import org.springframework.data.redis.connection.lettuce.LettuceConnectionFactory;
import org.springframework.data.redis.connection.lettuce.LettucePoolingClientConfiguration;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.listener.RedisMessageListenerContainer;
import org.springframework.data.redis.serializer.Jackson2JsonRedisSerializer;
import org.springframework.data.redis.serializer.StringRedisSerializer;

import java.time.Duration;
import java.util.HashSet;
import java.util.Set;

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

    @Value("${redis.timeout:5000}")
    private int redisTimeout;

    @Value("${redis.cluster.enabled:false}")
    private boolean redisClusterEnabled;

    @Value("${redis.cluster.nodes:}")
    private String redisClusterNodes;

    @Value("${redis.pool.max-active:50}")
    private int poolMaxActive;

    @Value("${redis.pool.max-idle:20}")
    private int poolMaxIdle;

    @Value("${redis.pool.min-idle:5}")
    private int poolMinIdle;

    @Value("${redis.pool.max-wait:5000}")
    private long poolMaxWait;

    @Bean
    public LettuceConnectionFactory redisConnectionFactory() {
        LettuceClientConfiguration clientConfig = createClientConfiguration();
        
        if (redisClusterEnabled && redisClusterNodes != null && !redisClusterNodes.trim().isEmpty()) {
            return new LettuceConnectionFactory(redisClusterConfiguration(), clientConfig);
        } else {
            return new LettuceConnectionFactory(redisStandaloneConfiguration(), clientConfig);
        }
    }

    @Bean
    public RedisStandaloneConfiguration redisStandaloneConfiguration() {
        RedisStandaloneConfiguration config = new RedisStandaloneConfiguration();
        config.setHostName(redisHost);
        config.setPort(redisPort);
        config.setDatabase(redisDatabase);
        if (redisPassword != null && !redisPassword.trim().isEmpty()) {
            config.setPassword(redisPassword);
        }
        return config;
    }

    @Bean
    public RedisClusterConfiguration redisClusterConfiguration() {
        if (!redisClusterEnabled || redisClusterNodes == null || redisClusterNodes.trim().isEmpty()) {
            return null;
        }

        Set<String> nodes = new HashSet<>();
        String[] nodeArray = redisClusterNodes.split(",");
        for (String node : nodeArray) {
            nodes.add(node.trim());
        }

        RedisClusterConfiguration clusterConfig = new RedisClusterConfiguration();
        clusterConfig.setClusterNodes(nodes.stream()
            .map(node -> {
                String[] parts = node.split(":");
                return new org.springframework.data.redis.connection.RedisNode(parts[0], Integer.parseInt(parts[1]));
            })
            .collect(java.util.stream.Collectors.toSet()));

        if (redisPassword != null && !redisPassword.trim().isEmpty()) {
            clusterConfig.setPassword(redisPassword);
        }

        return clusterConfig;
    }

    private LettuceClientConfiguration createClientConfiguration() {
        GenericObjectPoolConfig<?> poolConfig = new GenericObjectPoolConfig<>();
        poolConfig.setMaxTotal(poolMaxActive);
        poolConfig.setMaxIdle(poolMaxIdle);
        poolConfig.setMinIdle(poolMinIdle);
        poolConfig.setMaxWait(Duration.ofMillis(poolMaxWait));
        poolConfig.setTestOnBorrow(true);
        poolConfig.setTestOnReturn(true);
        poolConfig.setTestWhileIdle(true);

        SocketOptions socketOptions = SocketOptions.builder()
            .connectTimeout(Duration.ofMillis(redisTimeout))
            .build();

        ClientOptions clientOptions;
        if (redisClusterEnabled) {
            ClusterTopologyRefreshOptions topologyRefreshOptions = ClusterTopologyRefreshOptions.builder()
                .enablePeriodicRefresh(Duration.ofSeconds(30))
                .enableAllAdaptiveRefreshTriggers()
                .build();

            clientOptions = ClusterClientOptions.builder()
                .socketOptions(socketOptions)
                .topologyRefreshOptions(topologyRefreshOptions)
                .build();
        } else {
            clientOptions = ClientOptions.builder()
                .socketOptions(socketOptions)
                .build();
        }

        return LettucePoolingClientConfiguration.builder()
            .poolConfig(poolConfig)
            .clientOptions(clientOptions)
            .commandTimeout(Duration.ofMillis(redisTimeout))
            .build();
    }

    @Bean
    public RedisTemplate<String, Object> redisTemplate(RedisConnectionFactory connectionFactory) {
        RedisTemplate<String, Object> template = new RedisTemplate<>();
        template.setConnectionFactory(connectionFactory);

        StringRedisSerializer stringSerializer = new StringRedisSerializer();
        Jackson2JsonRedisSerializer<Object> jsonSerializer = new Jackson2JsonRedisSerializer<>(Object.class);

        template.setKeySerializer(stringSerializer);
        template.setValueSerializer(jsonSerializer);
        template.setHashKeySerializer(stringSerializer);
        template.setHashValueSerializer(jsonSerializer);

        template.setDefaultSerializer(stringSerializer);
        template.afterPropertiesSet();

        return template;
    }

    @Bean
    public RedisMessageListenerContainer redisMessageListenerContainer(RedisConnectionFactory connectionFactory) {
        RedisMessageListenerContainer container = new RedisMessageListenerContainer();
        container.setConnectionFactory(connectionFactory);
        container.setTaskExecutor(java.util.concurrent.Executors.newFixedThreadPool(10));
        return container;
    }
}
package com.tiptech.tipqaservices.redis.config;

import io.lettuce.core.ClientOptions;
import io.lettuce.core.SocketOptions;
import io.lettuce.core.cluster.ClusterClientOptions;
import io.lettuce.core.cluster.ClusterTopologyRefreshOptions;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Primary;
import org.springframework.data.redis.connection.RedisClusterConfiguration;
import org.springframework.data.redis.connection.RedisConnectionFactory;
import org.springframework.data.redis.connection.RedisSentinelConfiguration;
import org.springframework.data.redis.connection.lettuce.LettuceClientConfiguration;
import org.springframework.data.redis.connection.lettuce.LettuceConnectionFactory;
import org.springframework.data.redis.connection.lettuce.LettucePoolingClientConfiguration;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.serializer.GenericJackson2JsonRedisSerializer;
import org.springframework.data.redis.serializer.StringRedisSerializer;
import org.apache.commons.pool2.impl.GenericObjectPoolConfig;

import java.time.Duration;
import java.util.Arrays;
import java.util.List;

/**
 * Redis configuration for lock synchronization infrastructure
 * Supports cluster, sentinel, and standalone configurations
 */
@Configuration
public class RedisConfig {

    @Value("${redis.mode:standalone}")
    private String redisMode;

    @Value("${redis.host:localhost}")
    private String redisHost;

    @Value("${redis.port:6379}")
    private int redisPort;

    @Value("${redis.password:}")
    private String redisPassword;

    @Value("${redis.database:0}")
    private int redisDatabase;

    @Value("${redis.cluster.nodes:}")
    private String clusterNodes;

    @Value("${redis.sentinel.master:mymaster}")
    private String sentinelMaster;

    @Value("${redis.sentinel.nodes:}")
    private String sentinelNodes;

    @Value("${redis.pool.max-total:20}")
    private int poolMaxTotal;

    @Value("${redis.pool.max-idle:10}")
    private int poolMaxIdle;

    @Value("${redis.pool.min-idle:2}")
    private int poolMinIdle;

    @Value("${redis.pool.max-wait-millis:5000}")
    private long poolMaxWaitMillis;

    @Value("${redis.timeout:3000}")
    private long timeout;

    @Value("${redis.ssl.enabled:false}")
    private boolean sslEnabled;

    @Bean
    @Primary
    public RedisConnectionFactory redisConnectionFactory() {
        LettuceClientConfiguration.LettuceClientConfigurationBuilder clientConfigBuilder;
        
        if ("cluster".equalsIgnoreCase(redisMode)) {
            clientConfigBuilder = LettucePoolingClientConfiguration.builder()
                    .poolConfig(createPoolConfig())
                    .clientOptions(createClusterClientOptions())
                    .commandTimeout(Duration.ofMillis(timeout));
        } else {
            clientConfigBuilder = LettucePoolingClientConfiguration.builder()
                    .poolConfig(createPoolConfig())
                    .clientOptions(createClientOptions())
                    .commandTimeout(Duration.ofMillis(timeout));
        }

        if (sslEnabled) {
            clientConfigBuilder.useSsl();
        }

        LettuceClientConfiguration clientConfig = clientConfigBuilder.build();

        LettuceConnectionFactory factory;
        
        if ("cluster".equalsIgnoreCase(redisMode)) {
            RedisClusterConfiguration clusterConfig = createClusterConfiguration();
            factory = new LettuceConnectionFactory(clusterConfig, clientConfig);
        } else if ("sentinel".equalsIgnoreCase(redisMode)) {
            RedisSentinelConfiguration sentinelConfig = createSentinelConfiguration();
            factory = new LettuceConnectionFactory(sentinelConfig, clientConfig);
        } else {
            factory = new LettuceConnectionFactory(redisHost, redisPort);
            factory.setClientConfiguration(clientConfig);
            factory.setDatabase(redisDatabase);
            if (redisPassword != null && !redisPassword.isEmpty()) {
                factory.setPassword(redisPassword);
            }
        }

        factory.setValidateConnection(true);
        return factory;
    }

    @Bean
    @Primary
    public RedisTemplate<String, Object> redisTemplate(RedisConnectionFactory connectionFactory) {
        RedisTemplate<String, Object> template = new RedisTemplate<>();
        template.setConnectionFactory(connectionFactory);
        
        // Configure serializers
        StringRedisSerializer stringSerializer = new StringRedisSerializer();
        GenericJackson2JsonRedisSerializer jsonSerializer = new GenericJackson2JsonRedisSerializer();
        
        template.setKeySerializer(stringSerializer);
        template.setHashKeySerializer(stringSerializer);
        template.setValueSerializer(jsonSerializer);
        template.setHashValueSerializer(jsonSerializer);
        
        template.setDefaultSerializer(jsonSerializer);
        template.afterPropertiesSet();
        
        return template;
    }

    private GenericObjectPoolConfig createPoolConfig() {
        GenericObjectPoolConfig poolConfig = new GenericObjectPoolConfig();
        poolConfig.setMaxTotal(poolMaxTotal);
        poolConfig.setMaxIdle(poolMaxIdle);
        poolConfig.setMinIdle(poolMinIdle);
        poolConfig.setMaxWaitMillis(poolMaxWaitMillis);
        poolConfig.setTestOnBorrow(true);
        poolConfig.setTestOnReturn(true);
        poolConfig.setTestWhileIdle(true);
        poolConfig.setMinEvictableIdleTimeMillis(60000);
        poolConfig.setTimeBetweenEvictionRunsMillis(30000);
        poolConfig.setNumTestsPerEvictionRun(-1);
        return poolConfig;
    }

    private ClientOptions createClientOptions() {
        return ClientOptions.builder()
                .socketOptions(SocketOptions.builder()
                        .connectTimeout(Duration.ofMillis(timeout))
                        .keepAlive(true)
                        .build())
                .autoReconnect(true)
                .disconnectedBehavior(ClientOptions.DisconnectedBehavior.REJECT_COMMANDS)
                .build();
    }

    private ClusterClientOptions createClusterClientOptions() {
        ClusterTopologyRefreshOptions topologyRefreshOptions = ClusterTopologyRefreshOptions.builder()
                .enablePeriodicRefresh(Duration.ofSeconds(30))
                .enableAllAdaptiveRefreshTriggers()
                .build();

        return ClusterClientOptions.builder()
                .socketOptions(SocketOptions.builder()
                        .connectTimeout(Duration.ofMillis(timeout))
                        .keepAlive(true)
                        .build())
                .autoReconnect(true)
                .topologyRefreshOptions(topologyRefreshOptions)
                .disconnectedBehavior(ClientOptions.DisconnectedBehavior.REJECT_COMMANDS)
                .maxRedirects(3)
                .build();
    }

    private RedisClusterConfiguration createClusterConfiguration() {
        RedisClusterConfiguration clusterConfig = new RedisClusterConfiguration();
        
        if (clusterNodes != null && !clusterNodes.isEmpty()) {
            List<String> nodes = Arrays.asList(clusterNodes.split(","));
            nodes.forEach(node -> {
                String[] parts = node.trim().split(":");
                String host = parts[0];
                int port = parts.length > 1 ? Integer.parseInt(parts[1]) : 6379;
                clusterConfig.clusterNode(host, port);
            });
        }
        
        if (redisPassword != null && !redisPassword.isEmpty()) {
            clusterConfig.setPassword(redisPassword);
        }
        
        clusterConfig.setMaxRedirects(3);
        return clusterConfig;
    }

    private RedisSentinelConfiguration createSentinelConfiguration() {
        RedisSentinelConfiguration sentinelConfig = new RedisSentinelConfiguration();
        sentinelConfig.setMaster(sentinelMaster);
        sentinelConfig.setDatabase(redisDatabase);
        
        if (sentinelNodes != null && !sentinelNodes.isEmpty()) {
            List<String> nodes = Arrays.asList(sentinelNodes.split(","));
            nodes.forEach(node -> {
                String[] parts = node.trim().split(":");
                String host = parts[0];
                int port = parts.length > 1 ? Integer.parseInt(parts[1]) : 26379;
                sentinelConfig.sentinel(host, port);
            });
        }
        
        if (redisPassword != null && !redisPassword.isEmpty()) {
            sentinelConfig.setPassword(redisPassword);
        }
        
        return sentinelConfig;
    }
}
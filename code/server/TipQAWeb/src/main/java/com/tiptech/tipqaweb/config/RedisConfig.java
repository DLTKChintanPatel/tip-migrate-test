// LINT_TAG 935A2230339EE16581DE79E8B68D8D8E35701EC9151248329A6D0E99F08B0643
/*
 * Redis Infrastructure Configuration
 * Provides Redis connection pooling, failover, and Pub/Sub messaging capabilities
 * for high-throughput record locking across multiple WebSocket servers
 */
package com.tiptech.tipqaweb.config;

import io.lettuce.core.ClientOptions;
import io.lettuce.core.SocketOptions;
import io.lettuce.core.TimeoutOptions;
import io.lettuce.core.cluster.ClusterClientOptions;
import io.lettuce.core.cluster.ClusterTopologyRefreshOptions;
import org.apache.commons.pool2.impl.GenericObjectPoolConfig;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Primary;
import org.springframework.data.redis.connection.RedisClusterConfiguration;
import org.springframework.data.redis.connection.RedisConnectionFactory;
import org.springframework.data.redis.connection.RedisStandaloneConfiguration;
import org.springframework.data.redis.connection.lettuce.LettuceConnectionFactory;
import org.springframework.data.redis.connection.lettuce.LettucePoolingClientConfiguration;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.listener.RedisMessageListenerContainer;
import org.springframework.data.redis.serializer.GenericJackson2JsonRedisSerializer;
import org.springframework.data.redis.serializer.StringRedisSerializer;

import java.time.Duration;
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

    @Value("${redis.timeout:5000}")
    private long redisTimeout;

    @Value("${redis.cluster.enabled:false}")
    private boolean clusterEnabled;

    @Value("${redis.cluster.nodes:}")
    private List<String> clusterNodes;

    @Value("${redis.pool.max-active:20}")
    private int poolMaxActive;

    @Value("${redis.pool.max-idle:10}")
    private int poolMaxIdle;

    @Value("${redis.pool.min-idle:2}")
    private int poolMinIdle;

    @Value("${redis.pool.max-wait:5000}")
    private long poolMaxWait;

    @Value("${redis.ssl.enabled:false}")
    private boolean sslEnabled;

    @Bean
    @Primary
    public RedisConnectionFactory redisConnectionFactory() {
        if (clusterEnabled && clusterNodes != null && !clusterNodes.isEmpty()) {
            return createClusterConnectionFactory();
        } else {
            return createStandaloneConnectionFactory();
        }
    }

    private LettuceConnectionFactory createStandaloneConnectionFactory() {
        RedisStandaloneConfiguration redisConfig = new RedisStandaloneConfiguration();
        redisConfig.setHostName(redisHost);
        redisConfig.setPort(redisPort);
        redisConfig.setDatabase(redisDatabase);
        
        if (redisPassword != null && !redisPassword.trim().isEmpty()) {
            redisConfig.setPassword(redisPassword);
        }

        return new LettuceConnectionFactory(redisConfig, createLettuceClientConfiguration());
    }

    private LettuceConnectionFactory createClusterConnectionFactory() {
        RedisClusterConfiguration clusterConfig = new RedisClusterConfiguration(clusterNodes);
        
        if (redisPassword != null && !redisPassword.trim().isEmpty()) {
            clusterConfig.setPassword(redisPassword);
        }

        return new LettuceConnectionFactory(clusterConfig, createLettuceClientConfiguration());
    }

    private LettucePoolingClientConfiguration createLettuceClientConfiguration() {
        GenericObjectPoolConfig<Object> poolConfig = new GenericObjectPoolConfig<>();
        poolConfig.setMaxTotal(poolMaxActive);
        poolConfig.setMaxIdle(poolMaxIdle);
        poolConfig.setMinIdle(poolMinIdle);
        poolConfig.setMaxWait(Duration.ofMillis(poolMaxWait));
        poolConfig.setTestOnBorrow(true);
        poolConfig.setTestOnReturn(true);
        poolConfig.setTestWhileIdle(true);

        ClientOptions.Builder clientOptionsBuilder = ClientOptions.builder()
                .timeoutOptions(TimeoutOptions.builder()
                        .connectionTimeout(Duration.ofMillis(redisTimeout))
                        .build())
                .socketOptions(SocketOptions.builder()
                        .connectTimeout(Duration.ofMillis(redisTimeout))
                        .keepAlive(true)
                        .build())
                .autoReconnect(true)
                .disconnectedBehavior(ClientOptions.DisconnectedBehavior.REJECT_COMMANDS);

        if (clusterEnabled) {
            ClusterTopologyRefreshOptions topologyRefreshOptions = ClusterTopologyRefreshOptions.builder()
                    .enablePeriodicRefresh(Duration.ofSeconds(30))
                    .enableAllAdaptiveRefreshTriggers()
                    .build();

            clientOptionsBuilder = ClusterClientOptions.builder()
                    .topologyRefreshOptions(topologyRefreshOptions)
                    .timeoutOptions(TimeoutOptions.builder()
                            .connectionTimeout(Duration.ofMillis(redisTimeout))
                            .build())
                    .socketOptions(SocketOptions.builder()
                            .connectTimeout(Duration.ofMillis(redisTimeout))
                            .keepAlive(true)
                            .build())
                    .autoReconnect(true)
                    .disconnectedBehavior(ClientOptions.DisconnectedBehavior.REJECT_COMMANDS);
        }

        LettucePoolingClientConfiguration.LettucePoolingClientConfigurationBuilder builder = 
                LettucePoolingClientConfiguration.builder()
                        .poolConfig(poolConfig)
                        .clientOptions(clientOptionsBuilder.build())
                        .commandTimeout(Duration.ofMillis(redisTimeout));

        if (sslEnabled) {
            builder.useSsl();
        }

        return builder.build();
    }

    @Bean
    @Primary
    public RedisTemplate<String, Object> redisTemplate(RedisConnectionFactory connectionFactory) {
        RedisTemplate<String, Object> template = new RedisTemplate<>();
        template.setConnectionFactory(connectionFactory);
        
        template.setKeySerializer(new StringRedisSerializer());
        template.setValueSerializer(new GenericJackson2JsonRedisSerializer());
        template.setHashKeySerializer(new StringRedisSerializer());
        template.setHashValueSerializer(new GenericJackson2JsonRedisSerializer());
        
        template.setDefaultSerializer(new GenericJackson2JsonRedisSerializer());
        template.afterPropertiesSet();
        
        return template;
    }

    @Bean
    public RedisTemplate<String, String> stringRedisTemplate(RedisConnectionFactory connectionFactory) {
        RedisTemplate<String, String> template = new RedisTemplate<>();
        template.setConnectionFactory(connectionFactory);
        
        template.setKeySerializer(new StringRedisSerializer());
        template.setValueSerializer(new StringRedisSerializer());
        template.setHashKeySerializer(new StringRedisSerializer());
        template.setHashValueSerializer(new StringRedisSerializer());
        
        template.setDefaultSerializer(new StringRedisSerializer());
        template.afterPropertiesSet();
        
        return template;
    }

    @Bean
    public RedisMessageListenerContainer redisMessageListenerContainer(RedisConnectionFactory connectionFactory) {
        RedisMessageListenerContainer container = new RedisMessageListenerContainer();
        container.setConnectionFactory(connectionFactory);
        container.setTaskExecutor(null);
        container.setSubscriptionExecutor(null);
        return container;
    }
}
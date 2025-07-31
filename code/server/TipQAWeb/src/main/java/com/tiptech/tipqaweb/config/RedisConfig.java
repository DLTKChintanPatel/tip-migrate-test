// LINT_TAG E5F8A4C2B9D7E3F1A6C8D5E9F2A7B4C8E1F5A9C3D6E8F1A4B7C0D3E6F9A2B5C8
/*
 * Redis Configuration for WebSocket Infrastructure
 * Provides Redis pub/sub support for cross-server WebSocket synchronization
 */
package com.tiptech.tipqaweb.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.redis.connection.RedisConnectionFactory;
import org.springframework.data.redis.connection.RedisStandaloneConfiguration;
import org.springframework.data.redis.connection.jedis.JedisConnectionFactory;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.listener.ChannelTopic;
import org.springframework.data.redis.listener.RedisMessageListenerContainer;
import org.springframework.data.redis.listener.adapter.MessageListenerAdapter;
import org.springframework.data.redis.serializer.Jackson2JsonRedisSerializer;
import org.springframework.data.redis.serializer.StringRedisSerializer;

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

    @Bean
    public RedisConnectionFactory redisConnectionFactory() {
        RedisStandaloneConfiguration redisConfig = new RedisStandaloneConfiguration();
        redisConfig.setHostName(redisHost);
        redisConfig.setPort(redisPort);
        redisConfig.setDatabase(redisDatabase);
        
        if (redisPassword != null && !redisPassword.trim().isEmpty()) {
            redisConfig.setPassword(redisPassword);
        }
        
        JedisConnectionFactory factory = new JedisConnectionFactory(redisConfig);
        factory.afterPropertiesSet();
        return factory;
    }

    @Bean
    public RedisTemplate<String, Object> redisTemplate(RedisConnectionFactory connectionFactory) {
        RedisTemplate<String, Object> template = new RedisTemplate<>();
        template.setConnectionFactory(connectionFactory);
        
        template.setKeySerializer(new StringRedisSerializer());
        template.setValueSerializer(new Jackson2JsonRedisSerializer<>(Object.class));
        template.setHashKeySerializer(new StringRedisSerializer());
        template.setHashValueSerializer(new Jackson2JsonRedisSerializer<>(Object.class));
        
        template.afterPropertiesSet();
        return template;
    }

    @Bean
    public ChannelTopic lockRecordTopic() {
        return new ChannelTopic("lock_record");
    }

    @Bean
    public ChannelTopic heartbeatTopic() {
        return new ChannelTopic("websocket_heartbeat");
    }

    @Bean
    public ChannelTopic connectionTopic() {
        return new ChannelTopic("websocket_connection");
    }

    @Bean
    public MessageListenerAdapter lockRecordListener(RedisLockNotificationService redisService) {
        return redisService.lockRecordListener();
    }

    @Bean
    public MessageListenerAdapter heartbeatListener(RedisLockNotificationService redisService) {
        return redisService.heartbeatListener();
    }

    @Bean
    public MessageListenerAdapter connectionListener(RedisLockNotificationService redisService) {
        return redisService.connectionListener();
    }

    @Bean
    public RedisMessageListenerContainer redisMessageListenerContainer(
            RedisConnectionFactory connectionFactory,
            MessageListenerAdapter lockRecordListener,
            MessageListenerAdapter heartbeatListener,
            MessageListenerAdapter connectionListener) {
        
        RedisMessageListenerContainer container = new RedisMessageListenerContainer();
        container.setConnectionFactory(connectionFactory);
        container.addMessageListener(lockRecordListener, lockRecordTopic());
        container.addMessageListener(heartbeatListener, heartbeatTopic());
        container.addMessageListener(connectionListener, connectionTopic());
        return container;
    }
}
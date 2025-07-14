package com.tiptech.tipqaweb.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.redis.connection.RedisConnectionFactory;
import org.springframework.data.redis.listener.RedisMessageListenerContainer;

@Configuration
public class WebSocketRedisConfig {

    @Value("${redis.enabled:true}")
    private boolean redisEnabled;

    @Autowired(required = false)
    private RedisConnectionFactory redisConnectionFactory;

    @Bean
    public RedisMessageListenerContainer webSocketRedisMessageListenerContainer() {
        if (!redisEnabled || redisConnectionFactory == null) {
            return null;
        }
        
        RedisMessageListenerContainer container = new RedisMessageListenerContainer();
        container.setConnectionFactory(redisConnectionFactory);
        
        // This container will be used for dynamic subscriptions
        // No static listeners are added here - they will be added dynamically
        // when WebSocket clients subscribe
        
        return container;
    }
}
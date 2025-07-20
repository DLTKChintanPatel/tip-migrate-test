package com.tiptech.tipqaweb.config;

import org.springframework.amqp.rabbit.connection.ConnectionFactory;
import org.springframework.amqp.rabbit.listener.SimpleMessageListenerContainer;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class WebSocketRabbitMQConfig {


    @Autowired(required = false)
    private ConnectionFactory rabbitConnectionFactory;

    @Bean
    public SimpleMessageListenerContainer webSocketRabbitMessageListenerContainer() {
        if (rabbitConnectionFactory == null) {
            return null;
        }
        
        SimpleMessageListenerContainer container = new SimpleMessageListenerContainer();
        container.setConnectionFactory(rabbitConnectionFactory);
        
        // This container will be used for dynamic subscriptions
        // No static listeners are added here - they will be added dynamically
        // when WebSocket clients subscribe
        
        return container;
    }
}
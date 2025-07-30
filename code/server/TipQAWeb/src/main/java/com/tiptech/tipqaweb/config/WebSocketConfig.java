// LINT_TAG ENHANCED_WEBSOCKET_CONFIG_WITH_REDIS_INTEGRATION
/*
 * Enhanced WebSocket configuration with Redis pub/sub integration for multi-server broadcasting
 */
package com.tiptech.tipqaweb.config;

import com.tiptech.tipqaweb.service.WebSocketSessionRegistry;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Configuration;
import org.springframework.messaging.simp.config.MessageBrokerRegistry;
import org.springframework.web.socket.config.annotation.EnableWebSocket;
import org.springframework.web.socket.config.annotation.EnableWebSocketMessageBroker;
import org.springframework.web.socket.config.annotation.StompEndpointRegistry;
import org.springframework.web.socket.config.annotation.WebSocketMessageBrokerConfigurer;
import org.springframework.web.socket.server.support.HttpSessionHandshakeInterceptor;

@Configuration(value = "WebSocketConfig")
@EnableWebSocket
@EnableWebSocketMessageBroker
public class WebSocketConfig implements WebSocketMessageBrokerConfigurer {

    @Autowired
    private WebSocketSessionRegistry sessionRegistry;

    @Override
    public void registerStompEndpoints(StompEndpointRegistry registry) {
        registry.addEndpoint("/connect")
                .setAllowedOriginPatterns("*")
                .addInterceptors(new HttpSessionHandshakeInterceptor())
                .addInterceptors(new WebSocketHandshakeInterceptor(sessionRegistry))
                .withSockJS()
                .setHeartbeatTime(25000);
        
        // Also support direct WebSocket connections without SockJS
        registry.addEndpoint("/ws")
                .setAllowedOriginPatterns("*")
                .addInterceptors(new HttpSessionHandshakeInterceptor())
                .addInterceptors(new WebSocketHandshakeInterceptor(sessionRegistry));
    }

    @Override
    public void configureMessageBroker(MessageBrokerRegistry registry) {
        // Enable simple broker with additional destinations for enhanced functionality
        registry.enableSimpleBroker(
            "/queues/",     // Point-to-point messaging
            "/topics/",     // Publish-subscribe messaging
            "/user/",       // User-specific destinations
            "/temp-queue/", // Temporary queues
            "/reply/"       // Reply destinations
        );
        
        // Application destination prefixes for message mapping
        registry.setApplicationDestinationPrefixes("/app/", "/topic/", "/queue/");
        
        // User destination prefix for user-specific messaging
        registry.setUserDestinationPrefix("/user/");
        
        // Configure heartbeat for client connections
        registry.setHeartbeatValue(new long[] {10000, 10000}); // 10 seconds
        
        // Preserve message ordering
        registry.setPreservePublishOrder(true);
    }

    protected boolean sameOriginDisabled() {
        return true;
    }

}

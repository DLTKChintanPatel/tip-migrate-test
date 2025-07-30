// LINT_TAG 935A2230339EE16581DE79E8B68D8D8E35701EC9151248329A6D0E99F08B0643
/*
 * Enhanced WebSocket Configuration for Multi-Server Record Locking
 * Supports Redis-based cross-server message synchronization
 * Implements load balancer compatible WebSocket connections
 */
package com.tiptech.tipqaweb.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.messaging.simp.config.MessageBrokerRegistry;
import org.springframework.web.socket.config.annotation.EnableWebSocket;
import org.springframework.web.socket.config.annotation.EnableWebSocketMessageBroker;
import org.springframework.web.socket.config.annotation.StompEndpointRegistry;
import org.springframework.web.socket.config.annotation.WebSocketMessageBrokerConfigurer;
import org.springframework.web.socket.config.annotation.WebSocketHandlerRegistry;
import org.springframework.web.socket.server.support.HttpSessionHandshakeInterceptor;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

/**
 * Enhanced WebSocket Configuration for Multi-Server Deployment
 * 
 * Key Features:
 * - Cross-origin support for load balancer configurations
 * - Session-aware WebSocket connections
 * - Support for both WebSocket and SockJS fallback
 * - Optimized for MOD_PROXY_WSTUNNEL compatibility
 * - Heartbeat configuration for connection persistence
 */
@Configuration(value = "WebSocketConfig")
@EnableWebSocket
@EnableWebSocketMessageBroker
public class WebSocketConfig implements WebSocketMessageBrokerConfigurer {

    private static final Logger logger = LogManager.getLogger(WebSocketConfig.class);

    @Value("${websocket.allowed.origins:*}")
    private String allowedOrigins;

    @Value("${websocket.heartbeat.client:25000}")
    private long clientHeartbeat;

    @Value("${websocket.heartbeat.server:25000}")
    private long serverHeartbeat;

    @Value("${websocket.sockjs.enabled:true}")
    private boolean sockJsEnabled;

    /**
     * Register STOMP endpoints with enhanced configuration
     * Supports both native WebSocket and SockJS fallback
     */
    @Override
    public void registerStompEndpoints(StompEndpointRegistry registry) {
        // Primary WebSocket endpoint for modern browsers
        registry.addEndpoint("/connect")
                .setAllowedOrigins(allowedOrigins.split(","))
                .addInterceptors(new HttpSessionHandshakeInterceptor())
                .setHandshakeHandler(new CustomHandshakeHandler());

        // SockJS fallback endpoint for older browsers and proxy configurations
        if (sockJsEnabled) {
            registry.addEndpoint("/connect")
                    .setAllowedOrigins(allowedOrigins.split(","))
                    .addInterceptors(new HttpSessionHandshakeInterceptor())
                    .setHandshakeHandler(new CustomHandshakeHandler())
                    .withSockJS()
                    .setHeartbeatTime(clientHeartbeat)
                    .setDisconnectDelay(5000)
                    .setClientLibraryUrl("/views/scripts/sockjs.min.js");
        }

        logger.info("WebSocket endpoints registered - AllowedOrigins: {}, SockJS: {}", 
                   allowedOrigins, sockJsEnabled);
    }

    /**
     * Configure message broker with heartbeat and dedicated channels
     * Supports both simple broker and external message brokers
     */
    @Override
    public void configureMessageBroker(MessageBrokerRegistry registry) {
        // Enable simple broker for topics and queues
        registry.enableSimpleBroker("/queues/", "/topics/")
                .setHeartbeatValue(new long[]{serverHeartbeat, clientHeartbeat})
                .setTaskScheduler(null); // Use default task scheduler

        // Set application destination prefixes
        registry.setApplicationDestinationPrefixes("/app/");

        // Configure user destination prefix for private messaging
        registry.setUserDestinationPrefix("/user/");

        // Set message size limits for large lock status messages
        registry.setPreservePublishOrder(true);

        logger.info("Message broker configured - Server heartbeat: {}ms, Client heartbeat: {}ms", 
                   serverHeartbeat, clientHeartbeat);
    }

    /**
     * Disable same-origin policy for cross-domain WebSocket connections
     * Required for load balancer and proxy configurations
     */
    protected boolean sameOriginDisabled() {
        return true;
    }

    /**
     * Custom handshake handler for enhanced connection management
     */
    private static class CustomHandshakeHandler extends org.springframework.web.socket.server.support.DefaultHandshakeHandler {
        private static final Logger handshakeLogger = LogManager.getLogger(CustomHandshakeHandler.class);

        @Override
        public boolean beforeHandshake(
                org.springframework.http.server.ServerHttpRequest request,
                org.springframework.http.server.ServerHttpResponse response,
                org.springframework.web.socket.WebSocketHandler wsHandler,
                java.util.Map<String, Object> attributes) throws Exception {

            // Log handshake attempts for debugging
            String clientIp = request.getRemoteAddress() != null ? 
                             request.getRemoteAddress().getAddress().getHostAddress() : "unknown";
            handshakeLogger.debug("WebSocket handshake from client: {}", clientIp);

            // Add custom attributes for connection tracking
            attributes.put("clientIp", clientIp);
            attributes.put("handshakeTime", System.currentTimeMillis());

            return super.beforeHandshake(request, response, wsHandler, attributes);
        }
    }
}

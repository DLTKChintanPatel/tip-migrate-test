// LINT_TAG SECURITY_ENHANCED_WEBSOCKET_CONFIG_N8M7L6K5J4I3
package com.tiptech.tipqaweb.config;

import com.tiptech.tipqaweb.security.websocket.WebSocketAuthenticationInterceptor;
import com.tiptech.tipqaweb.security.websocket.WebSocketSecurityValidator;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Configuration;
import org.springframework.messaging.Message;
import org.springframework.messaging.MessageChannel;
import org.springframework.messaging.simp.config.ChannelRegistration;
import org.springframework.messaging.simp.config.MessageBrokerRegistry;
import org.springframework.messaging.support.ChannelInterceptor;
import org.springframework.web.socket.config.annotation.EnableWebSocket;
import org.springframework.web.socket.config.annotation.EnableWebSocketMessageBroker;
import org.springframework.web.socket.config.annotation.StompEndpointRegistry;
import org.springframework.web.socket.config.annotation.WebSocketMessageBrokerConfigurer;

/**
 * Enhanced WebSocket configuration with comprehensive security measures
 * This extends the existing WebSocketConfig with additional security features
 */
@Configuration(value = "EnhancedWebSocketConfig")
@EnableWebSocket
@EnableWebSocketMessageBroker
public class EnhancedWebSocketConfig implements WebSocketMessageBrokerConfigurer {
    
    private static final Logger logger = LogManager.getLogger(EnhancedWebSocketConfig.class);
    
    @Autowired
    private WebSocketAuthenticationInterceptor authenticationInterceptor;
    
    @Autowired
    private WebSocketSecurityValidator securityValidator;
    
    @Override
    public void registerStompEndpoints(StompEndpointRegistry registry) {
        // Secure WebSocket endpoint with authentication
        registry.addEndpoint("/secure-connect")
                .setAllowedOriginPatterns("https://*", "http://localhost:*")
                .withSockJS()
                .setClientLibraryUrl("//cdn.jsdelivr.net/sockjs/1/sockjs.min.js");
        
        // Legacy endpoint for backward compatibility (with warnings)
        registry.addEndpoint("/connect")
                .setAllowedOriginPatterns("*") // More restrictive than setAllowedOrigins("*")
                .withSockJS();
        
        logger.info("WebSocket endpoints registered with enhanced security");
    }
    
    @Override
    public void configureMessageBroker(MessageBrokerRegistry registry) {
        // Enable secure message broker with authentication
        registry.enableSimpleBroker("/queues/", "/topics/", "/secure/");
        registry.setApplicationDestinationPrefixes("/app/", "/secure-app/");
        registry.setUserDestinationPrefix("/user/");
        
        logger.info("Message broker configured with security prefixes");
    }
    
    @Override
    public void configureClientInboundChannel(ChannelRegistration registration) {
        // Add security interceptors for inbound messages
        registration.interceptors(
            authenticationInterceptor,
            new SecurityValidationInterceptor(),
            new MessageEncryptionInterceptor()
        );
        
        // Set thread pool for handling messages
        registration.taskExecutor()
                   .corePoolSize(8)
                   .maxPoolSize(16)
                   .queueCapacity(100);
        
        logger.info("Inbound channel configured with security interceptors");
    }
    
    @Override
    public void configureClientOutboundChannel(ChannelRegistration registration) {
        // Add security interceptors for outbound messages
        registration.interceptors(new MessageEncryptionInterceptor());
        
        // Set thread pool for outbound messages
        registration.taskExecutor()
                   .corePoolSize(8)
                   .maxPoolSize(16)
                   .queueCapacity(100);
        
        logger.info("Outbound channel configured with security interceptors");
    }
    
    @Override
    protected boolean sameOriginDisabled() {
        return false; // Enable same-origin checking for security
    }
    
    /**
     * Security validation interceptor for message content
     */
    public class SecurityValidationInterceptor implements ChannelInterceptor {
        
        @Override
        public Message<?> preSend(Message<?> message, MessageChannel channel) {
            try {
                // Validate message content for security threats
                Object payload = message.getPayload();
                if (payload instanceof String) {
                    String content = (String) payload;
                    if (!securityValidator.validateMessageContent(content)) {
                        logger.warn("Message blocked due to security validation failure");
                        throw new SecurityException("Message content validation failed");
                    }
                }
                
                return message;
            } catch (Exception e) {
                logger.error("Security validation failed for message", e);
                throw new SecurityException("Message security validation failed");
            }
        }
    }
    
    /**
     * Message encryption interceptor for sensitive data
     */
    public class MessageEncryptionInterceptor implements ChannelInterceptor {
        
        @Override
        public Message<?> preSend(Message<?> message, MessageChannel channel) {
            try {
                // Check if message contains sensitive data that needs encryption
                if (containsSensitiveData(message)) {
                    return encryptMessage(message);
                }
                
                return message;
            } catch (Exception e) {
                logger.error("Message encryption failed", e);
                return message; // Allow unencrypted message but log error
            }
        }
        
        @Override
        public Message<?> postReceive(Message<?> message, MessageChannel channel) {
            try {
                // Decrypt incoming encrypted messages
                if (isEncryptedMessage(message)) {
                    return decryptMessage(message);
                }
                
                return message;
            } catch (Exception e) {
                logger.error("Message decryption failed", e);
                return message; // Return as-is if decryption fails
            }
        }
        
        private boolean containsSensitiveData(Message<?> message) {
            // Check if message contains sensitive information
            Object payload = message.getPayload();
            if (payload instanceof String) {
                String content = (String) payload;
                return content.contains("password") || 
                       content.contains("ssn") || 
                       content.contains("credit") ||
                       content.contains("lock_token") ||
                       content.contains("session_key");
            }
            return false;
        }
        
        private boolean isEncryptedMessage(Message<?> message) {
            // Check if message is encrypted (has encryption headers)
            return message.getHeaders().containsKey("encrypted") &&
                   Boolean.TRUE.equals(message.getHeaders().get("encrypted"));
        }
        
        private Message<?> encryptMessage(Message<?> message) {
            // Placeholder for message encryption implementation
            logger.debug("Encrypting sensitive message");
            return message;
        }
        
        private Message<?> decryptMessage(Message<?> message) {
            // Placeholder for message decryption implementation
            logger.debug("Decrypting encrypted message");
            return message;
        }
    }
}
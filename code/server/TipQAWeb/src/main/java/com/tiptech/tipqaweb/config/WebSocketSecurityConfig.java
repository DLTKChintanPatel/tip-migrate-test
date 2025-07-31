// LINT_TAG A9F6C3E0B7D4A1E8F5C2B9D6A3E0F7C4A1E8D5B2F9C6A3E0D7B4A1E8F5C2B9D6
/*
 * WebSocket Security Configuration
 * Handles authentication and authorization for WebSocket connections
 */
package com.tiptech.tipqaweb.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.messaging.Message;
import org.springframework.messaging.MessageChannel;
import org.springframework.messaging.simp.config.ChannelRegistration;
import org.springframework.messaging.simp.stomp.StompCommand;
import org.springframework.messaging.simp.stomp.StompHeaderAccessor;
import org.springframework.messaging.support.ChannelInterceptor;
import org.springframework.messaging.support.MessageHeaderAccessor;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.socket.config.annotation.EnableWebSocketMessageBroker;
import org.springframework.web.socket.config.annotation.WebSocketMessageBrokerConfigurer;

import java.security.Principal;
import java.util.Collections;
import java.util.Map;

@Configuration
@EnableWebSocketMessageBroker
public class WebSocketSecurityConfig implements WebSocketMessageBrokerConfigurer {

    @Override
    public void configureClientInboundChannel(ChannelRegistration registration) {
        registration.interceptors(new ChannelInterceptor() {
            @Override
            public Message<?> preSend(Message<?> message, MessageChannel channel) {
                StompHeaderAccessor accessor = MessageHeaderAccessor.getAccessor(message, StompHeaderAccessor.class);
                
                if (accessor != null && StompCommand.CONNECT.equals(accessor.getCommand())) {
                    authenticateUser(accessor);
                }
                
                if (accessor != null && accessor.getCommand() != null) {
                    validateAccess(accessor);
                }
                
                return message;
            }
        });
    }

    private void authenticateUser(StompHeaderAccessor accessor) {
        Map<String, Object> sessionAttributes = accessor.getSessionAttributes();
        
        if (sessionAttributes != null) {
            String userId = (String) sessionAttributes.get("USER_ID");
            
            if (userId != null && !userId.trim().isEmpty()) {
                Authentication auth = new UsernamePasswordAuthenticationToken(
                    userId, 
                    null, 
                    Collections.singletonList(new SimpleGrantedAuthority("ROLE_USER"))
                );
                
                accessor.setUser(auth);
                SecurityContextHolder.getContext().setAuthentication(auth);
            }
        }
    }

    private void validateAccess(StompHeaderAccessor accessor) {
        Principal user = accessor.getUser();
        String destination = accessor.getDestination();
        
        if (user == null && !isPublicDestination(destination)) {
            throw new IllegalArgumentException("Authentication required for destination: " + destination);
        }
        
        if (destination != null && destination.startsWith("/app/lock.") && user == null) {
            throw new IllegalArgumentException("Authentication required for lock operations");
        }
    }

    private boolean isPublicDestination(String destination) {
        if (destination == null) {
            return true;
        }
        
        return destination.equals("/app/heartbeat") || 
               destination.startsWith("/queue/heartbeat") ||
               destination.startsWith("/topics/lock.response");
    }
}
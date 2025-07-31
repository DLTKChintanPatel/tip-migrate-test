// LINT_TAG SECURITY_WEBSOCKET_AUTH_INTERCEPTOR_A9B8C7D6E5F4
package com.tiptech.tipqaweb.security.websocket;

import com.tiptech.tipqaweb.security.JwtUtil;
import com.tiptech.tipqaweb.security.model.JwtUser;
import com.tiptech.tipqaweb.security.audit.SecurityAuditLogger;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.Message;
import org.springframework.messaging.MessageChannel;
import org.springframework.messaging.simp.stomp.StompCommand;
import org.springframework.messaging.simp.stomp.StompHeaderAccessor;
import org.springframework.messaging.support.ChannelInterceptor;
import org.springframework.messaging.support.MessageHeaderAccessor;
import org.springframework.stereotype.Component;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;

import java.security.Principal;
import java.util.List;

/**
 * WebSocket authentication interceptor that validates JWT tokens for all WebSocket connections
 * and provides comprehensive security for real-time communications.
 */
@Component
public class WebSocketAuthenticationInterceptor implements ChannelInterceptor {
    
    private static final Logger logger = LogManager.getLogger(WebSocketAuthenticationInterceptor.class);
    
    @Autowired
    private JwtUtil jwtUtil;
    
    @Autowired
    private SecurityAuditLogger auditLogger;
    
    @Autowired
    private WebSocketSecurityValidator securityValidator;
    
    @Override
    public Message<?> preSend(Message<?> message, MessageChannel channel) {
        StompHeaderAccessor accessor = MessageHeaderAccessor.getAccessor(message, StompHeaderAccessor.class);
        
        if (StompCommand.CONNECT.equals(accessor.getCommand())) {
            return handleConnect(message, accessor);
        } else if (StompCommand.SUBSCRIBE.equals(accessor.getCommand()) || 
                   StompCommand.SEND.equals(accessor.getCommand())) {
            return handleAuthorizedAction(message, accessor);
        }
        
        return message;
    }
    
    private Message<?> handleConnect(Message<?> message, StompHeaderAccessor accessor) {
        try {
            // Extract JWT token from WebSocket headers
            List<String> authorization = accessor.getNativeHeader("Authorization");
            if (authorization == null || authorization.isEmpty()) {
                logger.warn("WebSocket connection attempt without authorization header from IP: {}", 
                           getClientIpAddress(accessor));
                auditLogger.logWebSocketAuthenticationFailure("Missing authorization header", 
                                                             getClientIpAddress(accessor));
                throw new SecurityException("Authorization required for WebSocket connection");
            }
            
            String token = authorization.get(0);
            if (token.startsWith("Bearer ")) {
                token = token.substring(7);
            }
            
            // Validate JWT token
            JwtUser user = jwtUtil.parseToken(token);
            if (user == null) {
                logger.warn("Invalid JWT token in WebSocket connection from IP: {}", 
                           getClientIpAddress(accessor));
                auditLogger.logWebSocketAuthenticationFailure("Invalid JWT token", 
                                                             getClientIpAddress(accessor));
                throw new SecurityException("Invalid authentication token");
            }
            
            // Additional security validations
            if (!securityValidator.validateUserAccess(user)) {
                logger.warn("User access validation failed for WebSocket connection: {}", user.getUsername());
                auditLogger.logWebSocketAuthenticationFailure("User access validation failed", 
                                                             getClientIpAddress(accessor), user.getUsername());
                throw new SecurityException("User access denied");
            }
            
            // Set authenticated user in WebSocket session
            Authentication authentication = new UsernamePasswordAuthenticationToken(
                user, null, user.getAuthorities());
            accessor.setUser(authentication);
            SecurityContextHolder.getContext().setAuthentication(authentication);
            
            logger.info("WebSocket connection authenticated for user: {} from IP: {}", 
                       user.getUsername(), getClientIpAddress(accessor));
            auditLogger.logWebSocketAuthenticationSuccess(user.getUsername(), getClientIpAddress(accessor));
            
        } catch (Exception e) {
            logger.error("WebSocket authentication failed: {}", e.getMessage(), e);
            auditLogger.logWebSocketAuthenticationFailure(e.getMessage(), getClientIpAddress(accessor));
            throw new SecurityException("Authentication failed: " + e.getMessage());
        }
        
        return message;
    }
    
    private Message<?> handleAuthorizedAction(Message<?> message, StompHeaderAccessor accessor) {
        Principal user = accessor.getUser();
        if (user == null) {
            logger.warn("Unauthorized WebSocket action attempt from IP: {}", getClientIpAddress(accessor));
            auditLogger.logWebSocketUnauthorizedAccess("No authenticated user", getClientIpAddress(accessor));
            throw new SecurityException("User not authenticated");
        }
        
        String destination = accessor.getDestination();
        if (!securityValidator.validateDestinationAccess(user, destination)) {
            logger.warn("Unauthorized access to destination {} by user: {}", destination, user.getName());
            auditLogger.logWebSocketUnauthorizedAccess("Unauthorized destination access: " + destination, 
                                                       getClientIpAddress(accessor), user.getName());
            throw new SecurityException("Access denied to destination: " + destination);
        }
        
        // Log authorized access
        auditLogger.logWebSocketAuthorizedAccess(user.getName(), destination, getClientIpAddress(accessor));
        
        return message;
    }
    
    private String getClientIpAddress(StompHeaderAccessor accessor) {
        // Extract client IP from WebSocket session attributes
        Object sessionAttributes = accessor.getSessionAttributes();
        if (sessionAttributes != null) {
            // Implementation would depend on how IP is stored in session
            return "UNKNOWN_IP"; // Placeholder - would need actual implementation
        }
        return "UNKNOWN_IP";
    }
}
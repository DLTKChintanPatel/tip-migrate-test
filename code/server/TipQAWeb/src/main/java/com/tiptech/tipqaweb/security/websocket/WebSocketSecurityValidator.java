// LINT_TAG SECURITY_WEBSOCKET_VALIDATOR_B8A7C6D5E4F3
package com.tiptech.tipqaweb.security.websocket;

import com.tiptech.tipqaweb.security.model.JwtUser;
import com.tiptech.tipqaweb.security.rbac.RoleBasedAccessController;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import java.security.Principal;
import java.util.Arrays;
import java.util.List;
import java.util.regex.Pattern;

/**
 * WebSocket security validator that provides comprehensive access control
 * for WebSocket destinations and user permissions.
 */
@Component
public class WebSocketSecurityValidator {
    
    private static final Logger logger = LogManager.getLogger(WebSocketSecurityValidator.class);
    
    @Autowired
    private RoleBasedAccessController rbacController;
    
    // Secure destinations that require special authorization
    private static final List<String> SECURE_DESTINATIONS = Arrays.asList(
        "/queues/record-lock",
        "/topics/record-lock",
        "/queues/admin",
        "/topics/admin",
        "/queues/system",
        "/topics/system"
    );
    
    // Pattern for record lock destinations
    private static final Pattern RECORD_LOCK_PATTERN = Pattern.compile("^/(?:queues|topics)/record-lock-.*");
    
    /**
     * Validates if a user has access to the system for WebSocket connections
     */
    public boolean validateUserAccess(JwtUser user) {
        try {
            if (user == null || user.getUsername() == null) {
                logger.warn("User validation failed: null user or username");
                return false;
            }
            
            // Check if user account is active
            if (!user.isAccountNonExpired() || !user.isEnabled()) {
                logger.warn("User validation failed: account expired or disabled for user {}", user.getUsername());
                return false;
            }
            
            // Additional business logic validations
            if (!rbacController.hasWebSocketAccess(user)) {
                logger.warn("User validation failed: no WebSocket access for user {}", user.getUsername());
                return false;
            }
            
            return true;
            
        } catch (Exception e) {
            logger.error("Error validating user access for WebSocket: {}", e.getMessage(), e);
            return false;
        }
    }
    
    /**
     * Validates if a user has access to a specific WebSocket destination
     */
    public boolean validateDestinationAccess(Principal user, String destination) {
        try {
            if (user == null || destination == null) {
                logger.warn("Destination validation failed: null user or destination");
                return false;
            }
            
            String username = user.getName();
            
            // Check for record lock destinations
            if (RECORD_LOCK_PATTERN.matcher(destination).matches()) {
                return validateRecordLockAccess(username, destination);
            }
            
            // Check secure destinations
            if (isSecureDestination(destination)) {
                return validateSecureDestinationAccess(username, destination);
            }
            
            // For non-secure destinations, check basic access rights
            return rbacController.hasDestinationAccess(username, destination);
            
        } catch (Exception e) {
            logger.error("Error validating destination access: {}", e.getMessage(), e);
            return false;
        }
    }
    
    /**
     * Validates access to record lock specific destinations
     */
    private boolean validateRecordLockAccess(String username, String destination) {
        // Extract module and record information from destination
        String[] parts = destination.split("-");
        if (parts.length < 3) {
            logger.warn("Invalid record lock destination format: {}", destination);
            return false;
        }
        
        String moduleCode = parts[2]; // Assuming format: /queues/record-lock-MODULE-RECORD
        
        // Check if user has access to this specific module
        if (!rbacController.hasModuleAccess(username, moduleCode)) {
            logger.warn("User {} denied access to module {} via WebSocket", username, moduleCode);
            return false;
        }
        
        // Additional record-specific validations could be added here
        return true;
    }
    
    /**
     * Validates access to secure destinations requiring special permissions
     */
    private boolean validateSecureDestinationAccess(String username, String destination) {
        if (destination.contains("/admin")) {
            return rbacController.hasAdminAccess(username);
        }
        
        if (destination.contains("/system")) {
            return rbacController.hasSystemAccess(username);
        }
        
        // Default secure destination check
        return rbacController.hasSecureDestinationAccess(username, destination);
    }
    
    /**
     * Checks if a destination is considered secure
     */
    private boolean isSecureDestination(String destination) {
        return SECURE_DESTINATIONS.stream().anyMatch(destination::startsWith);
    }
    
    /**
     * Validates message content for potential security threats
     */
    public boolean validateMessageContent(String content) {
        if (content == null) {
            return true; // Allow null content
        }
        
        // Check for potential XSS or injection attempts
        if (containsSecurityThreats(content)) {
            logger.warn("Message content contains potential security threats");
            return false;
        }
        
        // Check message size limits
        if (content.length() > 10240) { // 10KB limit
            logger.warn("Message content exceeds size limit: {} bytes", content.length());
            return false;
        }
        
        return true;
    }
    
    /**
     * Detects potential security threats in message content
     */
    private boolean containsSecurityThreats(String content) {
        // Basic XSS detection patterns
        String[] threats = {
            "<script", "</script>", "javascript:", "vbscript:", "onload=", "onerror=",
            "eval(", "document.cookie", "document.write", "window.location"
        };
        
        String lowerContent = content.toLowerCase();
        for (String threat : threats) {
            if (lowerContent.contains(threat)) {
                return true;
            }
        }
        
        return false;
    }
}
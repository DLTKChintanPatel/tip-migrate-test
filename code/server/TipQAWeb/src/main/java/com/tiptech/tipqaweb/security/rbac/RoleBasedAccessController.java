// LINT_TAG SECURITY_RBAC_CONTROLLER_K1J0I9H8G7F6
package com.tiptech.tipqaweb.security.rbac;

import com.tiptech.tipqaweb.security.audit.SecurityAuditLogger;
import com.tiptech.tipqaweb.security.model.JwtUser;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Component;

import java.time.Duration;
import java.util.*;
import java.util.concurrent.TimeUnit;

/**
 * Role-Based Access Control (RBAC) system for comprehensive security management
 * of lock operations and system resources
 */
@Component
public class RoleBasedAccessController {
    
    private static final Logger logger = LogManager.getLogger(RoleBasedAccessController.class);
    
    @Autowired
    private RedisTemplate<String, Object> redisTemplate;
    
    @Autowired
    private SecurityAuditLogger auditLogger;
    
    private static final String RBAC_CACHE_PREFIX = "rbac_cache:";
    private static final String USER_ROLES_PREFIX = "user_roles:";
    private static final String ROLE_PERMISSIONS_PREFIX = "role_permissions:";
    
    // System roles and their hierarchical order (higher number = more permissions)
    private static final Map<String, Integer> ROLE_HIERARCHY = Map.of(
        "GUEST", 0,
        "USER", 10,
        "OPERATOR", 20,
        "SUPERVISOR", 30,
        "MANAGER", 40,
        "ADMIN", 50,
        "SYSTEM_ADMIN", 60
    );
    
    // Permission definitions
    public enum Permission {
        // Lock permissions
        LOCK_ACQUIRE("lock.acquire"),
        LOCK_RELEASE("lock.release"),
        LOCK_EXTEND("lock.extend"),
        LOCK_OVERRIDE("lock.override"),
        LOCK_VIEW_ALL("lock.view.all"),
        
        // Module permissions
        MODULE_NONCONFORMANCE("module.nonconformance"),
        MODULE_AUDIT("module.audit"),
        MODULE_CORRECTIVE_ACTION("module.corrective_action"),
        MODULE_DOCUMENT_MANAGEMENT("module.document_management"),
        MODULE_TRAINING("module.training"),
        MODULE_SUPPLIER("module.supplier"),
        MODULE_RISK_MANAGEMENT("module.risk_management"),
        
        // WebSocket permissions
        WEBSOCKET_CONNECT("websocket.connect"),
        WEBSOCKET_SUBSCRIBE("websocket.subscribe"),
        WEBSOCKET_SEND("websocket.send"),
        
        // Administrative permissions
        ADMIN_USER_MANAGEMENT("admin.user_management"),
        ADMIN_SYSTEM_CONFIG("admin.system_config"),
        ADMIN_SECURITY_MONITOR("admin.security_monitor"),
        ADMIN_AUDIT_VIEW("admin.audit_view"),
        
        // System permissions
        SYSTEM_MAINTENANCE("system.maintenance"),
        SYSTEM_BACKUP("system.backup"),
        SYSTEM_INTEGRATION("system.integration");
        
        private final String permission;
        
        Permission(String permission) {
            this.permission = permission;
        }
        
        public String getPermission() {
            return permission;
        }
    }
    
    /**
     * Checks if a user has a specific permission
     */
    public boolean hasPermission(String username, Permission permission) {
        return hasPermission(username, permission.getPermission());
    }
    
    /**
     * Checks if a user has a specific permission by string
     */
    public boolean hasPermission(String username, String permission) {
        try {
            // Check cache first
            String cacheKey = RBAC_CACHE_PREFIX + username + ":" + permission;
            String cachedResult = (String) redisTemplate.opsForValue().get(cacheKey);
            
            if (cachedResult != null) {
                boolean hasPermission = "true".equals(cachedResult);
                auditLogger.logRbacEvent(username, permission, "check", hasPermission, "cached_result");
                return hasPermission;
            }
            
            // Get user roles
            Set<String> userRoles = getUserRoles(username);
            if (userRoles.isEmpty()) {
                auditLogger.logRbacEvent(username, permission, "check", false, "no_roles_assigned");
                cacheResult(cacheKey, false);
                return false;
            }
            
            // Check if any role has the permission
            boolean hasPermission = userRoles.stream()
                .anyMatch(role -> roleHasPermission(role, permission));
            
            // Cache the result
            cacheResult(cacheKey, hasPermission);
            
            auditLogger.logRbacEvent(username, permission, "check", hasPermission, 
                                   hasPermission ? "permission_granted" : "permission_denied");
            
            return hasPermission;
            
        } catch (Exception e) {
            logger.error("Error checking permission {} for user {}", permission, username, e);
            auditLogger.logRbacEvent(username, permission, "check", false, "error: " + e.getMessage());
            return false;
        }
    }
    
    /**
     * Checks if a user has access to WebSocket functionality
     */
    public boolean hasWebSocketAccess(JwtUser user) {
        return hasPermission(user.getUsername(), Permission.WEBSOCKET_CONNECT);
    }
    
    /**
     * Checks if a user has access to a specific WebSocket destination
     */
    public boolean hasDestinationAccess(String username, String destination) {
        try {
            // Basic WebSocket permission required for any destination
            if (!hasPermission(username, Permission.WEBSOCKET_SUBSCRIBE)) {
                return false;
            }
            
            // Check destination-specific permissions
            if (destination.contains("/admin")) {
                return hasAdminAccess(username);
            }
            
            if (destination.contains("/system")) {
                return hasSystemAccess(username);
            }
            
            if (destination.contains("/record-lock")) {
                return hasPermission(username, Permission.LOCK_VIEW_ALL);
            }
            
            // Check module-specific destinations
            if (destination.contains("/nonconformance")) {
                return hasPermission(username, Permission.MODULE_NONCONFORMANCE);
            }
            
            if (destination.contains("/audit")) {
                return hasPermission(username, Permission.MODULE_AUDIT);
            }
            
            // Default allow for general destinations
            return true;
            
        } catch (Exception e) {
            logger.error("Error checking destination access for user {} destination {}", username, destination, e);
            return false;
        }
    }
    
    /**
     * Checks if a user has access to a specific module
     */
    public boolean hasModuleAccess(String username, String moduleCode) {
        try {
            switch (moduleCode.toUpperCase()) {
                case "NC":
                case "NONCONFORMANCE":
                    return hasPermission(username, Permission.MODULE_NONCONFORMANCE);
                case "CA":
                case "CORRECTIVE_ACTION":
                    return hasPermission(username, Permission.MODULE_CORRECTIVE_ACTION);
                case "AU":
                case "AUDIT":
                    return hasPermission(username, Permission.MODULE_AUDIT);
                case "DM":
                case "DOCUMENT_MANAGEMENT":
                    return hasPermission(username, Permission.MODULE_DOCUMENT_MANAGEMENT);
                case "TM":
                case "TRAINING":
                    return hasPermission(username, Permission.MODULE_TRAINING);
                case "SM":
                case "SUPPLIER_MANAGEMENT":
                    return hasPermission(username, Permission.MODULE_SUPPLIER);
                case "RM":
                case "RISK_MANAGEMENT":
                    return hasPermission(username, Permission.MODULE_RISK_MANAGEMENT);
                default:
                    // For unknown modules, check if user has general access
                    return hasPermission(username, "module." + moduleCode.toLowerCase());
            }
        } catch (Exception e) {
            logger.error("Error checking module access for user {} module {}", username, moduleCode, e);
            return false;
        }
    }
    
    /**
     * Checks if a user has administrative access
     */
    public boolean hasAdminAccess(String username) {
        Set<String> userRoles = getUserRoles(username);
        return userRoles.stream()
            .anyMatch(role -> ROLE_HIERARCHY.getOrDefault(role, 0) >= ROLE_HIERARCHY.get("ADMIN"));
    }
    
    /**
     * Checks if a user has system-level access
     */
    public boolean hasSystemAccess(String username) {
        Set<String> userRoles = getUserRoles(username);
        return userRoles.stream()
            .anyMatch(role -> ROLE_HIERARCHY.getOrDefault(role, 0) >= ROLE_HIERARCHY.get("SYSTEM_ADMIN"));
    }
    
    /**
     * Checks if a user has access to secure destinations
     */
    public boolean hasSecureDestinationAccess(String username, String destination) {
        // Secure destinations require at least SUPERVISOR role
        Set<String> userRoles = getUserRoles(username);
        return userRoles.stream()
            .anyMatch(role -> ROLE_HIERARCHY.getOrDefault(role, 0) >= ROLE_HIERARCHY.get("SUPERVISOR"));
    }
    
    /**
     * Checks if a user can override locks (emergency access)
     */
    public boolean canOverrideLocks(String username) {
        return hasPermission(username, Permission.LOCK_OVERRIDE);
    }
    
    /**
     * Gets all roles assigned to a user
     */
    public Set<String> getUserRoles(String username) {
        try {
            String key = USER_ROLES_PREFIX + username;
            Set<Object> roles = redisTemplate.opsForSet().members(key);
            
            if (roles == null || roles.isEmpty()) {
                // Fallback to default role assignment logic
                return getDefaultUserRoles(username);
            }
            
            Set<String> roleStrings = new HashSet<>();
            for (Object role : roles) {
                if (role instanceof String) {
                    roleStrings.add((String) role);
                }
            }
            
            return roleStrings;
            
        } catch (Exception e) {
            logger.error("Error getting user roles for user {}", username, e);
            return Set.of("USER"); // Default fallback role
        }
    }
    
    /**
     * Assigns a role to a user
     */
    public boolean assignRole(String username, String role, String assignedBy) {
        try {
            // Validate role exists
            if (!ROLE_HIERARCHY.containsKey(role)) {
                logger.warn("Attempt to assign invalid role {} to user {}", role, username);
                return false;
            }
            
            String key = USER_ROLES_PREFIX + username;
            redisTemplate.opsForSet().add(key, role);
            redisTemplate.expire(key, Duration.ofDays(30).getSeconds(), TimeUnit.SECONDS);
            
            // Clear permission cache for user
            clearUserPermissionCache(username);
            
            logger.info("Role {} assigned to user {} by {}", role, username, assignedBy);
            auditLogger.logRbacEvent(username, "role_assignment", "assign", true, 
                                   "Role " + role + " assigned by " + assignedBy);
            
            return true;
            
        } catch (Exception e) {
            logger.error("Error assigning role {} to user {}", role, username, e);
            auditLogger.logRbacEvent(username, "role_assignment", "assign", false, 
                                   "Error: " + e.getMessage());
            return false;
        }
    }
    
    /**
     * Removes a role from a user
     */
    public boolean removeRole(String username, String role, String removedBy) {
        try {
            String key = USER_ROLES_PREFIX + username;
            Long removed = redisTemplate.opsForSet().remove(key, role);
            
            if (removed != null && removed > 0) {
                // Clear permission cache for user
                clearUserPermissionCache(username);
                
                logger.info("Role {} removed from user {} by {}", role, username, removedBy);
                auditLogger.logRbacEvent(username, "role_removal", "remove", true, 
                                       "Role " + role + " removed by " + removedBy);
                return true;
            }
            
            return false;
            
        } catch (Exception e) {
            logger.error("Error removing role {} from user {}", role, username, e);
            auditLogger.logRbacEvent(username, "role_removal", "remove", false, 
                                   "Error: " + e.getMessage());
            return false;
        }
    }
    
    /**
     * Checks if a role has a specific permission
     */
    private boolean roleHasPermission(String role, String permission) {
        try {
            // Check explicit role permissions
            String key = ROLE_PERMISSIONS_PREFIX + role;
            Boolean hasPermission = redisTemplate.opsForSet().isMember(key, permission);
            
            if (Boolean.TRUE.equals(hasPermission)) {
                return true;
            }
            
            // Check default role permissions based on hierarchy
            return hasDefaultPermission(role, permission);
            
        } catch (Exception e) {
            logger.error("Error checking role permission {} for role {}", permission, role, e);
            return false;
        }
    }
    
    /**
     * Checks default permissions based on role hierarchy
     */
    private boolean hasDefaultPermission(String role, String permission) {
        int roleLevel = ROLE_HIERARCHY.getOrDefault(role, 0);
        
        // Define permission requirements
        Map<String, Integer> permissionRequirements = Map.of(
            "lock.acquire", 10,         // USER level
            "lock.release", 10,         // USER level
            "lock.extend", 20,          // OPERATOR level
            "lock.override", 40,        // MANAGER level
            "lock.view.all", 30,        // SUPERVISOR level
            "websocket.connect", 10,    // USER level
            "websocket.subscribe", 10,  // USER level
            "websocket.send", 10,       // USER level
            "admin.user_management", 50, // ADMIN level
            "admin.system_config", 50,   // ADMIN level
            "system.maintenance", 60     // SYSTEM_ADMIN level
        );
        
        // Check module permissions (most require USER level)
        if (permission.startsWith("module.")) {
            return roleLevel >= 10; // USER level required for modules
        }
        
        Integer requiredLevel = permissionRequirements.get(permission);
        return requiredLevel != null && roleLevel >= requiredLevel;
    }
    
    /**
     * Gets default roles for a user (fallback mechanism)
     */
    private Set<String> getDefaultUserRoles(String username) {
        // In a real implementation, this would query the database
        // For now, return default USER role
        return Set.of("USER");
    }
    
    /**
     * Caches permission check result
     */
    private void cacheResult(String cacheKey, boolean result) {
        try {
            redisTemplate.opsForValue().set(cacheKey, result ? "true" : "false", 
                                          Duration.ofMinutes(15).getSeconds(), TimeUnit.SECONDS);
        } catch (Exception e) {
            logger.error("Error caching RBAC result", e);
        }
    }
    
    /**
     * Clears permission cache for a user
     */
    private void clearUserPermissionCache(String username) {
        try {
            String pattern = RBAC_CACHE_PREFIX + username + ":*";
            Set<String> keys = redisTemplate.keys(pattern);
            if (keys != null && !keys.isEmpty()) {
                redisTemplate.delete(keys);
            }
        } catch (Exception e) {
            logger.error("Error clearing user permission cache", e);
        }
    }
    
    /**
     * Gets RBAC statistics for monitoring
     */
    public Map<String, Object> getRbacStatistics() {
        Map<String, Object> stats = new HashMap<>();
        
        try {
            // Count users by role
            Map<String, Long> roleCount = new HashMap<>();
            for (String role : ROLE_HIERARCHY.keySet()) {
                String pattern = USER_ROLES_PREFIX + "*";
                Set<String> userKeys = redisTemplate.keys(pattern);
                long count = 0;
                if (userKeys != null) {
                    for (String userKey : userKeys) {
                        if (Boolean.TRUE.equals(redisTemplate.opsForSet().isMember(userKey, role))) {
                            count++;
                        }
                    }
                }
                roleCount.put(role, count);
            }
            
            stats.put("role_distribution", roleCount);
            stats.put("total_users_with_roles", userKeys != null ? userKeys.size() : 0);
            stats.put("timestamp", java.time.Instant.now().toString());
            
        } catch (Exception e) {
            logger.error("Error getting RBAC statistics", e);
            stats.put("error", "Failed to retrieve statistics");
        }
        
        return stats;
    }
}
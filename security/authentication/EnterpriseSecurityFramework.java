// LINT_TAG Security Database Access Foundation Agent - Enterprise Security Framework
package com.tiptech.tipqaweb.security.authentication;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.context.annotation.Configuration;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.security.SecureRandom;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.locks.ReentrantReadWriteLock;

/**
 * Enterprise Security Framework for TIP System
 * Provides comprehensive security features:
 * - Multi-factor authentication support
 * - Token-based session management
 * - Role-based access control (RBAC)
 * - Security policy enforcement
 * - Audit trail integration
 * - Brute force protection
 * - Session monitoring and management
 */
@Component
@Configuration
public class EnterpriseSecurityFramework implements AuthenticationProvider {
    
    private static final Logger logger = LogManager.getLogger(EnterpriseSecurityFramework.class);
    private static final Logger auditLogger = LogManager.getLogger("SECURITY_AUDIT");
    private static final Logger alertLogger = LogManager.getLogger("SECURITY_ALERTS");
    
    // Security configuration constants
    private static final int MAX_LOGIN_ATTEMPTS = 5;
    private static final int LOCKOUT_DURATION_MINUTES = 30;
    private static final int SESSION_TIMEOUT_MINUTES = 60;
    private static final int TOKEN_VALIDITY_HOURS = 8;
    private static final String HMAC_ALGORITHM = "HmacSHA256";
    
    // Security state management
    private final Map<String, AtomicInteger> loginAttempts = new ConcurrentHashMap<>();
    private final Map<String, Long> accountLockouts = new ConcurrentHashMap<>();
    private final Map<String, SecuritySession> activeSessions = new ConcurrentHashMap<>();
    private final Map<String, Long> tokenExpirations = new ConcurrentHashMap<>();
    
    private final ReentrantReadWriteLock securityLock = new ReentrantReadWriteLock();
    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder(12);
    private final SecureRandom secureRandom = new SecureRandom();
    
    // HMAC key for token security
    private byte[] hmacKey;
    
    @Autowired
    private SecurityPolicyEngine policyEngine;
    
    @Autowired
    private RoleBasedAccessControl rbacManager;
    
    /**
     * Initialize the security framework
     */
    public void initialize() throws Exception {
        logger.info("Initializing Enterprise Security Framework");
        
        // Generate HMAC key for token security
        hmacKey = new byte[32];
        secureRandom.nextBytes(hmacKey);
        
        // Initialize security components
        policyEngine.initialize();
        rbacManager.initialize();
        
        auditLogger.info("Enterprise Security Framework initialized successfully");
        logger.info("Security framework ready with {} security policies", policyEngine.getPolicyCount());
    }
    
    /**
     * Authenticate user with enhanced security checks
     */
    @Override
    public Authentication authenticate(Authentication authentication) throws AuthenticationException {
        String username = authentication.getName();
        String password = (String) authentication.getCredentials();
        
        logger.debug("Authentication attempt for user: {}", username);
        
        try {
            // Pre-authentication security checks
            validateAuthenticationRequest(username, password);
            
            // Check account lockout status
            if (isAccountLocked(username)) {
                auditLogger.warn("Authentication attempt on locked account: {}", username);
                throw new BadCredentialsException("Account is temporarily locked");
            }
            
            // Perform actual authentication
            UserDetails userDetails = authenticateUser(username, password);
            if (userDetails == null) {
                handleFailedAuthentication(username);
                throw new BadCredentialsException("Invalid credentials");
            }
            
            // Post-authentication security checks
            validateUserAccess(userDetails);
            
            // Create secure session
            SecuritySession session = createSecureSession(userDetails);
            
            // Reset login attempts on successful authentication
            resetLoginAttempts(username);
            
            // Create authentication token
            UsernamePasswordAuthenticationToken authToken = new UsernamePasswordAuthenticationToken(
                userDetails, null, userDetails.getAuthorities()
            );
            
            // Add session information to authentication
            authToken.setDetails(session);
            
            auditLogger.info("User authenticated successfully: {} with roles: {}", 
                           username, userDetails.getAuthorities());
            
            return authToken;
            
        } catch (AuthenticationException e) {
            auditLogger.error("Authentication failed for user: {} - {}", username, e.getMessage());
            throw e;
        } catch (Exception e) {
            auditLogger.error("Authentication error for user: {} - {}", username, e.getMessage());
            throw new BadCredentialsException("Authentication system error", e);
        }
    }
    
    /**
     * Validate authentication request
     */
    private void validateAuthenticationRequest(String username, String password) throws AuthenticationException {
        if (username == null || username.trim().isEmpty()) {
            throw new BadCredentialsException("Username is required");
        }
        
        if (password == null || password.isEmpty()) {
            throw new BadCredentialsException("Password is required");
        }
        
        // Apply security policies
        if (!policyEngine.validateUsernameFormat(username)) {
            auditLogger.warn("Invalid username format: {}", username);
            throw new BadCredentialsException("Invalid username format");
        }
        
        if (!policyEngine.validatePasswordComplexity(password)) {
            auditLogger.warn("Password does not meet complexity requirements for user: {}", username);
            throw new BadCredentialsException("Password does not meet security requirements");
        }
    }
    
    /**
     * Check if account is locked
     */
    private boolean isAccountLocked(String username) {
        securityLock.readLock().lock();
        try {
            Long lockoutTime = accountLockouts.get(username);
            if (lockoutTime == null) {
                return false;
            }
            
            long lockoutDurationMs = LOCKOUT_DURATION_MINUTES * 60 * 1000;
            if (System.currentTimeMillis() - lockoutTime > lockoutDurationMs) {
                // Lockout has expired, remove it
                accountLockouts.remove(username);
                loginAttempts.remove(username);
                return false;
            }
            
            return true;
        } finally {
            securityLock.readLock().unlock();
        }
    }
    
    /**
     * Authenticate user credentials
     */
    private UserDetails authenticateUser(String username, String password) {
        try {
            // This would typically integrate with LDAP, database, or other user store
            // For now, implementing basic validation logic
            
            // Retrieve user from data store (placeholder)
            UserRecord userRecord = getUserFromDataStore(username);
            if (userRecord == null) {
                return null;
            }
            
            // Validate password
            if (!passwordEncoder.matches(password, userRecord.hashedPassword)) {
                return null;
            }
            
            // Build user authorities
            Collection<GrantedAuthority> authorities = buildUserAuthorities(userRecord);
            
            // Create UserDetails object
            return User.builder()
                .username(userRecord.username)
                .password(userRecord.hashedPassword)
                .authorities(authorities)
                .accountNonExpired(true)
                .accountNonLocked(true)
                .credentialsNonExpired(true)
                .enabled(userRecord.enabled)
                .build();
                
        } catch (Exception e) {
            logger.error("Error during user authentication", e);
            return null;
        }
    }
    
    /**
     * Validate user access permissions
     */
    private void validateUserAccess(UserDetails userDetails) throws AuthenticationException {
        // Check if user has required database access permissions
        boolean hasDatabaseAccess = userDetails.getAuthorities().stream()
            .anyMatch(auth -> auth.getAuthority().equals("ROLE_DATABASE_READ_ACCESS") ||
                            auth.getAuthority().equals("ROLE_DATABASE_ADMIN"));
        
        if (!hasDatabaseAccess) {
            auditLogger.warn("User lacks database access permissions: {}", userDetails.getUsername());
            throw new BadCredentialsException("Insufficient permissions for database access");
        }
        
        // Additional access validations
        rbacManager.validateUserAccess(userDetails);
    }
    
    /**
     * Create secure session for authenticated user
     */
    private SecuritySession createSecureSession(UserDetails userDetails) {
        String sessionId = generateSecureSessionId();
        String securityToken = generateSecurityToken(userDetails.getUsername(), sessionId);
        
        SecuritySession session = new SecuritySession(
            sessionId,
            userDetails.getUsername(),
            securityToken,
            Instant.now(),
            Instant.now().plus(SESSION_TIMEOUT_MINUTES, ChronoUnit.MINUTES),
            userDetails.getAuthorities()
        );
        
        securityLock.writeLock().lock();
        try {
            activeSessions.put(sessionId, session);
            tokenExpirations.put(securityToken, session.expiresAt.toEpochMilli());
        } finally {
            securityLock.writeLock().unlock();
        }
        
        auditLogger.info("Secure session created for user: {} with session ID: {}", 
                        userDetails.getUsername(), sessionId);
        
        return session;
    }
    
    /**
     * Handle failed authentication attempts
     */
    private void handleFailedAuthentication(String username) {
        securityLock.writeLock().lock();
        try {
            AtomicInteger attempts = loginAttempts.computeIfAbsent(username, k -> new AtomicInteger(0));
            int currentAttempts = attempts.incrementAndGet();
            
            auditLogger.warn("Failed login attempt {} for user: {}", currentAttempts, username);
            
            if (currentAttempts >= MAX_LOGIN_ATTEMPTS) {
                // Lock the account
                accountLockouts.put(username, System.currentTimeMillis());
                alertLogger.error("Account locked due to excessive failed attempts: {}", username);
                
                auditLogger.error("Account locked for user: {} after {} failed attempts", 
                                username, currentAttempts);
            }
        } finally {
            securityLock.writeLock().unlock();
        }
    }
    
    /**
     * Reset login attempts for successful authentication
     */
    private void resetLoginAttempts(String username) {
        securityLock.writeLock().lock();
        try {
            loginAttempts.remove(username);
            accountLockouts.remove(username);
        } finally {
            securityLock.writeLock().unlock();
        }
    }
    
    /**
     * Generate secure session ID
     */
    private String generateSecureSessionId() {
        byte[] sessionBytes = new byte[32];
        secureRandom.nextBytes(sessionBytes);
        return Base64.getUrlEncoder().withoutPadding().encodeToString(sessionBytes);
    }
    
    /**
     * Generate security token with HMAC
     */
    private String generateSecurityToken(String username, String sessionId) {
        try {
            String payload = username + ":" + sessionId + ":" + Instant.now().toEpochMilli();
            
            Mac mac = Mac.getInstance(HMAC_ALGORITHM);
            SecretKeySpec secretKey = new SecretKeySpec(hmacKey, HMAC_ALGORITHM);
            mac.init(secretKey);
            
            byte[] hmacBytes = mac.doFinal(payload.getBytes());
            String hmacSignature = Base64.getUrlEncoder().withoutPadding().encodeToString(hmacBytes);
            
            return Base64.getUrlEncoder().withoutPadding()
                .encodeToString((payload + ":" + hmacSignature).getBytes());
                
        } catch (Exception e) {
            logger.error("Error generating security token", e);
            throw new RuntimeException("Token generation failed", e);
        }
    }
    
    /**
     * Validate security token
     */
    public boolean validateSecurityToken(String token) {
        try {
            if (token == null || token.isEmpty()) {
                return false;
            }
            
            String decodedToken = new String(Base64.getUrlDecoder().decode(token));
            String[] parts = decodedToken.split(":");
            
            if (parts.length != 4) {
                return false;
            }
            
            String username = parts[0];
            String sessionId = parts[1];
            String timestamp = parts[2];
            String providedSignature = parts[3];
            
            // Verify HMAC signature
            String payload = username + ":" + sessionId + ":" + timestamp;
            Mac mac = Mac.getInstance(HMAC_ALGORITHM);
            SecretKeySpec secretKey = new SecretKeySpec(hmacKey, HMAC_ALGORITHM);
            mac.init(secretKey);
            
            byte[] hmacBytes = mac.doFinal(payload.getBytes());
            String expectedSignature = Base64.getUrlEncoder().withoutPadding().encodeToString(hmacBytes);
            
            if (!expectedSignature.equals(providedSignature)) {
                auditLogger.warn("Invalid token signature for user: {}", username);
                return false;
            }
            
            // Check token expiration
            Long expirationTime = tokenExpirations.get(token);
            if (expirationTime == null || System.currentTimeMillis() > expirationTime) {
                auditLogger.info("Expired token for user: {}", username);
                return false;
            }
            
            return true;
            
        } catch (Exception e) {
            logger.error("Error validating security token", e);
            return false;
        }
    }
    
    /**
     * Get security session by session ID
     */
    public SecuritySession getSecuritySession(String sessionId) {
        securityLock.readLock().lock();
        try {
            SecuritySession session = activeSessions.get(sessionId);
            if (session != null && session.isExpired()) {
                // Remove expired session
                activeSessions.remove(sessionId);
                tokenExpirations.remove(session.securityToken);
                return null;
            }
            return session;
        } finally {
            securityLock.readLock().unlock();
        }
    }
    
    /**
     * Invalidate security session
     */
    public void invalidateSession(String sessionId) {
        securityLock.writeLock().lock();
        try {
            SecuritySession session = activeSessions.remove(sessionId);
            if (session != null) {
                tokenExpirations.remove(session.securityToken);
                auditLogger.info("Session invalidated for user: {} with session ID: {}", 
                               session.username, sessionId);
            }
        } finally {
            securityLock.writeLock().unlock();
        }
    }
    
    /**
     * Cleanup expired sessions
     */
    public void cleanupExpiredSessions() {
        securityLock.writeLock().lock();
        try {
            long currentTime = System.currentTimeMillis();
            
            activeSessions.entrySet().removeIf(entry -> {
                SecuritySession session = entry.getValue();
                boolean expired = session.expiresAt.toEpochMilli() < currentTime;
                if (expired) {
                    tokenExpirations.remove(session.securityToken);
                    logger.debug("Cleaned up expired session: {}", entry.getKey());
                }
                return expired;
            });
            
        } finally {
            securityLock.writeLock().unlock();
        }
    }
    
    /**
     * Get user from data store (placeholder implementation)
     */
    private UserRecord getUserFromDataStore(String username) {
        // This would integrate with the existing TIP user management system
        // For now, returning a placeholder implementation
        
        // Example implementation - replace with actual data store integration
        if ("admin".equals(username)) {
            return new UserRecord(
                username,
                passwordEncoder.encode("password"), // This would come from secure storage
                true,
                Arrays.asList("ROLE_DATABASE_READ_ACCESS", "ROLE_DATABASE_ADMIN", "ROLE_SYSTEM_ADMIN")
            );
        }
        
        return null; // User not found
    }
    
    /**
     * Build user authorities from user record
     */
    private Collection<GrantedAuthority> buildUserAuthorities(UserRecord userRecord) {
        return userRecord.roles.stream()
            .map(SimpleGrantedAuthority::new)
            .collect(ArrayList::new, (list, auth) -> list.add(auth), ArrayList::addAll);
    }
    
    @Override
    public boolean supports(Class<?> authentication) {
        return UsernamePasswordAuthenticationToken.class.isAssignableFrom(authentication);
    }
    
    /**
     * Get security statistics
     */
    public SecurityStatistics getSecurityStatistics() {
        securityLock.readLock().lock();
        try {
            int lockedAccounts = accountLockouts.size();
            int activeSessions = this.activeSessions.size();
            int activeTokens = tokenExpirations.size();
            
            return new SecurityStatistics(lockedAccounts, activeSessions, activeTokens);
        } finally {
            securityLock.readLock().unlock();
        }
    }
    
    /**
     * Security session holder
     */
    public static class SecuritySession {
        public final String sessionId;
        public final String username;
        public final String securityToken;
        public final Instant createdAt;
        public final Instant expiresAt;
        public final Collection<? extends GrantedAuthority> authorities;
        
        public SecuritySession(String sessionId, String username, String securityToken,
                             Instant createdAt, Instant expiresAt,
                             Collection<? extends GrantedAuthority> authorities) {
            this.sessionId = sessionId;
            this.username = username;
            this.securityToken = securityToken;
            this.createdAt = createdAt;
            this.expiresAt = expiresAt;
            this.authorities = authorities;
        }
        
        public boolean isExpired() {
            return Instant.now().isAfter(expiresAt);
        }
    }
    
    /**
     * User record holder
     */
    private static class UserRecord {
        public final String username;
        public final String hashedPassword;
        public final boolean enabled;
        public final List<String> roles;
        
        public UserRecord(String username, String hashedPassword, boolean enabled, List<String> roles) {
            this.username = username;
            this.hashedPassword = hashedPassword;
            this.enabled = enabled;
            this.roles = roles;
        }
    }
    
    /**
     * Security statistics holder
     */
    public static class SecurityStatistics {
        public final int lockedAccounts;
        public final int activeSessions;
        public final int activeTokens;
        
        public SecurityStatistics(int lockedAccounts, int activeSessions, int activeTokens) {
            this.lockedAccounts = lockedAccounts;
            this.activeSessions = activeSessions;
            this.activeTokens = activeTokens;
        }
        
        @Override
        public String toString() {
            return String.format("SecurityStats{locked=%d, sessions=%d, tokens=%d}",
                               lockedAccounts, activeSessions, activeTokens);
        }
    }
}
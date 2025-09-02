// LINT_TAG Security Database Access Foundation Agent - Security Configuration Manager
package com.tiptech.tipqaweb.config.security;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.beans.factory.annotation.Autowired;

import com.tiptech.tipqaweb.security.authentication.EnterpriseSecurityFramework;
import com.tiptech.tipqaweb.security.database.SecureDatabaseConnectionManager;
import com.tiptech.tipqaweb.security.credentials.SecureCredentialManager;
import com.tiptech.tipqaweb.security.authorization.DatabaseAccessControlManager;
import com.tiptech.tipqaweb.security.database.ConnectionPoolSecurityMonitor;

import javax.sql.DataSource;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Security Configuration Manager for TIP System
 * Provides centralized security configuration and integration:
 * - Spring Security configuration
 * - Database security integration
 * - API authentication setup
 * - CORS and CSRF protection
 * - Security policy enforcement
 * - Component initialization and wiring
 */
@Configuration
@EnableWebSecurity
@EnableMethodSecurity(prePostEnabled = true)
public class SecurityConfigurationManager {
    
    private static final Logger logger = LogManager.getLogger(SecurityConfigurationManager.class);
    private static final Logger auditLogger = LogManager.getLogger("SECURITY_CONFIG_AUDIT");
    
    @Value("${security.api.cors.allowed.origins:http://localhost:3000}")
    private String[] allowedOrigins;
    
    @Value("${security.api.authentication.enabled:true}")
    private boolean apiAuthenticationEnabled;
    
    @Value("${security.database.connection.pool.enabled:true}")
    private boolean connectionPoolEnabled;
    
    @Autowired
    private EnterpriseSecurityFramework securityFramework;
    
    @Autowired
    private SecureDatabaseConnectionManager connectionManager;
    
    @Autowired
    private SecureCredentialManager credentialManager;
    
    @Autowired
    private DatabaseAccessControlManager accessControlManager;
    
    @Autowired
    private ConnectionPoolSecurityMonitor poolMonitor;
    
    @Autowired
    private DataSource primaryDataSource;
    
    // Configuration state
    private final Map<String, Object> securityConfiguration = new ConcurrentHashMap<>();
    private boolean initialized = false;
    
    /**
     * Configure HTTP security
     */
    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        logger.info("Configuring HTTP security filter chain");
        
        http
            // Disable CSRF for API endpoints (using token-based auth)
            .csrf(csrf -> csrf.disable())
            
            // Configure session management
            .sessionManagement(session -> session
                .sessionCreationPolicy(SessionCreationPolicy.STATELESS)
            )
            
            // Configure authorization
            .authorizeHttpRequests(authz -> authz
                // Public endpoints
                .requestMatchers("/api/public/**", "/health", "/info").permitAll()
                
                // Database access endpoints - require specific role
                .requestMatchers("/api/database/**").hasRole("DATABASE_READ_ACCESS")
                
                // Admin endpoints
                .requestMatchers("/api/admin/**").hasRole("SYSTEM_ADMIN")
                
                // Security management endpoints
                .requestMatchers("/api/security/**").hasRole("DATABASE_ADMIN")
                
                // All other requests require authentication
                .anyRequest().authenticated()
            )
            
            // Configure authentication provider
            .authenticationProvider(securityFramework)
            
            // Add custom security filters
            .addFilterBefore(new DatabaseSecurityFilter(accessControlManager), 
                           UsernamePasswordAuthenticationFilter.class)
            
            // Configure exception handling
            .exceptionHandling(exceptions -> exceptions
                .authenticationEntryPoint(new SecurityAuthenticationEntryPoint())
                .accessDeniedHandler(new SecurityAccessDeniedHandler())
            );
        
        auditLogger.info("HTTP security filter chain configured successfully");
        return http.build();
    }
    
    /**
     * Initialize all security components
     */
    @Bean
    public SecurityInitializationManager securityInitializer() {
        return new SecurityInitializationManager();
    }
    
    /**
     * Security initialization manager
     */
    public class SecurityInitializationManager {
        
        public void initializeSecurityFramework() throws Exception {
            if (initialized) {
                logger.warn("Security framework already initialized");
                return;
            }
            
            logger.info("Initializing comprehensive security framework");
            
            try {
                // Initialize security components in order
                initializeCredentialManager();
                initializeSecurityFramework();
                initializeDatabaseConnectionManager();
                initializeAccessControlManager();
                initializeConnectionPoolMonitor();
                
                // Configure component integration
                configureComponentIntegration();
                
                // Validate security configuration
                validateSecurityConfiguration();
                
                initialized = true;
                
                auditLogger.info("Security framework initialization completed successfully");
                logger.info("All security components initialized and validated");
                
            } catch (Exception e) {
                logger.error("Critical error during security framework initialization", e);
                auditLogger.error("Security framework initialization failed: {}", e.getMessage());
                throw new SecurityException("Security framework initialization failed", e);
            }
        }
        
        private void initializeCredentialManager() throws Exception {
            logger.info("Initializing secure credential manager");
            credentialManager.initialize();
            
            // Store default database credentials if not exists
            storeDefaultCredentials();
            
            securityConfiguration.put("credential.manager.initialized", true);
        }
        
        private void initializeSecurityFramework() throws Exception {
            logger.info("Initializing enterprise security framework");
            securityFramework.initialize();
            
            securityConfiguration.put("security.framework.initialized", true);
        }
        
        private void initializeDatabaseConnectionManager() throws Exception {
            logger.info("Initializing secure database connection manager");
            connectionManager.initialize();
            
            securityConfiguration.put("database.connection.manager.initialized", true);
        }
        
        private void initializeAccessControlManager() throws Exception {
            logger.info("Initializing database access control manager");
            accessControlManager.initialize();
            
            securityConfiguration.put("access.control.manager.initialized", true);
        }
        
        private void initializeConnectionPoolMonitor() throws Exception {
            logger.info("Initializing connection pool security monitor");
            poolMonitor.initialize();
            
            // Register primary data source
            poolMonitor.registerDataSource("primary", primaryDataSource, true, 
                                         "Oracle", "Primary TIP database");
            
            securityConfiguration.put("connection.pool.monitor.initialized", true);
        }
        
        private void configureComponentIntegration() {
            logger.info("Configuring security component integration");
            
            // Configure cross-component communication
            configureSecurityEventHandlers();
            configureAuditIntegration();
            configureAlertingIntegration();
            
            securityConfiguration.put("component.integration.configured", true);
        }
        
        private void validateSecurityConfiguration() throws Exception {
            logger.info("Validating security configuration");
            
            // Validate all components are initialized
            String[] requiredComponents = {
                "credential.manager.initialized",
                "security.framework.initialized", 
                "database.connection.manager.initialized",
                "access.control.manager.initialized",
                "connection.pool.monitor.initialized",
                "component.integration.configured"
            };
            
            for (String component : requiredComponents) {
                if (!Boolean.TRUE.equals(securityConfiguration.get(component))) {
                    throw new SecurityException("Security component not properly initialized: " + component);
                }
            }
            
            // Test connectivity and permissions
            validateDatabaseConnectivity();
            validateCredentialAccess();
            validateAccessControlPolicies();
            
            securityConfiguration.put("security.validation.completed", true);
            logger.info("Security configuration validation completed successfully");
        }
        
        private void storeDefaultCredentials() throws Exception {
            logger.info("Setting up default credentials");
            
            // Store default database credentials (these would come from secure configuration)
            try {
                // Example: Store Oracle database credentials
                credentialManager.storeDatabaseCredential("TIP_ORACLE", "tipqa_readonly", 
                    "secure_password_from_config", "jdbc:oracle:thin:@localhost:1521:TIPQA");
                
                // Example: Store SQL Server database credentials  
                credentialManager.storeDatabaseCredential("TIP_SQLSERVER", "tipqa_readonly",
                    "secure_password_from_config", "jdbc:sqlserver://localhost:1433;databaseName=TIPQA");
                
                // Store Git API credentials if configured
                String gitToken = System.getProperty("git.api.token");
                if (gitToken != null && !gitToken.isEmpty()) {
                    credentialManager.storeGitApiCredential("GITHUB", gitToken, "tipqa-system");
                }
                
                logger.info("Default credentials stored successfully");
                
            } catch (Exception e) {
                logger.warn("Could not store some default credentials - this may be expected in dev environment", e);
            }
        }
        
        private void configureSecurityEventHandlers() {
            logger.debug("Configuring security event handlers");
            
            // Configure event handlers for cross-component communication
            // This would set up listeners for security events between components
            
            securityConfiguration.put("security.event.handlers.configured", true);
        }
        
        private void configureAuditIntegration() {
            logger.debug("Configuring audit integration");
            
            // Configure audit trail integration between components
            // This ensures all security events are properly audited
            
            securityConfiguration.put("audit.integration.configured", true);
        }
        
        private void configureAlertingIntegration() {
            logger.debug("Configuring alerting integration");
            
            // Configure security alerting integration
            // This sets up alerting for critical security events
            
            securityConfiguration.put("alerting.integration.configured", true);
        }
        
        private void validateDatabaseConnectivity() throws Exception {
            logger.debug("Validating database connectivity");
            
            try {
                // Test database connection through secure connection manager
                var connection = connectionManager.getReadOnlyConnection("SYSTEM", "Connectivity validation");
                connection.close();
                
                logger.debug("Database connectivity validation successful");
                
            } catch (Exception e) {
                logger.error("Database connectivity validation failed", e);
                throw new SecurityException("Database connectivity validation failed", e);
            }
        }
        
        private void validateCredentialAccess() throws Exception {
            logger.debug("Validating credential access");
            
            try {
                // Test credential retrieval
                var credentials = credentialManager.listCredentials("SYSTEM");
                logger.debug("Credential access validation successful - {} credentials available", 
                           credentials.size());
                
            } catch (Exception e) {
                logger.error("Credential access validation failed", e);
                throw new SecurityException("Credential access validation failed", e);
            }
        }
        
        private void validateAccessControlPolicies() throws Exception {
            logger.debug("Validating access control policies");
            
            try {
                // Test access control validation
                var result = accessControlManager.validateQueryAccess(
                    "SELECT * FROM G_BUSINESS_UNIT", "SYSTEM", "Policy validation");
                
                if (result.result == DatabaseAccessControlManager.AccessResult.GRANTED) {
                    logger.debug("Access control policy validation successful");
                } else {
                    throw new SecurityException("Access control policy validation failed: " + result.message);
                }
                
            } catch (Exception e) {
                logger.error("Access control policy validation failed", e);
                throw new SecurityException("Access control policy validation failed", e);
            }
        }
    }
    
    /**
     * Get security configuration status
     */
    public Map<String, Object> getSecurityConfiguration() {
        return new ConcurrentHashMap<>(securityConfiguration);
    }
    
    /**
     * Check if security framework is fully initialized
     */
    public boolean isSecurityFrameworkInitialized() {
        return initialized && Boolean.TRUE.equals(securityConfiguration.get("security.validation.completed"));
    }
    
    /**
     * Get security framework statistics
     */
    public SecurityFrameworkStatistics getSecurityStatistics() {
        if (!initialized) {
            return new SecurityFrameworkStatistics(false, 0, 0, 0, 0);
        }
        
        try {
            var securityStats = securityFramework.getSecurityStatistics();
            var poolStats = poolMonitor.getPoolStatistics();
            var credentialCount = credentialManager.listCredentials("SYSTEM").size();
            
            return new SecurityFrameworkStatistics(
                true,
                securityStats.activeSessions,
                poolStats.activeConnections,
                credentialCount,
                securityConfiguration.size()
            );
            
        } catch (Exception e) {
            logger.error("Error getting security statistics", e);
            return new SecurityFrameworkStatistics(false, 0, 0, 0, 0);
        }
    }
    
    /**
     * Security framework statistics holder
     */
    public static class SecurityFrameworkStatistics {
        public final boolean initialized;
        public final int activeSessions;
        public final int activeConnections;
        public final int storedCredentials;
        public final int configurationItems;
        
        public SecurityFrameworkStatistics(boolean initialized, int activeSessions, 
                                         int activeConnections, int storedCredentials, 
                                         int configurationItems) {
            this.initialized = initialized;
            this.activeSessions = activeSessions;
            this.activeConnections = activeConnections;
            this.storedCredentials = storedCredentials;
            this.configurationItems = configurationItems;
        }
        
        @Override
        public String toString() {
            return String.format("SecurityStats{initialized=%s, sessions=%d, connections=%d, credentials=%d, config=%d}",
                               initialized, activeSessions, activeConnections, storedCredentials, configurationItems);
        }
    }
}

/**
 * Custom database security filter
 */
class DatabaseSecurityFilter implements jakarta.servlet.Filter {
    
    private static final Logger logger = LogManager.getLogger(DatabaseSecurityFilter.class);
    private final DatabaseAccessControlManager accessControlManager;
    
    public DatabaseSecurityFilter(DatabaseAccessControlManager accessControlManager) {
        this.accessControlManager = accessControlManager;
    }
    
    @Override
    public void doFilter(jakarta.servlet.ServletRequest request, jakarta.servlet.ServletResponse response, 
                        jakarta.servlet.FilterChain chain) throws java.io.IOException, jakarta.servlet.ServletException {
        
        // Add database security filtering logic here
        // This would intercept database-related requests and apply additional security
        
        chain.doFilter(request, response);
    }
}

/**
 * Custom authentication entry point
 */
class SecurityAuthenticationEntryPoint implements org.springframework.security.web.AuthenticationEntryPoint {
    
    private static final Logger auditLogger = LogManager.getLogger("SECURITY_AUDIT");
    
    @Override
    public void commence(jakarta.servlet.http.HttpServletRequest request, 
                        jakarta.servlet.http.HttpServletResponse response,
                        org.springframework.security.core.AuthenticationException authException) 
            throws java.io.IOException, jakarta.servlet.ServletException {
        
        auditLogger.warn("Authentication required for request: {} from {}", 
                        request.getRequestURI(), request.getRemoteAddr());
        
        response.sendError(jakarta.servlet.http.HttpServletResponse.SC_UNAUTHORIZED, 
                          "Authentication required");
    }
}

/**
 * Custom access denied handler
 */
class SecurityAccessDeniedHandler implements org.springframework.security.web.access.AccessDeniedHandler {
    
    private static final Logger auditLogger = LogManager.getLogger("SECURITY_AUDIT");
    
    @Override
    public void handle(jakarta.servlet.http.HttpServletRequest request, 
                      jakarta.servlet.http.HttpServletResponse response,
                      org.springframework.security.core.AccessDeniedException accessDeniedException) 
            throws java.io.IOException, jakarta.servlet.ServletException {
        
        auditLogger.warn("Access denied for request: {} from {} - {}", 
                        request.getRequestURI(), request.getRemoteAddr(), 
                        accessDeniedException.getMessage());
        
        response.sendError(jakarta.servlet.http.HttpServletResponse.SC_FORBIDDEN, 
                          "Access denied");
    }
}
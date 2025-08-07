/**
 * Security Configuration - Central configuration for LoginId session hijacking protection
 * CRITICAL SECURITY CONFIGURATION: Registers all security components and filters
 */
package com.deltek.tip.security.config;

import java.util.Arrays;
import javax.servlet.Filter;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.web.servlet.FilterRegistrationBean;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.EnableAspectJAutoProxy;
import org.springframework.core.Ordered;
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import com.deltek.tip.security.LoginIdValidationFilter;
import com.deltek.tip.security.audit.SecurityAuditLogger;
import com.deltek.tip.security.context.UserContextService;
import com.deltek.tip.security.interceptors.SecurityValidationInterceptor;
import com.deltek.tip.security.aspect.SecurityAspect;

@Configuration
@EnableAspectJAutoProxy
public class SecurityConfiguration implements WebMvcConfigurer {
    
    @Autowired
    private SecurityAuditLogger securityAuditLogger;
    
    @Autowired
    private UserContextService userContextService;

    /**
     * Register LoginId Validation Filter with highest priority
     * CRITICAL: This filter prevents session hijacking attacks
     */
    @Bean
    public FilterRegistrationBean<LoginIdValidationFilter> loginIdValidationFilter() {
        FilterRegistrationBean<LoginIdValidationFilter> registrationBean = new FilterRegistrationBean<>();
        
        registrationBean.setFilter(new LoginIdValidationFilter());
        registrationBean.addUrlPatterns("/api/*"); // Apply to all API endpoints
        registrationBean.setName("LoginIdValidationFilter");
        registrationBean.setOrder(Ordered.HIGHEST_PRECEDENCE); // Execute first
        
        // Initialize security audit logging
        securityAuditLogger.logSessionEvent("FILTER_REGISTRATION", "SYSTEM", "SYSTEM", 
            "LoginIdValidationFilter registered in BLOCKING mode");
        
        return registrationBean;
    }
    
    /**
     * Register Security Validation Interceptor
     * Provides additional layer of request validation
     */
    @Bean
    public SecurityValidationInterceptor securityValidationInterceptor() {
        return new SecurityValidationInterceptor(userContextService, securityAuditLogger);
    }
    
    /**
     * Register interceptors in the web configuration
     */
    @Override
    public void addInterceptors(InterceptorRegistry registry) {
        registry.addInterceptor(securityValidationInterceptor())
                .addPathPatterns("/api/**")
                .excludePathPatterns(
                    "/api/auth/login",
                    "/api/auth/logout", 
                    "/api/auth/validate",
                    "/api/security/user-context",
                    "/api/security/validate-session"
                )
                .order(1);
    }
    
    /**
     * Security aspect for method-level validation
     */
    @Bean
    public SecurityAspect securityAspect() {
        return new SecurityAspect(userContextService, securityAuditLogger);
    }
    
    /**
     * Security properties configuration
     */
    @Bean
    public SecurityProperties securityProperties() {
        SecurityProperties properties = new SecurityProperties();
        
        // Critical security settings - DO NOT CHANGE without security review
        properties.setValidationEnabled(true);
        properties.setBlockingMode(true); // CRITICAL: Must be true in production
        properties.setAuditEnabled(true);
        properties.setAlertsEnabled(true);
        properties.setSessionValidationRequired(true);
        
        // Performance settings
        properties.setAsyncAuditLogging(true);
        properties.setValidationCacheEnabled(true);
        properties.setCacheExpirationMinutes(5);
        
        // Alert thresholds
        properties.setViolationAlertThreshold(10); // Alert after 10 violations per hour
        properties.setCriticalAlertThreshold(5);   // Critical alert after 5 hijacking attempts
        
        return properties;
    }
}

/**
 * Security properties data class
 */
class SecurityProperties {
    private boolean validationEnabled = true;
    private boolean blockingMode = true;
    private boolean auditEnabled = true;
    private boolean alertsEnabled = true;
    private boolean sessionValidationRequired = true;
    private boolean asyncAuditLogging = true;
    private boolean validationCacheEnabled = true;
    private int cacheExpirationMinutes = 5;
    private int violationAlertThreshold = 10;
    private int criticalAlertThreshold = 5;
    
    // Getters and setters
    public boolean isValidationEnabled() { return validationEnabled; }
    public void setValidationEnabled(boolean validationEnabled) { this.validationEnabled = validationEnabled; }
    
    public boolean isBlockingMode() { return blockingMode; }
    public void setBlockingMode(boolean blockingMode) { this.blockingMode = blockingMode; }
    
    public boolean isAuditEnabled() { return auditEnabled; }
    public void setAuditEnabled(boolean auditEnabled) { this.auditEnabled = auditEnabled; }
    
    public boolean isAlertsEnabled() { return alertsEnabled; }
    public void setAlertsEnabled(boolean alertsEnabled) { this.alertsEnabled = alertsEnabled; }
    
    public boolean isSessionValidationRequired() { return sessionValidationRequired; }
    public void setSessionValidationRequired(boolean sessionValidationRequired) { 
        this.sessionValidationRequired = sessionValidationRequired; 
    }
    
    public boolean isAsyncAuditLogging() { return asyncAuditLogging; }
    public void setAsyncAuditLogging(boolean asyncAuditLogging) { this.asyncAuditLogging = asyncAuditLogging; }
    
    public boolean isValidationCacheEnabled() { return validationCacheEnabled; }
    public void setValidationCacheEnabled(boolean validationCacheEnabled) { 
        this.validationCacheEnabled = validationCacheEnabled; 
    }
    
    public int getCacheExpirationMinutes() { return cacheExpirationMinutes; }
    public void setCacheExpirationMinutes(int cacheExpirationMinutes) { 
        this.cacheExpirationMinutes = cacheExpirationMinutes; 
    }
    
    public int getViolationAlertThreshold() { return violationAlertThreshold; }
    public void setViolationAlertThreshold(int violationAlertThreshold) { 
        this.violationAlertThreshold = violationAlertThreshold; 
    }
    
    public int getCriticalAlertThreshold() { return criticalAlertThreshold; }
    public void setCriticalAlertThreshold(int criticalAlertThreshold) { 
        this.criticalAlertThreshold = criticalAlertThreshold; 
    }
}
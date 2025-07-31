package com.tiptech.configmanagement.validation;

import java.io.FileInputStream;
import java.io.IOException;
import java.util.*;
import java.util.regex.Pattern;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

/**
 * Configuration Validator for Distributed Lock System
 * Validates configuration files across different environments
 * 
 * @author Configuration Management Agent
 * @version 1.0.0
 */
public class ConfigurationValidator {
    
    private static final Logger logger = LogManager.getLogger(ConfigurationValidator.class);
    
    // Required configuration keys for all environments
    private static final Set<String> REQUIRED_KEYS = Set.of(
        "environment.name",
        "environment.id", 
        "redis.host",
        "redis.port",
        "websocket.servers",
        "distributed.lock.timeout.seconds",
        "database.host",
        "database.port",
        "database.name"
    );
    
    // Environment-specific required keys
    private static final Map<String, Set<String>> ENVIRONMENT_REQUIRED_KEYS = Map.of(
        "production", Set.of(
            "ssl.enabled",
            "monitoring.enabled",
            "backup.enabled",
            "failover.enabled",
            "redis.cluster.enabled"
        ),
        "staging", Set.of(
            "ssl.enabled",
            "monitoring.enabled",
            "performance.monitoring.enabled"
        ),
        "development", Set.of(
            "feature.debug.mode.enabled",
            "feature.test.mode.enabled"
        )
    );
    
    // Validation patterns
    private static final Pattern HOST_PATTERN = Pattern.compile("^[a-zA-Z0-9.-]+$");
    private static final Pattern PORT_PATTERN = Pattern.compile("^[0-9]{1,5}$");
    private static final Pattern ENVIRONMENT_PATTERN = Pattern.compile("^(development|staging|production)$");
    
    /**
     * Validates a configuration file
     * @param configFilePath Path to the configuration file
     * @return ValidationResult containing validation status and errors
     */
    public ValidationResult validateConfiguration(String configFilePath) {
        ValidationResult result = new ValidationResult();
        
        try {
            Properties config = loadConfiguration(configFilePath);
            
            // Basic validation
            validateRequiredKeys(config, result);
            validateEnvironmentSpecificKeys(config, result);
            validateDataTypes(config, result);
            validateNetworkConfiguration(config, result);
            validateSecurityConfiguration(config, result);
            validatePerformanceConfiguration(config, result);
            validateRedisConfiguration(config, result);
            validateDatabaseConfiguration(config, result);
            
            if (result.getErrors().isEmpty()) {
                result.setValid(true);
                logger.info("Configuration validation successful for: {}", configFilePath);
            } else {
                result.setValid(false);
                logger.error("Configuration validation failed for: {} with {} errors", 
                    configFilePath, result.getErrors().size());
            }
            
        } catch (Exception e) {
            result.setValid(false);
            result.addError("Failed to load configuration file: " + e.getMessage());
            logger.error("Exception during configuration validation", e);
        }
        
        return result;
    }
    
    /**
     * Loads configuration from properties file
     */
    private Properties loadConfiguration(String configFilePath) throws IOException {
        Properties config = new Properties();
        try (FileInputStream fis = new FileInputStream(configFilePath)) {
            config.load(fis);
        }
        return config;
    }
    
    /**
     * Validates that all required keys are present
     */
    private void validateRequiredKeys(Properties config, ValidationResult result) {
        for (String key : REQUIRED_KEYS) {
            if (!config.containsKey(key) || config.getProperty(key).trim().isEmpty()) {
                result.addError("Missing required configuration key: " + key);
            }
        }
    }
    
    /**
     * Validates environment-specific required keys
     */
    private void validateEnvironmentSpecificKeys(Properties config, ValidationResult result) {
        String environment = config.getProperty("environment.name");
        if (environment != null) {
            Set<String> envRequiredKeys = ENVIRONMENT_REQUIRED_KEYS.get(environment);
            if (envRequiredKeys != null) {
                for (String key : envRequiredKeys) {
                    if (!config.containsKey(key) || config.getProperty(key).trim().isEmpty()) {
                        result.addError(String.format("Missing environment-specific key for %s: %s", 
                            environment, key));
                    }
                }
            }
        }
    }
    
    /**
     * Validates data types and formats
     */
    private void validateDataTypes(Properties config, ValidationResult result) {
        // Validate environment name
        String environment = config.getProperty("environment.name");
        if (environment != null && !ENVIRONMENT_PATTERN.matcher(environment).matches()) {
            result.addError("Invalid environment name: " + environment + 
                ". Must be one of: development, staging, production");
        }
        
        // Validate numeric values
        validateNumericProperty(config, "redis.port", 1, 65535, result);
        validateNumericProperty(config, "database.port", 1, 65535, result);
        validateNumericProperty(config, "distributed.lock.timeout.seconds", 1, 3600, result);
        validateNumericProperty(config, "redis.pool.max.total", 1, 1000, result);
        validateNumericProperty(config, "database.max.connections", 1, 2000, result);
        
        // Validate boolean values
        validateBooleanProperty(config, "ssl.enabled", result);
        validateBooleanProperty(config, "monitoring.enabled", result);
        validateBooleanProperty(config, "backup.enabled", result);
        validateBooleanProperty(config, "feature.distributed.locks.enabled", result);
    }
    
    /**
     * Validates network configuration
     */
    private void validateNetworkConfiguration(Properties config, ValidationResult result) {
        // Validate Redis host
        String redisHost = config.getProperty("redis.host");
        if (redisHost != null && !HOST_PATTERN.matcher(redisHost).matches()) {
            result.addError("Invalid Redis host format: " + redisHost);
        }
        
        // Validate database host  
        String dbHost = config.getProperty("database.host");
        if (dbHost != null && !HOST_PATTERN.matcher(dbHost).matches()) {
            result.addError("Invalid database host format: " + dbHost);
        }
        
        // Validate WebSocket servers configuration
        String wsServers = config.getProperty("websocket.servers");
        if (wsServers != null) {
            String[] servers = wsServers.split(",");
            for (String server : servers) {
                server = server.trim();
                String hostKey = "websocket.server." + server + ".host";
                String portKey = "websocket.server." + server + ".port";
                
                if (!config.containsKey(hostKey)) {
                    result.addError("Missing WebSocket server host configuration: " + hostKey);
                }
                if (!config.containsKey(portKey)) {
                    result.addError("Missing WebSocket server port configuration: " + portKey);
                }
            }
        }
    }
    
    /**
     * Validates security configuration
     */
    private void validateSecurityConfiguration(Properties config, ValidationResult result) {
        String environment = config.getProperty("environment.name");
        
        // SSL should be enabled in staging and production
        if ("staging".equals(environment) || "production".equals(environment)) {
            String sslEnabled = config.getProperty("ssl.enabled");
            if (!"true".equals(sslEnabled)) {
                result.addError("SSL must be enabled in " + environment + " environment");
            }
            
            // Validate SSL keystore configuration
            if ("true".equals(sslEnabled)) {
                if (!config.containsKey("ssl.keystore.path") || 
                    config.getProperty("ssl.keystore.path").trim().isEmpty()) {
                    result.addError("SSL keystore path is required when SSL is enabled");
                }
                if (!config.containsKey("ssl.keystore.password") || 
                    config.getProperty("ssl.keystore.password").trim().isEmpty()) {
                    result.addError("SSL keystore password is required when SSL is enabled");
                }
            }
        }
        
        // Validate JWT configuration
        String jwtSecret = config.getProperty("jwt.secret");
        if (jwtSecret != null && jwtSecret.length() < 32) {
            result.addError("JWT secret must be at least 32 characters long");
        }
        
        // Production-specific security validations
        if ("production".equals(environment)) {
            if (jwtSecret != null && jwtSecret.contains("dev") || jwtSecret.contains("test")) {
                result.addError("Production JWT secret appears to contain development/test keywords");
            }
        }
    }
    
    /**
     * Validates performance configuration
     */
    private void validatePerformanceConfiguration(Properties config, ValidationResult result) {
        String environment = config.getProperty("environment.name");
        
        // Validate thread pool configuration
        int coreSize = getIntProperty(config, "thread.pool.core.size", 0);
        int maxSize = getIntProperty(config, "thread.pool.max.size", 0);
        
        if (coreSize > maxSize && maxSize > 0) {
            result.addError("Thread pool core size cannot be greater than max size");
        }
        
        // Environment-specific performance validations
        if ("production".equals(environment)) {
            if (coreSize < 20) {
                result.addWarning("Production thread pool core size might be too low: " + coreSize);
            }
            if (getIntProperty(config, "database.max.connections", 0) < 100) {
                result.addWarning("Production database connection pool might be too small");
            }
        }
    }
    
    /**
     * Validates Redis-specific configuration
     */
    private void validateRedisConfiguration(Properties config, ValidationResult result) {
        String environment = config.getProperty("environment.name");
        
        // Production should use Redis cluster
        if ("production".equals(environment)) {
            String clusterEnabled = config.getProperty("redis.cluster.enabled");
            if (!"true".equals(clusterEnabled)) {
                result.addWarning("Consider enabling Redis cluster for production environment");
            }
            
            // Validate cluster nodes configuration
            if ("true".equals(clusterEnabled)) {
                String clusterNodes = config.getProperty("redis.cluster.nodes");
                if (clusterNodes == null || clusterNodes.trim().isEmpty()) {
                    result.addError("Redis cluster nodes configuration is required when cluster is enabled");
                } else {
                    String[] nodes = clusterNodes.split(",");
                    if (nodes.length < 3) {
                        result.addError("Redis cluster should have at least 3 nodes");
                    }
                }
            }
        }
        
        // Validate Redis password
        String redisPassword = config.getProperty("redis.password");
        if (redisPassword == null || redisPassword.trim().isEmpty()) {
            result.addError("Redis password is required for security");
        }
    }
    
    /**
     * Validates database configuration
     */
    private void validateDatabaseConfiguration(Properties config, ValidationResult result) {
        String environment = config.getProperty("environment.name");
        
        // Production should have failover configuration
        if ("production".equals(environment)) {
            String failoverEnabled = config.getProperty("database.failover.enabled");
            if (!"true".equals(failoverEnabled)) {
                result.addWarning("Consider enabling database failover for production environment");
            }
            
            if ("true".equals(failoverEnabled)) {
                if (!config.containsKey("database.secondary.host")) {
                    result.addError("Secondary database host is required when failover is enabled");
                }
            }
        }
    }
    
    /**
     * Helper method to validate numeric properties
     */
    private void validateNumericProperty(Properties config, String key, int min, int max, ValidationResult result) {
        String value = config.getProperty(key);
        if (value != null) {
            try {
                int intValue = Integer.parseInt(value);
                if (intValue < min || intValue > max) {
                    result.addError(String.format("Property %s value %d is out of range [%d, %d]", 
                        key, intValue, min, max));
                }
            } catch (NumberFormatException e) {
                result.addError("Property " + key + " must be a valid integer: " + value);
            }
        }
    }
    
    /**
     * Helper method to validate boolean properties
     */
    private void validateBooleanProperty(Properties config, String key, ValidationResult result) {
        String value = config.getProperty(key);
        if (value != null) {
            if (!"true".equals(value) && !"false".equals(value)) {
                result.addError("Property " + key + " must be 'true' or 'false': " + value);
            }
        }
    }
    
    /**
     * Helper method to get integer property value
     */
    private int getIntProperty(Properties config, String key, int defaultValue) {
        String value = config.getProperty(key);
        if (value != null) {
            try {
                return Integer.parseInt(value);
            } catch (NumberFormatException e) {
                return defaultValue;
            }
        }
        return defaultValue;
    }
    
    /**
     * Validation result class
     */
    public static class ValidationResult {
        private boolean valid = false;
        private List<String> errors = new ArrayList<>();
        private List<String> warnings = new ArrayList<>();
        
        public boolean isValid() { return valid; }
        public void setValid(boolean valid) { this.valid = valid; }
        
        public List<String> getErrors() { return errors; }
        public void addError(String error) { this.errors.add(error); }
        
        public List<String> getWarnings() { return warnings; }
        public void addWarning(String warning) { this.warnings.add(warning); }
        
        public boolean hasWarnings() { return !warnings.isEmpty(); }
        public int getErrorCount() { return errors.size(); }
        public int getWarningCount() { return warnings.size(); }
        
        @Override
        public String toString() {
            StringBuilder sb = new StringBuilder();
            sb.append("Validation Result: ").append(valid ? "PASSED" : "FAILED").append("\n");
            sb.append("Errors: ").append(errors.size()).append("\n");
            sb.append("Warnings: ").append(warnings.size()).append("\n");
            
            if (!errors.isEmpty()) {
                sb.append("\nErrors:\n");
                for (String error : errors) {
                    sb.append("  - ").append(error).append("\n");
                }
            }
            
            if (!warnings.isEmpty()) {
                sb.append("\nWarnings:\n");
                for (String warning : warnings) {
                    sb.append("  - ").append(warning).append("\n");
                }
            }
            
            return sb.toString();
        }
    }
}
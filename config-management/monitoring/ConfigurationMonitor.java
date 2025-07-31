package com.tiptech.configmanagement.monitoring;

import java.io.*;
import java.nio.file.*;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.concurrent.*;
import java.util.stream.Collectors;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

/**
 * Configuration Monitor for Distributed Lock System
 * Monitors configuration changes, validates configurations, and provides alerts
 * 
 * @author Configuration Management Agent
 * @version 1.0.0
 */
public class ConfigurationMonitor {
    
    private static final Logger logger = LogManager.getLogger(ConfigurationMonitor.class);
    
    private final ScheduledExecutorService scheduler;
    private final String configRoot;
    private final String monitoringLogPath;
    private final Map<String, ConfigurationState> configurationStates;
    private final List<ConfigurationChangeListener> changeListeners;
    private final ConfigurationMetrics metrics;
    private volatile boolean monitoring = false;
    
    // Monitoring configuration
    private final long checkIntervalSeconds;
    private final long healthCheckIntervalSeconds;
    private final long metricsReportIntervalSeconds;
    
    public ConfigurationMonitor(String configRoot, String monitoringLogPath) {
        this(configRoot, monitoringLogPath, 30, 60, 300); // Default intervals
    }
    
    public ConfigurationMonitor(String configRoot, String monitoringLogPath,
                              long checkIntervalSeconds, long healthCheckIntervalSeconds,
                              long metricsReportIntervalSeconds) {
        this.configRoot = configRoot;
        this.monitoringLogPath = monitoringLogPath;
        this.checkIntervalSeconds = checkIntervalSeconds;
        this.healthCheckIntervalSeconds = healthCheckIntervalSeconds;
        this.metricsReportIntervalSeconds = metricsReportIntervalSeconds;
        
        this.scheduler = Executors.newScheduledThreadPool(3);
        this.configurationStates = new ConcurrentHashMap<>();
        this.changeListeners = new ArrayList<>();
        this.metrics = new ConfigurationMetrics();
        
        initializeConfigurationStates();
    }
    
    /**
     * Initialize configuration states for all environments
     */
    private void initializeConfigurationStates() {
        String[] environments = {"dev", "staging", "prod"};
        
        for (String environment : environments) {
            String configFile = configRoot + "/" + environment + "/distributed-lock-config.properties";
            Path configPath = Paths.get(configFile);
            
            if (Files.exists(configPath)) {
                try {
                    ConfigurationState state = new ConfigurationState(environment, configPath);
                    configurationStates.put(environment, state);
                    logger.info("Initialized configuration state for environment: {}", environment);
                } catch (Exception e) {
                    logger.error("Failed to initialize configuration state for environment: " + environment, e);
                }
            }
        }
    }
    
    /**
     * Start configuration monitoring
     */
    public void startMonitoring() {
        if (monitoring) {
            logger.warn("Configuration monitoring is already running");
            return;
        }
        
        monitoring = true;
        logger.info("Starting configuration monitoring");
        
        // Schedule configuration change monitoring
        scheduler.scheduleAtFixedRate(this::checkConfigurationChanges, 
            0, checkIntervalSeconds, TimeUnit.SECONDS);
        
        // Schedule health checks
        scheduler.scheduleAtFixedRate(this::performHealthChecks,
            healthCheckIntervalSeconds, healthCheckIntervalSeconds, TimeUnit.SECONDS);
        
        // Schedule metrics reporting
        scheduler.scheduleAtFixedRate(this::reportMetrics,
            metricsReportIntervalSeconds, metricsReportIntervalSeconds, TimeUnit.SECONDS);
        
        logMonitoringEvent("Configuration monitoring started");
    }
    
    /**
     * Stop configuration monitoring
     */
    public void stopMonitoring() {
        if (!monitoring) {
            logger.warn("Configuration monitoring is not running");
            return;
        }
        
        monitoring = false;
        logger.info("Stopping configuration monitoring");
        
        scheduler.shutdown();
        try {
            if (!scheduler.awaitTermination(30, TimeUnit.SECONDS)) {
                scheduler.shutdownNow();
            }
        } catch (InterruptedException e) {
            scheduler.shutdownNow();
            Thread.currentThread().interrupt();
        }
        
        logMonitoringEvent("Configuration monitoring stopped");
    }
    
    /**
     * Check for configuration changes
     */
    private void checkConfigurationChanges() {
        try {
            logger.debug("Checking for configuration changes");
            
            for (Map.Entry<String, ConfigurationState> entry : configurationStates.entrySet()) {
                String environment = entry.getKey();
                ConfigurationState state = entry.getValue();
                
                if (hasConfigurationChanged(state)) {
                    handleConfigurationChange(environment, state);
                }
            }
            
            metrics.incrementCheckCount();
            
        } catch (Exception e) {
            logger.error("Error during configuration change check", e);
            metrics.incrementErrorCount();
        }
    }
    
    /**
     * Check if configuration has changed
     */
    private boolean hasConfigurationChanged(ConfigurationState state) {
        try {
            Path configPath = state.getConfigPath();
            
            if (!Files.exists(configPath)) {
                if (state.getLastModified() != null) {
                    // Configuration file was deleted
                    return true;
                }
                return false;
            }
            
            long currentModified = Files.getLastModifiedTime(configPath).toMillis();
            long currentSize = Files.size(configPath);
            String currentChecksum = calculateChecksum(configPath);
            
            boolean changed = state.getLastModified() == null || 
                            state.getLastModified() != currentModified ||
                            state.getFileSize() != currentSize ||
                            !Objects.equals(state.getChecksum(), currentChecksum);
            
            if (changed) {
                state.setLastModified(currentModified);
                state.setFileSize(currentSize);
                state.setChecksum(currentChecksum);
            }
            
            return changed;
            
        } catch (Exception e) {
            logger.error("Error checking configuration change for: " + state.getEnvironment(), e);
            return false;
        }
    }
    
    /**
     * Handle configuration change
     */
    private void handleConfigurationChange(String environment, ConfigurationState state) {
        logger.info("Configuration change detected for environment: {}", environment);
        
        try {
            // Validate the changed configuration
            ValidationResult validation = validateConfiguration(environment);
            
            ConfigurationChangeEvent event = new ConfigurationChangeEvent(
                environment, 
                LocalDateTime.now(),
                state.getConfigPath().toString(),
                validation.isValid(),
                validation.getErrors(),
                validation.getWarnings()
            );
            
            // Update metrics
            metrics.incrementChangeCount();
            if (!validation.isValid()) {
                metrics.incrementValidationErrorCount();
            }
            
            // Notify listeners
            notifyChangeListeners(event);
            
            // Log the change
            logConfigurationChange(event);
            
            // Send alerts if configuration is invalid
            if (!validation.isValid()) {
                sendConfigurationAlert(environment, validation);
            }
            
        } catch (Exception e) {
            logger.error("Error handling configuration change for environment: " + environment, e);
            metrics.incrementErrorCount();
        }
    }
    
    /**
     * Validate configuration
     */
    private ValidationResult validateConfiguration(String environment) {
        try {
            String configFile = configRoot + "/" + environment + "/distributed-lock-config.properties";
            Properties config = new Properties();
            
            try (FileInputStream fis = new FileInputStream(configFile)) {
                config.load(fis);
            }
            
            ValidationResult result = new ValidationResult();
            
            // Basic validation
            validateRequiredKeys(config, result);
            validateDataTypes(config, result);
            validateEnvironmentConsistency(config, environment, result);
            validateSecuritySettings(config, environment, result);
            
            return result;
            
        } catch (Exception e) {
            ValidationResult result = new ValidationResult();
            result.setValid(false);
            result.addError("Configuration validation failed: " + e.getMessage());
            return result;
        }
    }
    
    /**
     * Validate required configuration keys
     */
    private void validateRequiredKeys(Properties config, ValidationResult result) {
        String[] requiredKeys = {
            "environment.name", "redis.host", "redis.port", "websocket.servers",
            "distributed.lock.timeout.seconds", "database.host", "database.port"
        };
        
        for (String key : requiredKeys) {
            if (!config.containsKey(key) || config.getProperty(key).trim().isEmpty()) {
                result.addError("Missing required configuration key: " + key);
            }
        }
    }
    
    /**
     * Validate data types
     */
    private void validateDataTypes(Properties config, ValidationResult result) {
        // Validate ports
        validateIntegerProperty(config, "redis.port", 1, 65535, result);
        validateIntegerProperty(config, "database.port", 1, 65535, result);
        
        // Validate timeouts
        validateIntegerProperty(config, "distributed.lock.timeout.seconds", 1, 3600, result);
        
        // Validate boolean properties
        validateBooleanProperty(config, "ssl.enabled", result);
        validateBooleanProperty(config, "monitoring.enabled", result);
    }
    
    /**
     * Validate environment consistency
     */
    private void validateEnvironmentConsistency(Properties config, String environment, ValidationResult result) {
        String configEnvironment = config.getProperty("environment.name");
        
        String expectedEnvironment = switch (environment) {
            case "dev" -> "development";
            case "staging" -> "staging";
            case "prod" -> "production";
            default -> environment;
        };
        
        if (!expectedEnvironment.equals(configEnvironment)) {
            result.addError(String.format("Environment mismatch: expected %s, got %s", 
                expectedEnvironment, configEnvironment));
        }
    }
    
    /**
     * Validate security settings
     */
    private void validateSecuritySettings(Properties config, String environment, ValidationResult result) {
        if ("prod".equals(environment) || "staging".equals(environment)) {
            String sslEnabled = config.getProperty("ssl.enabled");
            if (!"true".equals(sslEnabled)) {
                result.addError("SSL must be enabled in " + environment + " environment");
            }
        }
        
        // Check for weak passwords or default values
        String jwtSecret = config.getProperty("jwt.secret");
        if (jwtSecret != null && (jwtSecret.length() < 32 || jwtSecret.contains("default") || 
                                 jwtSecret.contains("test") || jwtSecret.contains("dev"))) {
            result.addWarning("JWT secret appears to be weak or contains development keywords");
        }
    }
    
    /**
     * Validate integer property
     */
    private void validateIntegerProperty(Properties config, String key, int min, int max, ValidationResult result) {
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
     * Validate boolean property
     */
    private void validateBooleanProperty(Properties config, String key, ValidationResult result) {
        String value = config.getProperty(key);
        if (value != null && !"true".equals(value) && !"false".equals(value)) {
            result.addError("Property " + key + " must be 'true' or 'false': " + value);
        }
    }
    
    /**
     * Perform health checks
     */
    private void performHealthChecks() {
        try {
            logger.debug("Performing configuration health checks");
            
            for (String environment : configurationStates.keySet()) {
                HealthCheckResult healthResult = performEnvironmentHealthCheck(environment);
                
                if (!healthResult.isHealthy()) {
                    logger.warn("Health check failed for environment {}: {}", 
                               environment, healthResult.getIssues());
                    sendHealthAlert(environment, healthResult);
                }
                
                metrics.recordHealthCheck(environment, healthResult.isHealthy());
            }
            
        } catch (Exception e) {
            logger.error("Error during health checks", e);
            metrics.incrementErrorCount();
        }
    }
    
    /**
     * Perform health check for specific environment
     */
    private HealthCheckResult performEnvironmentHealthCheck(String environment) {
        HealthCheckResult result = new HealthCheckResult(environment);
        
        try {
            // Check if configuration file exists and is readable
            String configFile = configRoot + "/" + environment + "/distributed-lock-config.properties";
            Path configPath = Paths.get(configFile);
            
            if (!Files.exists(configPath)) {
                result.addIssue("Configuration file does not exist: " + configFile);
            } else if (!Files.isReadable(configPath)) {
                result.addIssue("Configuration file is not readable: " + configFile);
            } else {
                // Check file size (should not be too small or too large)
                long fileSize = Files.size(configPath);
                if (fileSize < 100) {
                    result.addIssue("Configuration file is suspiciously small: " + fileSize + " bytes");
                } else if (fileSize > 1024 * 1024) { // 1MB
                    result.addIssue("Configuration file is suspiciously large: " + fileSize + " bytes");
                }
                
                // Validate configuration
                ValidationResult validation = validateConfiguration(environment);
                if (!validation.isValid()) {
                    result.addIssues(validation.getErrors());
                }
                
                // Check for recent changes without deployment
                ConfigurationState state = configurationStates.get(environment);
                if (state != null && state.getLastModified() != null) {
                    long hoursSinceChange = (System.currentTimeMillis() - state.getLastModified()) / (1000 * 60 * 60);
                    if (hoursSinceChange < 1) {
                        result.addWarning("Configuration changed recently (within last hour)");
                    }
                }
            }
            
        } catch (Exception e) {
            result.addIssue("Health check failed with exception: " + e.getMessage());
        }
        
        return result;
    }
    
    /**
     * Report metrics
     */
    private void reportMetrics() {
        try {
            logger.info("Configuration monitoring metrics: {}", metrics.getSummary());
            logMonitoringEvent("Metrics reported: " + metrics.getSummary());
            
            // Reset periodic metrics
            metrics.resetPeriodicCounters();
            
        } catch (Exception e) {
            logger.error("Error reporting metrics", e);
        }
    }
    
    /**
     * Calculate file checksum
     */
    private String calculateChecksum(Path filePath) {
        try {
            byte[] fileBytes = Files.readAllBytes(filePath);
            return String.valueOf(Arrays.hashCode(fileBytes));
        } catch (Exception e) {
            logger.error("Failed to calculate checksum for: " + filePath, e);
            return null;
        }
    }
    
    /**
     * Notify change listeners
     */
    private void notifyChangeListeners(ConfigurationChangeEvent event) {
        for (ConfigurationChangeListener listener : changeListeners) {
            try {
                listener.onConfigurationChange(event);
            } catch (Exception e) {
                logger.error("Error notifying configuration change listener", e);
            }
        }
    }
    
    /**
     * Log configuration change
     */
    private void logConfigurationChange(ConfigurationChangeEvent event) {
        String logMessage = String.format(
            "Configuration change: environment=%s, valid=%s, errors=%d, warnings=%d",
            event.getEnvironment(), event.isValid(), 
            event.getErrors().size(), event.getWarnings().size()
        );
        
        logMonitoringEvent(logMessage);
        
        if (!event.getErrors().isEmpty()) {
            logger.error("Configuration errors for {}: {}", 
                        event.getEnvironment(), String.join(", ", event.getErrors()));
        }
        
        if (!event.getWarnings().isEmpty()) {
            logger.warn("Configuration warnings for {}: {}", 
                       event.getEnvironment(), String.join(", ", event.getWarnings()));
        }
    }
    
    /**
     * Send configuration alert
     */
    private void sendConfigurationAlert(String environment, ValidationResult validation) {
        String alertMessage = String.format(
            "ALERT: Invalid configuration detected for %s environment. Errors: %s",
            environment, String.join(", ", validation.getErrors())
        );
        
        logger.error(alertMessage);
        logMonitoringEvent("ALERT: " + alertMessage);
        
        // In a real system, this would send alerts via email, Slack, etc.
        // For now, we just log the alert
    }
    
    /**
     * Send health alert
     */
    private void sendHealthAlert(String environment, HealthCheckResult healthResult) {
        String alertMessage = String.format(
            "HEALTH ALERT: Configuration health check failed for %s environment. Issues: %s",
            environment, String.join(", ", healthResult.getIssues())
        );
        
        logger.warn(alertMessage);
        logMonitoringEvent("HEALTH ALERT: " + alertMessage);
    }
    
    /**
     * Log monitoring event
     */
    private void logMonitoringEvent(String message) {
        try {
            String timestamp = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss"));
            String logEntry = String.format("[%s] %s%n", timestamp, message);
            
            Files.write(Paths.get(monitoringLogPath), logEntry.getBytes(), 
                StandardOpenOption.CREATE, StandardOpenOption.APPEND);
            
        } catch (Exception e) {
            logger.error("Failed to write monitoring log", e);
        }
    }
    
    /**
     * Add configuration change listener
     */
    public void addChangeListener(ConfigurationChangeListener listener) {
        changeListeners.add(listener);
    }
    
    /**
     * Remove configuration change listener
     */
    public void removeChangeListener(ConfigurationChangeListener listener) {
        changeListeners.remove(listener);
    }
    
    /**
     * Get current metrics
     */
    public ConfigurationMetrics getMetrics() {
        return metrics;
    }
    
    /**
     * Get configuration state for environment
     */
    public ConfigurationState getConfigurationState(String environment) {
        return configurationStates.get(environment);
    }
    
    // Inner classes
    
    public static class ConfigurationState {
        private final String environment;
        private final Path configPath;
        private Long lastModified;
        private long fileSize;
        private String checksum;
        
        public ConfigurationState(String environment, Path configPath) throws IOException {
            this.environment = environment;
            this.configPath = configPath;
            
            if (Files.exists(configPath)) {
                this.lastModified = Files.getLastModifiedTime(configPath).toMillis();
                this.fileSize = Files.size(configPath);
                this.checksum = calculateInitialChecksum();
            }
        }
        
        private String calculateInitialChecksum() {
            try {
                byte[] fileBytes = Files.readAllBytes(configPath);
                return String.valueOf(Arrays.hashCode(fileBytes));
            } catch (Exception e) {
                return null;
            }
        }
        
        // Getters and setters
        public String getEnvironment() { return environment; }
        public Path getConfigPath() { return configPath; }
        public Long getLastModified() { return lastModified; }
        public void setLastModified(Long lastModified) { this.lastModified = lastModified; }
        public long getFileSize() { return fileSize; }
        public void setFileSize(long fileSize) { this.fileSize = fileSize; }
        public String getChecksum() { return checksum; }
        public void setChecksum(String checksum) { this.checksum = checksum; }
    }
    
    public static class ValidationResult {
        private boolean valid = true;
        private List<String> errors = new ArrayList<>();
        private List<String> warnings = new ArrayList<>();
        
        public boolean isValid() { return valid && errors.isEmpty(); }
        public void setValid(boolean valid) { this.valid = valid; }
        public List<String> getErrors() { return errors; }
        public void addError(String error) { 
            this.errors.add(error); 
            this.valid = false;
        }
        public List<String> getWarnings() { return warnings; }
        public void addWarning(String warning) { this.warnings.add(warning); }
    }
    
    public static class ConfigurationChangeEvent {
        private final String environment;
        private final LocalDateTime timestamp;
        private final String configFile;
        private final boolean valid;
        private final List<String> errors;
        private final List<String> warnings;
        
        public ConfigurationChangeEvent(String environment, LocalDateTime timestamp,
                                      String configFile, boolean valid,
                                      List<String> errors, List<String> warnings) {
            this.environment = environment;
            this.timestamp = timestamp;
            this.configFile = configFile;
            this.valid = valid;
            this.errors = new ArrayList<>(errors);
            this.warnings = new ArrayList<>(warnings);
        }
        
        // Getters
        public String getEnvironment() { return environment; }
        public LocalDateTime getTimestamp() { return timestamp; }
        public String getConfigFile() { return configFile; }
        public boolean isValid() { return valid; }
        public List<String> getErrors() { return errors; }
        public List<String> getWarnings() { return warnings; }
    }
    
    public static class HealthCheckResult {
        private final String environment;
        private final LocalDateTime timestamp;
        private final List<String> issues = new ArrayList<>();
        private final List<String> warnings = new ArrayList<>();
        
        public HealthCheckResult(String environment) {
            this.environment = environment;
            this.timestamp = LocalDateTime.now();
        }
        
        public boolean isHealthy() { return issues.isEmpty(); }
        
        public void addIssue(String issue) { issues.add(issue); }
        public void addIssues(List<String> issues) { this.issues.addAll(issues); }
        public void addWarning(String warning) { warnings.add(warning); }
        
        // Getters
        public String getEnvironment() { return environment; }
        public LocalDateTime getTimestamp() { return timestamp; }
        public List<String> getIssues() { return issues; }
        public List<String> getWarnings() { return warnings; }
    }
    
    public static class ConfigurationMetrics {
        private long checkCount = 0;
        private long changeCount = 0;
        private long errorCount = 0;
        private long validationErrorCount = 0;
        private final Map<String, Long> healthCheckCounts = new ConcurrentHashMap<>();
        private final Map<String, Long> healthCheckFailures = new ConcurrentHashMap<>();
        
        public synchronized void incrementCheckCount() { checkCount++; }
        public synchronized void incrementChangeCount() { changeCount++; }
        public synchronized void incrementErrorCount() { errorCount++; }
        public synchronized void incrementValidationErrorCount() { validationErrorCount++; }
        
        public synchronized void recordHealthCheck(String environment, boolean healthy) {
            healthCheckCounts.merge(environment, 1L, Long::sum);
            if (!healthy) {
                healthCheckFailures.merge(environment, 1L, Long::sum);
            }
        }
        
        public synchronized void resetPeriodicCounters() {
            // Reset counters that should be reported periodically
            checkCount = 0;
            changeCount = 0;
            errorCount = 0;
            validationErrorCount = 0;
        }
        
        public synchronized String getSummary() {
            return String.format(
                "checks=%d, changes=%d, errors=%d, validationErrors=%d, healthChecks=%s",
                checkCount, changeCount, errorCount, validationErrorCount,
                healthCheckCounts.entrySet().stream()
                    .map(e -> e.getKey() + "=" + e.getValue())
                    .collect(Collectors.joining(","))
            );
        }
    }
    
    @FunctionalInterface
    public interface ConfigurationChangeListener {
        void onConfigurationChange(ConfigurationChangeEvent event);
    }
}
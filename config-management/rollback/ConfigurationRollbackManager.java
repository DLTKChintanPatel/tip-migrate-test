package com.tiptech.configmanagement.rollback;

import java.io.*;
import java.nio.file.*;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.stream.Collectors;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

/**
 * Configuration Rollback Manager for Distributed Lock System
 * Manages rollback operations for configuration changes
 * 
 * @author Configuration Management Agent
 * @version 1.0.0
 */
public class ConfigurationRollbackManager {
    
    private static final Logger logger = LogManager.getLogger(ConfigurationRollbackManager.class);
    
    private final ExecutorService executorService;
    private final String configRoot;
    private final String backupRoot;
    private final String rollbackLogPath;
    private final Map<String, List<BackupMetadata>> backupHistory;
    
    public ConfigurationRollbackManager(String configRoot, String backupRoot, String rollbackLogPath) {
        this.configRoot = configRoot;
        this.backupRoot = backupRoot;
        this.rollbackLogPath = rollbackLogPath;
        this.executorService = Executors.newFixedThreadPool(3);
        this.backupHistory = new HashMap<>();
        
        initializeBackupHistory();
    }
    
    /**
     * Initialize backup history from existing backup directories
     */
    private void initializeBackupHistory() {
        try {
            Path backupPath = Paths.get(backupRoot);
            if (!Files.exists(backupPath)) {
                Files.createDirectories(backupPath);
                return;
            }
            
            String[] environments = {"dev", "staging", "prod"};
            
            for (String environment : environments) {
                Path envBackupPath = backupPath.resolve(environment);
                if (Files.exists(envBackupPath)) {
                    loadBackupHistoryForEnvironment(environment, envBackupPath);
                }
            }
            
            logger.info("Loaded backup history for {} environments", backupHistory.size());
            
        } catch (Exception e) {
            logger.error("Failed to initialize backup history", e);
        }
    }
    
    /**
     * Load backup history for specific environment
     */
    private void loadBackupHistoryForEnvironment(String environment, Path envBackupPath) throws IOException {
        List<BackupMetadata> backups = new ArrayList<>();
        
        try (var backupDirs = Files.list(envBackupPath)) {
            for (Path backupDir : backupDirs.collect(Collectors.toList())) {
                if (Files.isDirectory(backupDir)) {
                    BackupMetadata backup = createBackupMetadata(environment, backupDir);
                    if (backup != null) {
                        backups.add(backup);
                    }
                }
            }
        }
        
        // Sort backups by timestamp (newest first)
        backups.sort((a, b) -> b.getTimestamp().compareTo(a.getTimestamp()));
        backupHistory.put(environment, backups);
        
        logger.info("Loaded {} backups for environment: {}", backups.size(), environment);
    }
    
    /**
     * Create backup metadata from backup directory
     */
    private BackupMetadata createBackupMetadata(String environment, Path backupDir) {
        try {
            String dirName = backupDir.getFileName().toString();
            LocalDateTime timestamp = parseTimestampFromDirName(dirName);
            
            if (timestamp == null) {
                logger.warn("Could not parse timestamp from backup directory: {}", dirName);
                return null;
            }
            
            // Check for backup files
            Map<String, Path> backupFiles = new HashMap<>();
            
            try (var files = Files.list(backupDir)) {
                for (Path file : files.collect(Collectors.toList())) {
                    if (Files.isRegularFile(file)) {
                        String fileName = file.getFileName().toString();
                        if (fileName.startsWith("distributed-lock-config.properties")) {
                            String serverName = extractServerNameFromBackup(fileName);
                            backupFiles.put(serverName, file);
                        }
                    }
                }
            }
            
            return new BackupMetadata(environment, timestamp, backupDir, backupFiles);
            
        } catch (Exception e) {
            logger.error("Failed to create backup metadata for: " + backupDir, e);
            return null;
        }
    }
    
    /**
     * Parse timestamp from backup directory name
     */
    private LocalDateTime parseTimestampFromDirName(String dirName) {
        try {
            // Expected format: yyyyMMdd-HHmmss
            DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyyMMdd-HHmmss");
            return LocalDateTime.parse(dirName, formatter);
        } catch (Exception e) {
            return null;
        }
    }
    
    /**
     * Extract server name from backup file name
     */
    private String extractServerNameFromBackup(String fileName) {
        if (fileName.equals("distributed-lock-config.properties.local")) {
            return "local";
        } else if (fileName.startsWith("distributed-lock-config.properties.")) {
            return fileName.substring("distributed-lock-config.properties.".length());
        }
        return "unknown";
    }
    
    /**
     * Create configuration backup
     */
    public BackupResult createBackup(String environment, String description) {
        logger.info("Creating configuration backup for environment: {}", environment);
        
        BackupResult result = new BackupResult(environment);
        
        try {
            String timestamp = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMdd-HHmmss"));
            Path backupDir = Paths.get(backupRoot, environment, timestamp);
            Files.createDirectories(backupDir);
            
            // Backup local configuration
            String configFile = configRoot + "/" + environment + "/distributed-lock-config.properties";
            Path localConfig = Paths.get(configFile);
            
            if (Files.exists(localConfig)) {
                Path localBackup = backupDir.resolve("distributed-lock-config.properties.local");
                Files.copy(localConfig, localBackup);
                result.addBackupFile("local", localBackup);
            }
            
            // Backup remote configurations (this would typically involve SSH/SCP)
            List<String> servers = getServersForEnvironment(environment);
            for (String server : servers) {
                if (backupRemoteConfiguration(environment, server, backupDir)) {
                    result.addBackupFile(server, backupDir.resolve("distributed-lock-config.properties." + server));
                }
            }
            
            // Create backup metadata file
            createBackupMetadataFile(backupDir, environment, description);
            
            // Update backup history
            BackupMetadata metadata = createBackupMetadata(environment, backupDir);
            if (metadata != null) {
                backupHistory.computeIfAbsent(environment, k -> new ArrayList<>()).add(0, metadata);
            }
            
            result.setSuccess(true);
            result.setBackupPath(backupDir.toString());
            
            logRollbackEvent("Backup created for " + environment + " environment: " + backupDir);
            logger.info("Configuration backup created successfully: {}", backupDir);
            
        } catch (Exception e) {
            logger.error("Failed to create configuration backup for environment: " + environment, e);
            result.setSuccess(false);
            result.setError("Backup creation failed: " + e.getMessage());
        }
        
        return result;
    }
    
    /**
     * Backup remote configuration (simulation - in real environment would use SSH/SCP)
     */
    private boolean backupRemoteConfiguration(String environment, String server, Path backupDir) {
        try {
            // This is a simulation - in real environment, you would use SSH/SCP to backup remote files
            logger.debug("Simulating backup of remote configuration from server: {}", server);
            
            // Create a dummy backup file for demonstration
            Path remoteBackup = backupDir.resolve("distributed-lock-config.properties." + server);
            String localConfigFile = configRoot + "/" + environment + "/distributed-lock-config.properties";
            
            if (Files.exists(Paths.get(localConfigFile))) {
                Files.copy(Paths.get(localConfigFile), remoteBackup);
                return true;
            }
            
            return false;
            
        } catch (Exception e) {
            logger.error("Failed to backup remote configuration from server: " + server, e);
            return false;
        }
    }
    
    /**
     * Get servers for environment
     */
    private List<String> getServersForEnvironment(String environment) {
        return switch (environment) {
            case "dev" -> List.of("dev-ws1", "dev-ws2", "dev-ws3");
            case "staging" -> List.of("staging-ws1", "staging-ws2", "staging-ws3");
            case "prod" -> List.of("prod-ws1", "prod-ws2", "prod-ws3", "prod-ws4", "prod-ws5");
            default -> List.of();
        };
    }
    
    /**
     * Create backup metadata file
     */
    private void createBackupMetadataFile(Path backupDir, String environment, String description) throws IOException {
        Path metadataFile = backupDir.resolve("backup-metadata.properties");
        
        Properties metadata = new Properties();
        metadata.setProperty("environment", environment);
        metadata.setProperty("timestamp", LocalDateTime.now().toString());
        metadata.setProperty("description", description != null ? description : "Automatic backup");
        metadata.setProperty("created.by", "ConfigurationRollbackManager");
        
        try (FileOutputStream fos = new FileOutputStream(metadataFile.toFile())) {
            metadata.store(fos, "Configuration Backup Metadata");
        }
    }
    
    /**
     * List available backups for environment
     */
    public List<BackupMetadata> listBackups(String environment) {
        return backupHistory.getOrDefault(environment, new ArrayList<>());
    }
    
    /**
     * Get latest backup for environment
     */
    public BackupMetadata getLatestBackup(String environment) {
        List<BackupMetadata> backups = listBackups(environment);
        return backups.isEmpty() ? null : backups.get(0);
    }
    
    /**
     * Get backup by timestamp
     */
    public BackupMetadata getBackupByTimestamp(String environment, LocalDateTime timestamp) {
        return listBackups(environment).stream()
            .filter(backup -> backup.getTimestamp().equals(timestamp))
            .findFirst()
            .orElse(null);
    }
    
    /**
     * Rollback to specific backup
     */
    public RollbackResult rollbackToBackup(String environment, LocalDateTime backupTimestamp, 
                                          boolean validateBeforeRollback, boolean restartServices) {
        
        logger.info("Starting rollback for environment: {} to backup: {}", environment, backupTimestamp);
        
        RollbackResult result = new RollbackResult(environment, backupTimestamp);
        
        try {
            // Find the backup
            BackupMetadata backup = getBackupByTimestamp(environment, backupTimestamp);
            if (backup == null) {
                result.setSuccess(false);
                result.setError("Backup not found for timestamp: " + backupTimestamp);
                return result;
            }
            
            // Validate backup before rollback
            if (validateBeforeRollback) {
                if (!validateBackup(backup)) {
                    result.setSuccess(false);
                    result.setError("Backup validation failed");
                    return result;
                }
            }
            
            // Create a backup of current state before rollback
            BackupResult preRollbackBackup = createBackup(environment, "Pre-rollback backup");
            if (preRollbackBackup.isSuccess()) {
                result.setPreRollbackBackupPath(preRollbackBackup.getBackupPath());
            }
            
            // Perform rollback operations
            List<CompletableFuture<RollbackTargetResult>> rollbackFutures = new ArrayList<>();
            
            for (Map.Entry<String, Path> entry : backup.getBackupFiles().entrySet()) {
                String target = entry.getKey();
                Path backupFile = entry.getValue();
                
                CompletableFuture<RollbackTargetResult> future = CompletableFuture.supplyAsync(
                    () -> rollbackTarget(environment, target, backupFile), executorService);
                rollbackFutures.add(future);
            }
            
            // Wait for all rollbacks to complete
            CompletableFuture<Void> allRollbacks = CompletableFuture.allOf(
                rollbackFutures.toArray(new CompletableFuture[0]));
            
            allRollbacks.join();
            
            // Collect results
            boolean allSuccessful = true;
            for (CompletableFuture<RollbackTargetResult> future : rollbackFutures) {
                RollbackTargetResult targetResult = future.get();
                result.addTargetResult(targetResult);
                
                if (!targetResult.isSuccess()) {
                    allSuccessful = false;
                }
            }
            
            result.setSuccess(allSuccessful);
            
            // Restart services if requested and rollback was successful
            if (restartServices && allSuccessful) {
                restartServicesAfterRollback(environment, result);
            }
            
            // Validate configuration after rollback
            if (allSuccessful) {
                validateConfigurationAfterRollback(environment, result);
            }
            
            // Log rollback result
            logRollbackResult(result);
            
        } catch (Exception e) {
            logger.error("Rollback failed for environment: " + environment, e);
            result.setSuccess(false);
            result.setError("Rollback exception: " + e.getMessage());
        }
        
        return result;
    }
    
    /**
     * Rollback to latest backup
     */
    public RollbackResult rollbackToLatest(String environment, boolean validateBeforeRollback, 
                                         boolean restartServices) {
        BackupMetadata latestBackup = getLatestBackup(environment);
        
        if (latestBackup == null) {
            RollbackResult result = new RollbackResult(environment, null);
            result.setSuccess(false);
            result.setError("No backups available for environment: " + environment);
            return result;
        }
        
        return rollbackToBackup(environment, latestBackup.getTimestamp(), 
                              validateBeforeRollback, restartServices);
    }
    
    /**
     * Validate backup before rollback
     */
    private boolean validateBackup(BackupMetadata backup) {
        try {
            // Check if backup directory exists
            if (!Files.exists(backup.getBackupDirectory())) {
                logger.error("Backup directory does not exist: {}", backup.getBackupDirectory());
                return false;
            }
            
            // Check if backup files exist
            for (Map.Entry<String, Path> entry : backup.getBackupFiles().entrySet()) {
                if (!Files.exists(entry.getValue())) {
                    logger.error("Backup file does not exist: {}", entry.getValue());
                    return false;
                }
                
                // Check file size (should not be empty)
                if (Files.size(entry.getValue()) == 0) {
                    logger.error("Backup file is empty: {}", entry.getValue());
                    return false;
                }
            }
            
            // Validate local backup configuration if available
            Path localBackup = backup.getBackupFiles().get("local");
            if (localBackup != null) {
                if (!validateBackupConfiguration(localBackup)) {
                    logger.error("Local backup configuration validation failed: {}", localBackup);
                    return false;
                }
            }
            
            return true;
            
        } catch (Exception e) {
            logger.error("Backup validation failed", e);
            return false;
        }
    }
    
    /**
     * Validate backup configuration file
     */
    private boolean validateBackupConfiguration(Path configFile) {
        try {
            Properties config = new Properties();
            try (FileInputStream fis = new FileInputStream(configFile.toFile())) {
                config.load(fis);
            }
            
            // Basic validation - check for required keys
            String[] requiredKeys = {
                "environment.name", "redis.host", "redis.port", "websocket.servers"
            };
            
            for (String key : requiredKeys) {
                if (!config.containsKey(key) || config.getProperty(key).trim().isEmpty()) {
                    logger.error("Missing required key in backup configuration: {}", key);
                    return false;
                }
            }
            
            return true;
            
        } catch (Exception e) {
            logger.error("Failed to validate backup configuration", e);
            return false;
        }
    }
    
    /**
     * Rollback specific target
     */
    private RollbackTargetResult rollbackTarget(String environment, String target, Path backupFile) {
        logger.info("Rolling back target: {} from backup: {}", target, backupFile);
        
        RollbackTargetResult result = new RollbackTargetResult(target);
        
        try {
            if ("local".equals(target)) {
                // Rollback local configuration
                String configFile = configRoot + "/" + environment + "/distributed-lock-config.properties";
                Files.copy(backupFile, Paths.get(configFile), StandardCopyOption.REPLACE_EXISTING);
                result.setSuccess(true);
                logger.info("Local configuration rolled back successfully");
            } else {
                // Rollback remote configuration (simulation - in real environment would use SSH/SCP)
                result = rollbackRemoteTarget(environment, target, backupFile);
            }
            
        } catch (Exception e) {
            logger.error("Failed to rollback target: " + target, e);
            result.setSuccess(false);
            result.setError("Rollback failed: " + e.getMessage());
        }
        
        return result;
    }
    
    /**
     * Rollback remote target (simulation)
     */
    private RollbackTargetResult rollbackRemoteTarget(String environment, String target, Path backupFile) {
        RollbackTargetResult result = new RollbackTargetResult(target);
        
        try {
            // This is a simulation - in real environment, you would use SSH/SCP to restore remote files
            logger.debug("Simulating rollback of remote target: {}", target);
            
            // Simulate successful rollback
            result.setSuccess(true);
            logger.info("Remote target {} rolled back successfully (simulated)", target);
            
        } catch (Exception e) {
            logger.error("Failed to rollback remote target: " + target, e);
            result.setSuccess(false);
            result.setError("Remote rollback failed: " + e.getMessage());
        }
        
        return result;
    }
    
    /**
     * Restart services after rollback
     */
    private void restartServicesAfterRollback(String environment, RollbackResult result) {
        logger.info("Restarting services after rollback for environment: {}", environment);
        
        List<String> servers = getServersForEnvironment(environment);
        
        for (String server : servers) {
            try {
                // This is a simulation - in real environment, you would restart actual services
                logger.debug("Simulating service restart on server: {}", server);
                
                // Simulate service restart delay
                Thread.sleep(1000);
                
                result.addServiceRestartResult(server, true, null);
                
            } catch (Exception e) {
                logger.error("Failed to restart service on server: " + server, e);
                result.addServiceRestartResult(server, false, e.getMessage());
            }
        }
    }
    
    /**
     * Validate configuration after rollback
     */
    private void validateConfigurationAfterRollback(String environment, RollbackResult result) {
        try {
            logger.info("Validating configuration after rollback for environment: {}", environment);
            
            String configFile = configRoot + "/" + environment + "/distributed-lock-config.properties";
            Properties config = new Properties();
            
            try (FileInputStream fis = new FileInputStream(configFile)) {
                config.load(fis);
            }
            
            // Basic validation
            List<String> validationErrors = new ArrayList<>();
            
            String[] requiredKeys = {
                "environment.name", "redis.host", "redis.port", "websocket.servers"
            };
            
            for (String key : requiredKeys) {
                if (!config.containsKey(key) || config.getProperty(key).trim().isEmpty()) {
                    validationErrors.add("Missing required key: " + key);
                }
            }
            
            // Environment consistency check
            String configEnvironment = config.getProperty("environment.name");
            String expectedEnvironment = switch (environment) {
                case "dev" -> "development";
                case "staging" -> "staging";
                case "prod" -> "production";
                default -> environment;
            };
            
            if (!expectedEnvironment.equals(configEnvironment)) {
                validationErrors.add("Environment mismatch: expected " + expectedEnvironment + 
                                   ", got " + configEnvironment);
            }
            
            if (validationErrors.isEmpty()) {
                result.setPostRollbackValidation(true, null);
                logger.info("Post-rollback validation passed for environment: {}", environment);
            } else {
                result.setPostRollbackValidation(false, String.join(", ", validationErrors));
                logger.error("Post-rollback validation failed for environment: {} - errors: {}", 
                           environment, validationErrors);
            }
            
        } catch (Exception e) {
            logger.error("Post-rollback validation failed with exception", e);
            result.setPostRollbackValidation(false, "Validation exception: " + e.getMessage());
        }
    }
    
    /**
     * Clean up old backups
     */
    public void cleanupOldBackups(String environment, int maxBackupsToKeep, int maxAgeInDays) {
        logger.info("Cleaning up old backups for environment: {} (keep: {}, max age: {} days)", 
                   environment, maxBackupsToKeep, maxAgeInDays);
        
        List<BackupMetadata> backups = listBackups(environment);
        LocalDateTime cutoffDate = LocalDateTime.now().minusDays(maxAgeInDays);
        
        // Keep the most recent backups and remove old ones
        for (int i = maxBackupsToKeep; i < backups.size(); i++) {
            BackupMetadata backup = backups.get(i);
            
            if (backup.getTimestamp().isBefore(cutoffDate)) {
                try {
                    deleteBackup(backup);
                    backups.remove(i);
                    i--; // Adjust index after removal
                } catch (Exception e) {
                    logger.error("Failed to delete backup: " + backup.getBackupDirectory(), e);
                }
            }
        }
        
        logRollbackEvent("Backup cleanup completed for " + environment + " environment");
    }
    
    /**
     * Delete backup
     */
    private void deleteBackup(BackupMetadata backup) throws IOException {
        Path backupDir = backup.getBackupDirectory();
        
        if (Files.exists(backupDir)) {
            // Delete all files in backup directory
            try (var files = Files.walk(backupDir)) {
                files.sorted((a, b) -> b.compareTo(a)) // Delete files before directories
                     .forEach(path -> {
                         try {
                             Files.delete(path);
                         } catch (IOException e) {
                             logger.error("Failed to delete backup file: " + path, e);
                         }
                     });
            }
            
            logger.info("Deleted backup: {}", backupDir);
        }
    }
    
    /**
     * Log rollback result
     */
    private void logRollbackResult(RollbackResult result) {
        String logMessage = String.format(
            "Rollback result: environment=%s, success=%s, targets=%d, timestamp=%s",
            result.getEnvironment(), result.isSuccess(), 
            result.getTargetResults().size(), result.getBackupTimestamp()
        );
        
        logRollbackEvent(logMessage);
        
        if (!result.isSuccess()) {
            logger.error("Rollback failed for {}: {}", result.getEnvironment(), result.getError());
        }
    }
    
    /**
     * Log rollback event
     */
    private void logRollbackEvent(String message) {
        try {
            String timestamp = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss"));
            String logEntry = String.format("[%s] %s%n", timestamp, message);
            
            Files.write(Paths.get(rollbackLogPath), logEntry.getBytes(), 
                StandardOpenOption.CREATE, StandardOpenOption.APPEND);
            
        } catch (Exception e) {
            logger.error("Failed to write rollback log", e);
        }
    }
    
    /**
     * Shutdown the rollback manager
     */
    public void shutdown() {
        executorService.shutdown();
    }
    
    // Inner classes for rollback management
    
    public static class BackupMetadata {
        private final String environment;
        private final LocalDateTime timestamp;
        private final Path backupDirectory;
        private final Map<String, Path> backupFiles;
        
        public BackupMetadata(String environment, LocalDateTime timestamp, 
                            Path backupDirectory, Map<String, Path> backupFiles) {
            this.environment = environment;
            this.timestamp = timestamp;
            this.backupDirectory = backupDirectory;
            this.backupFiles = new HashMap<>(backupFiles);
        }
        
        // Getters
        public String getEnvironment() { return environment; }
        public LocalDateTime getTimestamp() { return timestamp; }
        public Path getBackupDirectory() { return backupDirectory; }
        public Map<String, Path> getBackupFiles() { return backupFiles; }
    }
    
    public static class BackupResult {
        private final String environment;
        private final LocalDateTime timestamp;
        private boolean success = false;
        private String error;
        private String backupPath;
        private Map<String, Path> backupFiles = new HashMap<>();
        
        public BackupResult(String environment) {
            this.environment = environment;
            this.timestamp = LocalDateTime.now();
        }
        
        public void addBackupFile(String target, Path file) {
            backupFiles.put(target, file);
        }
        
        // Getters and setters
        public String getEnvironment() { return environment; }
        public LocalDateTime getTimestamp() { return timestamp; }
        public boolean isSuccess() { return success; }
        public void setSuccess(boolean success) { this.success = success; }
        public String getError() { return error; }
        public void setError(String error) { this.error = error; }
        public String getBackupPath() { return backupPath; }
        public void setBackupPath(String backupPath) { this.backupPath = backupPath; }
        public Map<String, Path> getBackupFiles() { return backupFiles; }
    }
    
    public static class RollbackResult {
        private final String environment;
        private final LocalDateTime rollbackTimestamp;
        private final LocalDateTime backupTimestamp;
        private boolean success = false;
        private String error;
        private String preRollbackBackupPath;
        private List<RollbackTargetResult> targetResults = new ArrayList<>();
        private Map<String, ServiceRestartResult> serviceRestartResults = new HashMap<>();
        private ValidationResult postRollbackValidation;
        
        public RollbackResult(String environment, LocalDateTime backupTimestamp) {
            this.environment = environment;
            this.rollbackTimestamp = LocalDateTime.now();
            this.backupTimestamp = backupTimestamp;
        }
        
        public void addTargetResult(RollbackTargetResult result) {
            targetResults.add(result);
        }
        
        public void addServiceRestartResult(String server, boolean success, String error) {
            serviceRestartResults.put(server, new ServiceRestartResult(server, success, error));
        }
        
        public void setPostRollbackValidation(boolean success, String error) {
            this.postRollbackValidation = new ValidationResult(success, error);
        }
        
        // Getters and setters
        public String getEnvironment() { return environment; }
        public LocalDateTime getRollbackTimestamp() { return rollbackTimestamp; }
        public LocalDateTime getBackupTimestamp() { return backupTimestamp; }
        public boolean isSuccess() { return success; }
        public void setSuccess(boolean success) { this.success = success; }
        public String getError() { return error; }
        public void setError(String error) { this.error = error; }
        public String getPreRollbackBackupPath() { return preRollbackBackupPath; }
        public void setPreRollbackBackupPath(String preRollbackBackupPath) { 
            this.preRollbackBackupPath = preRollbackBackupPath; 
        }
        public List<RollbackTargetResult> getTargetResults() { return targetResults; }
        public Map<String, ServiceRestartResult> getServiceRestartResults() { return serviceRestartResults; }
        public ValidationResult getPostRollbackValidation() { return postRollbackValidation; }
    }
    
    public static class RollbackTargetResult {
        private final String target;
        private final LocalDateTime rollbackTime;
        private boolean success = false;
        private String error;
        
        public RollbackTargetResult(String target) {
            this.target = target;
            this.rollbackTime = LocalDateTime.now();
        }
        
        // Getters and setters
        public String getTarget() { return target; }
        public LocalDateTime getRollbackTime() { return rollbackTime; }
        public boolean isSuccess() { return success; }
        public void setSuccess(boolean success) { this.success = success; }
        public String getError() { return error; }
        public void setError(String error) { this.error = error; }
    }
    
    public static class ServiceRestartResult {
        private final String server;
        private final boolean success;
        private final String error;
        
        public ServiceRestartResult(String server, boolean success, String error) {
            this.server = server;
            this.success = success;
            this.error = error;
        }
        
        // Getters
        public String getServer() { return server; }
        public boolean isSuccess() { return success; }
        public String getError() { return error; }
    }
    
    public static class ValidationResult {
        private final boolean success;
        private final String error;
        
        public ValidationResult(boolean success, String error) {
            this.success = success;
            this.error = error;
        }
        
        // Getters
        public boolean isSuccess() { return success; }
        public String getError() { return error; }
    }
}
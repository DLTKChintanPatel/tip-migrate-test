package com.tiptech.configmanagement.deployment;

import java.io.*;
import java.nio.file.*;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

/**
 * Configuration Deployment Manager for Distributed Lock System
 * Handles deployment of configurations across different environments
 * 
 * @author Configuration Management Agent
 * @version 1.0.0
 */
public class ConfigDeploymentManager {
    
    private static final Logger logger = LogManager.getLogger(ConfigDeploymentManager.class);
    
    private final ExecutorService executorService;
    private final String configRoot;
    private final String deploymentLogPath;
    private final Map<String, DeploymentTarget> deploymentTargets;
    
    public ConfigDeploymentManager(String configRoot, String deploymentLogPath) {
        this.configRoot = configRoot;
        this.deploymentLogPath = deploymentLogPath;
        this.executorService = Executors.newFixedThreadPool(5);
        this.deploymentTargets = initializeDeploymentTargets();
    }
    
    /**
     * Initialize deployment targets for each environment
     */
    private Map<String, DeploymentTarget> initializeDeploymentTargets() {
        Map<String, DeploymentTarget> targets = new HashMap<>();
        
        // Development environment targets
        targets.put("dev-server1", new DeploymentTarget("dev-server1", "dev-ws1.tiptech.local", 
            "/opt/tiptech/config", "tiptech", DeploymentMethod.SCP));
        targets.put("dev-server2", new DeploymentTarget("dev-server2", "dev-ws2.tiptech.local",
            "/opt/tiptech/config", "tiptech", DeploymentMethod.SCP));
        targets.put("dev-server3", new DeploymentTarget("dev-server3", "dev-ws3.tiptech.local",
            "/opt/tiptech/config", "tiptech", DeploymentMethod.SCP));
        
        // Staging environment targets
        targets.put("staging-server1", new DeploymentTarget("staging-server1", "staging-ws1.tiptech.local",
            "/opt/tiptech/config", "tiptech", DeploymentMethod.SCP));
        targets.put("staging-server2", new DeploymentTarget("staging-server2", "staging-ws2.tiptech.local",
            "/opt/tiptech/config", "tiptech", DeploymentMethod.SCP));
        targets.put("staging-server3", new DeploymentTarget("staging-server3", "staging-ws3.tiptech.local",
            "/opt/tiptech/config", "tiptech", DeploymentMethod.SCP));
        
        // Production environment targets
        targets.put("prod-server1", new DeploymentTarget("prod-server1", "prod-ws1.tiptech.local",
            "/opt/tiptech/config", "tiptech", DeploymentMethod.ANSIBLE));
        targets.put("prod-server2", new DeploymentTarget("prod-server2", "prod-ws2.tiptech.local",
            "/opt/tiptech/config", "tiptech", DeploymentMethod.ANSIBLE));
        targets.put("prod-server3", new DeploymentTarget("prod-server3", "prod-ws3.tiptech.local",
            "/opt/tiptech/config", "tiptech", DeploymentMethod.ANSIBLE));
        targets.put("prod-server4", new DeploymentTarget("prod-server4", "prod-ws4.tiptech.local",
            "/opt/tiptech/config", "tiptech", DeploymentMethod.ANSIBLE));
        targets.put("prod-server5", new DeploymentTarget("prod-server5", "prod-ws5.tiptech.local",
            "/opt/tiptech/config", "tiptech", DeploymentMethod.ANSIBLE));
        
        return targets;
    }
    
    /**
     * Deploy configuration to specific environment
     */
    public DeploymentResult deployConfiguration(String environment, String configVersion, 
                                              boolean performBackup, boolean validateBeforeDeployment) {
        
        logger.info("Starting configuration deployment for environment: {}, version: {}", 
                   environment, configVersion);
        
        DeploymentResult result = new DeploymentResult(environment, configVersion);
        
        try {
            // Pre-deployment validation
            if (validateBeforeDeployment) {
                if (!validateConfiguration(environment)) {
                    result.setSuccess(false);
                    result.addError("Configuration validation failed for environment: " + environment);
                    return result;
                }
            }
            
            // Get deployment targets for environment
            List<DeploymentTarget> targets = getDeploymentTargetsForEnvironment(environment);
            if (targets.isEmpty()) {
                result.setSuccess(false);
                result.addError("No deployment targets found for environment: " + environment);
                return result;
            }
            
            // Create backup if requested
            if (performBackup) {
                if (!createConfigurationBackup(environment, targets)) {
                    result.setSuccess(false);
                    result.addError("Failed to create configuration backup");
                    return result;
                }
            }
            
            // Deploy to all targets in parallel
            List<CompletableFuture<TargetDeploymentResult>> deploymentFutures = new ArrayList<>();
            
            for (DeploymentTarget target : targets) {
                CompletableFuture<TargetDeploymentResult> future = CompletableFuture.supplyAsync(
                    () -> deployToTarget(environment, configVersion, target), executorService);
                deploymentFutures.add(future);
            }
            
            // Wait for all deployments to complete
            CompletableFuture<Void> allDeployments = CompletableFuture.allOf(
                deploymentFutures.toArray(new CompletableFuture[0]));
            
            allDeployments.join();
            
            // Collect results
            boolean allSuccessful = true;
            for (CompletableFuture<TargetDeploymentResult> future : deploymentFutures) {
                TargetDeploymentResult targetResult = future.get();
                result.addTargetResult(targetResult);
                
                if (!targetResult.isSuccess()) {
                    allSuccessful = false;
                }
            }
            
            result.setSuccess(allSuccessful);
            
            // Post-deployment verification
            if (allSuccessful) {
                verifyDeployment(environment, targets, result);
            }
            
            // Log deployment result
            logDeploymentResult(result);
            
        } catch (Exception e) {
            logger.error("Deployment failed for environment: " + environment, e);
            result.setSuccess(false);
            result.addError("Deployment exception: " + e.getMessage());
        }
        
        return result;
    }
    
    /**
     * Deploy configuration to a specific target
     */
    private TargetDeploymentResult deployToTarget(String environment, String configVersion, 
                                                DeploymentTarget target) {
        
        logger.info("Deploying to target: {} ({})", target.getName(), target.getHost());
        
        TargetDeploymentResult result = new TargetDeploymentResult(target.getName());
        
        try {
            String configFile = configRoot + "/" + environment + "/distributed-lock-config.properties";
            
            // Check if config file exists
            if (!Files.exists(Paths.get(configFile))) {
                result.setSuccess(false);
                result.setError("Configuration file not found: " + configFile);
                return result;
            }
            
            // Deploy based on deployment method
            switch (target.getDeploymentMethod()) {
                case SCP:
                    result = deployViaScp(configFile, target);
                    break;
                case ANSIBLE:
                    result = deployViaAnsible(configFile, target, environment);
                    break;
                case RSYNC:
                    result = deployViaRsync(configFile, target);
                    break;
                default:
                    result.setSuccess(false);
                    result.setError("Unsupported deployment method: " + target.getDeploymentMethod());
            }
            
            // Verify deployment if successful
            if (result.isSuccess()) {
                if (!verifyTargetDeployment(target, environment)) {
                    result.setSuccess(false);
                    result.setError("Deployment verification failed");
                }
            }
            
        } catch (Exception e) {
            logger.error("Failed to deploy to target: " + target.getName(), e);
            result.setSuccess(false);
            result.setError("Deployment exception: " + e.getMessage());
        }
        
        return result;
    }
    
    /**
     * Deploy configuration via SCP
     */
    private TargetDeploymentResult deployViaScp(String configFile, DeploymentTarget target) {
        TargetDeploymentResult result = new TargetDeploymentResult(target.getName());
        
        try {
            String remoteFile = target.getConfigPath() + "/distributed-lock-config.properties";
            String command = String.format("scp %s %s@%s:%s", 
                configFile, target.getUsername(), target.getHost(), remoteFile);
            
            Process process = Runtime.getRuntime().exec(command);
            int exitCode = process.waitFor();
            
            if (exitCode == 0) {
                result.setSuccess(true);
                logger.info("Successfully deployed via SCP to: {}", target.getName());
            } else {
                result.setSuccess(false);
                result.setError("SCP deployment failed with exit code: " + exitCode);
                logger.error("SCP deployment failed for target: {}", target.getName());
            }
            
        } catch (Exception e) {
            result.setSuccess(false);
            result.setError("SCP deployment exception: " + e.getMessage());
            logger.error("SCP deployment exception for target: " + target.getName(), e);
        }
        
        return result;
    }
    
    /**
     * Deploy configuration via Ansible
     */
    private TargetDeploymentResult deployViaAnsible(String configFile, DeploymentTarget target, 
                                                   String environment) {
        TargetDeploymentResult result = new TargetDeploymentResult(target.getName());
        
        try {
            // Create temporary Ansible playbook
            String playbookContent = createAnsiblePlaybook(configFile, target, environment);
            String playbookFile = "/tmp/deploy-config-" + target.getName() + ".yml";
            Files.write(Paths.get(playbookFile), playbookContent.getBytes());
            
            String command = String.format("ansible-playbook -i \"%s,\" %s", 
                target.getHost(), playbookFile);
            
            Process process = Runtime.getRuntime().exec(command);
            int exitCode = process.waitFor();
            
            // Clean up temporary playbook
            Files.deleteIfExists(Paths.get(playbookFile));
            
            if (exitCode == 0) {
                result.setSuccess(true);
                logger.info("Successfully deployed via Ansible to: {}", target.getName());
            } else {
                result.setSuccess(false);
                result.setError("Ansible deployment failed with exit code: " + exitCode);
                logger.error("Ansible deployment failed for target: {}", target.getName());
            }
            
        } catch (Exception e) {
            result.setSuccess(false);
            result.setError("Ansible deployment exception: " + e.getMessage());
            logger.error("Ansible deployment exception for target: " + target.getName(), e);
        }
        
        return result;
    }
    
    /**
     * Deploy configuration via Rsync
     */
    private TargetDeploymentResult deployViaRsync(String configFile, DeploymentTarget target) {
        TargetDeploymentResult result = new TargetDeploymentResult(target.getName());
        
        try {
            String remoteLocation = String.format("%s@%s:%s/", 
                target.getUsername(), target.getHost(), target.getConfigPath());
            String command = String.format("rsync -avz %s %s", configFile, remoteLocation);
            
            Process process = Runtime.getRuntime().exec(command);
            int exitCode = process.waitFor();
            
            if (exitCode == 0) {
                result.setSuccess(true);
                logger.info("Successfully deployed via Rsync to: {}", target.getName());
            } else {
                result.setSuccess(false);
                result.setError("Rsync deployment failed with exit code: " + exitCode);
                logger.error("Rsync deployment failed for target: {}", target.getName());
            }
            
        } catch (Exception e) {
            result.setSuccess(false);
            result.setError("Rsync deployment exception: " + e.getMessage());
            logger.error("Rsync deployment exception for target: " + target.getName(), e);
        }
        
        return result;
    }
    
    /**
     * Create Ansible playbook for configuration deployment
     */
    private String createAnsiblePlaybook(String configFile, DeploymentTarget target, String environment) {
        return String.format("""
            ---
            - hosts: all
              become: yes
              vars:
                config_file: %s
                target_path: %s
                environment: %s
              tasks:
                - name: Create configuration directory
                  file:
                    path: "{{ target_path }}"
                    state: directory
                    owner: %s
                    group: %s
                    mode: '0755'
                
                - name: Backup existing configuration
                  copy:
                    src: "{{ target_path }}/distributed-lock-config.properties"
                    dest: "{{ target_path }}/distributed-lock-config.properties.bak.{{ ansible_date_time.epoch }}"
                    remote_src: yes
                  ignore_errors: yes
                
                - name: Deploy new configuration
                  copy:
                    src: "{{ config_file }}"
                    dest: "{{ target_path }}/distributed-lock-config.properties"
                    owner: %s
                    group: %s
                    mode: '0644'
                    backup: yes
                
                - name: Validate configuration syntax
                  shell: |
                    if ! grep -q "^environment.name=" "{{ target_path }}/distributed-lock-config.properties"; then
                      echo "Invalid configuration: missing environment.name"
                      exit 1
                    fi
                
                - name: Restart distributed lock service
                  systemd:
                    name: distributed-lock-service
                    state: restarted
                  ignore_errors: yes
            """, 
            configFile, target.getConfigPath(), environment, 
            target.getUsername(), target.getUsername(),
            target.getUsername(), target.getUsername());
    }
    
    /**
     * Validate configuration before deployment
     */
    private boolean validateConfiguration(String environment) {
        try {
            String validationScript = configRoot + "/../validation/validate-config.sh";
            String command = String.format("%s %s", validationScript, environment);
            
            Process process = Runtime.getRuntime().exec(command);
            int exitCode = process.waitFor();
            
            return exitCode == 0;
            
        } catch (Exception e) {
            logger.error("Configuration validation failed", e);
            return false;
        }
    }
    
    /**
     * Create configuration backup
     */
    private boolean createConfigurationBackup(String environment, List<DeploymentTarget> targets) {
        try {
            String timestamp = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMdd-HHmmss"));
            String backupDir = configRoot + "/../backup/" + environment + "/" + timestamp;
            
            Files.createDirectories(Paths.get(backupDir));
            
            // Backup local configuration
            String configFile = configRoot + "/" + environment + "/distributed-lock-config.properties";
            String backupFile = backupDir + "/distributed-lock-config.properties.local";
            Files.copy(Paths.get(configFile), Paths.get(backupFile));
            
            // Backup remote configurations
            for (DeploymentTarget target : targets) {
                try {
                    String remoteBackupFile = backupDir + "/distributed-lock-config.properties." + target.getName();
                    String command = String.format("scp %s@%s:%s/distributed-lock-config.properties %s",
                        target.getUsername(), target.getHost(), target.getConfigPath(), remoteBackupFile);
                    
                    Process process = Runtime.getRuntime().exec(command);
                    process.waitFor();
                    
                } catch (Exception e) {
                    logger.warn("Failed to backup configuration from target: " + target.getName(), e);
                }
            }
            
            logger.info("Configuration backup created: {}", backupDir);
            return true;
            
        } catch (Exception e) {
            logger.error("Failed to create configuration backup", e);
            return false;
        }
    }
    
    /**
     * Get deployment targets for specific environment
     */
    private List<DeploymentTarget> getDeploymentTargetsForEnvironment(String environment) {
        List<DeploymentTarget> targets = new ArrayList<>();
        
        String prefix = switch (environment) {
            case "dev", "development" -> "dev-server";
            case "staging", "stg" -> "staging-server";
            case "prod", "production" -> "prod-server";
            default -> "";
        };
        
        if (!prefix.isEmpty()) {
            for (Map.Entry<String, DeploymentTarget> entry : deploymentTargets.entrySet()) {
                if (entry.getKey().startsWith(prefix)) {
                    targets.add(entry.getValue());
                }
            }
        }
        
        return targets;
    }
    
    /**
     * Verify deployment to specific target
     */
    private boolean verifyTargetDeployment(DeploymentTarget target, String environment) {
        try {
            String command = String.format("ssh %s@%s 'test -f %s/distributed-lock-config.properties'",
                target.getUsername(), target.getHost(), target.getConfigPath());
            
            Process process = Runtime.getRuntime().exec(command);
            int exitCode = process.waitFor();
            
            return exitCode == 0;
            
        } catch (Exception e) {
            logger.error("Failed to verify deployment to target: " + target.getName(), e);
            return false;
        }
    }
    
    /**
     * Verify deployment across all targets
     */
    private void verifyDeployment(String environment, List<DeploymentTarget> targets, 
                                DeploymentResult result) {
        
        logger.info("Verifying deployment for environment: {}", environment);
        
        int successCount = 0;
        int totalCount = targets.size();
        
        for (DeploymentTarget target : targets) {
            if (verifyTargetDeployment(target, environment)) {
                successCount++;
            } else {
                result.addWarning("Verification failed for target: " + target.getName());
            }
        }
        
        logger.info("Deployment verification: {}/{} targets verified successfully", 
                   successCount, totalCount);
        
        if (successCount < totalCount) {
            result.addWarning(String.format("Only %d out of %d targets verified successfully", 
                successCount, totalCount));
        }
    }
    
    /**
     * Log deployment result
     */
    private void logDeploymentResult(DeploymentResult result) {
        try {
            String timestamp = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss"));
            String logEntry = String.format("[%s] Environment: %s, Version: %s, Success: %s, Targets: %d%n",
                timestamp, result.getEnvironment(), result.getConfigVersion(), 
                result.isSuccess(), result.getTargetResults().size());
            
            Files.write(Paths.get(deploymentLogPath), logEntry.getBytes(), 
                StandardOpenOption.CREATE, StandardOpenOption.APPEND);
            
        } catch (Exception e) {
            logger.error("Failed to log deployment result", e);
        }
    }
    
    /**
     * Shutdown the deployment manager
     */
    public void shutdown() {
        executorService.shutdown();
    }
    
    // Inner classes for deployment management
    
    public static class DeploymentTarget {
        private final String name;
        private final String host;
        private final String configPath;
        private final String username;
        private final DeploymentMethod deploymentMethod;
        
        public DeploymentTarget(String name, String host, String configPath, 
                              String username, DeploymentMethod deploymentMethod) {
            this.name = name;
            this.host = host;
            this.configPath = configPath;
            this.username = username;
            this.deploymentMethod = deploymentMethod;
        }
        
        // Getters
        public String getName() { return name; }
        public String getHost() { return host; }
        public String getConfigPath() { return configPath; }
        public String getUsername() { return username; }
        public DeploymentMethod getDeploymentMethod() { return deploymentMethod; }
    }
    
    public enum DeploymentMethod {
        SCP, ANSIBLE, RSYNC
    }
    
    public static class DeploymentResult {
        private final String environment;
        private final String configVersion;
        private final LocalDateTime deploymentTime;
        private boolean success = false;
        private List<String> errors = new ArrayList<>();
        private List<String> warnings = new ArrayList<>();
        private List<TargetDeploymentResult> targetResults = new ArrayList<>();
        
        public DeploymentResult(String environment, String configVersion) {
            this.environment = environment;
            this.configVersion = configVersion;
            this.deploymentTime = LocalDateTime.now();
        }
        
        // Getters and setters
        public String getEnvironment() { return environment; }
        public String getConfigVersion() { return configVersion; }
        public LocalDateTime getDeploymentTime() { return deploymentTime; }
        public boolean isSuccess() { return success; }
        public void setSuccess(boolean success) { this.success = success; }
        public List<String> getErrors() { return errors; }
        public void addError(String error) { this.errors.add(error); }
        public List<String> getWarnings() { return warnings; }
        public void addWarning(String warning) { this.warnings.add(warning); }
        public List<TargetDeploymentResult> getTargetResults() { return targetResults; }
        public void addTargetResult(TargetDeploymentResult result) { this.targetResults.add(result); }
    }
    
    public static class TargetDeploymentResult {
        private final String targetName;
        private final LocalDateTime deploymentTime;
        private boolean success = false;
        private String error;
        
        public TargetDeploymentResult(String targetName) {
            this.targetName = targetName;
            this.deploymentTime = LocalDateTime.now();
        }
        
        // Getters and setters
        public String getTargetName() { return targetName; }
        public LocalDateTime getDeploymentTime() { return deploymentTime; }
        public boolean isSuccess() { return success; }
        public void setSuccess(boolean success) { this.success = success; }
        public String getError() { return error; }
        public void setError(String error) { this.error = error; }
    }
}
// LINT_TAG Source Control Integration Specialist - Repository Health Monitor
package com.tiptech.tipqaweb.sourcecontrol;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.stereotype.Component;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.scheduling.annotation.Scheduled;

import java.time.Duration;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.stream.Collectors;

/**
 * Repository Health Monitor for Status Reporting
 * 
 * Provides comprehensive repository health monitoring:
 * - Repository activity tracking
 * - Code quality metrics
 * - Commit frequency analysis
 * - Branch health assessment
 * - Security vulnerability tracking
 * - Performance metrics
 * - Health score calculation
 * - Alert generation
 * - Trend analysis
 * - Automated health reports
 */
@Component
public class RepositoryHealthMonitor {
    
    private static final Logger logger = LogManager.getLogger(RepositoryHealthMonitor.class);
    private static final Logger healthLogger = LogManager.getLogger("REPOSITORY_HEALTH");
    private static final Logger alertLogger = LogManager.getLogger("HEALTH_ALERTS");
    
    @Value("${git.health.check.interval.hours:6}")
    private int healthCheckIntervalHours;
    
    @Value("${git.health.inactive.days.warning:7}")
    private int inactiveDaysWarning;
    
    @Value("${git.health.inactive.days.critical:30}")
    private int inactiveDaysCritical;
    
    @Value("${git.health.low.commit.frequency.warning:5}")
    private int lowCommitFrequencyWarning;
    
    @Value("${git.health.large.repo.size.mb:500}")
    private long largeRepoSizeMB;
    
    @Value("${git.health.many.branches.warning:20}")
    private int manyBranchesWarning;
    
    @Value("${git.health.security.score.warning:70}")
    private int securityScoreWarning;
    
    // Repository health data
    private final Map<String, RepositoryHealth> repositoryHealthMap = new ConcurrentHashMap<>();
    
    // Health metrics history
    private final Map<String, List<HealthMetricsSnapshot>> metricsHistory = new ConcurrentHashMap<>();
    
    // Alert subscriptions
    private final List<HealthAlertListener> alertListeners = new ArrayList<>();
    
    public enum HealthStatus {
        HEALTHY("Healthy", "#28a745"),
        WARNING("Warning", "#ffc107"), 
        CRITICAL("Critical", "#dc3545"),
        UNKNOWN("Unknown", "#6c757d");
        
        public final String displayName;
        public final String colorCode;
        
        HealthStatus(String displayName, String colorCode) {
            this.displayName = displayName;
            this.colorCode = colorCode;
        }
    }
    
    public enum HealthCategory {
        ACTIVITY("Repository Activity"),
        CODE_QUALITY("Code Quality"),
        SECURITY("Security"),
        PERFORMANCE("Performance"),
        MAINTENANCE("Maintenance");
        
        public final String displayName;
        
        HealthCategory(String displayName) {
            this.displayName = displayName;
        }
    }
    
    /**
     * Initialize the repository health monitor
     */
    public void initialize() {
        logger.info("Initializing Repository Health Monitor");
        
        try {
            // Load existing health data
            loadHealthData();
            
            logger.info("Repository Health Monitor initialized - monitoring {} repositories", 
                       repositoryHealthMap.size());
            
        } catch (Exception e) {
            logger.error("Error initializing Repository Health Monitor", e);
            throw new RuntimeException("Failed to initialize Repository Health Monitor", e);
        }
    }
    
    /**
     * Update repository health based on scan result
     */
    public void updateRepositoryHealth(GitRepositoryService.Repository repository, 
                                     GitRepositoryService.RepositoryScanResult scanResult) {
        String repoKey = generateRepositoryKey(repository.fullName);
        
        logger.debug("Updating health for repository: {}", repository.fullName);
        
        RepositoryHealth health = repositoryHealthMap.computeIfAbsent(repoKey, k -> new RepositoryHealth());
        
        // Update basic repository info
        health.repository = repository;
        health.lastUpdated = Instant.now();
        
        // Analyze activity metrics
        analyzeActivityHealth(health, scanResult);
        
        // Analyze code quality
        analyzeCodeQuality(health, scanResult);
        
        // Analyze security
        analyzeSecurityHealth(health, scanResult);
        
        // Analyze performance
        analyzePerformanceHealth(health, scanResult);
        
        // Analyze maintenance
        analyzeMaintenanceHealth(health, scanResult);
        
        // Calculate overall health score
        calculateOverallHealth(health);
        
        // Check for alerts
        checkHealthAlerts(health);
        
        // Create metrics snapshot
        createMetricsSnapshot(health);
        
        healthLogger.info("Updated health for {}: {} (score: {})", 
                         repository.fullName, health.overallStatus, health.healthScore);
    }
    
    /**
     * Get repository health status
     */
    public GitRepositoryService.RepositoryHealthStatus getRepositoryHealth(String owner, String repoName) {
        String fullName = owner + "/" + repoName;
        String repoKey = generateRepositoryKey(fullName);
        RepositoryHealth health = repositoryHealthMap.get(repoKey);
        
        if (health == null) {
            GitRepositoryService.RepositoryHealthStatus status = new GitRepositoryService.RepositoryHealthStatus();
            status.owner = owner;
            status.repoName = repoName;
            status.status = HealthStatus.UNKNOWN.displayName;
            status.healthIssues = Arrays.asList("Repository not monitored");
            status.lastChecked = Instant.now();
            return status;
        }
        
        return convertToHealthStatus(health);
    }
    
    /**
     * Get all monitored repositories
     */
    public List<GitRepositoryService.Repository> getMonitoredRepositories() {
        return repositoryHealthMap.values().stream()
            .map(health -> health.repository)
            .filter(Objects::nonNull)
            .collect(Collectors.toList());
    }
    
    /**
     * Get repositories by health status
     */
    public List<RepositoryHealth> getRepositoriesByStatus(HealthStatus status) {
        return repositoryHealthMap.values().stream()
            .filter(health -> health.overallStatus == status)
            .collect(Collectors.toList());
    }
    
    /**
     * Get health summary statistics
     */
    public HealthSummaryStatistics getHealthSummary() {
        HealthSummaryStatistics summary = new HealthSummaryStatistics();
        
        Map<HealthStatus, Long> statusCounts = repositoryHealthMap.values().stream()
            .collect(Collectors.groupingBy(
                health -> health.overallStatus,
                Collectors.counting()
            ));
        
        summary.totalRepositories = repositoryHealthMap.size();
        summary.healthyCount = statusCounts.getOrDefault(HealthStatus.HEALTHY, 0L).intValue();
        summary.warningCount = statusCounts.getOrDefault(HealthStatus.WARNING, 0L).intValue();
        summary.criticalCount = statusCounts.getOrDefault(HealthStatus.CRITICAL, 0L).intValue();
        summary.unknownCount = statusCounts.getOrDefault(HealthStatus.UNKNOWN, 0L).intValue();
        
        if (summary.totalRepositories > 0) {
            summary.averageHealthScore = repositoryHealthMap.values().stream()
                .mapToInt(health -> health.healthScore)
                .average()
                .orElse(0.0);
        }
        
        return summary;
    }
    
    /**
     * Get health trends for a repository
     */
    public List<HealthMetricsSnapshot> getHealthTrends(String owner, String repoName, int days) {
        String fullName = owner + "/" + repoName;
        String repoKey = generateRepositoryKey(fullName);
        
        List<HealthMetricsSnapshot> history = metricsHistory.get(repoKey);
        if (history == null) {
            return Collections.emptyList();
        }
        
        Instant cutoff = Instant.now().minus(days, ChronoUnit.DAYS);
        return history.stream()
            .filter(snapshot -> snapshot.timestamp.isAfter(cutoff))
            .collect(Collectors.toList());
    }
    
    /**
     * Add health alert listener
     */
    public void addAlertListener(HealthAlertListener listener) {
        alertListeners.add(listener);
        logger.info("Added health alert listener: {}", listener.getClass().getSimpleName());
    }
    
    /**
     * Generate health report
     */
    public HealthReport generateHealthReport(String owner, String repoName) {
        String fullName = owner + "/" + repoName;
        String repoKey = generateRepositoryKey(fullName);
        RepositoryHealth health = repositoryHealthMap.get(repoKey);
        
        if (health == null) {
            return null;
        }
        
        HealthReport report = new HealthReport();
        report.repository = health.repository;
        report.overallStatus = health.overallStatus;
        report.healthScore = health.healthScore;
        report.reportTimestamp = Instant.now();
        
        // Add category details
        report.categoryScores = new HashMap<>();
        report.categoryScores.put(HealthCategory.ACTIVITY, health.activityScore);
        report.categoryScores.put(HealthCategory.CODE_QUALITY, health.codeQualityScore);
        report.categoryScores.put(HealthCategory.SECURITY, health.securityScore);
        report.categoryScores.put(HealthCategory.PERFORMANCE, health.performanceScore);
        report.categoryScores.put(HealthCategory.MAINTENANCE, health.maintenanceScore);
        
        // Add issues and recommendations
        report.issues = new ArrayList<>(health.issues);
        report.recommendations = new ArrayList<>(health.recommendations);
        
        // Add trends
        report.trends = getHealthTrends(owner, repoName, 30);
        
        return report;
    }
    
    /**
     * Scheduled health check
     */
    @Scheduled(fixedRateString = "#{${git.health.check.interval.hours:6} * 60 * 60 * 1000}")
    public void performScheduledHealthCheck() {
        logger.info("Performing scheduled health check for {} repositories", repositoryHealthMap.size());
        
        int healthyCount = 0;
        int warningCount = 0;
        int criticalCount = 0;
        
        for (RepositoryHealth health : repositoryHealthMap.values()) {
            try {
                // Recalculate health metrics
                recalculateHealth(health);
                
                switch (health.overallStatus) {
                    case HEALTHY:
                        healthyCount++;
                        break;
                    case WARNING:
                        warningCount++;
                        break;
                    case CRITICAL:
                        criticalCount++;
                        break;
                }
                
            } catch (Exception e) {
                logger.error("Error during scheduled health check for repository: {}", 
                           health.repository != null ? health.repository.fullName : "unknown", e);
            }
        }
        
        healthLogger.info("Scheduled health check completed: {} healthy, {} warning, {} critical", 
                         healthyCount, warningCount, criticalCount);
    }
    
    // Private helper methods
    
    private void loadHealthData() {
        // Implementation would load existing health data from database or file storage
        logger.info("Loading existing health data");
    }
    
    private String generateRepositoryKey(String fullName) {
        return fullName.toLowerCase();
    }
    
    private void analyzeActivityHealth(RepositoryHealth health, GitRepositoryService.RepositoryScanResult scanResult) {
        int activityScore = 100;
        
        // Check last activity
        if (health.repository.updatedAt != null) {
            long daysSinceUpdate = ChronoUnit.DAYS.between(health.repository.updatedAt, Instant.now());
            
            if (daysSinceUpdate > inactiveDaysCritical) {
                activityScore -= 50;
                health.issues.add("Repository has been inactive for " + daysSinceUpdate + " days");
            } else if (daysSinceUpdate > inactiveDaysWarning) {
                activityScore -= 25;
                health.issues.add("Repository has low activity (" + daysSinceUpdate + " days since last update)");
            }
        }
        
        // Check commit frequency
        if (scanResult.commits != null) {
            int recentCommits = (int) scanResult.commits.stream()
                .filter(commit -> commit.date.isAfter(Instant.now().minus(30, ChronoUnit.DAYS)))
                .count();
            
            if (recentCommits < lowCommitFrequencyWarning) {
                activityScore -= 20;
                health.issues.add("Low commit frequency: " + recentCommits + " commits in last 30 days");
            }
            
            health.commitFrequency = recentCommits;
        }
        
        // Check branch activity
        if (scanResult.branches != null) {
            health.branchCount = scanResult.branches.size();
            
            if (health.branchCount > manyBranchesWarning) {
                activityScore -= 10;
                health.issues.add("Many branches may indicate poor maintenance: " + health.branchCount + " branches");
            }
        }
        
        health.activityScore = Math.max(0, activityScore);
    }
    
    private void analyzeCodeQuality(RepositoryHealth health, GitRepositoryService.RepositoryScanResult scanResult) {
        int qualityScore = 100;
        
        // Analyze file structure
        if (scanResult.fileTree != null) {
            boolean hasReadme = scanResult.fileTree.stream()
                .anyMatch(file -> file.path.toLowerCase().startsWith("readme"));
            if (!hasReadme) {
                qualityScore -= 15;
                health.issues.add("Missing README file");
                health.recommendations.add("Add a comprehensive README file");
            }
            
            boolean hasGitignore = scanResult.fileTree.stream()
                .anyMatch(file -> file.path.equals(".gitignore"));
            if (!hasGitignore) {
                qualityScore -= 10;
                health.issues.add("Missing .gitignore file");
                health.recommendations.add("Add appropriate .gitignore file");
            }
            
            // Check for large files
            long largeFileCount = scanResult.fileTree.stream()
                .filter(file -> file.size > 10 * 1024 * 1024) // 10MB
                .count();
            if (largeFileCount > 0) {
                qualityScore -= 20;
                health.issues.add("Repository contains " + largeFileCount + " large files (>10MB)");
                health.recommendations.add("Consider using Git LFS for large files");
            }
        }
        
        // Check repository size
        if (health.repository.size > largeRepoSizeMB * 1024) {
            qualityScore -= 15;
            health.issues.add("Large repository size: " + (health.repository.size / 1024) + " MB");
            health.recommendations.add("Consider repository cleanup or splitting");
        }
        
        health.codeQualityScore = Math.max(0, qualityScore);
    }
    
    private void analyzeSecurityHealth(RepositoryHealth health, GitRepositoryService.RepositoryScanResult scanResult) {
        int securityScore = 100;
        
        // Check security scan results
        if (scanResult.securityScanResult != null) {
            if (scanResult.securityScanResult.hasVulnerabilities) {
                securityScore -= 30;
                health.issues.add("Security vulnerabilities detected");
                health.recommendations.add("Review and fix security vulnerabilities");
            }
            
            if (scanResult.securityScanResult.hasSecretsExposed) {
                securityScore -= 50;
                health.issues.add("Exposed secrets detected");
                health.recommendations.add("Remove exposed secrets and rotate credentials");
            }
            
            if (scanResult.securityScanResult.hasInsecureDependencies) {
                securityScore -= 25;
                health.issues.add("Insecure dependencies detected");
                health.recommendations.add("Update dependencies to secure versions");
            }
        }
        
        // Check if repository is private for sensitive projects
        if (!health.repository.isPrivate && health.repository.description != null && 
            (health.repository.description.toLowerCase().contains("internal") || 
             health.repository.description.toLowerCase().contains("private"))) {
            securityScore -= 40;
            health.issues.add("Repository appears to be internal but is public");
            health.recommendations.add("Consider making repository private");
        }
        
        health.securityScore = Math.max(0, securityScore);
    }
    
    private void analyzePerformanceHealth(RepositoryHealth health, GitRepositoryService.RepositoryScanResult scanResult) {
        int performanceScore = 100;
        
        // Repository size impact on performance
        if (health.repository.size > largeRepoSizeMB * 1024 * 2) {
            performanceScore -= 30;
            health.issues.add("Very large repository may impact clone performance");
            health.recommendations.add("Consider repository optimization or archiving old data");
        }
        
        // Too many branches can impact performance
        if (health.branchCount > manyBranchesWarning * 2) {
            performanceScore -= 20;
            health.issues.add("Excessive number of branches may impact performance");
            health.recommendations.add("Clean up stale branches");
        }
        
        health.performanceScore = Math.max(0, performanceScore);
    }
    
    private void analyzeMaintenanceHealth(RepositoryHealth health, GitRepositoryService.RepositoryScanResult scanResult) {
        int maintenanceScore = 100;
        
        // Check for stale branches
        if (scanResult.branches != null && scanResult.branches.size() > 10) {
            // This is a simplified check - in reality, we'd check branch ages
            maintenanceScore -= 15;
            health.issues.add("Many branches may indicate maintenance issues");
            health.recommendations.add("Review and clean up stale branches");
        }
        
        // Check for regular maintenance patterns
        if (scanResult.commits != null) {
            boolean hasRecentMerges = scanResult.commits.stream()
                .anyMatch(commit -> commit.message.toLowerCase().contains("merge"));
            
            if (!hasRecentMerges && scanResult.commits.size() > 10) {
                maintenanceScore -= 10;
                health.recommendations.add("Consider using pull requests for better code review");
            }
        }
        
        health.maintenanceScore = Math.max(0, maintenanceScore);
    }
    
    private void calculateOverallHealth(RepositoryHealth health) {
        // Weighted average of all category scores
        double totalScore = (health.activityScore * 0.25) + 
                           (health.codeQualityScore * 0.20) + 
                           (health.securityScore * 0.30) + 
                           (health.performanceScore * 0.15) + 
                           (health.maintenanceScore * 0.10);
        
        health.healthScore = (int) totalScore;
        
        // Determine overall status
        if (health.healthScore >= 80) {
            health.overallStatus = HealthStatus.HEALTHY;
        } else if (health.healthScore >= 60) {
            health.overallStatus = HealthStatus.WARNING;
        } else {
            health.overallStatus = HealthStatus.CRITICAL;
        }
        
        // Override status if there are critical security issues
        if (health.securityScore < securityScoreWarning) {
            health.overallStatus = HealthStatus.CRITICAL;
        }
    }
    
    private void checkHealthAlerts(RepositoryHealth health) {
        List<HealthAlert> alerts = new ArrayList<>();
        
        // Check for status changes
        HealthStatus previousStatus = health.previousStatus;
        if (previousStatus != null && previousStatus != health.overallStatus) {
            if (health.overallStatus == HealthStatus.CRITICAL) {
                alerts.add(new HealthAlert(
                    HealthAlert.AlertType.STATUS_DEGRADED,
                    "Repository " + health.repository.fullName + " status changed to CRITICAL",
                    health.repository.fullName,
                    health.overallStatus
                ));
            } else if (health.overallStatus == HealthStatus.WARNING && previousStatus == HealthStatus.HEALTHY) {
                alerts.add(new HealthAlert(
                    HealthAlert.AlertType.STATUS_DEGRADED,
                    "Repository " + health.repository.fullName + " status changed to WARNING",
                    health.repository.fullName,
                    health.overallStatus
                ));
            } else if (health.overallStatus == HealthStatus.HEALTHY && previousStatus != HealthStatus.HEALTHY) {
                alerts.add(new HealthAlert(
                    HealthAlert.AlertType.STATUS_IMPROVED,
                    "Repository " + health.repository.fullName + " status improved to HEALTHY",
                    health.repository.fullName,
                    health.overallStatus
                ));
            }
        }
        
        health.previousStatus = health.overallStatus;
        
        // Send alerts to listeners
        for (HealthAlert alert : alerts) {
            notifyAlertListeners(alert);
        }
    }
    
    private void notifyAlertListeners(HealthAlert alert) {
        for (HealthAlertListener listener : alertListeners) {
            try {
                listener.onHealthAlert(alert);
            } catch (Exception e) {
                logger.error("Error notifying health alert listener", e);
            }
        }
        
        alertLogger.info("Health alert: {} - {}", alert.type, alert.message);
    }
    
    private void createMetricsSnapshot(RepositoryHealth health) {
        String repoKey = generateRepositoryKey(health.repository.fullName);
        List<HealthMetricsSnapshot> history = metricsHistory.computeIfAbsent(repoKey, k -> new ArrayList<>());
        
        HealthMetricsSnapshot snapshot = new HealthMetricsSnapshot();
        snapshot.timestamp = Instant.now();
        snapshot.healthScore = health.healthScore;
        snapshot.activityScore = health.activityScore;
        snapshot.codeQualityScore = health.codeQualityScore;
        snapshot.securityScore = health.securityScore;
        snapshot.performanceScore = health.performanceScore;
        snapshot.maintenanceScore = health.maintenanceScore;
        
        history.add(snapshot);
        
        // Keep only last 100 snapshots
        if (history.size() > 100) {
            history.remove(0);
        }
    }
    
    private GitRepositoryService.RepositoryHealthStatus convertToHealthStatus(RepositoryHealth health) {
        GitRepositoryService.RepositoryHealthStatus status = new GitRepositoryService.RepositoryHealthStatus();
        status.owner = health.repository.fullName.split("/")[0];
        status.repoName = health.repository.fullName.split("/")[1];
        status.status = health.overallStatus.displayName;
        status.commitFrequency = health.commitFrequency;
        status.branchCount = health.branchCount;
        
        if (health.repository.updatedAt != null) {
            status.lastActivityHours = ChronoUnit.HOURS.between(health.repository.updatedAt, Instant.now());
        }
        
        status.healthIssues = new ArrayList<>(health.issues);
        status.lastChecked = health.lastUpdated;
        
        return status;
    }
    
    private void recalculateHealth(RepositoryHealth health) {
        // This would trigger a new scan or recalculate based on existing data
        // For now, just update the timestamp
        health.lastUpdated = Instant.now();
    }
    
    // Data classes
    
    public static class RepositoryHealth {
        public GitRepositoryService.Repository repository;
        public HealthStatus overallStatus = HealthStatus.UNKNOWN;
        public HealthStatus previousStatus;
        public int healthScore = 0;
        public int activityScore = 0;
        public int codeQualityScore = 0;
        public int securityScore = 0;
        public int performanceScore = 0;
        public int maintenanceScore = 0;
        public int commitFrequency = 0;
        public int branchCount = 0;
        public List<String> issues = new ArrayList<>();
        public List<String> recommendations = new ArrayList<>();
        public Instant lastUpdated;
    }
    
    public static class HealthMetricsSnapshot {
        public Instant timestamp;
        public int healthScore;
        public int activityScore;
        public int codeQualityScore;
        public int securityScore;
        public int performanceScore;
        public int maintenanceScore;
    }
    
    public static class HealthSummaryStatistics {
        public int totalRepositories;
        public int healthyCount;
        public int warningCount;
        public int criticalCount;
        public int unknownCount;
        public double averageHealthScore;
    }
    
    public static class HealthReport {
        public GitRepositoryService.Repository repository;
        public HealthStatus overallStatus;
        public int healthScore;
        public Map<HealthCategory, Integer> categoryScores;
        public List<String> issues;
        public List<String> recommendations;
        public List<HealthMetricsSnapshot> trends;
        public Instant reportTimestamp;
    }
    
    public static class HealthAlert {
        public enum AlertType {
            STATUS_DEGRADED,
            STATUS_IMPROVED,
            SECURITY_ISSUE,
            PERFORMANCE_ISSUE
        }
        
        public AlertType type;
        public String message;
        public String repositoryName;
        public HealthStatus status;
        public Instant timestamp;
        
        public HealthAlert(AlertType type, String message, String repositoryName, HealthStatus status) {
            this.type = type;
            this.message = message;
            this.repositoryName = repositoryName;
            this.status = status;
            this.timestamp = Instant.now();
        }
    }
    
    public interface HealthAlertListener {
        void onHealthAlert(HealthAlert alert);
    }
}
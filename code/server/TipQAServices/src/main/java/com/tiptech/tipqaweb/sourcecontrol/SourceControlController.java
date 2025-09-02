// LINT_TAG Source Control Integration Specialist - REST Controller
package com.tiptech.tipqaweb.sourcecontrol;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.concurrent.CompletableFuture;

/**
 * Source Control REST Controller
 * 
 * Provides REST API endpoints for source control integration:
 * - Repository management and operations
 * - Health monitoring and reporting
 * - Security scanning and compliance
 * - Multi-repository coordination
 * - Webhook management
 * - Cache operations
 * - Analytics and reporting
 */
@RestController
@RequestMapping("/api/sourcecontrol")
@CrossOrigin(origins = "*", maxAge = 3600)
public class SourceControlController {
    
    private static final Logger logger = LogManager.getLogger(SourceControlController.class);
    private static final Logger auditLogger = LogManager.getLogger("API_AUDIT");
    
    @Autowired
    private GitRepositoryService gitRepositoryService;
    
    @Autowired
    private RepositoryHealthMonitor healthMonitor;
    
    @Autowired
    private RepositorySecurityScanner securityScanner;
    
    @Autowired
    private MultiRepositoryCoordinator multiRepoCoordinator;
    
    @Autowired
    private RepositoryCache repositoryCache;
    
    // Repository Operations
    
    @PostMapping("/providers/connect")
    public ResponseEntity<GitRepositoryService.GitProvider> connectToProvider(
            @RequestBody ConnectProviderRequest request,
            Authentication authentication) {
        
        auditLogger.info("Connect provider request: {} by user: {}", 
                        request.providerType, authentication.getName());
        
        try {
            GitRepositoryService.GitProvider provider = gitRepositoryService.connectToProvider(
                request.providerType, request.customUrl, request.username
            );
            
            return ResponseEntity.ok(provider);
            
        } catch (Exception e) {
            logger.error("Error connecting to provider: {}", request.providerType, e);
            return ResponseEntity.badRequest().build();
        }
    }
    
    @GetMapping("/repositories")
    public ResponseEntity<List<GitRepositoryService.Repository>> getAllRepositories(
            @RequestParam GitRepositoryService.GitProviderType providerType,
            @RequestParam String username,
            @RequestParam(defaultValue = "false") boolean forceRefresh,
            Authentication authentication) {
        
        try {
            List<GitRepositoryService.Repository> repositories = 
                gitRepositoryService.getAllRepositories(providerType, username);
            
            auditLogger.info("Retrieved {} repositories for provider: {} user: {} by: {}", 
                           repositories.size(), providerType, username, authentication.getName());
            
            return ResponseEntity.ok(repositories);
            
        } catch (Exception e) {
            logger.error("Error retrieving repositories for provider: {} user: {}", 
                        providerType, username, e);
            return ResponseEntity.internalServerError().build();
        }
    }
    
    @GetMapping("/repositories/detail")
    public ResponseEntity<GitRepositoryService.Repository> getRepository(
            @RequestParam GitRepositoryService.GitProviderType providerType,
            @RequestParam String username,
            @RequestParam String owner,
            @RequestParam String repoName,
            Authentication authentication) {
        
        try {
            GitRepositoryService.Repository repository = 
                gitRepositoryService.getRepository(providerType, username, owner, repoName);
            
            return ResponseEntity.ok(repository);
            
        } catch (Exception e) {
            logger.error("Error retrieving repository: {}/{}", owner, repoName, e);
            return ResponseEntity.notFound().build();
        }
    }
    
    @GetMapping("/repositories/branches")
    public ResponseEntity<List<GitRepositoryService.Branch>> getRepositoryBranches(
            @RequestParam GitRepositoryService.GitProviderType providerType,
            @RequestParam String username,
            @RequestParam String owner,
            @RequestParam String repoName) {
        
        try {
            List<GitRepositoryService.Branch> branches = 
                gitRepositoryService.getRepositoryBranches(providerType, username, owner, repoName);
            
            return ResponseEntity.ok(branches);
            
        } catch (Exception e) {
            logger.error("Error retrieving branches for repository: {}/{}", owner, repoName, e);
            return ResponseEntity.internalServerError().build();
        }
    }
    
    @GetMapping("/repositories/commits")
    public ResponseEntity<List<GitRepositoryService.Commit>> getCommitHistory(
            @RequestParam GitRepositoryService.GitProviderType providerType,
            @RequestParam String username,
            @RequestParam String owner,
            @RequestParam String repoName,
            @RequestParam String branch,
            @RequestParam(defaultValue = "50") int limit) {
        
        try {
            List<GitRepositoryService.Commit> commits = 
                gitRepositoryService.getCommitHistory(providerType, username, owner, repoName, branch, limit);
            
            return ResponseEntity.ok(commits);
            
        } catch (Exception e) {
            logger.error("Error retrieving commits for repository: {}/{} branch: {}", 
                        owner, repoName, branch, e);
            return ResponseEntity.internalServerError().build();
        }
    }
    
    @GetMapping("/repositories/files/content")
    public ResponseEntity<GitRepositoryService.FileContent> getFileContent(
            @RequestParam GitRepositoryService.GitProviderType providerType,
            @RequestParam String username,
            @RequestParam String owner,
            @RequestParam String repoName,
            @RequestParam String filePath,
            @RequestParam(defaultValue = "main") String branch) {
        
        try {
            GitRepositoryService.FileContent fileContent = 
                gitRepositoryService.getFileContent(providerType, username, owner, repoName, filePath, branch);
            
            return ResponseEntity.ok(fileContent);
            
        } catch (Exception e) {
            logger.error("Error retrieving file content: {}/{}/{}", owner, repoName, filePath, e);
            return ResponseEntity.notFound().build();
        }
    }
    
    @PostMapping("/repositories/scan")
    public ResponseEntity<CompletableFuture<GitRepositoryService.RepositoryScanResult>> scanRepository(
            @RequestBody ScanRepositoryRequest request,
            Authentication authentication) {
        
        auditLogger.info("Repository scan request: {}/{} by user: {}", 
                        request.owner, request.repoName, authentication.getName());
        
        try {
            CompletableFuture<GitRepositoryService.RepositoryScanResult> scanResult = 
                gitRepositoryService.scanRepository(request.providerType, request.username, 
                                                   request.owner, request.repoName);
            
            return ResponseEntity.accepted().body(scanResult);
            
        } catch (Exception e) {
            logger.error("Error starting repository scan: {}/{}", request.owner, request.repoName, e);
            return ResponseEntity.badRequest().build();
        }
    }
    
    // Health Monitoring
    
    @GetMapping("/health/repository")
    public ResponseEntity<GitRepositoryService.RepositoryHealthStatus> getRepositoryHealth(
            @RequestParam String owner,
            @RequestParam String repoName) {
        
        try {
            GitRepositoryService.RepositoryHealthStatus health = 
                healthMonitor.getRepositoryHealth(owner, repoName);
            
            return ResponseEntity.ok(health);
            
        } catch (Exception e) {
            logger.error("Error retrieving repository health: {}/{}", owner, repoName, e);
            return ResponseEntity.internalServerError().build();
        }
    }
    
    @GetMapping("/health/summary")
    public ResponseEntity<RepositoryHealthMonitor.HealthSummaryStatistics> getHealthSummary() {
        try {
            RepositoryHealthMonitor.HealthSummaryStatistics summary = healthMonitor.getHealthSummary();
            return ResponseEntity.ok(summary);
            
        } catch (Exception e) {
            logger.error("Error retrieving health summary", e);
            return ResponseEntity.internalServerError().build();
        }
    }
    
    @GetMapping("/health/report")
    public ResponseEntity<RepositoryHealthMonitor.HealthReport> getHealthReport(
            @RequestParam String owner,
            @RequestParam String repoName) {
        
        try {
            RepositoryHealthMonitor.HealthReport report = 
                healthMonitor.generateHealthReport(owner, repoName);
            
            if (report != null) {
                return ResponseEntity.ok(report);
            } else {
                return ResponseEntity.notFound().build();
            }
            
        } catch (Exception e) {
            logger.error("Error generating health report: {}/{}", owner, repoName, e);
            return ResponseEntity.internalServerError().build();
        }
    }
    
    // Security Operations
    
    @PostMapping("/security/check")
    public ResponseEntity<GitRepositoryService.SecurityComplianceResult> performSecurityCheck(
            @RequestBody SecurityCheckRequest request,
            Authentication authentication) {
        
        auditLogger.info("Security check request: {}/{} by user: {}", 
                        request.owner, request.repoName, authentication.getName());
        
        try {
            GitRepositoryService.SecurityComplianceResult result = 
                gitRepositoryService.performSecurityCheck(request.providerType, request.username, 
                                                         request.owner, request.repoName);
            
            return ResponseEntity.ok(result);
            
        } catch (Exception e) {
            logger.error("Error performing security check: {}/{}", request.owner, request.repoName, e);
            return ResponseEntity.internalServerError().build();
        }
    }
    
    @GetMapping("/security/scan/result")
    public ResponseEntity<RepositorySecurityScanner.SecurityScanResult> getSecurityScanResult(
            @RequestParam String repositoryId) {
        
        try {
            RepositorySecurityScanner.SecurityScanResult result = 
                securityScanner.getSecurityScanResult(repositoryId);
            
            if (result != null) {
                return ResponseEntity.ok(result);
            } else {
                return ResponseEntity.notFound().build();
            }
            
        } catch (Exception e) {
            logger.error("Error retrieving security scan result: {}", repositoryId, e);
            return ResponseEntity.internalServerError().build();
        }
    }
    
    @PostMapping("/security/summary")
    public ResponseEntity<RepositorySecurityScanner.SecuritySummary> getSecuritySummary(
            @RequestBody SecuritySummaryRequest request) {
        
        try {
            RepositorySecurityScanner.SecuritySummary summary = 
                securityScanner.getSecuritySummary(request.repositoryIds);
            
            return ResponseEntity.ok(summary);
            
        } catch (Exception e) {
            logger.error("Error retrieving security summary", e);
            return ResponseEntity.internalServerError().build();
        }
    }
    
    // Multi-Repository Operations
    
    @PostMapping("/groups/create")
    public ResponseEntity<Void> createRepositoryGroup(
            @RequestBody CreateGroupRequest request,
            Authentication authentication) {
        
        auditLogger.info("Create repository group request: {} by user: {}", 
                        request.groupName, authentication.getName());
        
        try {
            multiRepoCoordinator.createRepositoryGroup(request.groupName, request.groupType, 
                                                      request.description, request.repositoryIds);
            
            return ResponseEntity.ok().build();
            
        } catch (Exception e) {
            logger.error("Error creating repository group: {}", request.groupName, e);
            return ResponseEntity.badRequest().build();
        }
    }
    
    @GetMapping("/groups")
    public ResponseEntity<List<MultiRepositoryCoordinator.RepositoryGroup>> getRepositoryGroups() {
        try {
            List<MultiRepositoryCoordinator.RepositoryGroup> groups = 
                multiRepoCoordinator.getAllRepositoryGroups();
            
            return ResponseEntity.ok(groups);
            
        } catch (Exception e) {
            logger.error("Error retrieving repository groups", e);
            return ResponseEntity.internalServerError().build();
        }
    }
    
    @PostMapping("/operations/bulk-scan")
    public ResponseEntity<CompletableFuture<MultiRepositoryCoordinator.OperationResult>> performBulkScan(
            @RequestBody BulkOperationRequest request,
            Authentication authentication) {
        
        auditLogger.info("Bulk scan request: {} by user: {}", 
                        request.groupName, authentication.getName());
        
        try {
            CompletableFuture<MultiRepositoryCoordinator.OperationResult> operation = 
                multiRepoCoordinator.performBulkScan(request.groupName);
            
            return ResponseEntity.accepted().body(operation);
            
        } catch (Exception e) {
            logger.error("Error starting bulk scan: {}", request.groupName, e);
            return ResponseEntity.badRequest().build();
        }
    }
    
    @PostMapping("/operations/apply-policy")
    public ResponseEntity<CompletableFuture<MultiRepositoryCoordinator.OperationResult>> applyEnterprisePolicy(
            @RequestBody ApplyPolicyRequest request,
            Authentication authentication) {
        
        auditLogger.info("Apply policy request: {} to group {} by user: {}", 
                        request.policyId, request.groupName, authentication.getName());
        
        try {
            CompletableFuture<MultiRepositoryCoordinator.OperationResult> operation = 
                multiRepoCoordinator.applyEnterprisePolicy(request.policyId, request.groupName);
            
            return ResponseEntity.accepted().body(operation);
            
        } catch (Exception e) {
            logger.error("Error applying policy: {} to group: {}", request.policyId, request.groupName, e);
            return ResponseEntity.badRequest().build();
        }
    }
    
    @PostMapping("/operations/setup-webhooks")
    public ResponseEntity<CompletableFuture<MultiRepositoryCoordinator.OperationResult>> setupGroupWebhooks(
            @RequestBody SetupWebhooksRequest request,
            Authentication authentication) {
        
        auditLogger.info("Setup webhooks request: {} by user: {}", 
                        request.groupName, authentication.getName());
        
        try {
            CompletableFuture<MultiRepositoryCoordinator.OperationResult> operation = 
                multiRepoCoordinator.setupGroupWebhooks(request.groupName, request.webhookUrl, request.events);
            
            return ResponseEntity.accepted().body(operation);
            
        } catch (Exception e) {
            logger.error("Error setting up webhooks for group: {}", request.groupName, e);
            return ResponseEntity.badRequest().build();
        }
    }
    
    @GetMapping("/operations/status")
    public ResponseEntity<MultiRepositoryCoordinator.OperationStatus> getOperationStatus(
            @RequestParam String operationId) {
        
        try {
            MultiRepositoryCoordinator.OperationStatus status = 
                multiRepoCoordinator.getOperationStatus(operationId);
            
            return ResponseEntity.ok(status);
            
        } catch (Exception e) {
            logger.error("Error retrieving operation status: {}", operationId, e);
            return ResponseEntity.internalServerError().build();
        }
    }
    
    // Analytics and Reporting
    
    @GetMapping("/analytics/enterprise-report")
    public ResponseEntity<MultiRepositoryCoordinator.EnterpriseRepositoryReport> generateEnterpriseReport(
            Authentication authentication) {
        
        auditLogger.info("Enterprise report request by user: {}", authentication.getName());
        
        try {
            MultiRepositoryCoordinator.EnterpriseRepositoryReport report = 
                multiRepoCoordinator.generateEnterpriseReport();
            
            return ResponseEntity.ok(report);
            
        } catch (Exception e) {
            logger.error("Error generating enterprise report", e);
            return ResponseEntity.internalServerError().build();
        }
    }
    
    @GetMapping("/analytics/dependencies")
    public ResponseEntity<MultiRepositoryCoordinator.DependencyAnalysisResult> analyzeDependencies(
            @RequestParam String repositoryId) {
        
        try {
            MultiRepositoryCoordinator.DependencyAnalysisResult result = 
                multiRepoCoordinator.analyzeDependencies(repositoryId);
            
            return ResponseEntity.ok(result);
            
        } catch (Exception e) {
            logger.error("Error analyzing dependencies for repository: {}", repositoryId, e);
            return ResponseEntity.internalServerError().build();
        }
    }
    
    // Cache Management
    
    @GetMapping("/cache/statistics")
    public ResponseEntity<RepositoryCache.CacheStatistics> getCacheStatistics() {
        try {
            RepositoryCache.CacheStatistics stats = repositoryCache.getCacheStatistics();
            return ResponseEntity.ok(stats);
            
        } catch (Exception e) {
            logger.error("Error retrieving cache statistics", e);
            return ResponseEntity.internalServerError().build();
        }
    }
    
    @PostMapping("/cache/clear")
    public ResponseEntity<Void> clearCache(@RequestParam(required = false) String pattern) {
        try {
            if (pattern != null) {
                repositoryCache.invalidateByPattern(pattern);
            } else {
                repositoryCache.clearAll();
            }
            
            return ResponseEntity.ok().build();
            
        } catch (Exception e) {
            logger.error("Error clearing cache", e);
            return ResponseEntity.internalServerError().build();
        }
    }
    
    @PostMapping("/cache/warmup")
    public ResponseEntity<Void> warmUpCache(@RequestBody CacheWarmupRequest request) {
        try {
            repositoryCache.warmUpCache(request.repositoryKeys);
            return ResponseEntity.ok().build();
            
        } catch (Exception e) {
            logger.error("Error warming up cache", e);
            return ResponseEntity.internalServerError().build();
        }
    }
    
    // Request/Response DTOs
    
    public static class ConnectProviderRequest {
        public GitRepositoryService.GitProviderType providerType;
        public String customUrl;
        public String username;
    }
    
    public static class ScanRepositoryRequest {
        public GitRepositoryService.GitProviderType providerType;
        public String username;
        public String owner;
        public String repoName;
    }
    
    public static class SecurityCheckRequest {
        public GitRepositoryService.GitProviderType providerType;
        public String username;
        public String owner;
        public String repoName;
    }
    
    public static class SecuritySummaryRequest {
        public List<String> repositoryIds;
    }
    
    public static class CreateGroupRequest {
        public String groupName;
        public MultiRepositoryCoordinator.GroupType groupType;
        public String description;
        public List<String> repositoryIds;
    }
    
    public static class BulkOperationRequest {
        public String groupName;
    }
    
    public static class ApplyPolicyRequest {
        public String policyId;
        public String groupName;
    }
    
    public static class SetupWebhooksRequest {
        public String groupName;
        public String webhookUrl;
        public List<String> events;
    }
    
    public static class CacheWarmupRequest {
        public List<String> repositoryKeys;
    }
}
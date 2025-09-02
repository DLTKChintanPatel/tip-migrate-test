// LINT_TAG Source Control Integration Specialist - Integration Test
package com.tiptech.tipqaweb.sourcecontrol;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.test.context.junit.jupiter.SpringJUnitConfig;

import com.tiptech.tipqaweb.security.credentials.SecureCredentialManager;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

import java.util.Arrays;
import java.util.List;
import java.util.concurrent.CompletableFuture;

/**
 * Integration Test for Source Control Components
 * 
 * Tests the complete source control integration system:
 * - Component initialization and configuration
 * - Service integration and communication
 * - Error handling and fallback mechanisms
 * - Performance and caching behavior
 * - Security and authentication integration
 */
@ExtendWith(MockitoExtension.class)
@SpringJUnitConfig(SourceControlConfiguration.class)
public class SourceControlIntegrationTest {
    
    @Mock
    private SecureCredentialManager mockCredentialManager;
    
    private GitRepositoryService gitRepositoryService;
    private RepositoryCache repositoryCache;
    private GitWebhookManager webhookManager;
    private RepositoryHealthMonitor healthMonitor;
    private RepositorySecurityScanner securityScanner;
    private MultiRepositoryCoordinator multiRepoCoordinator;
    
    @BeforeEach
    void setUp() throws Exception {
        // Initialize components
        repositoryCache = new RepositoryCache();
        repositoryCache.initialize();
        
        webhookManager = new GitWebhookManager();
        webhookManager.initialize();
        
        healthMonitor = new RepositoryHealthMonitor();
        healthMonitor.initialize();
        
        securityScanner = new RepositorySecurityScanner();
        securityScanner.initialize();
        
        multiRepoCoordinator = new MultiRepositoryCoordinator();
        // Mock dependencies for coordinator
        
        gitRepositoryService = new GitRepositoryService();
        // Mock credential manager
        when(mockCredentialManager.retrieveGitApiCredential(anyString(), anyString(), anyString()))
            .thenReturn(new SecureCredentialManager.GitCredential("mock-token", "mock-user"));
    }
    
    @Test
    void testComponentInitialization() {
        // Test that all components initialize successfully
        assertNotNull(repositoryCache);
        assertNotNull(webhookManager);
        assertNotNull(healthMonitor);
        assertNotNull(securityScanner);
        assertNotNull(multiRepoCoordinator);
        assertNotNull(gitRepositoryService);
    }
    
    @Test
    void testRepositoryCacheOperations() {
        // Test cache functionality
        String cacheKey = "test-repo-key";
        GitRepositoryService.Repository testRepo = createTestRepository();
        
        // Test caching
        repositoryCache.cacheRepository(cacheKey, testRepo);
        
        // Test retrieval
        GitRepositoryService.Repository cachedRepo = repositoryCache.getRepository(cacheKey);
        assertNotNull(cachedRepo);
        assertEquals(testRepo.name, cachedRepo.name);
        assertEquals(testRepo.fullName, cachedRepo.fullName);
        
        // Test cache statistics
        RepositoryCache.CacheStatistics stats = repositoryCache.getCacheStatistics();
        assertNotNull(stats);
        assertTrue(stats.memoryEntries > 0);
    }
    
    @Test
    void testWebhookManagement() {
        // Test webhook registration
        String provider = "GITHUB";
        String owner = "test-owner";
        String repoName = "test-repo";
        String webhookId = "webhook-123";
        List<String> events = Arrays.asList("push", "pull_request");
        
        // Mock provider
        GitRepositoryService.GitProvider mockProvider = new GitRepositoryService.GitProvider(
            GitRepositoryService.GitProviderType.GITHUB,
            "https://api.github.com",
            new SecureCredentialManager.GitCredential("token", "user"),
            "test-user"
        );
        
        // Register webhook
        webhookManager.registerWebhook(mockProvider, owner, repoName, webhookId, events);
        
        // Verify registration
        List<GitWebhookManager.WebhookRegistration> registrations = webhookManager.getWebhookRegistrations();
        assertFalse(registrations.isEmpty());
        
        GitWebhookManager.WebhookRegistration registration = registrations.get(0);
        assertEquals(provider, registration.provider);
        assertEquals(owner, registration.owner);
        assertEquals(repoName, registration.repoName);
        assertEquals(webhookId, registration.webhookId);
        assertTrue(registration.isActive);
        
        // Test webhook statistics
        GitWebhookManager.WebhookStatistics stats = webhookManager.getWebhookStatistics();
        assertNotNull(stats);
        assertEquals(1, stats.activeRegistrations);
    }
    
    @Test
    void testHealthMonitoring() {
        // Create test repository and scan result
        GitRepositoryService.Repository testRepo = createTestRepository();
        GitRepositoryService.RepositoryScanResult scanResult = createTestScanResult(testRepo);
        
        // Update health
        healthMonitor.updateRepositoryHealth(testRepo, scanResult);
        
        // Test health retrieval
        GitRepositoryService.RepositoryHealthStatus health = 
            healthMonitor.getRepositoryHealth("test-owner", "test-repo");
        
        assertNotNull(health);
        assertEquals("test-owner", health.owner);
        assertEquals("test-repo", health.repoName);
        assertNotNull(health.status);
        
        // Test health summary
        RepositoryHealthMonitor.HealthSummaryStatistics summary = healthMonitor.getHealthSummary();
        assertNotNull(summary);
        assertTrue(summary.totalRepositories > 0);
        
        // Test monitored repositories
        List<GitRepositoryService.Repository> monitored = healthMonitor.getMonitoredRepositories();
        assertNotNull(monitored);
        assertFalse(monitored.isEmpty());
    }
    
    @Test
    void testSecurityScanning() {
        // Create test data
        GitRepositoryService.Repository testRepo = createTestRepository();
        List<GitRepositoryService.FileTree> fileTree = createTestFileTree();
        
        // Perform security scan
        RepositorySecurityScanner.SecurityScanResult scanResult = 
            securityScanner.scanRepository(testRepo, fileTree);
        
        assertNotNull(scanResult);
        assertEquals(testRepo.fullName, scanResult.repositoryId);
        assertNotNull(scanResult.scanTimestamp);
        assertTrue(scanResult.securityScore >= 0 && scanResult.securityScore <= 100);
        
        // Test security summary
        List<String> repoIds = Arrays.asList(testRepo.fullName);
        RepositorySecurityScanner.SecuritySummary summary = 
            securityScanner.getSecuritySummary(repoIds);
        
        assertNotNull(summary);
        assertEquals(1, summary.totalRepositories);
        assertEquals(1, summary.scannedRepositories);
    }
    
    @Test
    void testMultiRepositoryCoordination() {
        // Test repository group creation
        String groupName = "test-group";
        MultiRepositoryCoordinator.GroupType groupType = MultiRepositoryCoordinator.GroupType.TEAM;
        String description = "Test group description";
        List<String> repositoryIds = Arrays.asList("repo1", "repo2", "repo3");
        
        multiRepoCoordinator.createRepositoryGroup(groupName, groupType, description, repositoryIds);
        
        // Verify group creation
        List<MultiRepositoryCoordinator.RepositoryGroup> groups = 
            multiRepoCoordinator.getAllRepositoryGroups();
        
        assertNotNull(groups);
        boolean groupFound = groups.stream()
            .anyMatch(group -> groupName.equals(group.name));
        assertTrue(groupFound);
        
        // Test repositories in group
        List<String> reposInGroup = multiRepoCoordinator.getRepositoriesInGroup(groupName);
        assertNotNull(reposInGroup);
        assertEquals(repositoryIds.size(), reposInGroup.size());
        assertTrue(reposInGroup.containsAll(repositoryIds));
    }
    
    @Test
    void testEnterpriseReporting() {
        // Setup test data
        setupTestRepositoryGroups();
        
        // Generate enterprise report
        MultiRepositoryCoordinator.EnterpriseRepositoryReport report = 
            multiRepoCoordinator.generateEnterpriseReport();
        
        assertNotNull(report);
        assertNotNull(report.reportDate);
        assertTrue(report.totalGroups >= 0);
        assertTrue(report.totalRepositories >= 0);
        assertNotNull(report.groupsByType);
        assertNotNull(report.repositoriesByProvider);
    }
    
    @Test
    void testDependencyAnalysis() {
        // Setup test dependencies
        String repoId = "test-repo";
        multiRepoCoordinator.addRepositoryDependency(repoId, "dependency-repo-1");
        multiRepoCoordinator.addRepositoryDependency(repoId, "dependency-repo-2");
        
        // Analyze dependencies
        MultiRepositoryCoordinator.DependencyAnalysisResult analysis = 
            multiRepoCoordinator.analyzeDependencies(repoId);
        
        assertNotNull(analysis);
        assertEquals(repoId, analysis.repositoryId);
        assertNotNull(analysis.directDependencies);
        assertNotNull(analysis.transitiveDependencies);
        assertNotNull(analysis.dependentRepositories);
        assertTrue(analysis.impactScore >= 0);
        assertNotNull(analysis.analysisTime);
    }
    
    @Test
    void testCachePerformance() {
        // Test cache performance with multiple operations
        long startTime = System.currentTimeMillis();
        
        // Perform multiple cache operations
        for (int i = 0; i < 100; i++) {
            String key = "perf-test-" + i;
            GitRepositoryService.Repository repo = createTestRepository();
            repo.name = "repo-" + i;
            
            repositoryCache.cacheRepository(key, repo);
            GitRepositoryService.Repository retrieved = repositoryCache.getRepository(key);
            assertNotNull(retrieved);
        }
        
        long endTime = System.currentTimeMillis();
        long duration = endTime - startTime;
        
        // Cache operations should be fast
        assertTrue(duration < 1000, "Cache operations took too long: " + duration + "ms");
        
        // Verify cache statistics show good performance
        RepositoryCache.CacheStatistics stats = repositoryCache.getCacheStatistics();
        assertTrue(stats.repositoryHitRate > 0.0);
    }
    
    @Test
    void testErrorHandling() {
        // Test error handling in various scenarios
        
        // Test invalid repository access
        try {
            GitRepositoryService.RepositoryHealthStatus health = 
                healthMonitor.getRepositoryHealth("nonexistent-owner", "nonexistent-repo");
            
            assertNotNull(health);
            assertEquals("Repository not monitored", health.healthIssues.get(0));
        } catch (Exception e) {
            fail("Error handling should not throw exceptions");
        }
        
        // Test cache with null values
        GitRepositoryService.Repository nullRepo = repositoryCache.getRepository("nonexistent-key");
        assertNull(nullRepo);
        
        // Test operation status for nonexistent operation
        MultiRepositoryCoordinator.OperationStatus status = 
            multiRepoCoordinator.getOperationStatus("nonexistent-operation");
        assertNotNull(status);
        assertEquals("NOT_FOUND", status.status);
    }
    
    @Test
    void testIntegrationWithSecurityFramework() {
        // Test that security framework integration works
        verify(mockCredentialManager, atLeastOnce()).retrieveGitApiCredential(anyString(), anyString(), anyString());
        
        // Test credential retrieval
        assertDoesNotThrow(() -> {
            SecureCredentialManager.GitCredential credential = 
                mockCredentialManager.retrieveGitApiCredential("GITHUB", "test-user", "test-purpose");
            assertNotNull(credential);
        });
    }
    
    // Helper methods
    
    private GitRepositoryService.Repository createTestRepository() {
        GitRepositoryService.Repository repo = new GitRepositoryService.Repository();
        repo.id = "test-repo-id";
        repo.name = "test-repo";
        repo.fullName = "test-owner/test-repo";
        repo.description = "Test repository description";
        repo.htmlUrl = "https://github.com/test-owner/test-repo";
        repo.cloneUrl = "https://github.com/test-owner/test-repo.git";
        repo.sshUrl = "git@github.com:test-owner/test-repo.git";
        repo.defaultBranch = "main";
        repo.isPrivate = false;
        repo.language = "Java";
        repo.size = 1024;
        repo.starCount = 10;
        repo.forkCount = 5;
        repo.provider = GitRepositoryService.GitProviderType.GITHUB;
        repo.providerId = "test-provider";
        return repo;
    }
    
    private GitRepositoryService.RepositoryScanResult createTestScanResult(GitRepositoryService.Repository repo) {
        GitRepositoryService.RepositoryScanResult scanResult = new GitRepositoryService.RepositoryScanResult();
        scanResult.repository = repo;
        scanResult.branches = Arrays.asList(createTestBranch());
        scanResult.commits = Arrays.asList(createTestCommit());
        scanResult.fileTree = createTestFileTree();
        scanResult.securityScanResult = createTestSecurityScanResult();
        return scanResult;
    }
    
    private GitRepositoryService.Branch createTestBranch() {
        GitRepositoryService.Branch branch = new GitRepositoryService.Branch();
        branch.name = "main";
        branch.commitSha = "abc123def456";
        branch.commitUrl = "https://github.com/test-owner/test-repo/commit/abc123def456";
        branch.protected_ = true;
        return branch;
    }
    
    private GitRepositoryService.Commit createTestCommit() {
        GitRepositoryService.Commit commit = new GitRepositoryService.Commit();
        commit.sha = "abc123def456";
        commit.message = "Test commit message";
        commit.author = "Test Author";
        commit.authorEmail = "test@example.com";
        commit.url = "https://github.com/test-owner/test-repo/commit/abc123def456";
        return commit;
    }
    
    private List<GitRepositoryService.FileTree> createTestFileTree() {
        GitRepositoryService.FileTree file1 = new GitRepositoryService.FileTree();
        file1.path = "README.md";
        file1.type = "blob";
        file1.size = 1024;
        file1.sha = "file1-sha";
        
        GitRepositoryService.FileTree file2 = new GitRepositoryService.FileTree();
        file2.path = "src/Main.java";
        file2.type = "blob";
        file2.size = 2048;
        file2.sha = "file2-sha";
        
        return Arrays.asList(file1, file2);
    }
    
    private RepositorySecurityScanner.SecurityScanResult createTestSecurityScanResult() {
        RepositorySecurityScanner.SecurityScanResult securityResult = 
            new RepositorySecurityScanner.SecurityScanResult();
        securityResult.repositoryId = "test-owner/test-repo";
        securityResult.securityScore = 85;
        securityResult.hasVulnerabilities = false;
        securityResult.hasSecretsExposed = false;
        securityResult.hasInsecureDependencies = false;
        securityResult.scannerVersion = "1.0";
        return securityResult;
    }
    
    private void setupTestRepositoryGroups() {
        multiRepoCoordinator.createRepositoryGroup(
            "frontend-team", 
            MultiRepositoryCoordinator.GroupType.TEAM,
            "Frontend team repositories",
            Arrays.asList("repo1", "repo2")
        );
        
        multiRepoCoordinator.createRepositoryGroup(
            "backend-team",
            MultiRepositoryCoordinator.GroupType.TEAM,
            "Backend team repositories", 
            Arrays.asList("repo3", "repo4")
        );
    }
}
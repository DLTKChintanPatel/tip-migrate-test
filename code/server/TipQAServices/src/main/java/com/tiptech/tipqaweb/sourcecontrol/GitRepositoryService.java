// LINT_TAG Source Control Integration Specialist - Git Repository Service
package com.tiptech.tipqaweb.sourcecontrol;

import com.tiptech.tipqaweb.security.credentials.SecureCredentialManager;
import com.tiptech.tipqaweb.security.credentials.SecureCredentialManager.GitCredential;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.scheduling.annotation.Async;
import org.springframework.scheduling.annotation.EnableAsync;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.ObjectNode;

import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.time.Instant;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.ConcurrentHashMap;
import java.util.stream.Collectors;

/**
 * Git Repository Service for GitHub/GitLab API Integration
 * 
 * Provides comprehensive repository access and management:
 * - Multi-platform support (GitHub, GitLab, BitBucket)
 * - Secure API authentication using credential manager
 * - Repository scanning and metadata extraction
 * - Branch and commit history analysis
 * - File content retrieval and parsing
 * - Webhook integration for real-time notifications
 * - Performance-optimized caching
 * - Repository health monitoring
 * - Multi-repository coordination
 * - Security scanning and compliance checking
 */
@Service
@EnableAsync
public class GitRepositoryService {
    
    private static final Logger logger = LogManager.getLogger(GitRepositoryService.class);
    private static final Logger auditLogger = LogManager.getLogger("SECURITY_AUDIT");
    
    @Autowired
    private SecureCredentialManager credentialManager;
    
    @Autowired
    private RepositoryCache repositoryCache;
    
    @Autowired 
    private GitWebhookManager webhookManager;
    
    @Autowired
    private RepositoryHealthMonitor healthMonitor;
    
    @Autowired
    private RepositorySecurityScanner securityScanner;
    
    @Value("${git.api.timeout.seconds:30}")
    private int apiTimeoutSeconds;
    
    @Value("${git.api.rate.limit.requests:5000}")
    private int apiRateLimit;
    
    @Value("${git.repository.scan.enabled:true}")
    private boolean repositoryScanEnabled;
    
    private final HttpClient httpClient;
    private final ObjectMapper objectMapper;
    private final Map<String, GitProvider> providerCache = new ConcurrentHashMap<>();
    private final Map<String, Long> rateLimitTracker = new ConcurrentHashMap<>();
    
    // Supported Git providers
    public enum GitProviderType {
        GITHUB("github.com", "https://api.github.com"),
        GITLAB("gitlab.com", "https://gitlab.com/api/v4"),
        BITBUCKET("bitbucket.org", "https://api.bitbucket.org/2.0"),
        GITHUB_ENTERPRISE("github.enterprise", ""),
        GITLAB_SELF_HOSTED("gitlab.self-hosted", "");
        
        public final String domain;
        public final String apiBaseUrl;
        
        GitProviderType(String domain, String apiBaseUrl) {
            this.domain = domain;
            this.apiBaseUrl = apiBaseUrl;
        }
    }
    
    public GitRepositoryService() {
        this.httpClient = HttpClient.newBuilder()
            .connectTimeout(Duration.ofSeconds(30))
            .build();
        this.objectMapper = new ObjectMapper();
    }
    
    /**
     * Initialize the Git repository service
     */
    public void initialize() {
        logger.info("Initializing Git Repository Service");
        
        try {
            // Initialize repository cache
            repositoryCache.initialize();
            
            // Initialize webhook manager
            webhookManager.initialize();
            
            // Initialize health monitor
            healthMonitor.initialize();
            
            // Initialize security scanner
            securityScanner.initialize();
            
            auditLogger.info("Git Repository Service initialized successfully");
            
        } catch (Exception e) {
            logger.error("Error initializing Git Repository Service", e);
            throw new RuntimeException("Failed to initialize Git Repository Service", e);
        }
    }
    
    /**
     * Connect to Git provider
     */
    public GitProvider connectToProvider(GitProviderType type, String customUrl, String username) throws Exception {
        logger.info("Connecting to Git provider: {} for user: {}", type, username);
        
        // Retrieve credentials
        GitCredential credential = credentialManager.retrieveGitApiCredential(
            type.name(), username, "system"
        );
        
        String apiBaseUrl = customUrl != null ? customUrl : type.apiBaseUrl;
        GitProvider provider = new GitProvider(type, apiBaseUrl, credential, username);
        
        // Test connection
        if (testConnection(provider)) {
            providerCache.put(generateProviderKey(type, username), provider);
            auditLogger.info("Connected to Git provider: {} for user: {}", type, username);
            return provider;
        } else {
            throw new RuntimeException("Failed to connect to Git provider: " + type);
        }
    }
    
    /**
     * Get all repositories for a provider
     */
    public List<Repository> getAllRepositories(GitProviderType providerType, String username) throws Exception {
        GitProvider provider = getProvider(providerType, username);
        String cacheKey = "repos_" + generateProviderKey(providerType, username);
        
        // Check cache first
        List<Repository> cachedRepos = repositoryCache.getRepositories(cacheKey);
        if (cachedRepos != null) {
            logger.debug("Retrieved {} repositories from cache for {}", cachedRepos.size(), username);
            return cachedRepos;
        }
        
        List<Repository> repositories = new ArrayList<>();
        
        try {
            String url = buildRepositoryListUrl(provider);
            JsonNode response = makeApiRequest(provider, url, "GET", null);
            
            if (response.isArray()) {
                for (JsonNode repoNode : response) {
                    Repository repo = parseRepositoryFromJson(repoNode, provider);
                    repositories.add(repo);
                }
            }
            
            // Cache the results
            repositoryCache.cacheRepositories(cacheKey, repositories);
            
            logger.info("Retrieved {} repositories for provider: {} user: {}", 
                       repositories.size(), providerType, username);
            
        } catch (Exception e) {
            logger.error("Error retrieving repositories for provider: {} user: {}", 
                        providerType, username, e);
            throw e;
        }
        
        return repositories;
    }
    
    /**
     * Get repository details
     */
    public Repository getRepository(GitProviderType providerType, String username, 
                                  String owner, String repoName) throws Exception {
        GitProvider provider = getProvider(providerType, username);
        String cacheKey = "repo_" + owner + "_" + repoName;
        
        // Check cache first
        Repository cachedRepo = repositoryCache.getRepository(cacheKey);
        if (cachedRepo != null) {
            return cachedRepo;
        }
        
        try {
            String url = buildRepositoryUrl(provider, owner, repoName);
            JsonNode response = makeApiRequest(provider, url, "GET", null);
            
            Repository repository = parseRepositoryFromJson(response, provider);
            
            // Cache the result
            repositoryCache.cacheRepository(cacheKey, repository);
            
            logger.info("Retrieved repository details: {}/{}", owner, repoName);
            return repository;
            
        } catch (Exception e) {
            logger.error("Error retrieving repository: {}/{}", owner, repoName, e);
            throw e;
        }
    }
    
    /**
     * Get repository branches
     */
    public List<Branch> getRepositoryBranches(GitProviderType providerType, String username,
                                            String owner, String repoName) throws Exception {
        GitProvider provider = getProvider(providerType, username);
        String cacheKey = "branches_" + owner + "_" + repoName;
        
        // Check cache first
        List<Branch> cachedBranches = repositoryCache.getBranches(cacheKey);
        if (cachedBranches != null) {
            return cachedBranches;
        }
        
        List<Branch> branches = new ArrayList<>();
        
        try {
            String url = buildBranchesUrl(provider, owner, repoName);
            JsonNode response = makeApiRequest(provider, url, "GET", null);
            
            if (response.isArray()) {
                for (JsonNode branchNode : response) {
                    Branch branch = parseBranchFromJson(branchNode, provider);
                    branches.add(branch);
                }
            }
            
            // Cache the results
            repositoryCache.cacheBranches(cacheKey, branches);
            
            logger.info("Retrieved {} branches for repository: {}/{}", 
                       branches.size(), owner, repoName);
            
        } catch (Exception e) {
            logger.error("Error retrieving branches for repository: {}/{}", owner, repoName, e);
            throw e;
        }
        
        return branches;
    }
    
    /**
     * Get commit history
     */
    public List<Commit> getCommitHistory(GitProviderType providerType, String username,
                                       String owner, String repoName, String branch, 
                                       int limit) throws Exception {
        GitProvider provider = getProvider(providerType, username);
        String cacheKey = "commits_" + owner + "_" + repoName + "_" + branch + "_" + limit;
        
        // Check cache first
        List<Commit> cachedCommits = repositoryCache.getCommits(cacheKey);
        if (cachedCommits != null) {
            return cachedCommits;
        }
        
        List<Commit> commits = new ArrayList<>();
        
        try {
            String url = buildCommitsUrl(provider, owner, repoName, branch, limit);
            JsonNode response = makeApiRequest(provider, url, "GET", null);
            
            if (response.isArray()) {
                for (JsonNode commitNode : response) {
                    Commit commit = parseCommitFromJson(commitNode, provider);
                    commits.add(commit);
                }
            }
            
            // Cache the results
            repositoryCache.cacheCommits(cacheKey, commits);
            
            logger.info("Retrieved {} commits for repository: {}/{} branch: {}", 
                       commits.size(), owner, repoName, branch);
            
        } catch (Exception e) {
            logger.error("Error retrieving commits for repository: {}/{} branch: {}", 
                        owner, repoName, branch, e);
            throw e;
        }
        
        return commits;
    }
    
    /**
     * Get file content
     */
    public FileContent getFileContent(GitProviderType providerType, String username,
                                    String owner, String repoName, String filePath, 
                                    String branch) throws Exception {
        GitProvider provider = getProvider(providerType, username);
        String cacheKey = "file_" + owner + "_" + repoName + "_" + branch + "_" + 
                         filePath.replace("/", "_");
        
        // Check cache first
        FileContent cachedContent = repositoryCache.getFileContent(cacheKey);
        if (cachedContent != null) {
            return cachedContent;
        }
        
        try {
            String url = buildFileContentUrl(provider, owner, repoName, filePath, branch);
            JsonNode response = makeApiRequest(provider, url, "GET", null);
            
            FileContent fileContent = parseFileContentFromJson(response, provider, filePath);
            
            // Cache the result
            repositoryCache.cacheFileContent(cacheKey, fileContent);
            
            logger.debug("Retrieved file content: {}/{}/{}", owner, repoName, filePath);
            return fileContent;
            
        } catch (Exception e) {
            logger.error("Error retrieving file content: {}/{}/{}", owner, repoName, filePath, e);
            throw e;
        }
    }
    
    /**
     * Scan repository for analysis
     */
    @Async
    public CompletableFuture<RepositoryScanResult> scanRepository(GitProviderType providerType, 
                                                                String username, String owner, 
                                                                String repoName) {
        if (!repositoryScanEnabled) {
            logger.warn("Repository scanning is disabled");
            return CompletableFuture.completedFuture(null);
        }
        
        return CompletableFuture.supplyAsync(() -> {
            try {
                logger.info("Starting repository scan: {}/{}", owner, repoName);
                
                Repository repository = getRepository(providerType, username, owner, repoName);
                List<Branch> branches = getRepositoryBranches(providerType, username, owner, repoName);
                
                RepositoryScanResult result = new RepositoryScanResult();
                result.repository = repository;
                result.branches = branches;
                result.scanTimestamp = Instant.now();
                
                // Scan default branch in detail
                String defaultBranch = repository.defaultBranch;
                if (defaultBranch != null) {
                    result.commits = getCommitHistory(providerType, username, owner, repoName, 
                                                    defaultBranch, 100);
                    result.fileTree = scanRepositoryFiles(providerType, username, owner, repoName, 
                                                         defaultBranch);
                }
                
                // Perform security scan
                result.securityScanResult = securityScanner.scanRepository(repository, result.fileTree);
                
                // Update health metrics
                healthMonitor.updateRepositoryHealth(repository, result);
                
                logger.info("Completed repository scan: {}/{}", owner, repoName);
                return result;
                
            } catch (Exception e) {
                logger.error("Error scanning repository: {}/{}", owner, repoName, e);
                throw new RuntimeException(e);
            }
        });
    }
    
    /**
     * Set up webhook for repository
     */
    public void setupWebhook(GitProviderType providerType, String username, String owner, 
                           String repoName, String webhookUrl, List<String> events) throws Exception {
        GitProvider provider = getProvider(providerType, username);
        
        try {
            ObjectNode webhookData = objectMapper.createObjectNode();
            webhookData.put("url", webhookUrl);
            
            ArrayNode eventArray = objectMapper.createArrayNode();
            events.forEach(eventArray::add);
            webhookData.set("events", eventArray);
            
            String url = buildWebhookUrl(provider, owner, repoName);
            JsonNode response = makeApiRequest(provider, url, "POST", webhookData);
            
            if (response.has("id")) {
                String webhookId = response.get("id").asText();
                webhookManager.registerWebhook(provider, owner, repoName, webhookId, events);
                
                logger.info("Webhook setup successful for repository: {}/{}", owner, repoName);
                auditLogger.info("Webhook created for repository: {}/{} by user: {}", 
                               owner, repoName, username);
            }
            
        } catch (Exception e) {
            logger.error("Error setting up webhook for repository: {}/{}", owner, repoName, e);
            throw e;
        }
    }
    
    /**
     * Get repository health status
     */
    public RepositoryHealthStatus getRepositoryHealth(String owner, String repoName) {
        return healthMonitor.getRepositoryHealth(owner, repoName);
    }
    
    /**
     * Get all monitored repositories
     */
    public List<Repository> getMonitoredRepositories() {
        return healthMonitor.getMonitoredRepositories();
    }
    
    /**
     * Perform security compliance check
     */
    public SecurityComplianceResult performSecurityCheck(GitProviderType providerType, 
                                                       String username, String owner, 
                                                       String repoName) throws Exception {
        Repository repository = getRepository(providerType, username, owner, repoName);
        List<FileContent> securityRelevantFiles = getSecurityRelevantFiles(providerType, username, 
                                                                           owner, repoName);
        
        return securityScanner.performComplianceCheck(repository, securityRelevantFiles);
    }
    
    // Private helper methods
    
    private GitProvider getProvider(GitProviderType type, String username) throws Exception {
        String key = generateProviderKey(type, username);
        GitProvider provider = providerCache.get(key);
        
        if (provider == null) {
            provider = connectToProvider(type, null, username);
        }
        
        return provider;
    }
    
    private String generateProviderKey(GitProviderType type, String username) {
        return type.name() + "_" + username;
    }
    
    private boolean testConnection(GitProvider provider) {
        try {
            String testUrl = buildTestConnectionUrl(provider);
            JsonNode response = makeApiRequest(provider, testUrl, "GET", null);
            return response != null;
        } catch (Exception e) {
            logger.error("Connection test failed for provider: {}", provider.type, e);
            return false;
        }
    }
    
    private JsonNode makeApiRequest(GitProvider provider, String url, String method, 
                                  JsonNode requestBody) throws Exception {
        // Check rate limits
        checkRateLimit(provider);
        
        HttpRequest.Builder requestBuilder = HttpRequest.newBuilder()
            .uri(URI.create(url))
            .timeout(Duration.ofSeconds(apiTimeoutSeconds))
            .header("User-Agent", "TIP-SourceControl/1.0")
            .header("Accept", "application/json");
        
        // Add authentication header
        addAuthenticationHeader(requestBuilder, provider);
        
        // Set request method and body
        switch (method.toUpperCase()) {
            case "GET":
                requestBuilder.GET();
                break;
            case "POST":
                if (requestBody != null) {
                    requestBuilder.POST(HttpRequest.BodyPublishers.ofString(
                        objectMapper.writeValueAsString(requestBody)));
                    requestBuilder.header("Content-Type", "application/json");
                } else {
                    requestBuilder.POST(HttpRequest.BodyPublishers.noBody());
                }
                break;
            case "PUT":
                if (requestBody != null) {
                    requestBuilder.PUT(HttpRequest.BodyPublishers.ofString(
                        objectMapper.writeValueAsString(requestBody)));
                    requestBuilder.header("Content-Type", "application/json");
                } else {
                    requestBuilder.PUT(HttpRequest.BodyPublishers.noBody());
                }
                break;
            case "DELETE":
                requestBuilder.DELETE();
                break;
            default:
                throw new IllegalArgumentException("Unsupported HTTP method: " + method);
        }
        
        HttpRequest request = requestBuilder.build();
        HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
        
        // Update rate limit tracking
        updateRateLimitTracking(provider, response);
        
        if (response.statusCode() >= 200 && response.statusCode() < 300) {
            return objectMapper.readTree(response.body());
        } else {
            throw new RuntimeException("API request failed: " + response.statusCode() + 
                                     " " + response.body());
        }
    }
    
    private void addAuthenticationHeader(HttpRequest.Builder requestBuilder, GitProvider provider) {
        switch (provider.type) {
            case GITHUB:
            case GITHUB_ENTERPRISE:
                requestBuilder.header("Authorization", "token " + provider.credential.token);
                break;
            case GITLAB:
            case GITLAB_SELF_HOSTED:
                requestBuilder.header("Authorization", "Bearer " + provider.credential.token);
                break;
            case BITBUCKET:
                // BitBucket uses basic auth or app passwords
                String credentials = provider.credential.username + ":" + provider.credential.token;
                String encodedCredentials = Base64.getEncoder().encodeToString(credentials.getBytes());
                requestBuilder.header("Authorization", "Basic " + encodedCredentials);
                break;
        }
    }
    
    private void checkRateLimit(GitProvider provider) throws Exception {
        String key = provider.type.name() + "_" + provider.username;
        Long lastRequest = rateLimitTracker.get(key);
        
        if (lastRequest != null) {
            long timeSinceLastRequest = System.currentTimeMillis() - lastRequest;
            long minInterval = 3600000 / apiRateLimit; // Convert hourly limit to millisecond interval
            
            if (timeSinceLastRequest < minInterval) {
                Thread.sleep(minInterval - timeSinceLastRequest);
            }
        }
        
        rateLimitTracker.put(key, System.currentTimeMillis());
    }
    
    private void updateRateLimitTracking(GitProvider provider, HttpResponse<String> response) {
        // Update rate limiting based on response headers
        String rateLimitRemaining = response.headers().firstValue("X-RateLimit-Remaining").orElse("");
        String rateLimitReset = response.headers().firstValue("X-RateLimit-Reset").orElse("");
        
        if (!rateLimitRemaining.isEmpty() && !rateLimitReset.isEmpty()) {
            logger.debug("Rate limit remaining: {} Reset at: {}", rateLimitRemaining, rateLimitReset);
        }
    }
    
    private String buildRepositoryListUrl(GitProvider provider) {
        switch (provider.type) {
            case GITHUB:
            case GITHUB_ENTERPRISE:
                return provider.apiBaseUrl + "/user/repos?per_page=100&sort=updated";
            case GITLAB:
            case GITLAB_SELF_HOSTED:
                return provider.apiBaseUrl + "/projects?membership=true&per_page=100&order_by=last_activity_at";
            case BITBUCKET:
                return provider.apiBaseUrl + "/repositories/" + provider.username + "?pagelen=100";
            default:
                throw new UnsupportedOperationException("Provider not supported: " + provider.type);
        }
    }
    
    private String buildRepositoryUrl(GitProvider provider, String owner, String repoName) {
        switch (provider.type) {
            case GITHUB:
            case GITHUB_ENTERPRISE:
                return provider.apiBaseUrl + "/repos/" + owner + "/" + repoName;
            case GITLAB:
            case GITLAB_SELF_HOSTED:
                String encodedPath = owner + "%2F" + repoName;
                return provider.apiBaseUrl + "/projects/" + encodedPath;
            case BITBUCKET:
                return provider.apiBaseUrl + "/repositories/" + owner + "/" + repoName;
            default:
                throw new UnsupportedOperationException("Provider not supported: " + provider.type);
        }
    }
    
    private String buildBranchesUrl(GitProvider provider, String owner, String repoName) {
        switch (provider.type) {
            case GITHUB:
            case GITHUB_ENTERPRISE:
                return provider.apiBaseUrl + "/repos/" + owner + "/" + repoName + "/branches";
            case GITLAB:
            case GITLAB_SELF_HOSTED:
                String encodedPath = owner + "%2F" + repoName;
                return provider.apiBaseUrl + "/projects/" + encodedPath + "/repository/branches";
            case BITBUCKET:
                return provider.apiBaseUrl + "/repositories/" + owner + "/" + repoName + "/refs/branches";
            default:
                throw new UnsupportedOperationException("Provider not supported: " + provider.type);
        }
    }
    
    private String buildCommitsUrl(GitProvider provider, String owner, String repoName, 
                                 String branch, int limit) {
        switch (provider.type) {
            case GITHUB:
            case GITHUB_ENTERPRISE:
                return provider.apiBaseUrl + "/repos/" + owner + "/" + repoName + 
                       "/commits?sha=" + branch + "&per_page=" + limit;
            case GITLAB:
            case GITLAB_SELF_HOSTED:
                String encodedPath = owner + "%2F" + repoName;
                return provider.apiBaseUrl + "/projects/" + encodedPath + 
                       "/repository/commits?ref_name=" + branch + "&per_page=" + limit;
            case BITBUCKET:
                return provider.apiBaseUrl + "/repositories/" + owner + "/" + repoName + 
                       "/commits/" + branch + "?pagelen=" + limit;
            default:
                throw new UnsupportedOperationException("Provider not supported: " + provider.type);
        }
    }
    
    private String buildFileContentUrl(GitProvider provider, String owner, String repoName, 
                                     String filePath, String branch) {
        switch (provider.type) {
            case GITHUB:
            case GITHUB_ENTERPRISE:
                return provider.apiBaseUrl + "/repos/" + owner + "/" + repoName + 
                       "/contents/" + filePath + "?ref=" + branch;
            case GITLAB:
            case GITLAB_SELF_HOSTED:
                String encodedPath = owner + "%2F" + repoName;
                String encodedFile = filePath.replace("/", "%2F");
                return provider.apiBaseUrl + "/projects/" + encodedPath + 
                       "/repository/files/" + encodedFile + "/raw?ref=" + branch;
            case BITBUCKET:
                return provider.apiBaseUrl + "/repositories/" + owner + "/" + repoName + 
                       "/src/" + branch + "/" + filePath;
            default:
                throw new UnsupportedOperationException("Provider not supported: " + provider.type);
        }
    }
    
    private String buildWebhookUrl(GitProvider provider, String owner, String repoName) {
        switch (provider.type) {
            case GITHUB:
            case GITHUB_ENTERPRISE:
                return provider.apiBaseUrl + "/repos/" + owner + "/" + repoName + "/hooks";
            case GITLAB:
            case GITLAB_SELF_HOSTED:
                String encodedPath = owner + "%2F" + repoName;
                return provider.apiBaseUrl + "/projects/" + encodedPath + "/hooks";
            case BITBUCKET:
                return provider.apiBaseUrl + "/repositories/" + owner + "/" + repoName + "/hooks";
            default:
                throw new UnsupportedOperationException("Provider not supported: " + provider.type);
        }
    }
    
    private String buildTestConnectionUrl(GitProvider provider) {
        switch (provider.type) {
            case GITHUB:
            case GITHUB_ENTERPRISE:
                return provider.apiBaseUrl + "/user";
            case GITLAB:
            case GITLAB_SELF_HOSTED:
                return provider.apiBaseUrl + "/user";
            case BITBUCKET:
                return provider.apiBaseUrl + "/user";
            default:
                throw new UnsupportedOperationException("Provider not supported: " + provider.type);
        }
    }
    
    private Repository parseRepositoryFromJson(JsonNode json, GitProvider provider) {
        Repository repo = new Repository();
        
        switch (provider.type) {
            case GITHUB:
            case GITHUB_ENTERPRISE:
                repo.id = json.get("id").asText();
                repo.name = json.get("name").asText();
                repo.fullName = json.get("full_name").asText();
                repo.description = json.has("description") ? json.get("description").asText() : "";
                repo.htmlUrl = json.get("html_url").asText();
                repo.cloneUrl = json.get("clone_url").asText();
                repo.sshUrl = json.get("ssh_url").asText();
                repo.defaultBranch = json.get("default_branch").asText();
                repo.isPrivate = json.get("private").asBoolean();
                repo.language = json.has("language") ? json.get("language").asText() : "";
                repo.size = json.get("size").asLong();
                repo.starCount = json.get("stargazers_count").asInt();
                repo.forkCount = json.get("forks_count").asInt();
                repo.createdAt = Instant.parse(json.get("created_at").asText());
                repo.updatedAt = Instant.parse(json.get("updated_at").asText());
                break;
                
            case GITLAB:
            case GITLAB_SELF_HOSTED:
                repo.id = json.get("id").asText();
                repo.name = json.get("name").asText();
                repo.fullName = json.get("path_with_namespace").asText();
                repo.description = json.has("description") ? json.get("description").asText() : "";
                repo.htmlUrl = json.get("web_url").asText();
                repo.cloneUrl = json.get("http_url_to_repo").asText();
                repo.sshUrl = json.get("ssh_url_to_repo").asText();
                repo.defaultBranch = json.get("default_branch").asText();
                repo.isPrivate = !json.get("public").asBoolean();
                repo.language = "";
                repo.size = 0;
                repo.starCount = json.get("star_count").asInt();
                repo.forkCount = json.get("forks_count").asInt();
                repo.createdAt = Instant.parse(json.get("created_at").asText());
                repo.updatedAt = Instant.parse(json.get("last_activity_at").asText());
                break;
                
            case BITBUCKET:
                repo.id = json.get("uuid").asText();
                repo.name = json.get("name").asText();
                repo.fullName = json.get("full_name").asText();
                repo.description = json.has("description") ? json.get("description").asText() : "";
                JsonNode links = json.get("links");
                repo.htmlUrl = links.get("html").get("href").asText();
                JsonNode cloneLinks = links.get("clone");
                for (JsonNode cloneLink : cloneLinks) {
                    if ("https".equals(cloneLink.get("name").asText())) {
                        repo.cloneUrl = cloneLink.get("href").asText();
                    } else if ("ssh".equals(cloneLink.get("name").asText())) {
                        repo.sshUrl = cloneLink.get("href").asText();
                    }
                }
                repo.defaultBranch = json.has("mainbranch") ? json.get("mainbranch").get("name").asText() : "main";
                repo.isPrivate = json.get("is_private").asBoolean();
                repo.language = json.has("language") ? json.get("language").asText() : "";
                repo.size = json.has("size") ? json.get("size").asLong() : 0;
                repo.starCount = 0;
                repo.forkCount = 0;
                repo.createdAt = Instant.parse(json.get("created_on").asText());
                repo.updatedAt = Instant.parse(json.get("updated_on").asText());
                break;
        }
        
        repo.provider = provider.type;
        repo.providerId = provider.username;
        
        return repo;
    }
    
    private Branch parseBranchFromJson(JsonNode json, GitProvider provider) {
        Branch branch = new Branch();
        
        switch (provider.type) {
            case GITHUB:
            case GITHUB_ENTERPRISE:
                branch.name = json.get("name").asText();
                JsonNode commit = json.get("commit");
                branch.commitSha = commit.get("sha").asText();
                branch.commitUrl = commit.get("url").asText();
                branch.protected_ = json.get("protected").asBoolean();
                break;
                
            case GITLAB:
            case GITLAB_SELF_HOSTED:
                branch.name = json.get("name").asText();
                JsonNode commitInfo = json.get("commit");
                branch.commitSha = commitInfo.get("id").asText();
                branch.commitUrl = commitInfo.get("web_url").asText();
                branch.protected_ = json.get("protected").asBoolean();
                break;
                
            case BITBUCKET:
                branch.name = json.get("name").asText();
                JsonNode target = json.get("target");
                branch.commitSha = target.get("hash").asText();
                branch.commitUrl = target.get("links").get("html").get("href").asText();
                branch.protected_ = false; // BitBucket doesn't provide this in branch list
                break;
        }
        
        return branch;
    }
    
    private Commit parseCommitFromJson(JsonNode json, GitProvider provider) {
        Commit commit = new Commit();
        
        switch (provider.type) {
            case GITHUB:
            case GITHUB_ENTERPRISE:
                commit.sha = json.get("sha").asText();
                commit.message = json.get("commit").get("message").asText();
                commit.author = json.get("commit").get("author").get("name").asText();
                commit.authorEmail = json.get("commit").get("author").get("email").asText();
                commit.date = Instant.parse(json.get("commit").get("author").get("date").asText());
                commit.url = json.get("html_url").asText();
                break;
                
            case GITLAB:
            case GITLAB_SELF_HOSTED:
                commit.sha = json.get("id").asText();
                commit.message = json.get("message").asText();
                commit.author = json.get("author_name").asText();
                commit.authorEmail = json.get("author_email").asText();
                commit.date = Instant.parse(json.get("authored_date").asText());
                commit.url = json.get("web_url").asText();
                break;
                
            case BITBUCKET:
                commit.sha = json.get("hash").asText();
                commit.message = json.get("message").asText();
                JsonNode author = json.get("author");
                commit.author = author.get("raw").asText();
                commit.authorEmail = "";
                commit.date = Instant.parse(json.get("date").asText());
                commit.url = json.get("links").get("html").get("href").asText();
                break;
        }
        
        return commit;
    }
    
    private FileContent parseFileContentFromJson(JsonNode json, GitProvider provider, String filePath) {
        FileContent fileContent = new FileContent();
        fileContent.path = filePath;
        
        switch (provider.type) {
            case GITHUB:
            case GITHUB_ENTERPRISE:
                fileContent.name = json.get("name").asText();
                fileContent.size = json.get("size").asLong();
                fileContent.sha = json.get("sha").asText();
                fileContent.encoding = json.get("encoding").asText();
                if ("base64".equals(fileContent.encoding)) {
                    String content = json.get("content").asText().replace("\n", "");
                    fileContent.content = new String(Base64.getDecoder().decode(content));
                } else {
                    fileContent.content = json.get("content").asText();
                }
                fileContent.url = json.get("html_url").asText();
                break;
                
            case GITLAB:
            case GITLAB_SELF_HOSTED:
                // GitLab returns raw content directly
                fileContent.content = json.asText();
                fileContent.name = filePath.substring(filePath.lastIndexOf('/') + 1);
                fileContent.size = fileContent.content.length();
                fileContent.encoding = "utf-8";
                break;
                
            case BITBUCKET:
                // BitBucket returns raw content directly
                fileContent.content = json.asText();
                fileContent.name = filePath.substring(filePath.lastIndexOf('/') + 1);
                fileContent.size = fileContent.content.length();
                fileContent.encoding = "utf-8";
                break;
        }
        
        return fileContent;
    }
    
    private List<FileTree> scanRepositoryFiles(GitProviderType providerType, String username,
                                             String owner, String repoName, String branch) throws Exception {
        // This would typically make multiple API calls to get the full file tree
        // For now, return a simplified implementation
        List<FileTree> fileTree = new ArrayList<>();
        
        try {
            GitProvider provider = getProvider(providerType, username);
            String url = buildTreeUrl(provider, owner, repoName, branch);
            JsonNode response = makeApiRequest(provider, url, "GET", null);
            
            if (response.has("tree")) {
                JsonNode tree = response.get("tree");
                for (JsonNode fileNode : tree) {
                    FileTree file = new FileTree();
                    file.path = fileNode.get("path").asText();
                    file.type = fileNode.get("type").asText();
                    file.size = fileNode.has("size") ? fileNode.get("size").asLong() : 0;
                    file.sha = fileNode.get("sha").asText();
                    fileTree.add(file);
                }
            }
            
        } catch (Exception e) {
            logger.error("Error scanning repository files: {}/{}", owner, repoName, e);
        }
        
        return fileTree;
    }
    
    private String buildTreeUrl(GitProvider provider, String owner, String repoName, String branch) {
        switch (provider.type) {
            case GITHUB:
            case GITHUB_ENTERPRISE:
                return provider.apiBaseUrl + "/repos/" + owner + "/" + repoName + 
                       "/git/trees/" + branch + "?recursive=1";
            case GITLAB:
            case GITLAB_SELF_HOSTED:
                String encodedPath = owner + "%2F" + repoName;
                return provider.apiBaseUrl + "/projects/" + encodedPath + 
                       "/repository/tree?ref=" + branch + "&recursive=true";
            case BITBUCKET:
                return provider.apiBaseUrl + "/repositories/" + owner + "/" + repoName + 
                       "/src/" + branch + "/?pagelen=100";
            default:
                throw new UnsupportedOperationException("Provider not supported: " + provider.type);
        }
    }
    
    private List<FileContent> getSecurityRelevantFiles(GitProviderType providerType, String username,
                                                      String owner, String repoName) throws Exception {
        List<FileContent> securityFiles = new ArrayList<>();
        String[] securityFileNames = {
            ".gitignore", "package.json", "pom.xml", "requirements.txt", "Dockerfile", 
            "docker-compose.yml", ".github/workflows", ".gitlab-ci.yml"
        };
        
        for (String fileName : securityFileNames) {
            try {
                FileContent content = getFileContent(providerType, username, owner, repoName, 
                                                   fileName, "main");
                securityFiles.add(content);
            } catch (Exception e) {
                // File may not exist, continue
                logger.debug("Security file not found: {} in {}/{}", fileName, owner, repoName);
            }
        }
        
        return securityFiles;
    }
    
    // Data classes
    
    public static class GitProvider {
        public GitProviderType type;
        public String apiBaseUrl;
        public GitCredential credential;
        public String username;
        
        public GitProvider(GitProviderType type, String apiBaseUrl, GitCredential credential, String username) {
            this.type = type;
            this.apiBaseUrl = apiBaseUrl;
            this.credential = credential;
            this.username = username;
        }
    }
    
    public static class Repository {
        public String id;
        public String name;
        public String fullName;
        public String description;
        public String htmlUrl;
        public String cloneUrl;
        public String sshUrl;
        public String defaultBranch;
        public boolean isPrivate;
        public String language;
        public long size;
        public int starCount;
        public int forkCount;
        public Instant createdAt;
        public Instant updatedAt;
        public GitProviderType provider;
        public String providerId;
    }
    
    public static class Branch {
        public String name;
        public String commitSha;
        public String commitUrl;
        public boolean protected_;
    }
    
    public static class Commit {
        public String sha;
        public String message;
        public String author;
        public String authorEmail;
        public Instant date;
        public String url;
    }
    
    public static class FileContent {
        public String path;
        public String name;
        public String content;
        public String encoding;
        public long size;
        public String sha;
        public String url;
    }
    
    public static class FileTree {
        public String path;
        public String type;
        public long size;
        public String sha;
    }
    
    public static class RepositoryScanResult {
        public Repository repository;
        public List<Branch> branches;
        public List<Commit> commits;
        public List<FileTree> fileTree;
        public RepositorySecurityScanner.SecurityScanResult securityScanResult;
        public Instant scanTimestamp;
    }
    
    public static class RepositoryHealthStatus {
        public String owner;
        public String repoName;
        public String status; // HEALTHY, WARNING, CRITICAL
        public int commitFrequency;
        public int branchCount;
        public long lastActivityHours;
        public List<String> healthIssues;
        public Instant lastChecked;
    }
    
    public static class SecurityComplianceResult {
        public String repositoryId;
        public String complianceStatus; // COMPLIANT, WARNING, NON_COMPLIANT
        public List<String> securityIssues;
        public List<String> recommendations;
        public int securityScore;
        public Instant scanDate;
    }
}
// LINT_TAG Source Control Integration Specialist - Repository Cache
package com.tiptech.tipqaweb.sourcecontrol;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.stereotype.Component;
import org.springframework.beans.factory.annotation.Value;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.core.type.TypeReference;

import java.io.*;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.Duration;
import java.time.Instant;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.locks.ReadWriteLock;
import java.util.concurrent.locks.ReentrantReadWriteLock;

/**
 * Repository Cache for Performance Optimization
 * 
 * Provides intelligent caching for Git repository data:
 * - Multi-level caching (memory + disk)
 * - TTL-based cache expiration
 * - Intelligent cache invalidation
 * - Cache size management
 * - Performance metrics tracking
 * - Cache warming strategies
 * - Memory-efficient serialization
 * - Distributed cache coordination (future)
 */
@Component
public class RepositoryCache {
    
    private static final Logger logger = LogManager.getLogger(RepositoryCache.class);
    private static final Logger metricsLogger = LogManager.getLogger("PERFORMANCE_METRICS");
    
    @Value("${git.cache.memory.max.entries:10000}")
    private int maxMemoryEntries;
    
    @Value("${git.cache.disk.max.size.mb:1000}")
    private int maxDiskSizeMB;
    
    @Value("${git.cache.ttl.repositories.minutes:60}")
    private int repositoriesTtlMinutes;
    
    @Value("${git.cache.ttl.branches.minutes:30}")
    private int branchesTtlMinutes;
    
    @Value("${git.cache.ttl.commits.minutes:15}")
    private int commitsTtlMinutes;
    
    @Value("${git.cache.ttl.files.minutes:5}")
    private int filesTtlMinutes;
    
    @Value("${git.cache.disk.path:./config/cache/repositories}")
    private String diskCachePath;
    
    @Value("${git.cache.cleanup.interval.minutes:10}")
    private int cleanupIntervalMinutes;
    
    // Memory caches
    private final Map<String, CacheEntry<List<GitRepositoryService.Repository>>> repositoriesCache = new ConcurrentHashMap<>();
    private final Map<String, CacheEntry<GitRepositoryService.Repository>> repositoryCache = new ConcurrentHashMap<>();
    private final Map<String, CacheEntry<List<GitRepositoryService.Branch>>> branchesCache = new ConcurrentHashMap<>();
    private final Map<String, CacheEntry<List<GitRepositoryService.Commit>>> commitsCache = new ConcurrentHashMap<>();
    private final Map<String, CacheEntry<GitRepositoryService.FileContent>> fileContentCache = new ConcurrentHashMap<>();
    
    // Cache management
    private final ReadWriteLock cacheLock = new ReentrantReadWriteLock();
    private final ScheduledExecutorService scheduledExecutor = Executors.newSingleThreadScheduledExecutor();
    private final ObjectMapper objectMapper = new ObjectMapper();
    
    // Cache metrics
    private final Map<String, CacheMetrics> cacheMetrics = new ConcurrentHashMap<>();
    
    public enum CacheType {
        REPOSITORIES("repositories", 60),
        REPOSITORY("repository", 60), 
        BRANCHES("branches", 30),
        COMMITS("commits", 15),
        FILE_CONTENT("files", 5);
        
        public final String name;
        public final int defaultTtlMinutes;
        
        CacheType(String name, int defaultTtlMinutes) {
            this.name = name;
            this.defaultTtlMinutes = defaultTtlMinutes;
        }
    }
    
    /**
     * Initialize the repository cache
     */
    public void initialize() {
        logger.info("Initializing Repository Cache");
        
        try {
            // Create cache directories
            createCacheDirectories();
            
            // Initialize cache metrics
            initializeCacheMetrics();
            
            // Load existing disk cache
            loadDiskCache();
            
            // Start cleanup scheduler
            startCleanupScheduler();
            
            logger.info("Repository Cache initialized - Memory: {} entries, Disk: {} MB", 
                       maxMemoryEntries, maxDiskSizeMB);
            
        } catch (Exception e) {
            logger.error("Error initializing Repository Cache", e);
            throw new RuntimeException("Failed to initialize Repository Cache", e);
        }
    }
    
    /**
     * Cache repositories list
     */
    public void cacheRepositories(String key, List<GitRepositoryService.Repository> repositories) {
        cacheLock.writeLock().lock();
        try {
            CacheEntry<List<GitRepositoryService.Repository>> entry = new CacheEntry<>(
                repositories, 
                Instant.now().plus(Duration.ofMinutes(repositoriesTtlMinutes))
            );
            
            repositoriesCache.put(key, entry);
            
            // Update metrics
            updateCacheMetrics(CacheType.REPOSITORIES, "PUT", true);
            
            // Persist to disk cache
            persistToDisk(CacheType.REPOSITORIES, key, repositories);
            
            logger.debug("Cached {} repositories with key: {}", repositories.size(), key);
            
        } finally {
            cacheLock.writeLock().unlock();
        }
    }
    
    /**
     * Get cached repositories list
     */
    public List<GitRepositoryService.Repository> getRepositories(String key) {
        cacheLock.readLock().lock();
        try {
            CacheEntry<List<GitRepositoryService.Repository>> entry = repositoriesCache.get(key);
            
            if (entry != null && !entry.isExpired()) {
                updateCacheMetrics(CacheType.REPOSITORIES, "GET", true);
                logger.debug("Cache hit for repositories key: {}", key);
                return entry.value;
            } else {
                updateCacheMetrics(CacheType.REPOSITORIES, "GET", false);
                
                // Try disk cache
                List<GitRepositoryService.Repository> diskResult = loadFromDisk(
                    CacheType.REPOSITORIES, key, new TypeReference<List<GitRepositoryService.Repository>>() {}
                );
                
                if (diskResult != null) {
                    // Promote to memory cache
                    cacheRepositories(key, diskResult);
                    return diskResult;
                }
                
                logger.debug("Cache miss for repositories key: {}", key);
                return null;
            }
            
        } finally {
            cacheLock.readLock().unlock();
        }
    }
    
    /**
     * Cache single repository
     */
    public void cacheRepository(String key, GitRepositoryService.Repository repository) {
        cacheLock.writeLock().lock();
        try {
            CacheEntry<GitRepositoryService.Repository> entry = new CacheEntry<>(
                repository, 
                Instant.now().plus(Duration.ofMinutes(repositoriesTtlMinutes))
            );
            
            repositoryCache.put(key, entry);
            
            // Update metrics
            updateCacheMetrics(CacheType.REPOSITORY, "PUT", true);
            
            // Persist to disk cache
            persistToDisk(CacheType.REPOSITORY, key, repository);
            
            logger.debug("Cached repository with key: {}", key);
            
        } finally {
            cacheLock.writeLock().unlock();
        }
    }
    
    /**
     * Get cached repository
     */
    public GitRepositoryService.Repository getRepository(String key) {
        cacheLock.readLock().lock();
        try {
            CacheEntry<GitRepositoryService.Repository> entry = repositoryCache.get(key);
            
            if (entry != null && !entry.isExpired()) {
                updateCacheMetrics(CacheType.REPOSITORY, "GET", true);
                return entry.value;
            } else {
                updateCacheMetrics(CacheType.REPOSITORY, "GET", false);
                
                // Try disk cache
                GitRepositoryService.Repository diskResult = loadFromDisk(
                    CacheType.REPOSITORY, key, new TypeReference<GitRepositoryService.Repository>() {}
                );
                
                if (diskResult != null) {
                    // Promote to memory cache
                    cacheRepository(key, diskResult);
                    return diskResult;
                }
                
                return null;
            }
            
        } finally {
            cacheLock.readLock().unlock();
        }
    }
    
    /**
     * Cache branches list
     */
    public void cacheBranches(String key, List<GitRepositoryService.Branch> branches) {
        cacheLock.writeLock().lock();
        try {
            CacheEntry<List<GitRepositoryService.Branch>> entry = new CacheEntry<>(
                branches, 
                Instant.now().plus(Duration.ofMinutes(branchesTtlMinutes))
            );
            
            branchesCache.put(key, entry);
            updateCacheMetrics(CacheType.BRANCHES, "PUT", true);
            persistToDisk(CacheType.BRANCHES, key, branches);
            
            logger.debug("Cached {} branches with key: {}", branches.size(), key);
            
        } finally {
            cacheLock.writeLock().unlock();
        }
    }
    
    /**
     * Get cached branches list
     */
    public List<GitRepositoryService.Branch> getBranches(String key) {
        cacheLock.readLock().lock();
        try {
            CacheEntry<List<GitRepositoryService.Branch>> entry = branchesCache.get(key);
            
            if (entry != null && !entry.isExpired()) {
                updateCacheMetrics(CacheType.BRANCHES, "GET", true);
                return entry.value;
            } else {
                updateCacheMetrics(CacheType.BRANCHES, "GET", false);
                
                List<GitRepositoryService.Branch> diskResult = loadFromDisk(
                    CacheType.BRANCHES, key, new TypeReference<List<GitRepositoryService.Branch>>() {}
                );
                
                if (diskResult != null) {
                    cacheBranches(key, diskResult);
                    return diskResult;
                }
                
                return null;
            }
            
        } finally {
            cacheLock.readLock().unlock();
        }
    }
    
    /**
     * Cache commits list
     */
    public void cacheCommits(String key, List<GitRepositoryService.Commit> commits) {
        cacheLock.writeLock().lock();
        try {
            CacheEntry<List<GitRepositoryService.Commit>> entry = new CacheEntry<>(
                commits, 
                Instant.now().plus(Duration.ofMinutes(commitsTtlMinutes))
            );
            
            commitsCache.put(key, entry);
            updateCacheMetrics(CacheType.COMMITS, "PUT", true);
            persistToDisk(CacheType.COMMITS, key, commits);
            
            logger.debug("Cached {} commits with key: {}", commits.size(), key);
            
        } finally {
            cacheLock.writeLock().unlock();
        }
    }
    
    /**
     * Get cached commits list
     */
    public List<GitRepositoryService.Commit> getCommits(String key) {
        cacheLock.readLock().lock();
        try {
            CacheEntry<List<GitRepositoryService.Commit>> entry = commitsCache.get(key);
            
            if (entry != null && !entry.isExpired()) {
                updateCacheMetrics(CacheType.COMMITS, "GET", true);
                return entry.value;
            } else {
                updateCacheMetrics(CacheType.COMMITS, "GET", false);
                
                List<GitRepositoryService.Commit> diskResult = loadFromDisk(
                    CacheType.COMMITS, key, new TypeReference<List<GitRepositoryService.Commit>>() {}
                );
                
                if (diskResult != null) {
                    cacheCommits(key, diskResult);
                    return diskResult;
                }
                
                return null;
            }
            
        } finally {
            cacheLock.readLock().unlock();
        }
    }
    
    /**
     * Cache file content
     */
    public void cacheFileContent(String key, GitRepositoryService.FileContent fileContent) {
        cacheLock.writeLock().lock();
        try {
            CacheEntry<GitRepositoryService.FileContent> entry = new CacheEntry<>(
                fileContent, 
                Instant.now().plus(Duration.ofMinutes(filesTtlMinutes))
            );
            
            fileContentCache.put(key, entry);
            updateCacheMetrics(CacheType.FILE_CONTENT, "PUT", true);
            persistToDisk(CacheType.FILE_CONTENT, key, fileContent);
            
            logger.debug("Cached file content with key: {}", key);
            
        } finally {
            cacheLock.writeLock().unlock();
        }
    }
    
    /**
     * Get cached file content
     */
    public GitRepositoryService.FileContent getFileContent(String key) {
        cacheLock.readLock().lock();
        try {
            CacheEntry<GitRepositoryService.FileContent> entry = fileContentCache.get(key);
            
            if (entry != null && !entry.isExpired()) {
                updateCacheMetrics(CacheType.FILE_CONTENT, "GET", true);
                return entry.value;
            } else {
                updateCacheMetrics(CacheType.FILE_CONTENT, "GET", false);
                
                GitRepositoryService.FileContent diskResult = loadFromDisk(
                    CacheType.FILE_CONTENT, key, new TypeReference<GitRepositoryService.FileContent>() {}
                );
                
                if (diskResult != null) {
                    cacheFileContent(key, diskResult);
                    return diskResult;
                }
                
                return null;
            }
            
        } finally {
            cacheLock.readLock().unlock();
        }
    }
    
    /**
     * Invalidate cache entries by pattern
     */
    public void invalidateByPattern(String pattern) {
        cacheLock.writeLock().lock();
        try {
            logger.info("Invalidating cache entries matching pattern: {}", pattern);
            
            int invalidated = 0;
            
            // Invalidate memory caches
            invalidated += invalidateMapByPattern(repositoriesCache.keySet(), pattern);
            invalidated += invalidateMapByPattern(repositoryCache.keySet(), pattern);
            invalidated += invalidateMapByPattern(branchesCache.keySet(), pattern);
            invalidated += invalidateMapByPattern(commitsCache.keySet(), pattern);
            invalidated += invalidateMapByPattern(fileContentCache.keySet(), pattern);
            
            // Invalidate disk cache
            invalidated += invalidateDiskByPattern(pattern);
            
            logger.info("Invalidated {} cache entries matching pattern: {}", invalidated, pattern);
            
        } finally {
            cacheLock.writeLock().unlock();
        }
    }
    
    /**
     * Clear all caches
     */
    public void clearAll() {
        cacheLock.writeLock().lock();
        try {
            logger.info("Clearing all repository caches");
            
            repositoriesCache.clear();
            repositoryCache.clear();
            branchesCache.clear();
            commitsCache.clear();
            fileContentCache.clear();
            
            // Clear disk cache
            clearDiskCache();
            
            // Reset metrics
            cacheMetrics.clear();
            initializeCacheMetrics();
            
            logger.info("All repository caches cleared");
            
        } finally {
            cacheLock.writeLock().unlock();
        }
    }
    
    /**
     * Get cache statistics
     */
    public CacheStatistics getCacheStatistics() {
        cacheLock.readLock().lock();
        try {
            CacheStatistics stats = new CacheStatistics();
            
            stats.memoryEntries = repositoriesCache.size() + repositoryCache.size() + 
                                branchesCache.size() + commitsCache.size() + fileContentCache.size();
            
            stats.maxMemoryEntries = maxMemoryEntries;
            stats.diskSizeMB = calculateDiskCacheSize();
            stats.maxDiskSizeMB = maxDiskSizeMB;
            
            // Calculate hit rates
            for (Map.Entry<String, CacheMetrics> entry : cacheMetrics.entrySet()) {
                CacheMetrics metrics = entry.getValue();
                double hitRate = metrics.hits > 0 ? 
                    (double) metrics.hits / (metrics.hits + metrics.misses) : 0.0;
                
                switch (entry.getKey()) {
                    case "repositories":
                        stats.repositoriesHitRate = hitRate;
                        break;
                    case "repository":
                        stats.repositoryHitRate = hitRate;
                        break;
                    case "branches":
                        stats.branchesHitRate = hitRate;
                        break;
                    case "commits":
                        stats.commitsHitRate = hitRate;
                        break;
                    case "files":
                        stats.filesHitRate = hitRate;
                        break;
                }
            }
            
            return stats;
            
        } finally {
            cacheLock.readLock().unlock();
        }
    }
    
    /**
     * Warm up cache with commonly accessed data
     */
    public void warmUpCache(List<String> repositoryKeys) {
        logger.info("Warming up cache for {} repositories", repositoryKeys.size());
        
        for (String repoKey : repositoryKeys) {
            try {
                // Try to load from disk cache first
                GitRepositoryService.Repository repo = loadFromDisk(
                    CacheType.REPOSITORY, repoKey, new TypeReference<GitRepositoryService.Repository>() {}
                );
                
                if (repo != null) {
                    cacheRepository(repoKey, repo);
                }
                
            } catch (Exception e) {
                logger.debug("Could not warm up cache for repository: {}", repoKey);
            }
        }
        
        logger.info("Cache warm-up completed");
    }
    
    // Private helper methods
    
    private void createCacheDirectories() throws Exception {
        Path cachePath = Paths.get(diskCachePath);
        if (!Files.exists(cachePath)) {
            Files.createDirectories(cachePath);
        }
        
        // Create subdirectories for each cache type
        for (CacheType type : CacheType.values()) {
            Path typePath = cachePath.resolve(type.name);
            if (!Files.exists(typePath)) {
                Files.createDirectories(typePath);
            }
        }
        
        logger.info("Cache directories created at: {}", diskCachePath);
    }
    
    private void initializeCacheMetrics() {
        for (CacheType type : CacheType.values()) {
            cacheMetrics.put(type.name, new CacheMetrics());
        }
    }
    
    private void loadDiskCache() {
        // Load frequently accessed items from disk to memory
        logger.info("Loading disk cache into memory");
        
        try {
            Path cachePath = Paths.get(diskCachePath);
            if (Files.exists(cachePath)) {
                // Load a subset of most recently accessed items
                // Implementation would scan disk cache files and load based on access time
                logger.debug("Disk cache loading completed");
            }
        } catch (Exception e) {
            logger.error("Error loading disk cache", e);
        }
    }
    
    private void startCleanupScheduler() {
        scheduledExecutor.scheduleAtFixedRate(
            this::performCleanup, 
            cleanupIntervalMinutes, 
            cleanupIntervalMinutes, 
            TimeUnit.MINUTES
        );
        
        logger.info("Cache cleanup scheduler started - interval: {} minutes", cleanupIntervalMinutes);
    }
    
    private void performCleanup() {
        logger.debug("Performing cache cleanup");
        
        cacheLock.writeLock().lock();
        try {
            // Clean expired entries from memory caches
            cleanExpiredEntries(repositoriesCache);
            cleanExpiredEntries(repositoryCache);
            cleanExpiredEntries(branchesCache);
            cleanExpiredEntries(commitsCache);
            cleanExpiredEntries(fileContentCache);
            
            // Clean disk cache if size exceeds limit
            cleanupDiskCache();
            
            // Log cache statistics
            logCacheStatistics();
            
        } finally {
            cacheLock.writeLock().unlock();
        }
    }
    
    private <T> void cleanExpiredEntries(Map<String, CacheEntry<T>> cache) {
        Iterator<Map.Entry<String, CacheEntry<T>>> iterator = cache.entrySet().iterator();
        int removed = 0;
        
        while (iterator.hasNext()) {
            Map.Entry<String, CacheEntry<T>> entry = iterator.next();
            if (entry.getValue().isExpired()) {
                iterator.remove();
                removed++;
            }
        }
        
        if (removed > 0) {
            logger.debug("Removed {} expired entries from cache", removed);
        }
    }
    
    private void updateCacheMetrics(CacheType type, String operation, boolean hit) {
        CacheMetrics metrics = cacheMetrics.get(type.name);
        if (metrics != null) {
            if ("GET".equals(operation)) {
                if (hit) {
                    metrics.hits++;
                } else {
                    metrics.misses++;
                }
            } else if ("PUT".equals(operation)) {
                metrics.puts++;
            }
        }
    }
    
    private <T> void persistToDisk(CacheType type, String key, T value) {
        try {
            Path cacheFile = getCacheFilePath(type, key);
            objectMapper.writeValue(cacheFile.toFile(), value);
        } catch (Exception e) {
            logger.debug("Could not persist cache entry to disk: {}", key);
        }
    }
    
    private <T> T loadFromDisk(CacheType type, String key, TypeReference<T> typeRef) {
        try {
            Path cacheFile = getCacheFilePath(type, key);
            if (Files.exists(cacheFile)) {
                // Check if file is still valid based on TTL
                long ageMinutes = Duration.between(
                    Instant.ofEpochMilli(Files.getLastModifiedTime(cacheFile).toMillis()),
                    Instant.now()
                ).toMinutes();
                
                if (ageMinutes < type.defaultTtlMinutes) {
                    return objectMapper.readValue(cacheFile.toFile(), typeRef);
                } else {
                    // File is expired, delete it
                    Files.deleteIfExists(cacheFile);
                }
            }
        } catch (Exception e) {
            logger.debug("Could not load cache entry from disk: {}", key);
        }
        
        return null;
    }
    
    private Path getCacheFilePath(CacheType type, String key) {
        // Sanitize key for filename
        String safeKey = key.replaceAll("[^a-zA-Z0-9_-]", "_");
        return Paths.get(diskCachePath, type.name, safeKey + ".json");
    }
    
    private int invalidateMapByPattern(Set<String> keys, String pattern) {
        int count = 0;
        Iterator<String> iterator = keys.iterator();
        
        while (iterator.hasNext()) {
            String key = iterator.next();
            if (key.matches(pattern.replace("*", ".*"))) {
                iterator.remove();
                count++;
            }
        }
        
        return count;
    }
    
    private int invalidateDiskByPattern(String pattern) {
        int count = 0;
        
        try {
            for (CacheType type : CacheType.values()) {
                Path typePath = Paths.get(diskCachePath, type.name);
                if (Files.exists(typePath)) {
                    Files.list(typePath).forEach(file -> {
                        String fileName = file.getFileName().toString();
                        if (fileName.matches(pattern.replace("*", ".*"))) {
                            try {
                                Files.deleteIfExists(file);
                            } catch (Exception e) {
                                logger.debug("Could not delete cache file: {}", file);
                            }
                        }
                    });
                }
            }
        } catch (Exception e) {
            logger.error("Error invalidating disk cache by pattern", e);
        }
        
        return count;
    }
    
    private void clearDiskCache() {
        try {
            Path cachePath = Paths.get(diskCachePath);
            if (Files.exists(cachePath)) {
                Files.walk(cachePath)
                    .filter(Files::isRegularFile)
                    .forEach(file -> {
                        try {
                            Files.deleteIfExists(file);
                        } catch (Exception e) {
                            logger.debug("Could not delete cache file: {}", file);
                        }
                    });
            }
        } catch (Exception e) {
            logger.error("Error clearing disk cache", e);
        }
    }
    
    private void cleanupDiskCache() {
        try {
            long currentSizeMB = calculateDiskCacheSize();
            if (currentSizeMB > maxDiskSizeMB) {
                logger.info("Disk cache size ({} MB) exceeds limit ({} MB), performing cleanup", 
                          currentSizeMB, maxDiskSizeMB);
                
                // Delete oldest files until under limit
                List<Path> cacheFiles = new ArrayList<>();
                
                for (CacheType type : CacheType.values()) {
                    Path typePath = Paths.get(diskCachePath, type.name);
                    if (Files.exists(typePath)) {
                        Files.list(typePath).forEach(cacheFiles::add);
                    }
                }
                
                // Sort by last modified time
                cacheFiles.sort((a, b) -> {
                    try {
                        return Files.getLastModifiedTime(a).compareTo(Files.getLastModifiedTime(b));
                    } catch (Exception e) {
                        return 0;
                    }
                });
                
                // Delete oldest files
                for (Path file : cacheFiles) {
                    try {
                        Files.deleteIfExists(file);
                        currentSizeMB = calculateDiskCacheSize();
                        if (currentSizeMB <= maxDiskSizeMB) {
                            break;
                        }
                    } catch (Exception e) {
                        logger.debug("Could not delete cache file during cleanup: {}", file);
                    }
                }
                
                logger.info("Disk cache cleanup completed, new size: {} MB", currentSizeMB);
            }
        } catch (Exception e) {
            logger.error("Error during disk cache cleanup", e);
        }
    }
    
    private long calculateDiskCacheSize() {
        try {
            Path cachePath = Paths.get(diskCachePath);
            if (Files.exists(cachePath)) {
                return Files.walk(cachePath)
                    .filter(Files::isRegularFile)
                    .mapToLong(file -> {
                        try {
                            return Files.size(file);
                        } catch (Exception e) {
                            return 0;
                        }
                    })
                    .sum() / (1024 * 1024); // Convert to MB
            }
        } catch (Exception e) {
            logger.debug("Could not calculate disk cache size", e);
        }
        
        return 0;
    }
    
    private void logCacheStatistics() {
        CacheStatistics stats = getCacheStatistics();
        
        metricsLogger.info("Cache Statistics - Memory: {}/{} entries, Disk: {}/{} MB, " +
                         "Hit Rates - Repos: {:.2f}%, Branches: {:.2f}%, Commits: {:.2f}%, Files: {:.2f}%",
                         stats.memoryEntries, stats.maxMemoryEntries,
                         stats.diskSizeMB, stats.maxDiskSizeMB,
                         stats.repositoriesHitRate * 100,
                         stats.branchesHitRate * 100,
                         stats.commitsHitRate * 100,
                         stats.filesHitRate * 100);
    }
    
    // Data classes
    
    private static class CacheEntry<T> {
        public final T value;
        public final Instant expiresAt;
        
        public CacheEntry(T value, Instant expiresAt) {
            this.value = value;
            this.expiresAt = expiresAt;
        }
        
        public boolean isExpired() {
            return Instant.now().isAfter(expiresAt);
        }
    }
    
    private static class CacheMetrics {
        public long hits = 0;
        public long misses = 0;
        public long puts = 0;
    }
    
    public static class CacheStatistics {
        public int memoryEntries;
        public int maxMemoryEntries;
        public long diskSizeMB;
        public int maxDiskSizeMB;
        public double repositoriesHitRate;
        public double repositoryHitRate;
        public double branchesHitRate;
        public double commitsHitRate;
        public double filesHitRate;
    }
}
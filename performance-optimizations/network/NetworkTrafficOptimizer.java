/**
 * Network Traffic Optimizer for Lock Status Updates
 * Minimizes network traffic through intelligent request batching, caching, and compression
 */
package com.tiptech.tipqaweb.performance.network;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpEntity;
import org.springframework.http.ResponseEntity;
import org.springframework.http.MediaType;
import org.springframework.scheduling.annotation.Scheduled;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import com.fasterxml.jackson.databind.ObjectMapper;

import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ConcurrentLinkedQueue;
import java.util.Map;
import java.util.Queue;
import java.util.List;
import java.util.ArrayList;
import java.util.Set;
import java.util.HashSet;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.Executors;
import java.util.concurrent.ExecutorService;
import java.util.zip.GZIPOutputStream;
import java.util.zip.GZIPInputStream;
import java.io.ByteArrayOutputStream;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.Base64;

@Service
public class NetworkTrafficOptimizer {
    
    private static final Logger logger = LoggerFactory.getLogger(NetworkTrafficOptimizer.class);
    
    @Autowired
    private ObjectMapper objectMapper;
    
    @Autowired
    private RestTemplate restTemplate;
    
    // Request batching configuration
    private static final int MAX_BATCH_SIZE = 50;
    private static final int BATCH_TIMEOUT_MS = 200;
    private static final int COMPRESSION_THRESHOLD = 1024; // 1KB
    
    // Request queues for batching
    private final Map<String, Queue<BatchableRequest>> requestQueues = new ConcurrentHashMap<>();
    
    // Response cache with TTL
    private final Map<String, CachedResponse> responseCache = new ConcurrentHashMap<>();
    private static final long CACHE_TTL_MS = 30000; // 30 seconds
    
    // Connection pooling and reuse
    private final ExecutorService networkExecutor = Executors.newFixedThreadPool(10);
    
    // Network statistics tracking
    private final NetworkStats stats = new NetworkStats();
    
    // Request deduplication
    private final Map<String, CompletableFuture<Object>> pendingRequests = new ConcurrentHashMap<>();
    
    /**
     * Optimized lock status check with request batching and caching
     */
    public CompletableFuture<LockStatusResponse> checkLockStatus(String moduleName, Long recordId, String businessUnit) {
        String cacheKey = buildCacheKey("lock_check", moduleName, recordId, businessUnit);
        
        // Check cache first
        CachedResponse cached = responseCache.get(cacheKey);
        if (cached != null && !isCacheExpired(cached)) {
            stats.incrementCacheHits();
            return CompletableFuture.completedFuture((LockStatusResponse) cached.response);
        }
        
        stats.incrementCacheMisses();
        
        // Check for duplicate request
        CompletableFuture<Object> pendingRequest = pendingRequests.get(cacheKey);
        if (pendingRequest != null) {
            stats.incrementDeduplicatedRequests();
            return pendingRequest.thenApply(response -> (LockStatusResponse) response);
        }
        
        // Create new request
        CompletableFuture<Object> future = new CompletableFuture<>();
        pendingRequests.put(cacheKey, future);
        
        // Add to batch queue
        BatchableRequest request = new BatchableRequest();
        request.setType("LOCK_CHECK");
        request.setModuleName(moduleName);
        request.setRecordId(recordId);
        request.setBusinessUnit(businessUnit);
        request.setCacheKey(cacheKey);
        request.setFuture(future);
        request.setTimestamp(System.currentTimeMillis());
        
        queueRequest("lock_check", request);
        
        return future.thenApply(response -> (LockStatusResponse) response);
    }
    
    /**
     * Batch multiple lock status checks into a single network request
     */
    public CompletableFuture<Map<String, LockStatusResponse>> checkMultipleLockStatuses(List<LockRequest> requests) {
        Map<String, LockStatusResponse> cachedResults = new ConcurrentHashMap<>();
        List<LockRequest> uncachedRequests = new ArrayList<>();
        Map<String, CompletableFuture<Object>> futures = new ConcurrentHashMap<>();
        
        // Separate cached from uncached requests
        for (LockRequest request : requests) {
            String cacheKey = buildCacheKey("lock_check", request.getModuleName(), request.getRecordId(), request.getBusinessUnit());
            
            CachedResponse cached = responseCache.get(cacheKey);
            if (cached != null && !isCacheExpired(cached)) {
                cachedResults.put(cacheKey, (LockStatusResponse) cached.response);
                stats.incrementCacheHits();
            } else {
                uncachedRequests.add(request);
                futures.put(cacheKey, new CompletableFuture<>());
                stats.incrementCacheMisses();
            }
        }
        
        if (uncachedRequests.isEmpty()) {
            return CompletableFuture.completedFuture(cachedResults);
        }
        
        // Make batch request for uncached items
        return makeBatchLockRequest(uncachedRequests, futures).thenApply(batchResults -> {
            Map<String, LockStatusResponse> allResults = new ConcurrentHashMap<>(cachedResults);
            allResults.putAll(batchResults);
            return allResults;
        });
    }
    
    /**
     * Optimized lock acquisition with network efficiency
     */
    public CompletableFuture<LockAcquisitionResponse> acquireLock(String moduleName, Long recordId, 
                                                                String businessUnit, int timeoutMinutes) {
        String cacheKey = buildCacheKey("lock_acquire", moduleName, recordId, businessUnit);
        
        // Check for duplicate request
        CompletableFuture<Object> pendingRequest = pendingRequests.get(cacheKey);
        if (pendingRequest != null) {
            stats.incrementDeduplicatedRequests();
            return pendingRequest.thenApply(response -> (LockAcquisitionResponse) response);
        }
        
        CompletableFuture<Object> future = new CompletableFuture<>();
        pendingRequests.put(cacheKey, future);
        
        // Create acquisition request
        LockAcquisitionRequest request = new LockAcquisitionRequest();
        request.setModuleName(moduleName);
        request.setRecordId(recordId);
        request.setBusinessUnit(businessUnit);
        request.setTimeoutMinutes(timeoutMinutes);
        
        // Execute with compression if needed
        return CompletableFuture.supplyAsync(() -> {
            try {
                long startTime = System.currentTimeMillis();
                
                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_JSON);
                
                String requestBody = objectMapper.writeValueAsString(request);
                
                // Compress large requests
                if (requestBody.length() > COMPRESSION_THRESHOLD) {
                    headers.set("Content-Encoding", "gzip");
                    headers.set("Accept-Encoding", "gzip");
                    requestBody = compressString(requestBody);
                    stats.incrementCompressedRequests();
                }
                
                HttpEntity<String> entity = new HttpEntity<>(requestBody, headers);
                ResponseEntity<LockAcquisitionResponse> response = restTemplate.postForEntity(
                    "/api/record-lock/acquire", entity, LockAcquisitionResponse.class);
                
                long responseTime = System.currentTimeMillis() - startTime;
                stats.addResponseTime(responseTime);
                
                LockAcquisitionResponse result = response.getBody();
                
                // Cache successful acquisitions briefly
                if (result != null && result.isSuccess()) {
                    cacheResponse(cacheKey, result, CACHE_TTL_MS / 2); // Shorter cache for acquisitions
                }
                
                future.complete(result);
                return result;
                
            } catch (Exception e) {
                logger.error("Error acquiring lock", e);
                LockAcquisitionResponse errorResponse = new LockAcquisitionResponse();
                errorResponse.setSuccess(false);
                errorResponse.setError("Network error: " + e.getMessage());
                future.complete(errorResponse);
                return errorResponse;
            } finally {
                pendingRequests.remove(cacheKey);
            }
        }, networkExecutor);
    }
    
    /**
     * Queue request for batching
     */
    private void queueRequest(String queueName, BatchableRequest request) {
        Queue<BatchableRequest> queue = requestQueues.computeIfAbsent(queueName, k -> new ConcurrentLinkedQueue<>());
        queue.offer(request);
        
        // Process immediately if queue is full
        if (queue.size() >= MAX_BATCH_SIZE) {
            processBatchQueue(queueName);
        }
    }
    
    /**
     * Scheduled batch processing to handle queued requests
     */
    @Scheduled(fixedDelay = BATCH_TIMEOUT_MS)
    public void processAllBatchQueues() {
        requestQueues.keySet().forEach(this::processBatchQueue);
    }
    
    /**
     * Process batch queue for a specific request type
     */
    private void processBatchQueue(String queueName) {
        Queue<BatchableRequest> queue = requestQueues.get(queueName);
        if (queue == null || queue.isEmpty()) {
            return;
        }
        
        List<BatchableRequest> batch = new ArrayList<>();
        BatchableRequest request;
        
        // Collect requests for batching
        while ((request = queue.poll()) != null && batch.size() < MAX_BATCH_SIZE) {
            // Check if request hasn't timed out
            if (System.currentTimeMillis() - request.getTimestamp() < 10000) {
                batch.add(request);
            } else {
                // Timeout expired request
                request.getFuture().completeExceptionally(new RuntimeException("Request timeout"));
            }
        }
        
        if (!batch.isEmpty()) {
            processBatch(queueName, batch);
        }
    }
    
    /**
     * Process a batch of requests
     */
    private void processBatch(String queueName, List<BatchableRequest> batch) {
        try {
            if ("lock_check".equals(queueName)) {
                processLockCheckBatch(batch);
            } else {
                // Handle other batch types
                logger.warn("Unknown batch queue type: {}", queueName);
            }
            
            stats.incrementBatchRequests();
            stats.addBatchSize(batch.size());
            
        } catch (Exception e) {
            logger.error("Error processing batch for queue: {}", queueName, e);
            
            // Complete all futures with error
            batch.forEach(req -> {
                req.getFuture().completeExceptionally(e);
                pendingRequests.remove(req.getCacheKey());
            });
        }
    }
    
    /**
     * Process batch of lock check requests
     */
    private void processLockCheckBatch(List<BatchableRequest> batch) {
        List<LockRequest> lockRequests = batch.stream()
            .map(req -> {
                LockRequest lockReq = new LockRequest();
                lockReq.setModuleName(req.getModuleName());
                lockReq.setRecordId(req.getRecordId());
                lockReq.setBusinessUnit(req.getBusinessUnit());
                return lockReq;
            })
            .collect(ArrayList::new, ArrayList::add, ArrayList::addAll);
        
        BatchLockCheckRequest batchRequest = new BatchLockCheckRequest();
        batchRequest.setRequests(lockRequests);
        
        CompletableFuture.supplyAsync(() -> {
            try {
                long startTime = System.currentTimeMillis();
                
                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_JSON);
                headers.set("Accept-Encoding", "gzip");
                
                String requestBody = objectMapper.writeValueAsString(batchRequest);
                
                // Compress large batch requests
                if (requestBody.length() > COMPRESSION_THRESHOLD) {
                    headers.set("Content-Encoding", "gzip");
                    requestBody = compressString(requestBody);
                    stats.incrementCompressedRequests();
                }
                
                HttpEntity<String> entity = new HttpEntity<>(requestBody, headers);
                ResponseEntity<BatchLockCheckResponse> response = restTemplate.postForEntity(
                    "/api/record-lock/check-batch", entity, BatchLockCheckResponse.class);
                
                long responseTime = System.currentTimeMillis() - startTime;
                stats.addResponseTime(responseTime);
                
                BatchLockCheckResponse batchResponse = response.getBody();
                if (batchResponse != null) {
                    processBatchResponse(batch, batchResponse);
                }
                
                return batchResponse;
                
            } catch (Exception e) {
                logger.error("Error executing batch lock check request", e);
                
                // Complete all futures with error
                batch.forEach(req -> {
                    req.getFuture().completeExceptionally(e);
                    pendingRequests.remove(req.getCacheKey());
                });
                
                return null;
            }
        }, networkExecutor);
    }
    
    /**
     * Process batch response and complete individual futures
     */
    private void processBatchResponse(List<BatchableRequest> batch, BatchLockCheckResponse batchResponse) {
        Map<String, LockStatusResponse> responseMap = new ConcurrentHashMap<>();
        
        // Map responses by cache key
        for (LockStatusResponse response : batchResponse.getResults()) {
            String cacheKey = buildCacheKey("lock_check", response.getModuleName(), 
                response.getRecordId(), response.getBusinessUnit());
            responseMap.put(cacheKey, response);
            
            // Cache the response
            cacheResponse(cacheKey, response, CACHE_TTL_MS);
        }
        
        // Complete individual futures
        batch.forEach(req -> {
            LockStatusResponse response = responseMap.get(req.getCacheKey());
            if (response != null) {
                req.getFuture().complete(response);
            } else {
                // Create default response if not found
                LockStatusResponse defaultResponse = new LockStatusResponse();
                defaultResponse.setModuleName(req.getModuleName());
                defaultResponse.setRecordId(req.getRecordId());
                defaultResponse.setBusinessUnit(req.getBusinessUnit());
                defaultResponse.setLocked(false);
                req.getFuture().complete(defaultResponse);
            }
            
            pendingRequests.remove(req.getCacheKey());
        });
    }
    
    /**
     * Make batch lock request with deduplication
     */
    private CompletableFuture<Map<String, LockStatusResponse>> makeBatchLockRequest(
            List<LockRequest> requests, Map<String, CompletableFuture<Object>> futures) {
        
        BatchLockCheckRequest batchRequest = new BatchLockCheckRequest();
        batchRequest.setRequests(requests);
        
        return CompletableFuture.supplyAsync(() -> {
            try {
                long startTime = System.currentTimeMillis();
                
                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_JSON);
                headers.set("Accept-Encoding", "gzip");
                
                String requestBody = objectMapper.writeValueAsString(batchRequest);
                
                // Compress if needed
                if (requestBody.length() > COMPRESSION_THRESHOLD) {
                    headers.set("Content-Encoding", "gzip");
                    requestBody = compressString(requestBody);
                    stats.incrementCompressedRequests();
                }
                
                HttpEntity<String> entity = new HttpEntity<>(requestBody, headers);
                ResponseEntity<BatchLockCheckResponse> response = restTemplate.postForEntity(
                    "/api/record-lock/check-batch", entity, BatchLockCheckResponse.class);
                
                long responseTime = System.currentTimeMillis() - startTime;
                stats.addResponseTime(responseTime);
                
                BatchLockCheckResponse batchResponse = response.getBody();
                Map<String, LockStatusResponse> resultMap = new ConcurrentHashMap<>();
                
                if (batchResponse != null) {
                    for (LockStatusResponse lockResponse : batchResponse.getResults()) {
                        String cacheKey = buildCacheKey("lock_check", lockResponse.getModuleName(), 
                            lockResponse.getRecordId(), lockResponse.getBusinessUnit());
                        
                        resultMap.put(cacheKey, lockResponse);
                        cacheResponse(cacheKey, lockResponse, CACHE_TTL_MS);
                        
                        // Complete individual futures
                        CompletableFuture<Object> future = futures.get(cacheKey);
                        if (future != null) {
                            future.complete(lockResponse);
                        }
                    }
                }
                
                stats.incrementBatchRequests();
                return resultMap;
                
            } catch (Exception e) {
                logger.error("Error executing batch request", e);
                
                // Complete all futures with error
                futures.values().forEach(future -> future.completeExceptionally(e));
                
                return new ConcurrentHashMap<>();
            }
        }, networkExecutor);
    }
    
    /**
     * Compress string using GZIP
     */
    private String compressString(String str) {
        try {
            ByteArrayOutputStream baos = new ByteArrayOutputStream();
            try (GZIPOutputStream gzipOut = new GZIPOutputStream(baos)) {
                gzipOut.write(str.getBytes(StandardCharsets.UTF_8));
            }
            return Base64.getEncoder().encodeToString(baos.toByteArray());
        } catch (IOException e) {
            logger.error("Error compressing string", e);
            return str;
        }
    }
    
    /**
     * Decompress GZIP string
     */
    private String decompressString(String compressedStr) {
        try {
            byte[] compressed = Base64.getDecoder().decode(compressedStr);
            ByteArrayInputStream bais = new ByteArrayInputStream(compressed);
            StringBuilder sb = new StringBuilder();
            
            try (GZIPInputStream gzipIn = new GZIPInputStream(bais)) {
                byte[] buffer = new byte[1024];
                int len;
                while ((len = gzipIn.read(buffer)) != -1) {
                    sb.append(new String(buffer, 0, len, StandardCharsets.UTF_8));
                }
            }
            
            return sb.toString();
        } catch (Exception e) {
            logger.error("Error decompressing string", e);
            return compressedStr;
        }
    }
    
    /**
     * Cache management methods
     */
    private void cacheResponse(String cacheKey, Object response, long ttlMs) {
        CachedResponse cached = new CachedResponse();
        cached.setResponse(response);
        cached.setTimestamp(System.currentTimeMillis());
        cached.setTtl(ttlMs);
        
        responseCache.put(cacheKey, cached);
    }
    
    private boolean isCacheExpired(CachedResponse cached) {
        return (System.currentTimeMillis() - cached.getTimestamp()) > cached.getTtl();
    }
    
    private String buildCacheKey(String operation, String moduleName, Long recordId, String businessUnit) {
        return operation + "_" + moduleName + "_" + recordId + "_" + businessUnit;
    }
    
    /**
     * Cache cleanup to prevent memory leaks
     */
    @Scheduled(fixedDelay = 60000) // Every minute
    public void cleanupExpiredCache() {
        Set<String> expiredKeys = new HashSet<>();
        long currentTime = System.currentTimeMillis();
        
        responseCache.forEach((key, cached) -> {
            if ((currentTime - cached.getTimestamp()) > cached.getTtl()) {
                expiredKeys.add(key);
            }
        });
        
        expiredKeys.forEach(responseCache::remove);
        
        if (!expiredKeys.isEmpty()) {
            logger.debug("Cleaned up {} expired cache entries", expiredKeys.size());
        }
    }
    
    /**
     * Get network performance statistics
     */
    public NetworkStats getNetworkStats() {
        return stats;
    }
    
    /**
     * Reset network statistics
     */
    public void resetStats() {
        stats.reset();
    }
    
    /**
     * Cleanup resources
     */
    public void shutdown() {
        networkExecutor.shutdown();
        responseCache.clear();
        requestQueues.clear();
        pendingRequests.clear();
    }
}

// Supporting classes and data structures follow...
// [Additional classes like NetworkStats, BatchableRequest, etc. would be defined here]
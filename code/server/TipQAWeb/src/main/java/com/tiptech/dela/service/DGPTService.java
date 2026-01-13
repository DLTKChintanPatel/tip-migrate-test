package com.tiptech.dela.service;

import com.tiptech.dela.config.DelaConfiguration;
import com.tiptech.dela.model.dgpt.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.http.*;
import org.springframework.retry.annotation.Backoff;
import org.springframework.retry.annotation.Retryable;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.HttpServerErrorException;
import org.springframework.web.client.RestTemplate;

import java.time.Duration;
import java.util.Arrays;
import java.util.ArrayList;
import java.util.Map;
import java.util.List;

/**
 * Service for interacting with Deltek DGPT APIs
 * Provides JWT authentication, chat completion, and embeddings generation
 * Configured via XML-based Spring configuration
 * @author Ramesh
 * @version 1.0.0
 */
public class DGPTService {

    private static final Logger logger = LoggerFactory.getLogger(DGPTService.class);
    private static final String JWT_CACHE_KEY_PREFIX = "dgpt:jwt:";

    private DelaConfiguration config;
    private RestTemplate restTemplate;
    private RedisTemplate<String, String> redisTemplate;

    // Setter methods for XML-based dependency injection
    public void setConfig(DelaConfiguration config) {
        this.config = config;
    }

    public void setRestTemplate(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    public void setRedisTemplate(RedisTemplate<String, String> redisTemplate) {
        this.redisTemplate = redisTemplate;
    }

    /**
     * Get JWT token for a user (with Redis caching)
     * @param userEmail User email to authenticate (currently hardcoded for development)
     * @return JWT token
     */
    @Retryable(
        retryFor = {HttpServerErrorException.class, HttpClientErrorException.class},
        maxAttempts = 3,
        backoff = @Backoff(delay = 2000, multiplier = 2.0, maxDelay = 10000)
    )
    public String getUserJWT(String userEmail) {
        // TODO: Make userEmail configurable from UI - currently hardcoded for development
        String actualUserEmail = "rameshkumars@deltek.com";

        String cacheKey = JWT_CACHE_KEY_PREFIX + actualUserEmail;

        // Try to check cache first (with error handling for Redis unavailability)
        try {
            String cachedJWT = redisTemplate.opsForValue().get(cacheKey);
            if (cachedJWT != null && !cachedJWT.isEmpty()) {
                logger.debug("Retrieved cached JWT for user: {}", actualUserEmail);
                return cachedJWT;
            }
        } catch (Exception redisError) {
            logger.warn("Redis cache unavailable, proceeding without cache: {}", redisError.getMessage());
            // Continue without cache - not a critical error
        }

        // If not in cache, fetch from DGPT auth endpoint
        logger.info("Fetching new JWT for user: {}", actualUserEmail);
        String authUrl = config.getDgptAuthEndpoint() + "/" + actualUserEmail;

        HttpHeaders headers = new HttpHeaders();
        headers.setBearerAuth(config.getDgptSystemBearerToken());
        HttpEntity<Void> request = new HttpEntity<>(headers);

        try {
            ResponseEntity<Map> response = restTemplate.exchange(
                authUrl,
                HttpMethod.POST,
                request,
                Map.class
            );

            if (response.getStatusCode() == HttpStatus.OK && response.getBody() != null) {
                String jwt = (String) response.getBody().get("token");

                // Try to cache JWT with expiry (55 minutes - 5 minute buffer before actual 60 min expiry)
                try {
                    redisTemplate.opsForValue().set(
                        cacheKey,
                        jwt,
                        Duration.ofMinutes(config.getDgptJwtCacheDurationMinutes())
                    );
                    logger.info("Successfully obtained and cached JWT for user: {}", actualUserEmail);
                } catch (Exception redisError) {
                    logger.warn("Failed to cache JWT in Redis (continuing without cache): {}", redisError.getMessage());
                    logger.info("Successfully obtained JWT for user: {} (not cached)", actualUserEmail);
                }

                return jwt;
            } else {
                logger.error("Failed to get JWT token, status: {}", response.getStatusCode());
                throw new RuntimeException("Failed to obtain JWT token from DGPT");
            }
        } catch (Exception e) {
            logger.error("Error getting JWT for user {}: {}", actualUserEmail, e.getMessage(), e);
            throw new RuntimeException("Error obtaining JWT token", e);
        }
    }

    /**
     * Get chat completion from DGPT
     * @param userEmail User email for authentication
     * @param messages List of conversation messages
     * @param sessionUuid Session identifier for tracking
     * @param completionIndex Index of this completion in the session
     * @param featureTag Feature tag for analytics
     * @return Completion response
     */
    @Retryable(
        retryFor = {HttpServerErrorException.class, HttpClientErrorException.class},
        maxAttempts = 3,
        backoff = @Backoff(delay = 2000, multiplier = 2.0, maxDelay = 10000)
    )
    public DGPTCompletionResponse getCompletion(
        String userEmail,
        List<DGPTCompletionRequest.Message> messages,
        String sessionUuid,
        Integer completionIndex,
        String featureTag
    ) {
        logger.info("Requesting completion for user: {}, session: {}, index: {}",
            userEmail, sessionUuid, completionIndex);

        String jwt = getUserJWT(userEmail);

        // Build request
        DGPTCompletionRequest.CompletionPayload payload = new DGPTCompletionRequest.CompletionPayload();
        payload.setMessages(messages);
        payload.setTimeout(config.getDgptRequestTimeoutSeconds());
        payload.setMaxTokens(4096);
        payload.setTopP(0.0);
        // FIXED TEMPERATURE POLICY: Hardcoded to 0.0 for maximum accuracy and reduced hallucinations
        payload.setTemperature(0.0);

        DGPTCompletionRequest.RequestTag tag = new DGPTCompletionRequest.RequestTag("featureTx", featureTag);

        DGPTCompletionRequest request = new DGPTCompletionRequest();
        request.setGptCompletionPayload(payload);
        request.setPreferredModelNames(Arrays.asList(config.getDgptPreferredCompletionModel()));
        request.setSessionUuid(sessionUuid);
        request.setCompletionIndex(completionIndex);
        request.setRequestTags(Arrays.asList(tag));

        HttpHeaders headers = new HttpHeaders();
        headers.setBearerAuth(jwt);
        headers.setContentType(MediaType.APPLICATION_JSON);
        HttpEntity<DGPTCompletionRequest> httpRequest = new HttpEntity<>(request, headers);

        try {
            ResponseEntity<DGPTCompletionResponse> response = restTemplate.exchange(
                config.getDgptCompletionEndpoint(),
                HttpMethod.POST,
                httpRequest,
                DGPTCompletionResponse.class
            );

            if (response.getStatusCode() == HttpStatus.OK && response.getBody() != null) {
                logger.info("Successfully obtained completion for session: {}", sessionUuid);
                return response.getBody();
            } else {
                logger.error("Failed to get completion, status: {}", response.getStatusCode());
                throw new RuntimeException("Failed to obtain completion from DGPT");
            }
        } catch (Exception e) {
            logger.error("Error getting completion for session {}: {}", sessionUuid, e.getMessage(), e);
            throw new RuntimeException("Error obtaining completion", e);
        }
    }

    /**
     * Get embeddings vector from DGPT
     * @param userEmail User email for authentication
     * @param text Text to generate embeddings for
     * @param featureTag Feature tag for analytics
     * @return List of embedding values (3072 dimensions)
     */
    @Retryable(
        retryFor = {HttpServerErrorException.class, HttpClientErrorException.class},
        maxAttempts = 3,
        backoff = @Backoff(delay = 2000, multiplier = 2.0, maxDelay = 10000)
    )
    public List<Double> getEmbeddings(String userEmail, String text, String featureTag) {
        logger.debug("Requesting embeddings for user: {}, text length: {}", userEmail, text.length());

        String jwt = getUserJWT(userEmail);

        // Build request
        DGPTEmbeddingsRequest.EmbeddingsPayload payload = new DGPTEmbeddingsRequest.EmbeddingsPayload();
        payload.setInput(text);
        payload.setUser(userEmail);

        DGPTEmbeddingsRequest.RequestTag tag = new DGPTEmbeddingsRequest.RequestTag("featureTx", featureTag);

        DGPTEmbeddingsRequest request = new DGPTEmbeddingsRequest();
        request.setGptEmbeddingsPayload(payload);
        request.setPreferredModelNames(Arrays.asList(config.getDgptPreferredEmbeddingModel()));
        request.setRequestTags(Arrays.asList(tag));

        HttpHeaders headers = new HttpHeaders();
        headers.setBearerAuth(jwt);
        headers.setContentType(MediaType.APPLICATION_JSON);
        HttpEntity<DGPTEmbeddingsRequest> httpRequest = new HttpEntity<>(request, headers);

        try {
            ResponseEntity<DGPTEmbeddingsResponse> response = restTemplate.exchange(
                config.getDgptEmbeddingsEndpoint(),
                HttpMethod.POST,
                httpRequest,
                DGPTEmbeddingsResponse.class
            );

            if (response.getStatusCode() == HttpStatus.OK && response.getBody() != null) {
                DGPTEmbeddingsResponse.Embeddings embeddings = response.getBody().getEmbeddings();
                if (embeddings != null && embeddings.getData() != null && !embeddings.getData().isEmpty()) {
                    List<Double> embeddingVector = embeddings.getData().get(0).getEmbedding();
                    logger.debug("Successfully obtained embeddings, dimension: {}", embeddingVector.size());
                    return embeddingVector;
                } else {
                    logger.error("Embeddings response has no data");
                    throw new RuntimeException("Invalid embeddings response from DGPT");
                }
            } else {
                logger.error("Failed to get embeddings, status: {}", response.getStatusCode());
                throw new RuntimeException("Failed to obtain embeddings from DGPT");
            }
        } catch (Exception e) {
            logger.error("Error getting embeddings: {}", e.getMessage(), e);
            throw new RuntimeException("Error obtaining embeddings", e);
        }
    }

    /**
     * Get embeddings for multiple texts in a single batch request
     * PERFORMANCE OPTIMIZATION: Reduces API overhead by 10-50x
     *
     * @param userEmail User email for authentication
     * @param texts List of texts to embed (up to 100 texts per batch for DGPT)
     * @param featureTag Feature tag for analytics
     * @return List of embedding vectors (same order as input texts)
     */
    @Retryable(
        retryFor = {HttpServerErrorException.class, HttpClientErrorException.class},
        maxAttempts = 3,
        backoff = @Backoff(delay = 2000, multiplier = 2.0, maxDelay = 10000)
    )
    public List<List<Double>> getBatchEmbeddings(String userEmail, List<String> texts, String featureTag) {
        logger.info("Requesting BATCH embeddings for user: {}, {} texts", userEmail, texts.size());

        if (texts == null || texts.isEmpty()) {
            throw new IllegalArgumentException("Texts list cannot be null or empty");
        }

        // DGPT supports up to 100 texts per request
        if (texts.size() > 100) {
            logger.warn("Batch size {} exceeds DGPT limit (100), will be split", texts.size());
            // Split into multiple batches
            List<List<Double>> allEmbeddings = new ArrayList<>();
            for (int i = 0; i < texts.size(); i += 100) {
                int end = Math.min(i + 100, texts.size());
                List<String> subBatch = texts.subList(i, end);
                List<List<Double>> batchResults = getBatchEmbeddings(userEmail, subBatch, featureTag);
                allEmbeddings.addAll(batchResults);
            }
            return allEmbeddings;
        }

        String jwt = getUserJWT(userEmail);

        // Build request with array of texts
        DGPTEmbeddingsRequest.EmbeddingsPayload payload = new DGPTEmbeddingsRequest.EmbeddingsPayload();
        payload.setBatchInput(texts);  // DGPT supports array input for batch processing
        payload.setUser(userEmail);

        DGPTEmbeddingsRequest.RequestTag tag = new DGPTEmbeddingsRequest.RequestTag("featureTx", featureTag);

        DGPTEmbeddingsRequest request = new DGPTEmbeddingsRequest();
        request.setGptEmbeddingsPayload(payload);
        request.setPreferredModelNames(Arrays.asList(config.getDgptPreferredEmbeddingModel()));
        request.setRequestTags(Arrays.asList(tag));

        HttpHeaders headers = new HttpHeaders();
        headers.setBearerAuth(jwt);
        headers.setContentType(MediaType.APPLICATION_JSON);
        HttpEntity<DGPTEmbeddingsRequest> httpRequest = new HttpEntity<>(request, headers);

        try {
            ResponseEntity<DGPTEmbeddingsResponse> response = restTemplate.exchange(
                config.getDgptEmbeddingsEndpoint(),
                HttpMethod.POST,
                httpRequest,
                DGPTEmbeddingsResponse.class
            );

            if (response.getStatusCode() == HttpStatus.OK && response.getBody() != null) {
                DGPTEmbeddingsResponse.Embeddings embeddings = response.getBody().getEmbeddings();
                if (embeddings != null && embeddings.getData() != null && !embeddings.getData().isEmpty()) {
                    List<List<Double>> embeddingVectors = new ArrayList<>();
                    for (DGPTEmbeddingsResponse.EmbeddingData data : embeddings.getData()) {
                        embeddingVectors.add(data.getEmbedding());
                    }
                    logger.info("Successfully obtained {} batch embeddings, dimension: {}",
                        embeddingVectors.size(), embeddingVectors.get(0).size());
                    return embeddingVectors;
                } else {
                    logger.error("Batch embeddings response has no data");
                    throw new RuntimeException("Invalid batch embeddings response from DGPT");
                }
            } else {
                logger.error("Failed to get batch embeddings, status: {}", response.getStatusCode());
                throw new RuntimeException("Failed to obtain batch embeddings from DGPT");
            }
        } catch (Exception e) {
            logger.error("Error getting batch embeddings: {}", e.getMessage(), e);
            throw new RuntimeException("Error obtaining batch embeddings", e);
        }
    }

    /**
     * Get available DGPT capabilities (models and their capabilities)
     * @param userEmail User email for authentication
     * @return Map of capabilities
     */
    @Retryable(
        retryFor = {HttpServerErrorException.class, HttpClientErrorException.class},
        maxAttempts = 3,
        backoff = @Backoff(delay = 2000, multiplier = 2.0, maxDelay = 10000)
    )
    public Map<String, Object> getCapabilities(String userEmail) {
        logger.info("Fetching DGPT capabilities for user: {}", userEmail);

        String jwt = getUserJWT(userEmail);

        HttpHeaders headers = new HttpHeaders();
        headers.setBearerAuth(jwt);
        HttpEntity<Void> request = new HttpEntity<>(headers);

        try {
            ResponseEntity<Map> response = restTemplate.exchange(
                config.getDgptCapabilitiesEndpoint(),
                HttpMethod.GET,
                request,
                Map.class
            );

            if (response.getStatusCode() == HttpStatus.OK && response.getBody() != null) {
                logger.info("Successfully retrieved DGPT capabilities");
                return response.getBody();
            } else {
                logger.error("Failed to get capabilities, status: {}", response.getStatusCode());
                throw new RuntimeException("Failed to obtain capabilities from DGPT");
            }
        } catch (Exception e) {
            logger.error("Error getting capabilities: {}", e.getMessage(), e);
            throw new RuntimeException("Error obtaining capabilities", e);
        }
    }

    /**
     * Invalidate cached JWT for a user (useful when token expires or user logs out)
     * @param userEmail User email (currently hardcoded for development)
     */
    public void invalidateUserJWT(String userEmail) {
        // TODO: Make userEmail configurable from UI - currently hardcoded for development
        String actualUserEmail = "rameshkumars@deltek.com";

        String cacheKey = JWT_CACHE_KEY_PREFIX + actualUserEmail;
        try {
            redisTemplate.delete(cacheKey);
            logger.info("Invalidated cached JWT for user: {}", actualUserEmail);
        } catch (Exception redisError) {
            logger.warn("Failed to invalidate JWT cache in Redis (cache may not exist): {}", redisError.getMessage());
        }
    }
}

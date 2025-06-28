package com.tip.service;

<<<<<<< HEAD
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tip.dto.nls.*;
import com.tip.entity.NlsHistory;
import com.tip.entity.NlsPrompt;
import com.tip.exception.NlsProcessingException;
import com.tip.exception.ParseException;
import com.tip.repository.NlsHistoryRepository;
import com.tip.repository.NlsPromptRepository;
import com.tip.service.nls.ModuleConfig;
import com.tip.service.nls.NlsSecurityValidator;
import lombok.extern.slf4j.Slf4j;
import org.apache.commons.codec.digest.DigestUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

=======
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tip.config.NlsConfigurationProperties;
import com.tip.dto.NlsQueryRequest;
import com.tip.dto.NlsQueryResponse;
import com.tip.entity.NlsHistory;
import com.tip.entity.NlsPrompt;
import com.tip.module.ModuleConfig;
import com.tip.repository.NlsHistoryRepository;
import com.tip.repository.NlsPromptRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
>>>>>>> e2de7e1429808a5f6d1fe861b095a12a5721d5e9
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Optional;
<<<<<<< HEAD
import java.util.function.Function;
import java.util.stream.Collectors;

/**
 * Core Natural Language Search service.
 * Orchestrates the entire NLS pipeline including AI processing, validation, and caching.
 */
@Service
@Transactional
@Slf4j
public class NlsService {
    
    private final AiService aiService;
    private final NlsHistoryRepository historyRepository;
    private final NlsPromptRepository promptRepository;
    private final NlsSecurityValidator securityValidator;
    private final Map<String, ModuleConfig> moduleConfigs;
    private final ObjectMapper objectMapper;
    
    @Autowired
    public NlsService(
            AiService aiService,
            NlsHistoryRepository historyRepository,
            NlsPromptRepository promptRepository,
            NlsSecurityValidator securityValidator,
            List<ModuleConfig> moduleConfigList) {
        this.aiService = aiService;
        this.historyRepository = historyRepository;
        this.promptRepository = promptRepository;
        this.securityValidator = securityValidator;
        this.objectMapper = new ObjectMapper();
        
        // Build module config registry using Spring's dependency injection
        this.moduleConfigs = moduleConfigList.stream()
                .collect(Collectors.toMap(ModuleConfig::getModuleType, Function.identity()));
        
        log.info("NlsService initialized with {} module configurations: {}", 
                moduleConfigs.size(), moduleConfigs.keySet());
    }
    
    /**
     * Process a natural language query and return structured query parameters.
     * 
     * @param request the NLS request containing query and context
     * @return NlsResponse with processed query parameters
     * @throws NlsProcessingException if processing fails
     */
    public NlsResponse processQuery(NlsRequest request) {
        try {
            // 1. Validate request
            request.validate();
            
            log.info("Processing NLS query: user={}, module={}, query='{}'", 
                    request.getUserId(), request.getModuleType(), request.getQuery());
            
            // 2. Get module configuration
            ModuleConfig moduleConfig = getModuleConfig(request.getModuleType());
            
            // 3. Check cache/history first
            String questionHash = generateQuestionHash(request.getQuery());
            Long userId = Long.parseLong(request.getUserId());
            
            Optional<NlsHistory> cachedResult = historyRepository
                    .findByQuestionHashAndUserIdAndModuleType(
                            questionHash, userId, request.getModuleType());
            
            if (cachedResult.isPresent() && cachedResult.get().getQueryParams() != null) {
                log.info("Returning cached result for query hash: {}", questionHash);
                return buildResponseFromCache(cachedResult.get(), moduleConfig);
            }
            
            // 4. Process with AI
            String systemPrompt = moduleConfig.getSystemPrompt(request.getUserId(), request.getBusinessUnit());
            AiResponse aiResponse = aiService.sendRequest(request.getQuery(), systemPrompt);
            
            // 5. Parse and validate AI response
            Map<String, Object> rawParams = moduleConfig.parseAiResponse(aiResponse.getContent());
            
            // 6. Security validation
            securityValidator.validateQueryParams(
                    request.getModuleType(), 
                    rawParams, 
                    moduleConfig.getAllowedFields(), 
                    moduleConfig.getAllowedOperators());
            
            // 7. Business rule validation
            moduleConfig.validateBusinessRules(rawParams);
            
            // 8. Convert to module-specific format
            Object moduleQuery = moduleConfig.convertToModuleQuery(rawParams);
            
            // 9. Save to history
            NlsHistory historyRecord = saveToHistory(request, questionHash, rawParams, aiResponse);
            
            // 10. Build and return response
            NlsResponse response = NlsResponse.success(
                    historyRecord.getHistoryId().toString(), 
                    moduleQuery,
                    aiResponse.getPromptTokens(),
                    aiResponse.getCompletionTokens(),
                    aiResponse.getCost());
            
            log.info("NLS query processed successfully: queryId={}, cost=${}", 
                    response.getQueryId(), String.format("%.6f", aiResponse.getCost()));
            
            return response;
            
        } catch (ParseException e) {
            log.error("Failed to parse AI response for query: {}", request.getQuery(), e);
            throw new NlsProcessingException("Failed to parse AI response", "PARSE_ERROR", request.getModuleType(), e);
        } catch (Exception e) {
            log.error("Error processing NLS query: {}", request.getQuery(), e);
            if (e instanceof NlsProcessingException) {
                throw e;
            }
            throw new NlsProcessingException("Failed to process natural language query", "PROCESSING_ERROR", request.getModuleType(), e);
        }
    }
    
    /**
     * Get user query history for a specific module.
     * 
     * @param request the history request
     * @return NlsHistoryResponse with user's query history
     */
    public NlsHistoryResponse getUserHistory(NlsHistoryRequest request) {
        try {
            request.validate();
            
            Long userId = Long.parseLong(request.getUserId());
            PageRequest pageRequest = PageRequest.of(0, request.getLimit());
            
            List<NlsHistory> history = historyRepository
                    .findByUserIdAndModuleTypeOrderByLogDateDesc(userId, request.getModuleType(), pageRequest);
            
            List<NlsHistoryItem> items = history.stream()
                    .map(h -> new NlsHistoryItem(
                            h.getHistoryId().toString(), 
                            h.getQuestion(), 
                            h.getLogDate(),
                            h.getModuleType(),
                            h.getCost()))
                    .collect(Collectors.toList());
            
            log.debug("Retrieved {} history items for user {} and module {}", 
                     items.size(), request.getUserId(), request.getModuleType());
            
            return new NlsHistoryResponse(items);
            
        } catch (Exception e) {
            log.error("Error retrieving user history: userId={}, moduleType={}", 
                     request.getUserId(), request.getModuleType(), e);
            return new NlsHistoryResponse(List.of()); // Return empty list on error
        }
    }
    
    /**
     * Get module configuration by type.
     */
    private ModuleConfig getModuleConfig(String moduleType) {
        ModuleConfig config = moduleConfigs.get(moduleType);
        if (config == null) {
            throw new IllegalArgumentException("Unsupported module type: " + moduleType + 
                    ". Available modules: " + moduleConfigs.keySet());
        }
        return config;
    }
    
    /**
     * Generate a hash for question caching.
     */
    private String generateQuestionHash(String question) {
        return DigestUtils.sha256Hex(question.toLowerCase().trim());
    }
    
    /**
     * Build response from cached result.
     */
    private NlsResponse buildResponseFromCache(NlsHistory cachedResult, ModuleConfig moduleConfig) {
        try {
            // Parse cached query params back to object
            Map<String, Object> params = objectMapper.readValue(
                    cachedResult.getQueryParams(), 
                    new TypeReference<Map<String, Object>>() {});
            
            Object moduleQuery = moduleConfig.convertToModuleQuery(params);
            
            return NlsResponse.cached(cachedResult.getHistoryId().toString(), moduleQuery);
            
        } catch (Exception e) {
            log.error("Error building response from cache: {}", cachedResult.getHistoryId(), e);
            // If we can't parse cached result, treat as cache miss
            throw new NlsProcessingException("Failed to parse cached result", "CACHE_ERROR", cachedResult.getModuleType(), e);
        }
    }
    
    /**
     * Save query to history for caching and auditing.
     */
    private NlsHistory saveToHistory(NlsRequest request, String questionHash, 
                                   Map<String, Object> rawParams, AiResponse aiResponse) {
        try {
            NlsHistory history = new NlsHistory();
            history.setUserId(Long.parseLong(request.getUserId()));
            history.setModuleType(request.getModuleType());
            history.setQuestion(request.getQuery());
            history.setQuestionHash(questionHash);
            history.setQueryParams(objectMapper.writeValueAsString(rawParams));
            history.setLogDate(LocalDateTime.now());
            history.setAiModel(aiResponse.getModelName());
            history.setPromptTokens(aiResponse.getPromptTokens());
            history.setCompletionTokens(aiResponse.getCompletionTokens());
            history.setCost(aiResponse.getCost());
            
            return historyRepository.save(history);
            
        } catch (Exception e) {
            log.error("Error saving query to history: {}", request.getQuery(), e);
            // Don't fail the entire request if history save fails
            throw new NlsProcessingException("Failed to save query history", "HISTORY_SAVE_ERROR", request.getModuleType(), e);
        }
    }
    
    /**
     * Get service health status.
     */
    public Map<String, Object> getHealthStatus() {
        Map<String, Object> status = Map.of(
            "availableModules", moduleConfigs.keySet(),
            "moduleCount", moduleConfigs.size(),
            "aiServiceConfigured", aiService.isConfigured(),
            "timestamp", LocalDateTime.now()
        );
        
        log.debug("NLS service health status: {}", status);
        return status;
    }
    
    /**
     * Get available module types.
     */
    public List<String> getAvailableModules() {
        return List.copyOf(moduleConfigs.keySet());
    }
    
    /**
     * Check if a module is supported.
     */
    public boolean isModuleSupported(String moduleType) {
        return moduleConfigs.containsKey(moduleType);
=======

/**
 * Core service for Natural Language Search functionality
 * Handles query processing, caching, and history management
 */
@Service
@Transactional
public class NlsService {

    private static final Logger logger = LoggerFactory.getLogger(NlsService.class);

    private final NlsPromptRepository promptRepository;
    private final NlsHistoryRepository historyRepository;
    private final AiService aiService;
    private final NlsSecurityValidator securityValidator;
    private final NlsConfigurationProperties config;
    private final Map<String, ModuleConfig> moduleConfigs;
    private final ObjectMapper objectMapper;

    @Autowired
    public NlsService(NlsPromptRepository promptRepository,
                     NlsHistoryRepository historyRepository,
                     AiService aiService,
                     NlsSecurityValidator securityValidator,
                     NlsConfigurationProperties config,
                     Map<String, ModuleConfig> moduleConfigs,
                     ObjectMapper objectMapper) {
        this.promptRepository = promptRepository;
        this.historyRepository = historyRepository;
        this.aiService = aiService;
        this.securityValidator = securityValidator;
        this.config = config;
        this.moduleConfigs = moduleConfigs;
        this.objectMapper = objectMapper;
    }

    /**
     * Process natural language query and return structured parameters
     */
    public NlsQueryResponse processQuery(NlsQueryRequest request) {
        long startTime = System.currentTimeMillis();
        
        try {
            logger.info("Processing NLS query for module: {}, user: {}", 
                       request.getModuleType(), request.getUserId());

            // Security validation
            if (!securityValidator.validateQuery(request.getQuestion(), request.getModuleType())) {
                return NlsQueryResponse.error("Query contains invalid or potentially harmful content", "SECURITY_VIOLATION");
            }

            // Rate limiting check
            if (!checkRateLimit(request.getUserId())) {
                return NlsQueryResponse.error("Rate limit exceeded. Please try again later.", "RATE_LIMIT_EXCEEDED");
            }

            // Get module configuration
            ModuleConfig moduleConfig = getModuleConfig(request.getModuleType());
            if (moduleConfig == null) {
                return NlsQueryResponse.error("Unsupported module type: " + request.getModuleType(), "INVALID_MODULE");
            }

            // Generate question hash for caching
            String questionHash = generateQuestionHash(request.getQuestion(), request.getModuleType());

            // Check cache if enabled
            if (Boolean.TRUE.equals(request.getUseCache()) && moduleConfig.isCachingEnabled()) {
                Optional<NlsHistory> cachedResult = findCachedQuery(questionHash, request.getUserId(), request.getModuleType());
                if (cachedResult.isPresent()) {
                    return createCachedResponse(cachedResult.get(), request);
                }
            }

            // Get system prompt for module
            String systemPrompt = getSystemPrompt(request.getModuleType());
            if (systemPrompt == null) {
                return NlsQueryResponse.error("No system prompt configured for module: " + request.getModuleType(), "NO_PROMPT");
            }

            // Call AI service
            AiService.AiResponse aiResponse = aiService.generateResponse(systemPrompt, request.getQuestion());
            if (!aiResponse.isSuccess()) {
                return NlsQueryResponse.error("AI service error: " + aiResponse.getError(), "AI_ERROR");
            }

            // Parse AI response
            Map<String, Object> queryParams = parseAiResponse(aiResponse.getContent());
            if (queryParams == null) {
                return NlsQueryResponse.error("Invalid AI response format", "INVALID_AI_RESPONSE");
            }

            // Validate query parameters
            ModuleConfig.ValidationResult validation = moduleConfig.validateQueryParams(queryParams);
            if (!validation.isValid()) {
                logger.warn("Query validation failed: {}", validation.getErrors());
                return NlsQueryResponse.error("Invalid query parameters: " + String.join(", ", validation.getErrors()), "VALIDATION_ERROR");
            }

            // Transform query parameters
            Map<String, Object> transformedParams = moduleConfig.transformQueryParams(queryParams);

            // Save to history
            NlsHistory historyRecord = saveToHistory(request, questionHash, transformedParams, aiResponse);

            // Create successful response
            NlsQueryResponse response = NlsQueryResponse.success(transformedParams, request.getQuestion(), request.getModuleType());
            response.setProcessingTimeMs(System.currentTimeMillis() - startTime);
            response.setAiModel(aiResponse.getModel());
            response.setPromptTokens(aiResponse.getPromptTokens());
            response.setCompletionTokens(aiResponse.getCompletionTokens());
            response.calculateTotalTokens();
            response.setCost(aiResponse.getCost());

            logger.info("Successfully processed NLS query in {}ms", response.getProcessingTimeMs());
            return response;

        } catch (Exception e) {
            logger.error("Error processing NLS query", e);
            return NlsQueryResponse.error("Internal server error: " + e.getMessage(), "INTERNAL_ERROR");
        }
    }

    /**
     * Get user query history with pagination
     */
    @Transactional(readOnly = true)
    public List<NlsHistory> getUserHistory(Long userId, String moduleType, int page, int size) {
        try {
            return historyRepository.findRecentUserQueries(userId, moduleType, size);
        } catch (Exception e) {
            logger.error("Error retrieving user history", e);
            throw new RuntimeException("Failed to retrieve user history", e);
        }
    }

    /**
     * Get cached query result
     */
    @Cacheable(value = "nlsQueries", key = "#questionHash + '_' + #userId + '_' + #moduleType", 
               condition = "#useCache == true")
    public Optional<NlsHistory> findCachedQuery(String questionHash, Long userId, String moduleType) {
        try {
            return historyRepository.findCachedQuery(questionHash, userId, moduleType);
        } catch (Exception e) {
            logger.error("Error finding cached query", e);
            return Optional.empty();
        }
    }

    /**
     * Generate SHA-256 hash of question for caching
     */
    private String generateQuestionHash(String question, String moduleType) {
        try {
            MessageDigest md = MessageDigest.getInstance("SHA-256");
            String input = question.toLowerCase().trim() + ":" + moduleType;
            byte[] hash = md.digest(input.getBytes());
            
            StringBuilder hexString = new StringBuilder();
            for (byte b : hash) {
                String hex = Integer.toHexString(0xff & b);
                if (hex.length() == 1) {
                    hexString.append('0');
                }
                hexString.append(hex);
            }
            return hexString.toString();
        } catch (NoSuchAlgorithmException e) {
            logger.error("SHA-256 algorithm not available", e);
            return String.valueOf(question.hashCode());
        }
    }

    /**
     * Get module configuration
     */
    private ModuleConfig getModuleConfig(String moduleType) {
        return moduleConfigs.get(moduleType.toLowerCase() + "ModuleConfig");
    }

    /**
     * Get system prompt for module
     */
    private String getSystemPrompt(String moduleType) {
        try {
            Optional<NlsPrompt> prompt = promptRepository.findActivePromptByModuleType(moduleType);
            if (prompt.isPresent()) {
                return prompt.get().getPromptText();
            }
            
            // Fallback to module default prompt
            ModuleConfig moduleConfig = getModuleConfig(moduleType);
            return moduleConfig != null ? moduleConfig.getDefaultPrompt() : null;
        } catch (Exception e) {
            logger.error("Error retrieving system prompt", e);
            return null;
        }
    }

    /**
     * Parse AI response JSON
     */
    private Map<String, Object> parseAiResponse(String aiResponse) {
        try {
            // Clean up response - remove markdown formatting if present
            String cleanResponse = aiResponse.trim();
            if (cleanResponse.startsWith("```json")) {
                cleanResponse = cleanResponse.substring(7);
            }
            if (cleanResponse.endsWith("```")) {
                cleanResponse = cleanResponse.substring(0, cleanResponse.length() - 3);
            }
            cleanResponse = cleanResponse.trim();

            @SuppressWarnings("unchecked")
            Map<String, Object> result = objectMapper.readValue(cleanResponse, Map.class);
            return result;
        } catch (JsonProcessingException e) {
            logger.error("Failed to parse AI response: {}", aiResponse, e);
            return null;
        }
    }

    /**
     * Save query to history
     */
    private NlsHistory saveToHistory(NlsQueryRequest request, String questionHash, 
                                   Map<String, Object> queryParams, AiService.AiResponse aiResponse) {
        try {
            NlsHistory history = new NlsHistory();
            history.setUserId(request.getUserId());
            history.setModuleType(request.getModuleType());
            history.setQuestion(request.getQuestion());
            history.setQuestionHash(questionHash);
            history.setQueryParams(objectMapper.writeValueAsString(queryParams));
            history.setAiModel(aiResponse.getModel());
            history.setPromptTokens(aiResponse.getPromptTokens());
            history.setCompletionTokens(aiResponse.getCompletionTokens());
            history.setCost(aiResponse.getCost());

            return historyRepository.save(history);
        } catch (Exception e) {
            logger.error("Error saving to history", e);
            // Don't fail the entire request if history save fails
            return null;
        }
    }

    /**
     * Create response from cached result
     */
    private NlsQueryResponse createCachedResponse(NlsHistory cachedResult, NlsQueryRequest request) {
        try {
            @SuppressWarnings("unchecked")
            Map<String, Object> queryParams = objectMapper.readValue(cachedResult.getQueryParams(), Map.class);
            
            NlsQueryResponse response = NlsQueryResponse.cached(queryParams, request.getQuestion(), request.getModuleType());
            response.setAiModel(cachedResult.getAiModel());
            response.setPromptTokens(cachedResult.getPromptTokens());
            response.setCompletionTokens(cachedResult.getCompletionTokens());
            response.calculateTotalTokens();
            response.setCost(cachedResult.getCost());
            
            return response;
        } catch (Exception e) {
            logger.error("Error creating cached response", e);
            // Return empty result if cache parsing fails
            return NlsQueryResponse.error("Cache parsing error", "CACHE_ERROR");
        }
    }

    /**
     * Check rate limiting for user
     */
    private boolean checkRateLimit(Long userId) {
        if (userId == null) return true; // Skip rate limiting for anonymous users
        
        try {
            LocalDateTime oneMinuteAgo = LocalDateTime.now().minusMinutes(1);
            LocalDateTime now = LocalDateTime.now();
            
            long recentQueries = historyRepository.countByUserIdAndModuleTypeAndLogDateBetween(
                userId, null, oneMinuteAgo, now);
            
            int maxRequests = config.getSecurity().getRateLimit().getRequestsPerMinute();
            return recentQueries < maxRequests;
        } catch (Exception e) {
            logger.error("Error checking rate limit", e);
            return true; // Allow request if rate limiting check fails
        }
    }

    /**
     * Calculate usage statistics for a user
     */
    @Transactional(readOnly = true)
    public BigDecimal calculateUserCost(Long userId, LocalDateTime startDate, LocalDateTime endDate) {
        try {
            return historyRepository.calculateUserCost(userId, startDate, endDate);
        } catch (Exception e) {
            logger.error("Error calculating user cost", e);
            return BigDecimal.ZERO;
        }
    }

    /**
     * Get usage statistics by module
     */
    @Transactional(readOnly = true)
    public List<Object[]> getUsageStatisticsByModule(LocalDateTime startDate, LocalDateTime endDate) {
        try {
            return historyRepository.getUsageStatisticsByModule(startDate, endDate);
        } catch (Exception e) {
            logger.error("Error getting usage statistics", e);
            return List.of();
        }
    }

    /**
     * Clean up old history records
     */
    @Transactional
    public int cleanupOldHistory(int retentionDays) {
        try {
            LocalDateTime cutoffDate = LocalDateTime.now().minusDays(retentionDays);
            int deletedCount = historyRepository.deleteOldHistory(cutoffDate);
            logger.info("Cleaned up {} old history records", deletedCount);
            return deletedCount;
        } catch (Exception e) {
            logger.error("Error cleaning up old history", e);
            throw new RuntimeException("Failed to cleanup old history", e);
        }
>>>>>>> e2de7e1429808a5f6d1fe861b095a12a5721d5e9
    }
}
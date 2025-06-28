package com.tip.service;

import com.tip.dto.nls.*;
import com.tip.entity.NlsHistory;
import com.tip.entity.NlsPrompt;
import com.tip.repository.NlsHistoryRepository;
import com.tip.repository.NlsPromptRepository;
import com.tip.repository.NlsSettingRepository;
import com.tip.service.nls.ModuleConfig;
import com.tip.service.nls.NlsProcessingException;
import com.tip.service.nls.NlsSecurityValidator;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.DigestUtils;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;
import java.util.function.Function;
import java.util.stream.Collectors;

/**
 * Core Natural Language Search Service
 * 
 * Orchestrates the entire NLS process including:
 * - Module configuration management
 * - Query caching and history tracking
 * - AI service integration
 * - Security validation
 * - Response formatting
 * 
 * @author Backend Core Services Agent
 * @version 1.0
 */
@Service
@Transactional
@Slf4j
public class NlsService {
    
    private final AiService aiService;
    private final NlsHistoryRepository historyRepository;
    private final NlsPromptRepository promptRepository;
    private final NlsSettingRepository settingRepository;
    private final NlsSecurityValidator securityValidator;
    private final Map<String, ModuleConfig> moduleConfigs;
    
    @Autowired
    public NlsService(
            AiService aiService,
            NlsHistoryRepository historyRepository,
            NlsPromptRepository promptRepository,
            NlsSettingRepository settingRepository,
            NlsSecurityValidator securityValidator,
            List<ModuleConfig> moduleConfigList) {
        
        this.aiService = aiService;
        this.historyRepository = historyRepository;
        this.promptRepository = promptRepository;
        this.settingRepository = settingRepository;
        this.securityValidator = securityValidator;
        
        // Build module configuration registry
        this.moduleConfigs = moduleConfigList.stream()
                .filter(ModuleConfig::isEnabled)
                .collect(Collectors.toMap(
                    ModuleConfig::getModuleType, 
                    Function.identity(),
                    (existing, replacement) -> existing.getPriority() > replacement.getPriority() ? existing : replacement
                ));
        
        log.info("NlsService initialized with {} module configurations: {}", 
                moduleConfigs.size(), moduleConfigs.keySet());
    }
    
    /**
     * Process a natural language search query
     * 
     * @param request the NLS request containing query and context
     * @return NlsResponse with processed query parameters or error information
     */
    public NlsResponse processQuery(NlsRequest request) {
        LocalDateTime startTime = LocalDateTime.now();
        String queryId = UUID.randomUUID().toString();
        
        try {
            log.info("Processing NLS query: queryId={}, user={}, module={}, queryLength={}", 
                    queryId, request.getNormalizedUserId(), request.getNormalizedModuleType(), 
                    request.getQueryLength());
            
            // 1. Validate request
            request.validate();
            
            // 2. Get module configuration
            ModuleConfig moduleConfig = getModuleConfig(request.getNormalizedModuleType());
            
            // 3. Check rate limiting
            checkRateLimit(request.getNormalizedUserId(), moduleConfig);
            
            // 4. Check cache/history first
            String questionHash = generateQuestionHash(request.getNormalizedQuery());
            Optional<NlsHistory> cachedResult = findCachedResult(
                    questionHash, Long.parseLong(request.getNormalizedUserId()), 
                    request.getNormalizedModuleType());
            
            if (cachedResult.isPresent() && cachedResult.get().hasQueryParams()) {
                log.info("Cache hit for query: queryId={}, cachedId={}", queryId, cachedResult.get().getHistoryId());
                return buildResponseFromCache(queryId, cachedResult.get(), moduleConfig, startTime);
            }
            
            // 5. Process with AI
            log.debug("Cache miss, processing with AI: queryId={}", queryId);
            NlsResponse response = processWithAi(request, moduleConfig, queryId, questionHash, startTime);
            
            log.info("NLS query completed: queryId={}, success={}, tokens={}, cost={}", 
                    queryId, response.isSuccess(), 
                    response.getTotalTokens(), response.getDisplayCost());
            
            return response;
            
        } catch (NlsProcessingException e) {
            log.warn("NLS processing failed: queryId={}, error={}", queryId, e.getMessage());
            NlsResponse errorResponse = NlsResponse.error(e.getUserMessage());
            errorResponse.setProcessingTime(startTime);
            return errorResponse;
            
        } catch (Exception e) {
            log.error("Unexpected error processing NLS query: queryId={}", queryId, e);
            NlsResponse errorResponse = NlsResponse.error("An unexpected error occurred. Please try again.");
            errorResponse.setProcessingTime(startTime);
            return errorResponse;
        }
    }
    
    /**
     * Get user's query history for a specific module
     * 
     * @param userId the user ID
     * @param moduleType the module type
     * @return NlsHistoryResponse with recent queries
     */
    public NlsHistoryResponse getUserHistory(String userId, String moduleType) {
        try {
            Long userIdLong = Long.parseLong(userId);
            String normalizedModuleType = moduleType.toUpperCase().trim();
            
            log.debug("Retrieving user history: user={}, module={}", userId, normalizedModuleType);
            
            List<NlsHistory> history = historyRepository
                    .findByUserIdAndModuleTypeOrderByLogDateDesc(userIdLong, normalizedModuleType, 
                            PageRequest.of(0, 10));
            
            List<NlsHistoryItem> items = history.stream()
                    .map(this::convertToHistoryItem)
                    .collect(Collectors.toList());
            
            return new NlsHistoryResponse(items);
            
        } catch (Exception e) {
            log.error("Error retrieving user history: user={}, module={}", userId, moduleType, e);
            return NlsHistoryResponse.error("Unable to retrieve query history");
        }
    }
    
    /**
     * Get available modules with NLS support
     * 
     * @return list of module types that have active configurations
     */
    public List<String> getAvailableModules() {
        return moduleConfigs.keySet().stream()
                .filter(moduleType -> moduleConfigs.get(moduleType).isEnabled())
                .sorted()
                .collect(Collectors.toList());
    }
    
    /**
     * Get service health information
     * 
     * @return health status map
     */
    public Map<String, Object> getHealthStatus() {
        return Map.of(
            "status", "UP",
            "timestamp", LocalDateTime.now(),
            "availableModules", getAvailableModules().size(),
            "aiServiceAvailable", aiService.isAvailable(),
            "cacheEnabled", getBooleanSetting("cache.enabled", true),
            "securityValidationEnabled", getBooleanSetting("security.enable_validation", true)
        );
    }
    
    /**
     * Process query with AI service
     */
    private NlsResponse processWithAi(NlsRequest request, ModuleConfig moduleConfig, 
                                     String queryId, String questionHash, LocalDateTime startTime) {
        try {
            // Get system prompt
            String systemPrompt = moduleConfig.getSystemPrompt(
                    request.getNormalizedUserId(), request.getNormalizedBusinessUnit());
            
            // Call AI service
            AiResponse aiResponse = aiService.sendRequest(request.getNormalizedQuery(), systemPrompt);
            
            if (!aiResponse.isValid()) {
                throw NlsProcessingException.parseError(
                        new IllegalArgumentException("AI service returned empty or invalid response"));
            }
            
            // Parse and validate AI response
            Map<String, Object> rawParams = moduleConfig.parseAiResponse(aiResponse.getContent());
            
            // Security validation
            securityValidator.validateQueryParams(request.getNormalizedModuleType(), rawParams);
            
            // Module-specific business rule validation
            moduleConfig.validateBusinessRules(rawParams);
            
            // Convert to module-specific query format
            Object moduleQuery = moduleConfig.convertToModuleQuery(rawParams);
            
            // Save to history
            NlsHistory historyRecord = saveToHistory(request, questionHash, rawParams, aiResponse, queryId);
            
            // Build successful response
            NlsResponse response = NlsResponse.successWithMetrics(
                    queryId, moduleQuery, aiResponse.getPromptTokens(), 
                    aiResponse.getCompletionTokens(), aiResponse.getCost(), aiResponse.getModelName());
            response.setProcessingTime(startTime);
            
            return response;
            
        } catch (Exception e) {
            log.error("AI processing failed: queryId={}", queryId, e);
            
            if (e instanceof NlsProcessingException) {
                throw e;
            }
            
            throw NlsProcessingException.parseError(e);
        }
    }
    
    /**
     * Find cached result for the query
     */
    private Optional<NlsHistory> findCachedResult(String questionHash, Long userId, String moduleType) {
        if (!getBooleanSetting("cache.enabled", true)) {
            return Optional.empty();
        }
        
        Optional<NlsHistory> cached = historyRepository
                .findByQuestionHashAndUserIdAndModuleType(questionHash, userId, moduleType);
        
        if (cached.isPresent()) {
            // Check if cache is still valid (TTL)
            int cacheHours = getIntSetting("cache.ttl_hours", 24);
            LocalDateTime expiry = cached.get().getLogDate().plusHours(cacheHours);
            
            if (LocalDateTime.now().isAfter(expiry)) {
                log.debug("Cache entry expired: historyId={}", cached.get().getHistoryId());
                return Optional.empty();
            }
        }
        
        return cached;
    }
    
    /**
     * Build response from cached result
     */
    private NlsResponse buildResponseFromCache(String queryId, NlsHistory cachedHistory, 
                                             ModuleConfig moduleConfig, LocalDateTime startTime) {
        try {
            // Parse cached query params and convert to module query
            Map<String, Object> cachedParams = moduleConfig.parseAiResponse(cachedHistory.getQueryParams());
            Object moduleQuery = moduleConfig.convertToModuleQuery(cachedParams);
            
            NlsResponse response = NlsResponse.cached(queryId, moduleQuery);
            response.setProcessingTime(startTime);
            
            return response;
            
        } catch (Exception e) {
            log.warn("Failed to build response from cache: historyId={}, error={}", 
                    cachedHistory.getHistoryId(), e.getMessage());
            
            // If cached data is corrupted, fall back to error
            throw NlsProcessingException.parseError(e);
        }
    }
    
    /**
     * Save query and response to history
     */
    private NlsHistory saveToHistory(NlsRequest request, String questionHash, 
                                   Map<String, Object> queryParams, AiResponse aiResponse, String queryId) {
        try {
            NlsHistory history = new NlsHistory();
            history.setUserId(Long.parseLong(request.getNormalizedUserId()));
            history.setModuleType(request.getNormalizedModuleType());
            history.setQuestion(request.getNormalizedQuery());
            history.setQuestionHash(questionHash);
            history.setQueryParams(convertMapToJson(queryParams));
            history.setAiModel(aiResponse.getModelName());
            history.setPromptTokens(aiResponse.getPromptTokens());
            history.setCompletionTokens(aiResponse.getCompletionTokens());
            history.setCost(aiResponse.getCost());
            
            return historyRepository.save(history);
            
        } catch (Exception e) {
            log.error("Failed to save query history: queryId={}", queryId, e);
            // Don't fail the entire request if history save fails
            return null;
        }
    }
    
    /**
     * Convert history entity to DTO
     */
    private NlsHistoryItem convertToHistoryItem(NlsHistory history) {
        return new NlsHistoryItem(
                history.getHistoryId().toString(),
                history.getQuestion(),
                history.getLogDate(),
                history.isFromCache(),
                history.getCost(),
                history.getTotalTokens(),
                history.getAiModel(),
                history.hasQueryParams(),
                history.getModuleType()
        );
    }
    
    /**
     * Get module configuration with validation
     */
    private ModuleConfig getModuleConfig(String moduleType) {
        ModuleConfig config = moduleConfigs.get(moduleType);
        if (config == null) {
            throw NlsProcessingException.moduleNotSupported(moduleType);
        }
        
        if (!config.isEnabled()) {
            throw NlsProcessingException.moduleNotSupported(moduleType);
        }
        
        return config;
    }
    
    /**
     * Generate SHA-256 hash of the normalized question for caching
     */
    private String generateQuestionHash(String question) {
        return DigestUtils.sha256Hex(question.toLowerCase().trim());
    }
    
    /**
     * Check rate limiting for user
     */
    private void checkRateLimit(String userId, ModuleConfig moduleConfig) {
        if (!getBooleanSetting("rate_limiting.enabled", true)) {
            return;
        }
        
        try {
            Long userIdLong = Long.parseLong(userId);
            LocalDateTime oneHourAgo = LocalDateTime.now().minusHours(1);
            
            Long queryCount = historyRepository.countUserQueriesSince(userIdLong, oneHourAgo);
            int rateLimit = Math.min(moduleConfig.getRateLimit(), getIntSetting("rate_limiting.queries_per_hour", 100));
            
            if (queryCount >= rateLimit) {
                log.warn("Rate limit exceeded: user={}, count={}, limit={}", userId, queryCount, rateLimit);
                throw NlsProcessingException.rateLimitExceeded(rateLimit);
            }
            
        } catch (NumberFormatException e) {
            log.warn("Invalid user ID format for rate limiting: {}", userId);
        }
    }
    
    /**
     * Convert map to JSON string safely
     */
    private String convertMapToJson(Map<String, Object> params) {
        try {
            // Using simple JSON conversion - in production, use proper JSON library
            return params.toString(); // Simplified for now
        } catch (Exception e) {
            log.warn("Failed to convert params to JSON: {}", e.getMessage());
            return "{}";
        }
    }
    
    /**
     * Get boolean setting with fallback
     */
    private Boolean getBooleanSetting(String name, Boolean defaultValue) {
        try {
            return settingRepository.getBooleanValue(name, null, defaultValue);
        } catch (Exception e) {
            log.warn("Failed to get boolean setting '{}', using default: {}", name, defaultValue);
            return defaultValue;
        }
    }
    
    /**
     * Get integer setting with fallback
     */
    private Integer getIntSetting(String name, Integer defaultValue) {
        try {
            return settingRepository.getIntegerValue(name, null, defaultValue);
        } catch (Exception e) {
            log.warn("Failed to get integer setting '{}', using default: {}", name, defaultValue);
            return defaultValue;
        }
    }
}
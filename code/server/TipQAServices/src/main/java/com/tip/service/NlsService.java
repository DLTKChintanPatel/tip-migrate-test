package com.tip.service;

import com.tip.dto.nls.*;
import com.tip.entity.NlsHistory;
import com.tip.entity.NlsSetting;
import com.tip.repository.NlsHistoryRepository;
import com.tip.repository.NlsPromptRepository;
import com.tip.repository.NlsSettingRepository;
import com.tip.service.nls.ModuleConfig;
import com.tip.service.nls.NlsSecurityValidator;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.time.LocalDateTime;
import java.util.*;
import java.util.function.Function;
import java.util.stream.Collectors;

/**
 * Core Natural Language Search service
 * Orchestrates AI processing, caching, security validation, and history management
 * 
 * @author Agent 3 - Core Backend Services Agent
 * @version 1.0
 * @since 2025-06-28
 */
@Service(value = "NlsService")
@Slf4j
@Transactional
public class NlsService {

    private final AiService aiService;
    private final NlsHistoryRepository historyRepository;
    private final NlsPromptRepository promptRepository;
    private final NlsSettingRepository settingRepository;
    private final NlsSecurityValidator securityValidator;
    
    /**
     * Module configuration registry built from all available ModuleConfig implementations
     * Spring automatically injects all beans implementing ModuleConfig interface
     */
    private final Map<String, ModuleConfig> moduleConfigs;

    /**
     * Constructor with dependency injection
     * Uses Spring's List injection to automatically collect all ModuleConfig implementations
     * 
     * @param aiService AI service for external API calls
     * @param historyRepository repository for query history
     * @param promptRepository repository for system prompts
     * @param settingRepository repository for configuration settings
     * @param securityValidator security validation service
     * @param moduleConfigList list of all ModuleConfig implementations (auto-injected by Spring)
     */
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
        
        // Build module configuration registry from injected list
        this.moduleConfigs = moduleConfigList.stream()
                .collect(Collectors.toMap(ModuleConfig::getModuleType, Function.identity()));
        
        log.info("NlsService initialized with {} module configurations: {}", 
                moduleConfigs.size(), moduleConfigs.keySet());
    }

    /**
     * Main entry point for processing natural language queries
     * Implements complete flow: validation -> caching -> AI processing -> security -> history
     * 
     * @param request natural language search request
     * @return processed search response with query parameters
     */
    public NlsResponse processQuery(NlsRequest request) {
        long startTime = System.currentTimeMillis();
        
        try {
            // 1. Validate and normalize request
            request.validate();
            log.info("Processing NLS query: user={}, module={}, queryLength={}", 
                    request.getUserId(), request.getModuleType(), 
                    request.getQuery() != null ? request.getQuery().length() : 0);

            // 2. Get module configuration
            ModuleConfig moduleConfig = getModuleConfig(request.getModuleType());

            // 3. Check cache first
            String questionHash = generateQuestionHash(request.getNormalizedQuery());
            Long userId = parseUserId(request.getUserId());
            
            Optional<NlsHistory> cachedResult = historyRepository
                    .findByQuestionHashAndUserIdAndModuleType(questionHash, userId, request.getModuleType());
            
            if (cachedResult.isPresent() && cachedResult.get().isCached()) {
                log.debug("Found cached result for query hash: {}", questionHash);
                return buildResponseFromCache(cachedResult.get(), moduleConfig);
            }

            // 4. Process with AI if not cached
            String systemPrompt = moduleConfig.getSystemPrompt(request.getUserId(), request.getBusinessUnit());
            AiResponse aiResponse = aiService.sendRequest(request.getQuery(), systemPrompt);
            
            if (!aiResponse.isSuccess()) {
                log.error("AI service failed: {}", aiResponse.getErrorMessage());
                return NlsResponse.error("AI processing failed: " + aiResponse.getErrorMessage());
            }

            // 5. Parse and validate AI response
            Map<String, Object> rawParams;
            try {
                rawParams = moduleConfig.parseAiResponse(aiResponse.getContent());
            } catch (ModuleConfig.ParseException e) {
                log.error("Failed to parse AI response for query: {}", request.getQuery(), e);
                return NlsResponse.error("Failed to parse AI response");
            }

            // 6. Security validation
            try {
                securityValidator.validateQueryParams(request.getModuleType(), rawParams, moduleConfig);
            } catch (ModuleConfig.SecurityValidationException e) {
                log.warn("Security validation failed for query: {}", request.getQuery(), e);
                return NlsResponse.error("Security validation failed: " + e.getMessage());
            }

            // 7. Convert to module-specific query format
            Object moduleQuery = moduleConfig.convertToModuleQuery(rawParams);

            // 8. Save to history
            NlsHistory historyRecord = saveToHistory(request, questionHash, rawParams, aiResponse);

            // 9. Build successful response
            long duration = System.currentTimeMillis() - startTime;
            log.info("NLS query processed successfully in {}ms: queryId={}", duration, historyRecord.getHistoryId());
            
            return NlsResponse.success(
                historyRecord.getHistoryId().toString(),
                moduleQuery,
                aiResponse.getPromptTokens(),
                aiResponse.getCompletionTokens(),
                aiResponse.getCost(),
                aiResponse.getModelName()
            );

        } catch (IllegalArgumentException e) {
            log.warn("Invalid NLS request: {}", e.getMessage());
            return NlsResponse.error("Invalid request: " + e.getMessage());
        } catch (Exception e) {
            log.error("Unexpected error processing NLS query: {}", request.getQuery(), e);
            return NlsResponse.error("An unexpected error occurred. Please try again.");
        }
    }

    /**
     * Get user query history with pagination support
     * 
     * @param request history request parameters
     * @return user query history
     */
    public NlsHistoryResponse getUserHistory(NlsHistoryRequest request) {
        try {
            request.validate();
            
            Long userId = parseUserId(request.getUserId());
            LocalDateTime since = LocalDateTime.now().minusHours(request.getEffectiveHours());
            
            List<NlsHistory> historyEntries;
            
            if (request.hasModuleTypeFilter()) {
                // Filter by module type
                historyEntries = historyRepository.findRecentHistory(
                    userId, request.getModuleType(), since);
            } else {
                // All modules
                historyEntries = historyRepository.findRecentHistory(
                    userId, null, since);
            }
            
            // Apply cached-only filter if requested
            if (Boolean.TRUE.equals(request.getCachedOnly())) {
                historyEntries = historyEntries.stream()
                    .filter(NlsHistory::isCached)
                    .collect(Collectors.toList());
            }
            
            // Apply limit
            int limit = request.getEffectiveLimit();
            if (historyEntries.size() > limit) {
                historyEntries = historyEntries.subList(0, limit);
            }
            
            // Convert to DTOs
            List<NlsHistoryItem> items = historyEntries.stream()
                .map(this::convertToHistoryItem)
                .collect(Collectors.toList());
            
            return NlsHistoryResponse.success(items);
            
        } catch (IllegalArgumentException e) {
            log.warn("Invalid history request: {}", e.getMessage());
            return NlsHistoryResponse.error("Invalid request: " + e.getMessage());
        } catch (Exception e) {
            log.error("Error retrieving user history", e);
            return NlsHistoryResponse.error("Failed to retrieve history");
        }
    }

    /**
     * Get module configuration by type
     * 
     * @param moduleType module type identifier
     * @return module configuration
     * @throws IllegalArgumentException if module type not supported
     */
    private ModuleConfig getModuleConfig(String moduleType) {
        ModuleConfig config = moduleConfigs.get(moduleType);
        if (config == null) {
            throw new IllegalArgumentException("Unsupported module type: " + moduleType);
        }
        return config;
    }

    /**
     * Generate SHA-256 hash for question caching
     * 
     * @param question normalized question text
     * @return hex-encoded hash string
     */
    private String generateQuestionHash(String question) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] hash = digest.digest(question.getBytes(StandardCharsets.UTF_8));
            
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
            // SHA-256 should always be available
            throw new RuntimeException("SHA-256 algorithm not available", e);
        }
    }

    /**
     * Parse user ID string to Long
     * 
     * @param userIdStr user ID string
     * @return parsed user ID
     */
    private Long parseUserId(String userIdStr) {
        try {
            return Long.parseLong(userIdStr);
        } catch (NumberFormatException e) {
            // If string user ID, hash it to get a numeric ID
            return Math.abs((long) userIdStr.hashCode());
        }
    }

    /**
     * Build response from cached history entry
     * 
     * @param cachedEntry cached history entry
     * @param moduleConfig module configuration for conversion
     * @return cached response
     */
    private NlsResponse buildResponseFromCache(NlsHistory cachedEntry, ModuleConfig moduleConfig) {
        try {
            Map<String, Object> cachedParams = cachedEntry.getQueryParamsAsMap();
            if (cachedParams != null) {
                Object moduleQuery = moduleConfig.convertToModuleQuery(cachedParams);
                return NlsResponse.cached(
                    cachedEntry.getHistoryId().toString(),
                    moduleQuery,
                    "Result retrieved from cache"
                );
            } else {
                log.warn("Cached entry {} has no query parameters", cachedEntry.getHistoryId());
                return NlsResponse.error("Cached result is invalid");
            }
        } catch (Exception e) {
            log.error("Error building response from cache", e);
            return NlsResponse.error("Failed to retrieve cached result");
        }
    }

    /**
     * Save query processing results to history
     * 
     * @param request original request
     * @param questionHash question hash for caching
     * @param params processed parameters
     * @param aiResponse AI service response
     * @return saved history entry
     */
    private NlsHistory saveToHistory(NlsRequest request, String questionHash, 
                                   Map<String, Object> params, AiResponse aiResponse) {
        try {
            NlsHistory history = new NlsHistory();
            
            // Basic information
            history.setUserId(parseUserId(request.getUserId()));
            history.setModuleType(request.getModuleType());
            history.setQuestion(request.getQuery());
            history.setQuestionHash(questionHash);
            history.setBusinessUnit(request.getBusinessUnit());
            
            // AI response information
            history.setAiModel(aiResponse.getModelName());
            history.setPromptTokens(aiResponse.getPromptTokens());
            history.setCompletionTokens(aiResponse.getCompletionTokens());
            history.setCost(aiResponse.getCost());
            
            // Query parameters as JSON
            history.setQueryParamsFromMap(params);
            
            // Generate business PK
            history.setNlsHistoryPk(System.currentTimeMillis());
            
            // Save to database
            NlsHistory saved = historyRepository.save(history);
            log.debug("Saved query to history: {}", saved.getHistoryId());
            
            return saved;
            
        } catch (Exception e) {
            log.error("Failed to save query to history", e);
            // Don't fail the entire operation if history saving fails
            return new NlsHistory(); // Return empty history with null ID
        }
    }

    /**
     * Convert NlsHistory entity to NlsHistoryItem DTO
     * 
     * @param history history entity
     * @return history item DTO
     */
    private NlsHistoryItem convertToHistoryItem(NlsHistory history) {
        return new NlsHistoryItem(
            history.getHistoryId() != null ? history.getHistoryId().toString() : null,
            history.getQuestion(),
            history.getModuleType(),
            history.getLogDate(),
            history.isCached(),
            history.getCost(),
            history.getAiModel(),
            history.getTotalTokens()
        );
    }

    /**
     * Get configuration setting value
     * 
     * @param settingName setting name
     * @param defaultValue default value if setting not found
     * @return setting value or default
     */
    private String getConfigSetting(String settingName, String defaultValue) {
        try {
            Optional<NlsSetting> setting = settingRepository.findSetting(settingName, null);
            return setting.map(NlsSetting::getValue).orElse(defaultValue);
        } catch (Exception e) {
            log.warn("Failed to retrieve setting {}: {}", settingName, e.getMessage());
            return defaultValue;
        }
    }

    /**
     * Check if caching is enabled
     * 
     * @return true if caching is enabled
     */
    public boolean isCachingEnabled() {
        String enabled = getConfigSetting("cache.enabled", "true");
        return "true".equalsIgnoreCase(enabled);
    }

    /**
     * Get cache TTL in hours
     * 
     * @return cache time-to-live in hours
     */
    public int getCacheTtlHours() {
        String ttl = getConfigSetting("cache.ttl_hours", "24");
        try {
            return Integer.parseInt(ttl);
        } catch (NumberFormatException e) {
            log.warn("Invalid cache TTL setting: {}", ttl);
            return 24;
        }
    }

    /**
     * Get maximum query length allowed
     * 
     * @return maximum query length
     */
    public int getMaxQueryLength() {
        String maxLength = getConfigSetting("security.max_query_length", "500");
        try {
            return Integer.parseInt(maxLength);
        } catch (NumberFormatException e) {
            log.warn("Invalid max query length setting: {}", maxLength);
            return 500;
        }
    }

    /**
     * Get service health information
     * 
     * @return service health map
     */
    public Map<String, Object> getServiceHealth() {
        Map<String, Object> health = new HashMap<>();
        
        try {
            health.put("status", "UP");
            health.put("timestamp", LocalDateTime.now());
            health.put("service", "Natural Language Search");
            health.put("moduleCount", moduleConfigs.size());
            health.put("supportedModules", moduleConfigs.keySet());
            health.put("cachingEnabled", isCachingEnabled());
            health.put("cacheTtlHours", getCacheTtlHours());
            health.put("maxQueryLength", getMaxQueryLength());
            
            // Test database connectivity
            long totalQueries = historyRepository.countAllQueriesSince(LocalDateTime.now().minusDays(1));
            health.put("queriesLast24h", totalQueries);
            
        } catch (Exception e) {
            log.error("Health check failed", e);
            health.put("status", "DOWN");
            health.put("error", e.getMessage());
        }
        
        return health;
    }
}
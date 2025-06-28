package com.tip.service;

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

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Optional;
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
    }
}
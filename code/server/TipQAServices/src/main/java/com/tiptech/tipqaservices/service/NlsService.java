// LINT_TAG B0977963F240C51F313946E58225A6A1F252D448D32ACB1F0B103C256E634EA4
/*
 * Natural Language Search Service
 * 
 * Core service for processing natural language search requests
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.NlsHistoryDAO;
import com.tiptech.tipqadatamodel.dao.NlsPromptDAO;
import com.tiptech.tipqadatamodel.dao.NlsSettingDAO;
import com.tiptech.tipqadatamodel.domain.NlsHistory;
import com.tiptech.tipqadatamodel.domain.NlsPrompt;
import com.tiptech.tipqaservices.dto.*;
import com.tiptech.tipqadatamodel.util.EnumTypes.MESSAGE_TYPE;
import org.apache.commons.codec.digest.DigestUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

/**
 * Service for handling Natural Language Search operations.
 * Coordinates between AI processing, caching, and data persistence.
 * 
 * @author Agent 4 - REST API Agent
 */
@Service
@Transactional
public class NlsService {
    
    final static Logger logger = LogManager.getLogger(NlsService.class);
    
    @Autowired
    private NlsHistoryDAO nlsHistoryDAO;
    
    @Autowired
    private NlsPromptDAO nlsPromptDAO;
    
    @Autowired
    private NlsSettingDAO nlsSettingDAO;
    
    /**
     * Processes a natural language search query.
     * 
     * @param request The search request
     * @return Response with processed query parameters
     */
    public NlsSearchResponseDTO processQuery(NlsSearchRequestDTO request) {
        try {
            logger.info("Processing NLS query for user {} in module {}", 
                       request.getUserId(), request.getModuleType());
            
            // Generate query hash for caching
            String queryHash = generateQueryHash(request.getQuery());
            
            // Check for cached result first
            Long userId = Long.parseLong(request.getUserId());
            NlsHistory cachedResult = nlsHistoryDAO.findCachedQuery(
                queryHash, userId, request.getModuleType());
            
            if (cachedResult != null && cachedResult.getQueryParams() != null) {
                logger.info("Found cached result for query hash: {}", queryHash);
                return buildCachedResponse(cachedResult);
            }
            
            // TODO: Process with AI service (this will be implemented by other agents)
            // For now, create a mock response to test the controller
            String queryId = UUID.randomUUID().toString();
            
            // Create mock query parameters (this would come from AI processing)
            Object mockQueryParams = createMockQueryParams(request);
            
            // Save to history
            NlsHistory historyRecord = saveToHistory(request, queryHash, mockQueryParams, queryId);
            
            // Build successful response
            NlsSearchResponseDTO response = NlsSearchResponseDTO.success(queryId, mockQueryParams);
            response.setFromCache(false);
            response.setMessage("Query processed successfully");
            
            logger.info("NLS query processed successfully: queryId={}", queryId);
            return response;
            
        } catch (Exception e) {
            logger.error("Error processing NLS query: {}", e.getMessage(), e);
            return NlsSearchResponseDTO.error("Failed to process search query: " + e.getMessage());
        }
    }
    
    /**
     * Retrieves user query history.
     * 
     * @param request The history request
     * @return Response with user's query history
     */
    public NlsHistoryResponseDTO getUserHistory(NlsHistoryRequestDTO request) {
        try {
            logger.info("Retrieving history for user {} in module {}", 
                       request.getUserId(), request.getModuleType());
            
            Long userId = Long.parseLong(request.getUserId());
            
            // Get history from DAO
            List<NlsHistory> historyRecords;
            if (request.getModuleType() != null) {
                historyRecords = nlsHistoryDAO.getUserHistory(
                    userId, request.getModuleType(), request.getLimit());
            } else {
                historyRecords = nlsHistoryDAO.getUserHistoryAllModules(userId, request.getLimit());
            }
            
            // Convert to DTOs
            List<NlsHistoryItemDTO> historyItems = historyRecords.stream()
                .map(this::convertToHistoryItem)
                .collect(Collectors.toList());
            
            // Build response
            NlsHistoryResponseDTO response = NlsHistoryResponseDTO.success(historyItems);
            response.setLimit(request.getLimit());
            response.setOffset(request.getOffset());
            response.setTotalCount(historyItems.size());
            
            logger.info("Retrieved {} history items for user {}", historyItems.size(), request.getUserId());
            return response;
            
        } catch (Exception e) {
            logger.error("Error retrieving user history: {}", e.getMessage(), e);
            return NlsHistoryResponseDTO.error("Failed to retrieve history: " + e.getMessage());
        }
    }
    
    /**
     * Gets health status of the NLS service.
     * 
     * @return Health status response
     */
    public NlsHealthResponseDTO getHealthStatus() {
        try {
            NlsHealthResponseDTO response = NlsHealthResponseDTO.up();
            response.setVersion("1.0.0");
            
            // Perform health checks
            performHealthChecks(response);
            
            return response;
            
        } catch (Exception e) {
            logger.error("Health check failed: {}", e.getMessage(), e);
            return NlsHealthResponseDTO.down(e.getMessage());
        }
    }
    
    /**
     * Generates a SHA256 hash for query caching.
     */
    private String generateQueryHash(String query) {
        return DigestUtils.sha256Hex(query.toLowerCase().trim());
    }
    
    /**
     * Builds a response from cached history record.
     */
    private NlsSearchResponseDTO buildCachedResponse(NlsHistory cachedResult) {
        // TODO: Parse queryParams JSON back to appropriate object
        Object queryParams = cachedResult.getQueryParams(); // This would be parsed JSON
        
        NlsSearchResponseDTO response = NlsSearchResponseDTO.cached(
            cachedResult.getHistoryId().toString(), queryParams);
        response.setCost(cachedResult.getCost());
        response.setPromptTokens(cachedResult.getPromptTokens());
        response.setCompletionTokens(cachedResult.getCompletionTokens());
        response.setAiModel(cachedResult.getAiModel());
        
        return response;
    }
    
    /**
     * Creates mock query parameters for testing.
     * TODO: This will be replaced with actual AI processing.
     */
    private Object createMockQueryParams(NlsSearchRequestDTO request) {
        // This is a mock implementation for testing the REST endpoints
        // The actual implementation will be provided by other agents
        return "{\"mockField\": \"mockValue\", \"moduleType\": \"" + request.getModuleType() + "\"}";
    }
    
    /**
     * Saves query to history.
     */
    private NlsHistory saveToHistory(NlsSearchRequestDTO request, String queryHash, 
                                   Object queryParams, String queryId) {
        NlsHistory history = new NlsHistory();
        history.setUserId(Long.parseLong(request.getUserId()));
        history.setModuleType(request.getModuleType());
        history.setQuestion(request.getQuery());
        history.setQuestionHash(queryHash);
        history.setQueryParams(queryParams.toString()); // TODO: Properly serialize to JSON
        history.setLogDate(LocalDateTime.now());
        // AI metrics will be set when AI service is integrated
        
        return nlsHistoryDAO.saveHistory(history);
    }
    
    /**
     * Converts NlsHistory entity to DTO.
     */
    private NlsHistoryItemDTO convertToHistoryItem(NlsHistory history) {
        return new NlsHistoryItemDTO(
            history.getHistoryId().toString(),
            history.getQuestion(),
            history.getLogDate(),
            history.getModuleType(),
            history.getCost()
        );
    }
    
    /**
     * Performs various health checks.
     */
    private void performHealthChecks(NlsHealthResponseDTO response) {
        try {
            // Check database connectivity
            Long promptCount = nlsPromptDAO.countActivePromptsByModule("NC");
            if (promptCount != null) {
                response.addCheck("database", "UP", "Database connection successful");
            } else {
                response.addCheck("database", "DOWN", "Database query failed");
                response.setStatus("DEGRADED");
                response.setMessage("Service is degraded: Database issues detected");
                response.setMessageType(MESSAGE_TYPE.WARNING);
            }
            
            // Check settings
            String maxTokens = nlsSettingDAO.getStringValue("ai.max_tokens", null, "1000");
            if (maxTokens != null) {
                response.addCheck("settings", "UP", "Settings accessible");
            } else {
                response.addCheck("settings", "DOWN", "Settings not accessible");
            }
            
            // TODO: Add AI service health check when available
            response.addCheck("ai_service", "PENDING", "AI service integration pending");
            
        } catch (Exception e) {
            logger.error("Health check error: {}", e.getMessage(), e);
            response.addCheck("overall", "ERROR", "Health check failed: " + e.getMessage());
            response.setStatus("DOWN");
            response.setMessage("Service is down: " + e.getMessage());
            response.setMessageType(MESSAGE_TYPE.ERROR);
        }
    }
}
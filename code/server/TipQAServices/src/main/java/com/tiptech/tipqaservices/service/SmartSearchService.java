package com.tiptech.tipqaservices.service;

import com.tiptech.tipqaservices.dto.SmartSearchRequestDTO;
import com.tiptech.tipqaservices.dto.SmartSearchResponseDTO;
import com.tiptech.tipqaservices.dto.SmartSearchHistoryRequestDTO;
import com.tiptech.tipqaservices.dto.SmartSearchHistoryResponseDTO;
import com.tiptech.tipqaservices.dto.SmartSearchHistoryItemDTO;

import com.tiptech.tipqadatamodel.dao.SmartSearchHistoryDAO;
import com.tiptech.tipqadatamodel.dao.SmartSearchSettingsDAO;
import com.tiptech.tipqadatamodel.domain.SmartSearchHistory;
import com.tiptech.tipqadatamodel.domain.SmartSearchSettings;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

/**
 * Service class for Smart Search NLS functionality
 * Following TIP's established service layer patterns
 * 
 * This service handles natural language search business logic,
 * integrating with AI services and maintaining search history.
 * 
 * @author Agent 1 - Project Structure Analyzer
 * @version 1.0.0
 */
@Service
@Transactional
public class SmartSearchService {

    private static final Logger logger = LoggerFactory.getLogger(SmartSearchService.class);
    
    private static final int MAX_QUERY_LENGTH = 500;
    private static final int DEFAULT_HISTORY_LIMIT = 10;
    private static final int MAX_HISTORY_LIMIT = 50;

    @Autowired
    private SmartSearchHistoryDAO historyDAO;

    @Autowired
    private SmartSearchSettingsDAO settingsDAO;

    // Module configuration for supported search types
    private static final Set<String> SUPPORTED_MODULES = Set.of("NC", "IP", "DM", "CA", "AM");
    
    // Cache for module configurations
    private final Map<String, ModuleConfig> moduleConfigs = new HashMap<>();

    /**
     * Module configuration class
     */
    private static class ModuleConfig {
        private final String name;
        private final Set<String> searchableFields;
        private final List<String> exampleQueries;

        public ModuleConfig(String name, Set<String> searchableFields, List<String> exampleQueries) {
            this.name = name;
            this.searchableFields = searchableFields;
            this.exampleQueries = exampleQueries;
        }

        public String getName() { return name; }
        public Set<String> getSearchableFields() { return searchableFields; }
        public List<String> getExampleQueries() { return exampleQueries; }
    }

    /**
     * Initialize module configurations
     */
    public SmartSearchService() {
        initializeModuleConfigs();
    }

    /**
     * Perform natural language search
     * 
     * @param request Search request DTO
     * @return Search response with generated query parameters
     */
    public SmartSearchResponseDTO performSearch(SmartSearchRequestDTO request) {
        logger.info("Processing smart search for module: {} by user: {}", 
                   request.getModuleType(), request.getUserId());

        try {
            // Validate request
            validateSearchRequest(request);

            // Check if module is supported
            if (!SUPPORTED_MODULES.contains(request.getModuleType().toUpperCase())) {
                throw new IllegalArgumentException("Module type not supported: " + request.getModuleType());
            }

            // Generate unique query ID
            String queryId = generateQueryId();

            // Process the natural language query
            // In a real implementation, this would call an AI service
            Map<String, Object> queryParams = processNaturalLanguageQuery(
                request.getQuery(), 
                request.getModuleType(),
                request.getUserId()
            );

            // Create response
            SmartSearchResponseDTO response = new SmartSearchResponseDTO();
            response.setQueryId(queryId);
            response.setQueryParams(queryParams);
            response.setMessage("Search processed successfully");
            response.setMessageType("success");
            response.setFromCache(false);
            response.setPromptTokens(0); // Would be set by AI service
            response.setCompletionTokens(0);
            response.setCost(0.0);

            // Save to history
            saveSearchHistory(request, response);

            logger.info("Smart search completed successfully. QueryId: {}", queryId);
            return response;

        } catch (IllegalArgumentException e) {
            logger.warn("Invalid search request: {}", e.getMessage());
            SmartSearchResponseDTO errorResponse = new SmartSearchResponseDTO();
            errorResponse.setQueryId("");
            errorResponse.setMessage(e.getMessage());
            errorResponse.setMessageType("error");
            errorResponse.setFromCache(false);
            return errorResponse;

        } catch (Exception e) {
            logger.error("Error processing smart search", e);
            SmartSearchResponseDTO errorResponse = new SmartSearchResponseDTO();
            errorResponse.setQueryId("");
            errorResponse.setMessage("Search processing failed. Please try again.");
            errorResponse.setMessageType("error");
            errorResponse.setFromCache(false);
            return errorResponse;
        }
    }

    /**
     * Get search history for a user
     * 
     * @param request History request DTO
     * @return Search history response
     */
    @Transactional(readOnly = true)
    public SmartSearchHistoryResponseDTO getSearchHistory(SmartSearchHistoryRequestDTO request) {
        logger.info("Retrieving search history for user: {} module: {}", 
                   request.getUserId(), request.getModuleType());

        try {
            int limit = request.getLimit() != null ? 
                       Math.min(request.getLimit(), MAX_HISTORY_LIMIT) : DEFAULT_HISTORY_LIMIT;

            List<SmartSearchHistory> historyRecords = historyDAO.getRecentSearches(
                request.getUserId(),
                request.getModuleType(),
                limit
            );

            List<SmartSearchHistoryItemDTO> historyItems = historyRecords.stream()
                .map(this::convertToHistoryItem)
                .collect(Collectors.toList());

            SmartSearchHistoryResponseDTO response = new SmartSearchHistoryResponseDTO();
            response.setQuestions(historyItems);

            logger.info("Retrieved {} history items", historyItems.size());
            return response;

        } catch (Exception e) {
            logger.error("Error retrieving search history", e);
            SmartSearchHistoryResponseDTO response = new SmartSearchHistoryResponseDTO();
            response.setQuestions(new ArrayList<>());
            return response;
        }
    }

    /**
     * Check service health
     * 
     * @return true if service is healthy
     */
    public boolean isServiceHealthy() {
        try {
            // Basic health checks
            return historyDAO != null && settingsDAO != null;
        } catch (Exception e) {
            logger.error("Health check failed", e);
            return false;
        }
    }

    /**
     * Get list of supported modules
     * 
     * @return List of supported module types
     */
    public List<String> getSupportedModules() {
        return new ArrayList<>(SUPPORTED_MODULES);
    }

    /**
     * Validate search request
     */
    private void validateSearchRequest(SmartSearchRequestDTO request) {
        if (request == null) {
            throw new IllegalArgumentException("Search request cannot be null");
        }

        if (request.getQuery() == null || request.getQuery().trim().isEmpty()) {
            throw new IllegalArgumentException("Search query cannot be empty");
        }

        if (request.getQuery().length() > MAX_QUERY_LENGTH) {
            throw new IllegalArgumentException("Query too long (maximum " + MAX_QUERY_LENGTH + " characters)");
        }

        if (request.getModuleType() == null || request.getModuleType().trim().isEmpty()) {
            throw new IllegalArgumentException("Module type is required");
        }

        if (request.getUserId() == null || request.getUserId().trim().isEmpty()) {
            throw new IllegalArgumentException("User ID is required");
        }

        // Security validation - check for potentially malicious content
        String query = request.getQuery().toLowerCase();
        if (query.contains("<script") || query.contains("javascript:") || 
            query.contains("eval(") || query.contains("expression(")) {
            throw new IllegalArgumentException("Invalid characters detected in search query");
        }
    }

    /**
     * Process natural language query (placeholder for AI integration)
     */
    private Map<String, Object> processNaturalLanguageQuery(String query, String moduleType, String userId) {
        // This is a placeholder implementation
        // In a real system, this would integrate with an AI service (OpenAI, Azure AI, etc.)
        
        Map<String, Object> queryParams = new HashMap<>();
        
        // Basic keyword extraction and mapping
        String upperQuery = query.toUpperCase();
        
        // Example pattern matching for NC module
        if ("NC".equals(moduleType.toUpperCase())) {
            queryParams.put("moduleType", "NC");
            
            // Date filtering
            if (upperQuery.contains("LAST WEEK") || upperQuery.contains("PAST WEEK")) {
                queryParams.put("dateCreatedFrom", getDateDaysAgo(7));
                queryParams.put("dateCreatedTo", getCurrentDate());
            } else if (upperQuery.contains("TODAY")) {
                queryParams.put("dateCreatedFrom", getCurrentDate());
                queryParams.put("dateCreatedTo", getCurrentDate());
            }
            
            // Priority filtering
            if (upperQuery.contains("HIGH PRIORITY") || upperQuery.contains("CRITICAL")) {
                queryParams.put("priority", "HIGH");
            } else if (upperQuery.contains("LOW PRIORITY")) {
                queryParams.put("priority", "LOW");
            }
            
            // Status filtering
            if (upperQuery.contains("OPEN") || upperQuery.contains("NEW")) {
                queryParams.put("status", "OPEN");
            } else if (upperQuery.contains("CLOSED")) {
                queryParams.put("status", "CLOSED");
            }
            
            // Assignment filtering
            if (upperQuery.contains("ASSIGNED TO ME") || upperQuery.contains("MY")) {
                queryParams.put("assignedTo", userId);
            }
        }
        
        // Add metadata
        queryParams.put("querySource", "NLS");
        queryParams.put("originalQuery", query);
        queryParams.put("processedAt", new Date());
        
        return queryParams;
    }

    /**
     * Save search to history
     */
    private void saveSearchHistory(SmartSearchRequestDTO request, SmartSearchResponseDTO response) {
        try {
            SmartSearchHistory history = new SmartSearchHistory();
            history.setQueryId(response.getQueryId());
            history.setUserId(request.getUserId());
            history.setModuleType(request.getModuleType());
            history.setQuestion(request.getQuery());
            history.setBusinessUnit(request.getBusinessUnit());
            history.setCreatedDate(new Date());
            
            historyDAO.save(history);
            
        } catch (Exception e) {
            logger.error("Error saving search history", e);
            // Don't fail the search if history save fails
        }
    }

    /**
     * Convert domain object to DTO
     */
    private SmartSearchHistoryItemDTO convertToHistoryItem(SmartSearchHistory history) {
        SmartSearchHistoryItemDTO item = new SmartSearchHistoryItemDTO();
        item.setQueryId(history.getQueryId());
        item.setQuestion(history.getQuestion());
        item.setTimestamp(history.getCreatedDate().toString());
        return item;
    }

    /**
     * Generate unique query ID
     */
    private String generateQueryId() {
        return "nls-" + System.currentTimeMillis() + "-" + UUID.randomUUID().toString().substring(0, 8);
    }

    /**
     * Get current date string
     */
    private String getCurrentDate() {
        return new java.text.SimpleDateFormat("yyyy-MM-dd").format(new Date());
    }

    /**
     * Get date N days ago
     */
    private String getDateDaysAgo(int days) {
        Calendar cal = Calendar.getInstance();
        cal.add(Calendar.DAY_OF_MONTH, -days);
        return new java.text.SimpleDateFormat("yyyy-MM-dd").format(cal.getTime());
    }

    /**
     * Initialize module configurations
     */
    private void initializeModuleConfigs() {
        // NC Module configuration
        moduleConfigs.put("NC", new ModuleConfig(
            "Nonconformance",
            Set.of("ncNumber", "ncStatus", "ncType", "nc_pn", "ncSummary", 
                   "nc_date_creat", "nc_date_cls", "ncWhoResp", "ncInspector",
                   "ncPriority", "ncSupplier", "siteCode", "workOrder"),
            List.of("Show all high priority NCs created last week",
                   "Find NCs assigned to me with status NEW",
                   "What NCs are there for part number A12345?",
                   "Show open NCs with due date in the next 3 days")
        ));

        // IP Module configuration
        moduleConfigs.put("IP", new ModuleConfig(
            "Inspection Process",
            Set.of("ipNumber", "ipStatus", "ipType", "ip_pn", "ipSummary",
                   "ip_date_creat", "ip_date_cls", "ipWhoResp", "ipInspector"),
            List.of("Show inspections for part A12345",
                   "Find failed inspections from last week",
                   "Show my pending inspections")
        ));

        // DM Module configuration
        moduleConfigs.put("DM", new ModuleConfig(
            "Document Management",
            Set.of("dmNumber", "dmStatus", "dmType", "dmTitle", "dmSummary",
                   "dm_date_creat", "dm_date_mod", "dmOwner", "dmApprover"),
            List.of("Show documents modified this week",
                   "Find documents assigned to me",
                   "Show pending approval documents")
        ));
    }
}
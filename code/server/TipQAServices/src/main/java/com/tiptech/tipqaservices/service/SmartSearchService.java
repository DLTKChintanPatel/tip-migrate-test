package com.tiptech.tipqaservices.service;

import com.tiptech.tipqaservices.dto.NlsSearchRequestDTO;
import com.tiptech.tipqaservices.dto.NlsSearchResponseDTO;
import com.tiptech.tipqaservices.dto.NlsHistoryRequestDTO;
import com.tiptech.tipqaservices.dto.NlsHistoryResponseDTO;

import com.tiptech.tipqadatamodel.dao.NlsHistoryDAO;
import com.tiptech.tipqadatamodel.dao.NlsPromptDAO;
import com.tiptech.tipqadatamodel.dao.NlsSettingDAO;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;

/**
 * Service class for Smart Search NLS functionality
 * Following TIP's established service layer patterns and integrating with existing NLS infrastructure
 * 
 * This service provides a wrapper around the NLS service for smart search specific functionality,
 * ensuring compatibility with the existing database schema and patterns.
 * 
 * @author Agent 4 - Database Integration Validator
 * @version 2.0.0
 */
@Service
@Transactional
public class SmartSearchService {

    private static final Logger logger = LogManager.getLogger(SmartSearchService.class);
    
    private static final int MAX_QUERY_LENGTH = 500;
    private static final int DEFAULT_HISTORY_LIMIT = 10;
    private static final int MAX_HISTORY_LIMIT = 50;

    @Autowired
    private NlsHistoryDAO nlsHistoryDAO;

    @Autowired
    private NlsPromptDAO nlsPromptDAO;

    @Autowired
    private NlsSettingDAO nlsSettingDAO;

    @Autowired
    private NlsService nlsService;

    // Module configuration for supported search types
    private static final Set<String> SUPPORTED_MODULES = Set.of("NC", "IP", "DM", "CA", "AM", "CM", "RM", "SM", "GT", "TM", "RI", "WI", "SPC", "SFE", "TC", "CH", "FAI");

    /**
     * Perform natural language search using the existing NLS infrastructure
     * 
     * @param query Natural language query string
     * @param moduleType Module type (NC, IP, DM, etc.)
     * @param userId User ID making the request
     * @return Search response with generated query parameters
     */
    public NlsSearchResponseDTO performSearch(String query, String moduleType, String userId) {
        logger.info("Processing smart search for module: {} by user: {}", moduleType, userId);

        try {
            // Validate inputs
            validateSearchInputs(query, moduleType, userId);

            // Create NLS request DTO
            NlsSearchRequestDTO nlsRequest = new NlsSearchRequestDTO();
            nlsRequest.setQuery(query);
            nlsRequest.setModuleType(moduleType);
            nlsRequest.setUserId(userId);

            // Delegate to existing NLS service
            NlsSearchResponseDTO response = nlsService.processQuery(nlsRequest);
            
            logger.info("Smart search completed successfully for module: {}", moduleType);
            return response;

        } catch (Exception e) {
            logger.error("Error processing smart search for module {}: {}", moduleType, e.getMessage(), e);
            return NlsSearchResponseDTO.error("Failed to process smart search: " + e.getMessage());
        }
    }

    /**
     * Get search history for a user and module using existing NLS infrastructure
     * 
     * @param userId User ID
     * @param moduleType Module type (optional)
     * @param limit Maximum number of records to return
     * @return History response
     */
    public NlsHistoryResponseDTO getSearchHistory(String userId, String moduleType, int limit) {
        logger.info("Retrieving search history for user: {} module: {} limit: {}", userId, moduleType, limit);

        try {
            // Validate limit
            if (limit <= 0 || limit > MAX_HISTORY_LIMIT) {
                limit = DEFAULT_HISTORY_LIMIT;
            }

            // Create NLS history request DTO
            NlsHistoryRequestDTO historyRequest = new NlsHistoryRequestDTO();
            historyRequest.setUserId(userId);
            historyRequest.setModuleType(moduleType);
            historyRequest.setLimit(limit);

            // Delegate to existing NLS service
            NlsHistoryResponseDTO response = nlsService.getQueryHistory(historyRequest);
            
            logger.info("Search history retrieved successfully for user: {}", userId);
            return response;

        } catch (Exception e) {
            logger.error("Error retrieving search history for user {}: {}", userId, e.getMessage(), e);
            return NlsHistoryResponseDTO.error("Failed to retrieve search history: " + e.getMessage());
        }
    }

    /**
     * Get available example queries for a module
     * 
     * @param moduleType Module type
     * @return List of example queries
     */
    public List<String> getExampleQueries(String moduleType) {
        logger.debug("Retrieving example queries for module: {}", moduleType);

        if (!SUPPORTED_MODULES.contains(moduleType)) {
            logger.warn("Unsupported module type: {}", moduleType);
            return Collections.emptyList();
        }

        // Return module-specific example queries
        switch (moduleType) {
            case "NC":
                return Arrays.asList(
                    "Show me all high priority NCs created last week",
                    "Find NCs assigned to jsmith with status NEW",
                    "What NCs are there for part number A12345?",
                    "Show open NCs with due date in the next 3 days"
                );
            case "IP":
                return Arrays.asList(
                    "Show me IP inspections for part ABC123",
                    "Find inspections with status FAILED from last month",
                    "Show inspections assigned to inspector jones"
                );
            case "DM":
                return Arrays.asList(
                    "Find documents modified in the last week",
                    "Show all documents with status APPROVED",
                    "Find documents by author smith"
                );
            default:
                return Arrays.asList(
                    "Show me records created today",
                    "Find high priority items",
                    "Show items assigned to me"
                );
        }
    }

    /**
     * Check if a module type is supported for smart search
     * 
     * @param moduleType Module type to check
     * @return true if supported, false otherwise
     */
    public boolean isModuleSupported(String moduleType) {
        return SUPPORTED_MODULES.contains(moduleType);
    }

    /**
     * Get list of all supported module types
     * 
     * @return Set of supported module types
     */
    public Set<String> getSupportedModules() {
        return new HashSet<>(SUPPORTED_MODULES);
    }

    /**
     * Validate search inputs
     * 
     * @param query Natural language query
     * @param moduleType Module type
     * @param userId User ID
     * @throws IllegalArgumentException if validation fails
     */
    private void validateSearchInputs(String query, String moduleType, String userId) {
        if (query == null || query.trim().isEmpty()) {
            throw new IllegalArgumentException("Query cannot be empty");
        }

        if (query.length() > MAX_QUERY_LENGTH) {
            throw new IllegalArgumentException("Query exceeds maximum length of " + MAX_QUERY_LENGTH + " characters");
        }

        if (moduleType == null || moduleType.trim().isEmpty()) {
            throw new IllegalArgumentException("Module type cannot be empty");
        }

        if (!SUPPORTED_MODULES.contains(moduleType)) {
            throw new IllegalArgumentException("Unsupported module type: " + moduleType);
        }

        if (userId == null || userId.trim().isEmpty()) {
            throw new IllegalArgumentException("User ID cannot be empty");
        }
    }
}
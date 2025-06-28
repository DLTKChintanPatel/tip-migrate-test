package com.tiptech.api.smartsearch;

import com.tiptech.tipqaservices.service.SmartSearchService;
import com.tiptech.tipqaservices.dto.NlsSearchRequestDTO;
import com.tiptech.tipqaservices.dto.NlsSearchResponseDTO;
import com.tiptech.tipqaservices.dto.NlsHistoryRequestDTO;
import com.tiptech.tipqaservices.dto.NlsHistoryResponseDTO;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Set;

/**
 * REST Controller for Smart Search NLS functionality
 * Following TIP's established API controller patterns and integrating with existing NLS infrastructure
 * 
 * This controller provides natural language search capabilities that delegate to the existing
 * NLS service, ensuring compatibility with the established database schema and patterns.
 * 
 * @author Agent 4 - Database Integration Validator
 * @version 2.0.0
 */
@RestController(value = "SmartSearchControllerAPI")
@RequestMapping("/api/smartsearch")
@CrossOrigin(origins = "*")
public class SmartSearchController {

    final static Logger logger = LogManager.getLogger(SmartSearchController.class);

    @Autowired
    private SmartSearchService smartSearchService;

    /**
     * Perform natural language search using existing NLS infrastructure
     * 
     * @param request NLS search request DTO
     * @return Search response with generated query parameters
     */
    @RequestMapping(value = "/search", method = RequestMethod.POST)
    public ResponseEntity<NlsSearchResponseDTO> performSearch(@RequestBody NlsSearchRequestDTO request) {
        try {
            logger.info("Processing smart search request: user={}, module={}, queryLength={}", 
                       request.getUserId(), request.getModuleType(), 
                       request.getQuery() != null ? request.getQuery().length() : 0);

            // Delegate to SmartSearchService which uses existing NLS infrastructure
            NlsSearchResponseDTO response = smartSearchService.performSearch(
                request.getQuery(), 
                request.getModuleType(), 
                request.getUserId()
            );

            if (response.isSuccess()) {
                logger.info("Smart search completed successfully for user: {}", request.getUserId());
                return ResponseEntity.ok(response);
            } else {
                logger.warn("Smart search failed: {}", response.getMessage());
                return ResponseEntity.badRequest().body(response);
            }

        } catch (IllegalArgumentException e) {
            logger.warn("Invalid search request: {}", e.getMessage());
            NlsSearchResponseDTO errorResponse = NlsSearchResponseDTO.error("Invalid request: " + e.getMessage());
            return ResponseEntity.badRequest().body(errorResponse);
        } catch (Exception e) {
            logger.error("Unexpected error in smart search: {}", e.getMessage(), e);
            NlsSearchResponseDTO errorResponse = NlsSearchResponseDTO.error("Internal server error occurred");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
        }
    }

    /**
     * Get search history for a user using existing NLS infrastructure
     * 
     * @param request History request DTO
     * @return History response with user's past queries
     */
    @RequestMapping(value = "/history", method = RequestMethod.POST)
    public ResponseEntity<NlsHistoryResponseDTO> getSearchHistory(@RequestBody NlsHistoryRequestDTO request) {
        try {
            logger.info("Retrieving search history for user: {} module: {}", 
                       request.getUserId(), request.getModuleType());

            // Delegate to SmartSearchService which uses existing NLS infrastructure
            NlsHistoryResponseDTO response = smartSearchService.getSearchHistory(
                request.getUserId(), 
                request.getModuleType(), 
                request.getLimit()
            );

            if (response.isSuccess()) {
                logger.info("Search history retrieved successfully for user: {}", request.getUserId());
                return ResponseEntity.ok(response);
            } else {
                logger.warn("Failed to retrieve search history: {}", response.getMessage());
                return ResponseEntity.badRequest().body(response);
            }

        } catch (Exception e) {
            logger.error("Error retrieving search history: {}", e.getMessage(), e);
            NlsHistoryResponseDTO errorResponse = NlsHistoryResponseDTO.error("Failed to retrieve history");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
        }
    }

    /**
     * Get example queries for a specific module
     * 
     * @param moduleType Module type (e.g., "NC", "IP", "DM")
     * @return List of example queries for the module
     */
    @RequestMapping(value = "/examples/{moduleType}", method = RequestMethod.GET)
    public ResponseEntity<List<String>> getExampleQueries(@PathVariable String moduleType) {
        try {
            logger.debug("Retrieving example queries for module: {}", moduleType);

            if (!smartSearchService.isModuleSupported(moduleType)) {
                logger.warn("Unsupported module type requested: {}", moduleType);
                return ResponseEntity.badRequest().build();
            }

            List<String> examples = smartSearchService.getExampleQueries(moduleType);
            return ResponseEntity.ok(examples);

        } catch (Exception e) {
            logger.error("Error retrieving example queries for module {}: {}", moduleType, e.getMessage(), e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * Get list of supported module types
     * 
     * @return Set of supported module types
     */
    @RequestMapping(value = "/modules", method = RequestMethod.GET)
    public ResponseEntity<Set<String>> getSupportedModules() {
        try {
            logger.debug("Retrieving supported module types");

            Set<String> modules = smartSearchService.getSupportedModules();
            return ResponseEntity.ok(modules);

        } catch (Exception e) {
            logger.error("Error retrieving supported modules: {}", e.getMessage(), e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * Health check endpoint for smart search functionality
     * 
     * @return Health status
     */
    @RequestMapping(value = "/health", method = RequestMethod.GET)
    public ResponseEntity<Map<String, Object>> healthCheck() {
        try {
            Map<String, Object> health = Map.of(
                "status", "healthy",
                "service", "SmartSearch",
                "timestamp", System.currentTimeMillis(),
                "supportedModules", smartSearchService.getSupportedModules().size()
            );
            
            return ResponseEntity.ok(health);

        } catch (Exception e) {
            logger.error("Health check failed: {}", e.getMessage(), e);
            Map<String, Object> health = Map.of(
                "status", "unhealthy",
                "service", "SmartSearch",
                "timestamp", System.currentTimeMillis(),
                "error", e.getMessage()
            );
            
            return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE).body(health);
        }
    }
}
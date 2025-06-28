package com.tiptech.api.smartsearch;

import com.tiptech.tipqaservices.service.SmartSearchService;
import com.tiptech.tipqaservices.dto.SmartSearchRequestDTO;
import com.tiptech.tipqaservices.dto.SmartSearchResponseDTO;
import com.tiptech.tipqaservices.dto.SmartSearchHistoryRequestDTO;
import com.tiptech.tipqaservices.dto.SmartSearchHistoryResponseDTO;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.access.prepost.PreAuthorize;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpSession;
import java.util.Map;

/**
 * REST Controller for Smart Search NLS functionality
 * Following TIP's established API controller patterns
 * 
 * This controller provides natural language search capabilities
 * integrated with TIP's existing security and session management.
 * 
 * @author Agent 1 - Project Structure Analyzer
 * @version 1.0.0
 */
@RestController
@RequestMapping("/api/smartsearch")
@CrossOrigin(origins = "*", maxAge = 3600)
public class SmartSearchController {

    private static final Logger logger = LoggerFactory.getLogger(SmartSearchController.class);

    @Autowired
    private SmartSearchService smartSearchService;

    /**
     * Perform natural language search
     * 
     * @param request HTTP servlet request for session management
     * @param searchRequest NLS search request DTO
     * @return Search response with generated query parameters
     */
    @PostMapping("/search")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<SmartSearchResponseDTO> performSearch(
            HttpServletRequest request,
            @RequestBody SmartSearchRequestDTO searchRequest) {
        
        logger.info("Smart search request received for module: {} by user: {}", 
                   searchRequest.getModuleType(), searchRequest.getUserId());
        
        try {
            // Validate session and user context
            HttpSession session = request.getSession(false);
            if (session == null) {
                logger.warn("No valid session for smart search request");
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
            }

            // Validate request
            if (searchRequest == null || 
                searchRequest.getQuery() == null || 
                searchRequest.getQuery().trim().isEmpty()) {
                logger.warn("Invalid search request: empty query");
                SmartSearchResponseDTO errorResponse = new SmartSearchResponseDTO();
                errorResponse.setMessageType("error");
                errorResponse.setMessage("Search query cannot be empty");
                return ResponseEntity.badRequest().body(errorResponse);
            }

            if (searchRequest.getModuleType() == null || 
                searchRequest.getModuleType().trim().isEmpty()) {
                logger.warn("Invalid search request: missing module type");
                SmartSearchResponseDTO errorResponse = new SmartSearchResponseDTO();
                errorResponse.setMessageType("error");
                errorResponse.setMessage("Module type is required");
                return ResponseEntity.badRequest().body(errorResponse);
            }

            // Perform the search
            SmartSearchResponseDTO response = smartSearchService.performSearch(searchRequest);
            
            if (response == null) {
                logger.error("Search service returned null response");
                SmartSearchResponseDTO errorResponse = new SmartSearchResponseDTO();
                errorResponse.setMessageType("error");
                errorResponse.setMessage("Search service unavailable");
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
            }

            logger.info("Smart search completed successfully. QueryId: {}, FromCache: {}", 
                       response.getQueryId(), response.isFromCache());
            
            return ResponseEntity.ok(response);

        } catch (SecurityException e) {
            logger.error("Security error during smart search", e);
            SmartSearchResponseDTO errorResponse = new SmartSearchResponseDTO();
            errorResponse.setMessageType("error");
            errorResponse.setMessage("Access denied");
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(errorResponse);
            
        } catch (IllegalArgumentException e) {
            logger.warn("Invalid search request: {}", e.getMessage());
            SmartSearchResponseDTO errorResponse = new SmartSearchResponseDTO();
            errorResponse.setMessageType("error");
            errorResponse.setMessage(e.getMessage());
            return ResponseEntity.badRequest().body(errorResponse);
            
        } catch (Exception e) {
            logger.error("Unexpected error during smart search", e);
            SmartSearchResponseDTO errorResponse = new SmartSearchResponseDTO();
            errorResponse.setMessageType("error");
            errorResponse.setMessage("Search failed. Please try again.");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
        }
    }

    /**
     * Get search history for a user
     * 
     * @param request HTTP servlet request for session management
     * @param historyRequest History request DTO
     * @return Search history response
     */
    @PostMapping("/history")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<SmartSearchHistoryResponseDTO> getSearchHistory(
            HttpServletRequest request,
            @RequestBody SmartSearchHistoryRequestDTO historyRequest) {
        
        logger.info("Search history request received for module: {} by user: {}", 
                   historyRequest.getModuleType(), historyRequest.getUserId());
        
        try {
            // Validate session
            HttpSession session = request.getSession(false);
            if (session == null) {
                logger.warn("No valid session for history request");
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
            }

            // Validate request
            if (historyRequest == null || 
                historyRequest.getUserId() == null || 
                historyRequest.getUserId().trim().isEmpty()) {
                logger.warn("Invalid history request: missing user ID");
                return ResponseEntity.badRequest().build();
            }

            // Get history
            SmartSearchHistoryResponseDTO response = smartSearchService.getSearchHistory(historyRequest);
            
            if (response == null) {
                // Return empty history rather than error
                response = new SmartSearchHistoryResponseDTO();
                response.setQuestions(new java.util.ArrayList<>());
            }

            logger.info("Search history retrieved successfully. Count: {}", 
                       response.getQuestions() != null ? response.getQuestions().size() : 0);
            
            return ResponseEntity.ok(response);

        } catch (Exception e) {
            logger.error("Error retrieving search history", e);
            // Return empty history on error - history is not critical
            SmartSearchHistoryResponseDTO response = new SmartSearchHistoryResponseDTO();
            response.setQuestions(new java.util.ArrayList<>());
            return ResponseEntity.ok(response);
        }
    }

    /**
     * Health check endpoint
     * 
     * @return Service status
     */
    @GetMapping("/health")
    public ResponseEntity<Map<String, Object>> healthCheck() {
        try {
            boolean isHealthy = smartSearchService.isServiceHealthy();
            
            Map<String, Object> response = new java.util.HashMap<>();
            response.put("status", isHealthy ? "UP" : "DOWN");
            response.put("service", "SmartSearch");
            response.put("timestamp", System.currentTimeMillis());
            
            if (isHealthy) {
                return ResponseEntity.ok(response);
            } else {
                return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE).body(response);
            }
            
        } catch (Exception e) {
            logger.error("Health check failed", e);
            Map<String, Object> response = new java.util.HashMap<>();
            response.put("status", "DOWN");
            response.put("service", "SmartSearch");
            response.put("error", e.getMessage());
            response.put("timestamp", System.currentTimeMillis());
            return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE).body(response);
        }
    }

    /**
     * Get supported modules
     * 
     * @return List of modules that support smart search
     */
    @GetMapping("/modules")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<Map<String, Object>> getSupportedModules() {
        try {
            java.util.List<String> supportedModules = smartSearchService.getSupportedModules();
            
            Map<String, Object> response = new java.util.HashMap<>();
            response.put("modules", supportedModules);
            response.put("count", supportedModules.size());
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            logger.error("Error retrieving supported modules", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
}
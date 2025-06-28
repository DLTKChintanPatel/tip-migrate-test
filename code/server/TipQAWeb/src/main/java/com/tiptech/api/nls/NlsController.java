// LINT_TAG B0977963F240C51F313946E58225A6A1F252D448D32ACB1F0B103C256E634EA4
/*
 * Natural Language Search REST Controller
 * 
 * REST API endpoints for Natural Language Search functionality
 */
package com.tiptech.api.nls;

import com.tiptech.tipqaservices.dto.*;
import com.tiptech.tipqaservices.service.NlsService;
import com.tiptech.tipqadatamodel.util.EnumTypes.MESSAGE_TYPE;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

/**
 * REST Controller for Natural Language Search functionality.
 * Provides endpoints for search, history, and health monitoring.
 * 
 * @author Agent 4 - REST API Agent
 */
@RestController(value = "NlsControllerAPI")
@RequestMapping("/api/nls")
@CrossOrigin(origins = "*")
public class NlsController {
    
    final static Logger logger = LogManager.getLogger(NlsController.class);
    
    @Autowired
    private NlsService nlsService;
    
    /**
     * Main search endpoint for processing natural language queries.
     * 
     * @param request The search request containing the natural language query
     * @return Response with processed query parameters or error message
     */
    @RequestMapping(value = "/search", method = RequestMethod.POST)
    public ResponseEntity<NlsSearchResponseDTO> search(@RequestBody NlsSearchRequestDTO request) {
        NlsSearchResponseDTO response = null;
        
        try {
            // Log the incoming request (without sensitive data)
            logger.info("Processing NLS search request: user={}, module={}, queryLength={}", 
                       request.getUserId(), request.getModuleType(), 
                       request.getQuery() != null ? request.getQuery().length() : 0);
            
            // Validate request
            if (request != null && request.validate()) {
                // Process the search request
                response = nlsService.processQuery(request);
                
                // Log success
                logger.info("NLS search completed successfully: queryId={}, fromCache={}", 
                           response.getQueryId(), response.getFromCache());
                
                return ResponseEntity.ok(response);
            } else {
                // Invalid request
                logger.warn("Invalid NLS search request received: {}", request);
                response = NlsSearchResponseDTO.error("Invalid request parameters");
                return ResponseEntity.badRequest().body(response);
            }
            
        } catch (IllegalArgumentException e) {
            // Client error (400)
            logger.warn("Invalid NLS search request: {}", e.getMessage());
            response = NlsSearchResponseDTO.error("Invalid request: " + e.getMessage());
            return ResponseEntity.badRequest().body(response);
            
        } catch (SecurityException e) {
            // Security violation (403)
            logger.warn("Security validation failed for NLS search: {}", e.getMessage());
            response = NlsSearchResponseDTO.error("Security validation failed");
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(response);
            
        } catch (Exception e) {
            // Server error (500)
            logger.error("Unexpected error in NLS search: {}", e.getMessage(), e);
            response = NlsSearchResponseDTO.error("Search processing failed. Please try again.");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
        }
    }
    
    /**
     * Endpoint for retrieving user query history.
     * 
     * @param userId The user ID (required)
     * @param moduleType The module type (optional - null for all modules)
     * @param limit Maximum number of records to return (optional, default 10)
     * @param offset Offset for pagination (optional, default 0)
     * @return Response with user's query history
     */
    @RequestMapping(value = "/history", method = RequestMethod.GET)
    public ResponseEntity<NlsHistoryResponseDTO> getHistory(
            @RequestParam String userId,
            @RequestParam(required = false) String moduleType,
            @RequestParam(required = false, defaultValue = "10") Integer limit,
            @RequestParam(required = false, defaultValue = "0") Integer offset) {
        
        NlsHistoryResponseDTO response = null;
        
        try {
            // Create request DTO
            NlsHistoryRequestDTO request = new NlsHistoryRequestDTO(userId, moduleType, limit, offset);
            
            // Log the request
            logger.info("Processing NLS history request: user={}, module={}, limit={}, offset={}", 
                       userId, moduleType, limit, offset);
            
            // Validate request
            if (request.validate()) {
                // Get history from service
                response = nlsService.getUserHistory(request);
                
                // Log success
                logger.info("NLS history retrieved: user={}, questionCount={}", 
                           userId, response.getQuestionCount());
                
                return ResponseEntity.ok(response);
            } else {
                // Invalid request
                logger.warn("Invalid NLS history request: {}", request);
                response = NlsHistoryResponseDTO.error("Invalid request parameters");
                return ResponseEntity.badRequest().body(response);
            }
            
        } catch (IllegalArgumentException e) {
            // Client error (400)
            logger.warn("Invalid NLS history request: {}", e.getMessage());
            response = NlsHistoryResponseDTO.error("Invalid request: " + e.getMessage());
            return ResponseEntity.badRequest().body(response);
            
        } catch (Exception e) {
            // Server error (500)
            logger.error("Error retrieving NLS history for user {} and module {}: {}", 
                        userId, moduleType, e.getMessage(), e);
            response = NlsHistoryResponseDTO.error("Failed to retrieve history. Please try again.");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
        }
    }
    
    /**
     * Health check endpoint for monitoring service status.
     * 
     * @return Health status response
     */
    @RequestMapping(value = "/health", method = RequestMethod.GET)
    public ResponseEntity<NlsHealthResponseDTO> health() {
        try {
            // Get health status from service
            NlsHealthResponseDTO response = nlsService.getHealthStatus();
            
            // Log health check
            logger.debug("NLS health check: status={}", response.getStatus());
            
            // Return appropriate HTTP status based on health
            if (response.isHealthy()) {
                return ResponseEntity.ok(response);
            } else {
                return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE).body(response);
            }
            
        } catch (Exception e) {
            // Health check failed
            logger.error("Error performing NLS health check: {}", e.getMessage(), e);
            
            NlsHealthResponseDTO response = NlsHealthResponseDTO.down("Health check failed: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE).body(response);
        }
    }
    
    /**
     * Additional endpoint for getting service information.
     * 
     * @return Basic service information
     */
    @RequestMapping(value = "/info", method = RequestMethod.GET)
    public ResponseEntity<Map<String, Object>> getServiceInfo() {
        try {
            Map<String, Object> info = new HashMap<>();
            info.put("service", "Natural Language Search");
            info.put("version", "1.0.0");
            info.put("description", "AI-powered natural language search for TIP modules");
            info.put("supportedModules", new String[]{"NC", "IP", "DM", "CA", "AM", "CM", "RM", "SM", "GT", "TM", "RI", "WI", "SPC", "SFE", "TC", "CH", "FAI"});
            info.put("endpoints", new String[]{"/api/nls/search", "/api/nls/history", "/api/nls/health", "/api/nls/info"});
            
            logger.debug("NLS service info requested");
            return ResponseEntity.ok(info);
            
        } catch (Exception e) {
            logger.error("Error getting NLS service info: {}", e.getMessage(), e);
            
            Map<String, Object> errorInfo = new HashMap<>();
            errorInfo.put("error", "Failed to retrieve service information");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorInfo);
        }
    }
}
package com.tip.controller;

import com.tip.dto.nls.*;
import com.tip.service.NlsService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

/**
 * REST Controller for Natural Language Search API
 * Provides endpoints for search processing and history management
 * 
 * @author Agent 3 - Core Backend Services Agent
 * @version 1.0
 * @since 2025-06-28
 */
@RestController
@RequestMapping("/api/nls")
@CrossOrigin(origins = "*", maxAge = 3600)
@Slf4j
public class NlsController {

    private final NlsService nlsService;

    /**
     * Constructor with dependency injection
     * 
     * @param nlsService NLS service for business logic
     */
    @Autowired
    public NlsController(NlsService nlsService) {
        this.nlsService = nlsService;
    }

    /**
     * Main search endpoint for natural language queries
     * 
     * @param request natural language search request
     * @return processed search response with query parameters
     */
    @PostMapping("/search")
    public ResponseEntity<NlsResponse> search(@RequestBody NlsRequest request) {
        try {
            log.info("Received NLS search request: user={}, module={}, queryLength={}", 
                    request.getUserId(), request.getModuleType(), 
                    request.getQuery() != null ? request.getQuery().length() : 0);

            // Process the search request
            NlsResponse response = nlsService.processQuery(request);

            // Determine HTTP status based on response
            HttpStatus status;
            if (response.isSuccess()) {
                status = HttpStatus.OK;
                log.info("NLS search completed successfully: queryId={}, fromCache={}", 
                        response.getQueryId(), response.getFromCache());
            } else {
                status = determineErrorStatus(response.getMessage());
                log.warn("NLS search failed: {}", response.getMessage());
            }

            return new ResponseEntity<>(response, status);

        } catch (IllegalArgumentException e) {
            log.warn("Invalid NLS search request: {}", e.getMessage());
            NlsResponse errorResponse = NlsResponse.error("Invalid request: " + e.getMessage());
            return new ResponseEntity<>(errorResponse, HttpStatus.BAD_REQUEST);

        } catch (Exception e) {
            log.error("Unexpected error in NLS search", e);
            NlsResponse errorResponse = NlsResponse.error("An unexpected error occurred. Please try again.");
            return new ResponseEntity<>(errorResponse, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    /**
     * Get user query history with optional filtering
     * 
     * @param userId user ID to retrieve history for
     * @param moduleType optional module type filter
     * @param limit optional limit (default 10, max 100)
     * @param hours optional hours to look back (default 24)
     * @param cachedOnly optional flag to only return cached queries
     * @return user query history
     */
    @GetMapping("/history")
    public ResponseEntity<NlsHistoryResponse> getHistory(
            @RequestParam String userId,
            @RequestParam(required = false) String moduleType,
            @RequestParam(defaultValue = "10") Integer limit,
            @RequestParam(defaultValue = "24") Integer hours,
            @RequestParam(defaultValue = "false") Boolean cachedOnly) {
        
        try {
            log.debug("Retrieving NLS history: user={}, module={}, limit={}, hours={}, cachedOnly={}", 
                    userId, moduleType, limit, hours, cachedOnly);

            // Build history request
            NlsHistoryRequest request = new NlsHistoryRequest();
            request.setUserId(userId);
            request.setModuleType(moduleType);
            request.setLimit(limit);
            request.setHours(hours);
            request.setCachedOnly(cachedOnly);

            // Get history from service
            NlsHistoryResponse response = nlsService.getUserHistory(request);

            // Determine HTTP status
            HttpStatus status = response.isSuccess() ? HttpStatus.OK : HttpStatus.INTERNAL_SERVER_ERROR;

            log.debug("NLS history retrieved: itemCount={}, success={}", 
                    response.getItemCount(), response.isSuccess());

            return new ResponseEntity<>(response, status);

        } catch (IllegalArgumentException e) {
            log.warn("Invalid history request: {}", e.getMessage());
            NlsHistoryResponse errorResponse = NlsHistoryResponse.error("Invalid request: " + e.getMessage());
            return new ResponseEntity<>(errorResponse, HttpStatus.BAD_REQUEST);

        } catch (Exception e) {
            log.error("Error retrieving NLS history for user {} and module {}", userId, moduleType, e);
            NlsHistoryResponse errorResponse = NlsHistoryResponse.error("Failed to retrieve history");
            return new ResponseEntity<>(errorResponse, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    /**
     * Health check endpoint for service monitoring
     * 
     * @return service health information
     */
    @GetMapping("/health")
    public ResponseEntity<Map<String, Object>> health() {
        try {
            Map<String, Object> health = nlsService.getServiceHealth();
            
            // Determine status based on service health
            String status = (String) health.get("status");
            HttpStatus httpStatus = "UP".equals(status) ? HttpStatus.OK : HttpStatus.SERVICE_UNAVAILABLE;
            
            log.debug("NLS health check: status={}", status);
            
            return new ResponseEntity<>(health, httpStatus);

        } catch (Exception e) {
            log.error("Health check failed", e);
            
            Map<String, Object> errorHealth = new HashMap<>();
            errorHealth.put("status", "DOWN");
            errorHealth.put("timestamp", LocalDateTime.now());
            errorHealth.put("service", "Natural Language Search");
            errorHealth.put("error", e.getMessage());
            
            return new ResponseEntity<>(errorHealth, HttpStatus.SERVICE_UNAVAILABLE);
        }
    }

    /**
     * Get supported modules and their configurations
     * 
     * @return module information
     */
    @GetMapping("/modules")
    public ResponseEntity<Map<String, Object>> getModules() {
        try {
            Map<String, Object> moduleInfo = new HashMap<>();
            
            // Get health info which includes supported modules
            Map<String, Object> health = nlsService.getServiceHealth();
            moduleInfo.put("supportedModules", health.get("supportedModules"));
            moduleInfo.put("moduleCount", health.get("moduleCount"));
            moduleInfo.put("timestamp", LocalDateTime.now());
            
            return ResponseEntity.ok(moduleInfo);

        } catch (Exception e) {
            log.error("Error retrieving module information", e);
            
            Map<String, Object> errorInfo = new HashMap<>();
            errorInfo.put("error", "Failed to retrieve module information");
            errorInfo.put("timestamp", LocalDateTime.now());
            
            return new ResponseEntity<>(errorInfo, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    /**
     * Test endpoint for validating service configuration
     * 
     * @return test results
     */
    @GetMapping("/test")
    public ResponseEntity<Map<String, Object>> test() {
        try {
            Map<String, Object> testResults = new HashMap<>();
            testResults.put("timestamp", LocalDateTime.now());
            testResults.put("service", "Natural Language Search");
            
            // Test basic service health
            Map<String, Object> health = nlsService.getServiceHealth();
            testResults.put("serviceHealth", health.get("status"));
            testResults.put("moduleCount", health.get("moduleCount"));
            
            // Add configuration info
            testResults.put("cachingEnabled", nlsService.isCachingEnabled());
            testResults.put("maxQueryLength", nlsService.getMaxQueryLength());
            
            // Test result
            String serviceStatus = (String) health.get("status");
            if ("UP".equals(serviceStatus)) {
                testResults.put("testResult", "PASS");
                testResults.put("message", "Service is operational");
                return ResponseEntity.ok(testResults);
            } else {
                testResults.put("testResult", "FAIL");
                testResults.put("message", "Service health check failed");
                return new ResponseEntity<>(testResults, HttpStatus.SERVICE_UNAVAILABLE);
            }

        } catch (Exception e) {
            log.error("Service test failed", e);
            
            Map<String, Object> errorResults = new HashMap<>();
            errorResults.put("testResult", "ERROR");
            errorResults.put("message", "Test execution failed: " + e.getMessage());
            errorResults.put("timestamp", LocalDateTime.now());
            
            return new ResponseEntity<>(errorResults, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    /**
     * Exception handler for validation errors
     * 
     * @param e validation exception
     * @return error response
     */
    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<Map<String, Object>> handleValidationError(IllegalArgumentException e) {
        log.warn("Validation error: {}", e.getMessage());
        
        Map<String, Object> error = new HashMap<>();
        error.put("error", "Validation Error");
        error.put("message", e.getMessage());
        error.put("timestamp", LocalDateTime.now());
        error.put("status", HttpStatus.BAD_REQUEST.value());
        
        return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);
    }

    /**
     * Exception handler for general errors
     * 
     * @param e general exception
     * @return error response
     */
    @ExceptionHandler(Exception.class)
    public ResponseEntity<Map<String, Object>> handleGeneralError(Exception e) {
        log.error("Unexpected error in NLS controller", e);
        
        Map<String, Object> error = new HashMap<>();
        error.put("error", "Internal Server Error");
        error.put("message", "An unexpected error occurred. Please try again.");
        error.put("timestamp", LocalDateTime.now());
        error.put("status", HttpStatus.INTERNAL_SERVER_ERROR.value());
        
        return new ResponseEntity<>(error, HttpStatus.INTERNAL_SERVER_ERROR);
    }

    /**
     * Determine appropriate HTTP status for error responses
     * 
     * @param errorMessage error message to analyze
     * @return appropriate HTTP status
     */
    private HttpStatus determineErrorStatus(String errorMessage) {
        if (errorMessage == null) {
            return HttpStatus.INTERNAL_SERVER_ERROR;
        }
        
        String lowerMessage = errorMessage.toLowerCase();
        
        if (lowerMessage.contains("invalid") || lowerMessage.contains("validation")) {
            return HttpStatus.BAD_REQUEST;
        } else if (lowerMessage.contains("unauthorized") || lowerMessage.contains("permission")) {
            return HttpStatus.FORBIDDEN;
        } else if (lowerMessage.contains("not found")) {
            return HttpStatus.NOT_FOUND;
        } else if (lowerMessage.contains("rate limit") || lowerMessage.contains("too many")) {
            return HttpStatus.TOO_MANY_REQUESTS;
        } else if (lowerMessage.contains("timeout")) {
            return HttpStatus.REQUEST_TIMEOUT;
        } else {
            return HttpStatus.INTERNAL_SERVER_ERROR;
        }
    }
}
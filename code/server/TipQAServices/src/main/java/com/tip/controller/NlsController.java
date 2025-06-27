package com.tip.controller;

import com.tip.dto.nls.*;
import com.tip.service.NlsService;
import com.tip.service.nls.NlsProcessingException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.servlet.http.HttpServletRequest;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

/**
 * REST Controller for Natural Language Search API
 * 
 * Provides endpoints for:
 * - Processing natural language queries
 * - Retrieving query history
 * - Getting available modules
 * - Health checks and status monitoring
 * 
 * All endpoints include proper error handling, request validation,
 * and security measures.
 * 
 * @author Backend Core Services Agent
 * @version 1.0
 */
@RestController
@RequestMapping("/api/nls")
@Slf4j
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:8080"}) // Allow frontend access
public class NlsController {
    
    private final NlsService nlsService;
    
    @Autowired
    public NlsController(NlsService nlsService) {
        this.nlsService = nlsService;
        log.info("NlsController initialized successfully");
    }
    
    /**
     * Process a natural language search query
     * 
     * @param request the NLS request containing query and context
     * @param httpRequest HTTP request for additional context
     * @return ResponseEntity with NlsResponse containing query parameters or error
     */
    @PostMapping("/query")
    public ResponseEntity<NlsResponse> processQuery(
            @RequestBody NlsRequest request,
            HttpServletRequest httpRequest) {
        
        LocalDateTime startTime = LocalDateTime.now();
        String clientIp = getClientIpAddress(httpRequest);
        
        try {
            log.info("NLS query request received: user={}, module={}, clientIp={}, queryLength={}", 
                    request.getUserId(), request.getModuleType(), clientIp, 
                    request.getQuery() != null ? request.getQuery().length() : 0);
            
            // Set client IP for logging and rate limiting
            request.setClientIp(clientIp);
            
            // Process the query
            NlsResponse response = nlsService.processQuery(request);
            
            // Log response summary
            log.info("NLS query processed: success={}, cached={}, tokens={}, processingTime={}ms", 
                    response.isSuccess(), response.isCached(), response.getTotalTokens(), 
                    response.getProcessingTimeMs());
            
            return ResponseEntity.ok(response);
            
        } catch (NlsProcessingException e) {
            log.warn("NLS processing error: user={}, error={}", request.getUserId(), e.getMessage());
            
            NlsResponse errorResponse = NlsResponse.error(e.getUserMessage());
            errorResponse.setProcessingTime(startTime);
            
            // Return appropriate HTTP status based on error type
            HttpStatus status = mapExceptionToHttpStatus(e);
            return ResponseEntity.status(status).body(errorResponse);
            
        } catch (IllegalArgumentException e) {
            log.warn("Invalid NLS request: user={}, error={}", request.getUserId(), e.getMessage());
            
            NlsResponse errorResponse = NlsResponse.error("Invalid request: " + e.getMessage());
            errorResponse.setProcessingTime(startTime);
            
            return ResponseEntity.badRequest().body(errorResponse);
            
        } catch (Exception e) {
            log.error("Unexpected error processing NLS query: user={}", request.getUserId(), e);
            
            NlsResponse errorResponse = NlsResponse.error("An unexpected error occurred. Please try again later.");
            errorResponse.setProcessingTime(startTime);
            
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
        }
    }
    
    /**
     * Get user's query history for a specific module
     * 
     * @param userId the user ID
     * @param moduleType the module type (optional, defaults to all modules)
     * @return ResponseEntity with user's recent query history
     */
    @GetMapping("/history/{userId}")
    public ResponseEntity<NlsHistoryResponse> getUserHistory(
            @PathVariable String userId,
            @RequestParam(defaultValue = "") String moduleType) {
        
        try {
            log.debug("History request: user={}, module={}", userId, moduleType);
            
            // Validate user ID format
            if (userId == null || userId.trim().isEmpty()) {
                return ResponseEntity.badRequest()
                        .body(NlsHistoryResponse.error("User ID is required"));
            }
            
            // If no module specified, use a default or get all
            String effectiveModuleType = moduleType.trim().isEmpty() ? "NC" : moduleType.trim();
            
            NlsHistoryResponse response = nlsService.getUserHistory(userId, effectiveModuleType);
            
            log.debug("History retrieved: user={}, itemCount={}", userId, response.getItems().size());
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            log.error("Error retrieving user history: user={}, module={}", userId, moduleType, e);
            
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(NlsHistoryResponse.error("Unable to retrieve query history"));
        }
    }
    
    /**
     * Get list of available modules that support NLS
     * 
     * @return ResponseEntity with list of supported module types
     */
    @GetMapping("/modules")
    public ResponseEntity<Map<String, Object>> getAvailableModules() {
        try {
            log.debug("Available modules request received");
            
            List<String> modules = nlsService.getAvailableModules();
            
            Map<String, Object> response = Map.of(
                "success", true,
                "modules", modules,
                "count", modules.size(),
                "timestamp", LocalDateTime.now()
            );
            
            log.debug("Available modules returned: count={}", modules.size());
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            log.error("Error retrieving available modules", e);
            
            Map<String, Object> errorResponse = Map.of(
                "success", false,
                "error", "Unable to retrieve available modules",
                "timestamp", LocalDateTime.now()
            );
            
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
        }
    }
    
    /**
     * Health check endpoint for monitoring
     * 
     * @return ResponseEntity with service health status
     */
    @GetMapping("/health")
    public ResponseEntity<Map<String, Object>> getHealthStatus() {
        try {
            log.debug("Health check request received");
            
            Map<String, Object> healthStatus = nlsService.getHealthStatus();
            
            // Determine HTTP status based on health
            boolean isHealthy = "UP".equals(healthStatus.get("status"));
            HttpStatus status = isHealthy ? HttpStatus.OK : HttpStatus.SERVICE_UNAVAILABLE;
            
            return ResponseEntity.status(status).body(healthStatus);
            
        } catch (Exception e) {
            log.error("Error retrieving health status", e);
            
            Map<String, Object> errorResponse = Map.of(
                "status", "DOWN",
                "error", "Health check failed",
                "timestamp", LocalDateTime.now()
            );
            
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
        }
    }
    
    /**
     * Get service configuration and status (admin endpoint)
     * 
     * @return ResponseEntity with detailed service information
     */
    @GetMapping("/admin/status")
    public ResponseEntity<Map<String, Object>> getServiceStatus() {
        try {
            log.debug("Service status request received");
            
            Map<String, Object> status = nlsService.getHealthStatus();
            
            // Add additional admin information
            Map<String, Object> adminStatus = Map.of(
                "service", "Natural Language Search",
                "version", "1.0",
                "uptime", "Available", // In production, calculate actual uptime
                "health", status,
                "endpoints", Map.of(
                    "query", "/api/nls/query",
                    "history", "/api/nls/history/{userId}",
                    "modules", "/api/nls/modules",
                    "health", "/api/nls/health"
                ),
                "timestamp", LocalDateTime.now()
            );
            
            return ResponseEntity.ok(adminStatus);
            
        } catch (Exception e) {
            log.error("Error retrieving service status", e);
            
            Map<String, Object> errorResponse = Map.of(
                "success", false,
                "error", "Unable to retrieve service status",
                "timestamp", LocalDateTime.now()
            );
            
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
        }
    }
    
    /**
     * Global exception handler for NLS-specific exceptions
     */
    @ExceptionHandler(NlsProcessingException.class)
    public ResponseEntity<NlsResponse> handleNlsProcessingException(NlsProcessingException e) {
        log.warn("NLS processing exception caught by global handler: {}", e.getMessage());
        
        NlsResponse errorResponse = NlsResponse.error(e.getUserMessage());
        HttpStatus status = mapExceptionToHttpStatus(e);
        
        return ResponseEntity.status(status).body(errorResponse);
    }
    
    /**
     * Global exception handler for validation errors
     */
    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<NlsResponse> handleValidationException(IllegalArgumentException e) {
        log.warn("Validation exception caught by global handler: {}", e.getMessage());
        
        NlsResponse errorResponse = NlsResponse.error("Validation error: " + e.getMessage());
        
        return ResponseEntity.badRequest().body(errorResponse);
    }
    
    /**
     * Global exception handler for unexpected errors
     */
    @ExceptionHandler(Exception.class)
    public ResponseEntity<NlsResponse> handleGenericException(Exception e) {
        log.error("Unexpected exception caught by global handler", e);
        
        NlsResponse errorResponse = NlsResponse.error("An unexpected error occurred. Please try again later.");
        
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
    }
    
    /**
     * Get client IP address from HTTP request
     */
    private String getClientIpAddress(HttpServletRequest request) {
        String clientIp = request.getHeader("X-Forwarded-For");
        
        if (clientIp == null || clientIp.isEmpty() || "unknown".equalsIgnoreCase(clientIp)) {
            clientIp = request.getHeader("X-Real-IP");
        }
        
        if (clientIp == null || clientIp.isEmpty() || "unknown".equalsIgnoreCase(clientIp)) {
            clientIp = request.getHeader("Proxy-Client-IP");
        }
        
        if (clientIp == null || clientIp.isEmpty() || "unknown".equalsIgnoreCase(clientIp)) {
            clientIp = request.getHeader("WL-Proxy-Client-IP");
        }
        
        if (clientIp == null || clientIp.isEmpty() || "unknown".equalsIgnoreCase(clientIp)) {
            clientIp = request.getRemoteAddr();
        }
        
        // Handle multiple IPs (take the first one)
        if (clientIp != null && clientIp.contains(",")) {
            clientIp = clientIp.split(",")[0].trim();
        }
        
        return clientIp != null ? clientIp : "unknown";
    }
    
    /**
     * Map NLS exceptions to appropriate HTTP status codes
     */
    private HttpStatus mapExceptionToHttpStatus(NlsProcessingException e) {
        String message = e.getMessage().toLowerCase();
        
        if (message.contains("rate limit")) {
            return HttpStatus.TOO_MANY_REQUESTS;
        } else if (message.contains("not supported") || message.contains("module")) {
            return HttpStatus.BAD_REQUEST;
        } else if (message.contains("unauthorized") || message.contains("permission")) {
            return HttpStatus.FORBIDDEN;
        } else if (message.contains("timeout") || message.contains("service unavailable")) {
            return HttpStatus.SERVICE_UNAVAILABLE;
        } else if (message.contains("validation") || message.contains("invalid")) {
            return HttpStatus.BAD_REQUEST;
        } else {
            return HttpStatus.INTERNAL_SERVER_ERROR;
        }
    }
}
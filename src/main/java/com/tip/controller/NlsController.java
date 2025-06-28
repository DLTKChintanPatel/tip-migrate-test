package com.tip.controller;

import com.tip.dto.*;
import com.tip.entity.NlsHistory;
import com.tip.service.NlsService;
import com.tip.service.NlsSecurityValidator;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import javax.servlet.http.HttpServletRequest;
import javax.validation.Valid;
import javax.validation.constraints.Max;
import javax.validation.constraints.Min;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeParseException;
import java.util.List;
import java.util.stream.Collectors;

/**
 * REST controller for Natural Language Search functionality
 * Provides endpoints for query processing, history, and statistics
 */
@RestController
@RequestMapping("/api/nls")
@Validated
@CrossOrigin(origins = "*", maxAge = 3600)
public class NlsController {

    private static final Logger logger = LoggerFactory.getLogger(NlsController.class);

    private final NlsService nlsService;
    private final NlsSecurityValidator securityValidator;

    @Autowired
    public NlsController(NlsService nlsService, NlsSecurityValidator securityValidator) {
        this.nlsService = nlsService;
        this.securityValidator = securityValidator;
    }

    /**
     * Process natural language query
     */
    @PostMapping("/query")
    public ResponseEntity<ApiResponse<NlsQueryResponse>> processQuery(
            @Valid @RequestBody NlsQueryRequest request,
            HttpServletRequest httpRequest) {
        
        long startTime = System.currentTimeMillis();
        String clientIp = getClientIp(httpRequest);
        
        try {
            logger.info("Processing NLS query from IP: {}, Module: {}, User: {}", 
                       clientIp, request.getModuleType(), request.getUserId());

            // Additional security validation
            NlsSecurityValidator.SecurityValidationReport securityReport = 
                securityValidator.validateWithDetails(request.getQuestion(), request.getModuleType());
            
            if (!securityReport.isValid()) {
                logger.warn("Security validation failed for IP {}: {}", clientIp, securityReport.getErrors());
                return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(ApiResponse.error("Security validation failed: " + 
                                          String.join(", ", securityReport.getErrors()), 
                                          "SECURITY_VALIDATION_FAILED",
                                          httpRequest.getRequestURI()));
            }

            // Process the query
            NlsQueryResponse response = nlsService.processQuery(request);
            
            // Log processing time
            long processingTime = System.currentTimeMillis() - startTime;
            logger.info("Query processed in {}ms, Success: {}", processingTime, response.getSuccess());

            if (response.getSuccess()) {
                return ResponseEntity.ok(ApiResponse.success(response, "Query processed successfully"));
            } else {
                HttpStatus status = getErrorStatus(response.getErrorCode());
                return ResponseEntity.status(status)
                    .body(ApiResponse.error(response.getError(), 
                                          response.getErrorCode(),
                                          httpRequest.getRequestURI()));
            }

        } catch (Exception e) {
            logger.error("Unexpected error processing query from IP: " + clientIp, e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(ApiResponse.error("Internal server error", 
                                      "INTERNAL_ERROR",
                                      httpRequest.getRequestURI()));
        }
    }

    /**
     * Get user query history
     */
    @GetMapping("/history")
    public ResponseEntity<ApiResponse<List<NlsHistoryDto>>> getUserHistory(
            @RequestParam Long userId,
            @RequestParam(required = false) String moduleType,
            @RequestParam(defaultValue = "0") @Min(0) int page,
            @RequestParam(defaultValue = "20") @Min(1) @Max(100) int size,
            HttpServletRequest httpRequest) {
        
        try {
            logger.debug("Retrieving history for user: {}, module: {}", userId, moduleType);

            List<NlsHistory> history = nlsService.getUserHistory(userId, moduleType, page, size);
            List<NlsHistoryDto> historyDtos = history.stream()
                .map(this::convertToHistoryDto)
                .collect(Collectors.toList());

            return ResponseEntity.ok(ApiResponse.success(historyDtos, 
                "Retrieved " + historyDtos.size() + " history records"));

        } catch (Exception e) {
            logger.error("Error retrieving user history", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(ApiResponse.error("Failed to retrieve history", 
                                      "HISTORY_RETRIEVAL_ERROR",
                                      httpRequest.getRequestURI()));
        }
    }

    /**
     * Get usage statistics
     */
    @GetMapping("/statistics")
    public ResponseEntity<ApiResponse<NlsStatisticsDto>> getStatistics(
            @RequestParam(required = false) String startDate,
            @RequestParam(required = false) String endDate,
            HttpServletRequest httpRequest) {
        
        try {
            // Parse dates or use defaults
            LocalDateTime start = parseDateTime(startDate, LocalDateTime.now().minusDays(30));
            LocalDateTime end = parseDateTime(endDate, LocalDateTime.now());

            logger.debug("Generating statistics from {} to {}", start, end);

            NlsStatisticsDto statistics = generateStatistics(start, end);

            return ResponseEntity.ok(ApiResponse.success(statistics, "Statistics generated successfully"));

        } catch (DateTimeParseException e) {
            logger.warn("Invalid date format in statistics request", e);
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(ApiResponse.error("Invalid date format. Use ISO format (yyyy-MM-ddTHH:mm:ss)", 
                                      "INVALID_DATE_FORMAT",
                                      httpRequest.getRequestURI()));
        } catch (Exception e) {
            logger.error("Error generating statistics", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(ApiResponse.error("Failed to generate statistics", 
                                      "STATISTICS_ERROR",
                                      httpRequest.getRequestURI()));
        }
    }

    /**
     * Get user cost summary
     */
    @GetMapping("/cost/{userId}")
    public ResponseEntity<ApiResponse<BigDecimal>> getUserCost(
            @PathVariable Long userId,
            @RequestParam(required = false) String startDate,
            @RequestParam(required = false) String endDate,
            HttpServletRequest httpRequest) {
        
        try {
            LocalDateTime start = parseDateTime(startDate, LocalDateTime.now().minusDays(30));
            LocalDateTime end = parseDateTime(endDate, LocalDateTime.now());

            BigDecimal cost = nlsService.calculateUserCost(userId, start, end);

            return ResponseEntity.ok(ApiResponse.success(cost, 
                "Cost calculated for period " + start.toLocalDate() + " to " + end.toLocalDate()));

        } catch (DateTimeParseException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(ApiResponse.error("Invalid date format", 
                                      "INVALID_DATE_FORMAT",
                                      httpRequest.getRequestURI()));
        } catch (Exception e) {
            logger.error("Error calculating user cost", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(ApiResponse.error("Failed to calculate cost", 
                                      "COST_CALCULATION_ERROR",
                                      httpRequest.getRequestURI()));
        }
    }

    /**
     * Health check endpoint
     */
    @GetMapping("/health")
    public ResponseEntity<ApiResponse<String>> healthCheck() {
        try {
            // Basic health check - could be expanded to check database, AI service, etc.
            return ResponseEntity.ok(ApiResponse.success("OK", "NLS service is healthy"));
        } catch (Exception e) {
            logger.error("Health check failed", e);
            return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE)
                .body(ApiResponse.error("Service unhealthy", "HEALTH_CHECK_FAILED"));
        }
    }

    /**
     * Validate query endpoint (for testing)
     */
    @PostMapping("/validate")
    public ResponseEntity<ApiResponse<NlsSecurityValidator.SecurityValidationReport>> validateQuery(
            @RequestBody NlsQueryRequest request,
            HttpServletRequest httpRequest) {
        
        try {
            NlsSecurityValidator.SecurityValidationReport report = 
                securityValidator.validateWithDetails(request.getQuestion(), request.getModuleType());

            return ResponseEntity.ok(ApiResponse.success(report, "Validation completed"));

        } catch (Exception e) {
            logger.error("Error validating query", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(ApiResponse.error("Validation error", 
                                      "VALIDATION_ERROR",
                                      httpRequest.getRequestURI()));
        }
    }

    /**
     * Global exception handler for validation errors
     */
    @ExceptionHandler(javax.validation.ConstraintViolationException.class)
    public ResponseEntity<ApiResponse<String>> handleValidationException(
            javax.validation.ConstraintViolationException e,
            HttpServletRequest request) {
        
        logger.warn("Validation error: {}", e.getMessage());
        
        String errors = e.getConstraintViolations().stream()
            .map(violation -> violation.getPropertyPath() + ": " + violation.getMessage())
            .collect(Collectors.joining(", "));

        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
            .body(ApiResponse.error("Validation failed: " + errors, 
                                  "VALIDATION_ERROR",
                                  request.getRequestURI()));
    }

    /**
     * Global exception handler for method argument validation
     */
    @ExceptionHandler(org.springframework.web.bind.MethodArgumentNotValidException.class)
    public ResponseEntity<ApiResponse<String>> handleMethodArgumentNotValid(
            org.springframework.web.bind.MethodArgumentNotValidException e,
            HttpServletRequest request) {
        
        logger.warn("Method argument validation error: {}", e.getMessage());
        
        String errors = e.getBindingResult().getFieldErrors().stream()
            .map(error -> error.getField() + ": " + error.getDefaultMessage())
            .collect(Collectors.joining(", "));

        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
            .body(ApiResponse.error("Invalid request data: " + errors, 
                                  "INVALID_REQUEST_DATA",
                                  request.getRequestURI()));
    }

    /**
     * Global exception handler for generic exceptions
     */
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ApiResponse<String>> handleGenericException(
            Exception e,
            HttpServletRequest request) {
        
        logger.error("Unhandled exception", e);
        
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
            .body(ApiResponse.error("Internal server error", 
                                  "INTERNAL_ERROR",
                                  request.getRequestURI()));
    }

    // Helper methods

    private String getClientIp(HttpServletRequest request) {
        String xForwardedFor = request.getHeader("X-Forwarded-For");
        if (xForwardedFor != null && !xForwardedFor.isEmpty()) {
            return xForwardedFor.split(",")[0].trim();
        }
        
        String xRealIp = request.getHeader("X-Real-IP");
        if (xRealIp != null && !xRealIp.isEmpty()) {
            return xRealIp;
        }
        
        return request.getRemoteAddr();
    }

    private HttpStatus getErrorStatus(String errorCode) {
        if (errorCode == null) return HttpStatus.INTERNAL_SERVER_ERROR;
        
        switch (errorCode) {
            case "SECURITY_VIOLATION":
            case "VALIDATION_ERROR":
            case "INVALID_MODULE":
            case "INVALID_AI_RESPONSE":
                return HttpStatus.BAD_REQUEST;
            case "RATE_LIMIT_EXCEEDED":
                return HttpStatus.TOO_MANY_REQUESTS;
            case "NO_PROMPT":
                return HttpStatus.NOT_FOUND;
            case "AI_ERROR":
                return HttpStatus.BAD_GATEWAY;
            default:
                return HttpStatus.INTERNAL_SERVER_ERROR;
        }
    }

    private LocalDateTime parseDateTime(String dateString, LocalDateTime defaultValue) {
        if (dateString == null || dateString.trim().isEmpty()) {
            return defaultValue;
        }
        
        try {
            return LocalDateTime.parse(dateString, DateTimeFormatter.ISO_LOCAL_DATE_TIME);
        } catch (DateTimeParseException e) {
            // Try parsing as date only
            return LocalDateTime.parse(dateString + "T00:00:00", DateTimeFormatter.ISO_LOCAL_DATE_TIME);
        }
    }

    private NlsHistoryDto convertToHistoryDto(NlsHistory history) {
        NlsHistoryDto dto = new NlsHistoryDto();
        dto.setHistoryId(history.getHistoryId());
        dto.setQuestion(history.getQuestion());
        dto.setModuleType(history.getModuleType());
        dto.setQueryParams(history.getQueryParams());
        dto.setLogDate(history.getLogDate());
        dto.setAiModel(history.getAiModel());
        dto.setPromptTokens(history.getPromptTokens());
        dto.setCompletionTokens(history.getCompletionTokens());
        dto.setCost(history.getCost());
        dto.calculateTotalTokens();
        return dto;
    }

    private NlsStatisticsDto generateStatistics(LocalDateTime start, LocalDateTime end) {
        NlsStatisticsDto statistics = new NlsStatisticsDto(start, end);
        
        // Get usage statistics by module
        List<Object[]> moduleStats = nlsService.getUsageStatisticsByModule(start, end);
        List<NlsStatisticsDto.ModuleStatistic> moduleStatistics = moduleStats.stream()
            .map(stat -> new NlsStatisticsDto.ModuleStatistic(
                (String) stat[0],           // moduleType
                ((Number) stat[1]).longValue(),   // queryCount
                ((Number) stat[2]).longValue(),   // totalTokens
                (BigDecimal) stat[3]        // totalCost
            ))
            .collect(Collectors.toList());
        
        statistics.setModuleStatistics(moduleStatistics);
        
        // Calculate totals
        long totalQueries = moduleStatistics.stream()
            .mapToLong(NlsStatisticsDto.ModuleStatistic::getQueryCount)
            .sum();
        
        long totalTokens = moduleStatistics.stream()
            .mapToLong(NlsStatisticsDto.ModuleStatistic::getTotalTokens)
            .sum();
        
        BigDecimal totalCost = moduleStatistics.stream()
            .map(NlsStatisticsDto.ModuleStatistic::getTotalCost)
            .reduce(BigDecimal.ZERO, BigDecimal::add);
        
        statistics.setTotalQueries(totalQueries);
        statistics.setTotalTokens(totalTokens);
        statistics.setTotalCost(totalCost);
        statistics.calculateAverages();
        
        return statistics;
    }
}
package com.tip.dto.nls;

import com.fasterxml.jackson.annotation.JsonIgnore;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * DTO for Natural Language Search responses
 * 
 * Contains the processed query parameters along with metadata about
 * the AI processing, caching status, and cost information.
 * 
 * @author Backend Core Services Agent
 * @version 1.0
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class NlsResponse {
    
    private String queryId;
    private Object queryParams;  // Module-specific query object (e.g., QueryRequestDTO for NC)
    private String message;
    private String messageType;  // "info", "warning", "error"
    private Integer promptTokens;
    private Integer completionTokens;
    private BigDecimal cost;
    private Boolean fromCache;
    private LocalDateTime processedAt;
    private String aiModel;
    private Long processingTimeMs;
    
    /**
     * Static factory method for successful responses
     * @param queryId the unique query identifier
     * @param queryParams the processed query parameters
     * @return successful NlsResponse
     */
    public static NlsResponse success(String queryId, Object queryParams) {
        NlsResponse response = new NlsResponse();
        response.queryId = queryId;
        response.queryParams = queryParams;
        response.messageType = "info";
        response.fromCache = false;
        response.processedAt = LocalDateTime.now();
        return response;
    }
    
    /**
     * Static factory method for cached responses
     * @param queryId the unique query identifier
     * @param queryParams the cached query parameters
     * @return cached NlsResponse
     */
    public static NlsResponse cached(String queryId, Object queryParams) {
        NlsResponse response = new NlsResponse();
        response.queryId = queryId;
        response.queryParams = queryParams;
        response.message = "Result from cache";
        response.messageType = "info";
        response.fromCache = true;
        response.cost = BigDecimal.ZERO;
        response.processedAt = LocalDateTime.now();
        return response;
    }
    
    /**
     * Static factory method for successful responses with AI metrics
     * @param queryId the unique query identifier
     * @param queryParams the processed query parameters
     * @param promptTokens number of prompt tokens used
     * @param completionTokens number of completion tokens used
     * @param cost the cost of the AI call
     * @param aiModel the AI model used
     * @return successful NlsResponse with AI metrics
     */
    public static NlsResponse successWithMetrics(String queryId, Object queryParams, 
                                               Integer promptTokens, Integer completionTokens, 
                                               BigDecimal cost, String aiModel) {
        NlsResponse response = success(queryId, queryParams);
        response.promptTokens = promptTokens;
        response.completionTokens = completionTokens;
        response.cost = cost;
        response.aiModel = aiModel;
        return response;
    }
    
    /**
     * Static factory method for error responses
     * @param message the error message
     * @return error NlsResponse
     */
    public static NlsResponse error(String message) {
        NlsResponse response = new NlsResponse();
        response.message = message;
        response.messageType = "error";
        response.fromCache = false;
        response.processedAt = LocalDateTime.now();
        return response;
    }
    
    /**
     * Static factory method for warning responses
     * @param queryId the unique query identifier
     * @param queryParams the processed query parameters (may be partial)
     * @param message the warning message
     * @return warning NlsResponse
     */
    public static NlsResponse warning(String queryId, Object queryParams, String message) {
        NlsResponse response = new NlsResponse();
        response.queryId = queryId;
        response.queryParams = queryParams;
        response.message = message;
        response.messageType = "warning";
        response.fromCache = false;
        response.processedAt = LocalDateTime.now();
        return response;
    }
    
    /**
     * Static factory method for validation error responses
     * @param message the validation error message
     * @return validation error NlsResponse
     */
    public static NlsResponse validationError(String message) {
        NlsResponse response = new NlsResponse();
        response.message = "Validation failed: " + message;
        response.messageType = "error";
        response.fromCache = false;
        response.processedAt = LocalDateTime.now();
        return response;
    }
    
    /**
     * Static factory method for timeout responses
     * @param message the timeout message
     * @return timeout NlsResponse
     */
    public static NlsResponse timeout(String message) {
        NlsResponse response = new NlsResponse();
        response.message = message != null ? message : "Request timed out";
        response.messageType = "error";
        response.fromCache = false;
        response.processedAt = LocalDateTime.now();
        return response;
    }
    
    /**
     * Get total tokens used (prompt + completion)
     * @return total tokens, or null if either component is null
     */
    @JsonIgnore
    public Integer getTotalTokens() {
        if (promptTokens == null || completionTokens == null) {
            return null;
        }
        return promptTokens + completionTokens;
    }
    
    /**
     * Check if the response represents a successful operation
     * @return true if successful (not error)
     */
    @JsonIgnore
    public boolean isSuccess() {
        return !"error".equals(messageType);
    }
    
    /**
     * Check if the response represents an error
     * @return true if error
     */
    @JsonIgnore
    public boolean isError() {
        return "error".equals(messageType);
    }
    
    /**
     * Check if the response represents a warning
     * @return true if warning
     */
    @JsonIgnore
    public boolean isWarning() {
        return "warning".equals(messageType);
    }
    
    /**
     * Check if the response has query parameters
     * @return true if query parameters are present
     */
    @JsonIgnore
    public boolean hasQueryParams() {
        return queryParams != null;
    }
    
    /**
     * Check if the response has cost information
     * @return true if cost information is available
     */
    @JsonIgnore
    public boolean hasCostInfo() {
        return cost != null && cost.compareTo(BigDecimal.ZERO) > 0;
    }
    
    /**
     * Get display-friendly cost string
     * @return formatted cost string
     */
    @JsonIgnore
    public String getDisplayCost() {
        if (Boolean.TRUE.equals(fromCache)) {
            return "Cached";
        }
        if (cost == null || cost.compareTo(BigDecimal.ZERO) == 0) {
            return "Free";
        }
        return "$" + cost.toString();
    }
    
    /**
     * Get display-friendly token count
     * @return formatted token count string
     */
    @JsonIgnore
    public String getDisplayTokens() {
        Integer total = getTotalTokens();
        if (total == null) {
            return "N/A";
        }
        if (promptTokens != null && completionTokens != null) {
            return String.format("%d (%d+%d)", total, promptTokens, completionTokens);
        }
        return total.toString();
    }
    
    /**
     * Calculate cost per token if applicable
     * @return cost per token, or null if not calculable
     */
    @JsonIgnore
    public BigDecimal getCostPerToken() {
        Integer total = getTotalTokens();
        if (total == null || total == 0 || !hasCostInfo()) {
            return null;
        }
        return cost.divide(BigDecimal.valueOf(total), 6, BigDecimal.ROUND_HALF_UP);
    }
    
    /**
     * Set processing time from start time
     * @param startTime the start time of processing
     */
    public void setProcessingTime(LocalDateTime startTime) {
        if (startTime != null && processedAt != null) {
            // Calculate duration in milliseconds
            long durationMs = java.time.Duration.between(startTime, processedAt).toMillis();
            this.processingTimeMs = durationMs;
        }
    }
    
    /**
     * Get processing time as a display-friendly string
     * @return formatted processing time
     */
    @JsonIgnore
    public String getDisplayProcessingTime() {
        if (processingTimeMs == null) {
            return "N/A";
        }
        if (processingTimeMs < 1000) {
            return processingTimeMs + "ms";
        }
        return String.format("%.1fs", processingTimeMs / 1000.0);
    }
    
    /**
     * Check if processing was fast (under 2 seconds)
     * @return true if processing was fast
     */
    @JsonIgnore
    public boolean isFastProcessing() {
        return processingTimeMs != null && processingTimeMs < 2000;
    }
    
    /**
     * Check if processing was slow (over 10 seconds)
     * @return true if processing was slow
     */
    @JsonIgnore
    public boolean isSlowProcessing() {
        return processingTimeMs != null && processingTimeMs > 10000;
    }
    
    /**
     * Add or update a message to the response
     * @param newMessage the message to add
     * @param type the message type
     */
    public void addMessage(String newMessage, String type) {
        if (this.message == null || this.message.isEmpty()) {
            this.message = newMessage;
        } else {
            this.message = this.message + " " + newMessage;
        }
        this.messageType = type;
    }
    
    /**
     * Create a sanitized copy for logging (removes sensitive query params)
     * @return sanitized copy
     */
    @JsonIgnore
    public NlsResponse createSanitizedCopy() {
        NlsResponse sanitized = new NlsResponse();
        sanitized.queryId = this.queryId;
        sanitized.queryParams = this.queryParams != null ? "[QUERY_PARAMS]" : null;
        sanitized.message = this.message;
        sanitized.messageType = this.messageType;
        sanitized.promptTokens = this.promptTokens;
        sanitized.completionTokens = this.completionTokens;
        sanitized.cost = this.cost;
        sanitized.fromCache = this.fromCache;
        sanitized.processedAt = this.processedAt;
        sanitized.aiModel = this.aiModel;
        sanitized.processingTimeMs = this.processingTimeMs;
        return sanitized;
    }
    
    @Override
    public String toString() {
        return "NlsResponse{" +
                "queryId='" + queryId + '\'' +
                ", messageType='" + messageType + '\'' +
                ", hasQueryParams=" + hasQueryParams() +
                ", fromCache=" + fromCache +
                ", totalTokens=" + getTotalTokens() +
                ", cost=" + getDisplayCost() +
                ", processingTime=" + getDisplayProcessingTime() +
                ", aiModel='" + aiModel + '\'' +
                '}';
    }
}
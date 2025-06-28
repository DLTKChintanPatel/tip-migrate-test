package com.tip.dto.nls;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Response DTO for Natural Language Search operations.
 * Contains the processed query parameters and metadata.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class NlsResponse {
    
    /**
     * Unique identifier for this query
     */
    private String queryId;
    
    /**
     * Module-specific query object (e.g., QueryRequestDTO for NC)
     */
    private Object queryParams;
    
    /**
     * Optional message for the user
     */
    private String message;
    
    /**
     * Message type: "info", "warning", "error"
     */
    private String messageType;
    
    /**
     * Number of prompt tokens used in AI request
     */
    private Integer promptTokens;
    
    /**
     * Number of completion tokens used in AI response
     */
    private Integer completionTokens;
    
    /**
     * Cost of the AI request in USD
     */
    private Double cost;
    
    /**
     * Whether this result was retrieved from cache
     */
    private Boolean fromCache;
    
    /**
     * Creates a successful response
     */
    public static NlsResponse success(String queryId, Object queryParams) {
        return new NlsResponse(queryId, queryParams, null, "info", null, null, null, false);
    }
    
    /**
     * Creates a successful response from cache
     */
    public static NlsResponse cached(String queryId, Object queryParams) {
        return new NlsResponse(queryId, queryParams, "Result from cache", "info", null, null, null, true);
    }
    
    /**
     * Creates a successful response with AI metadata
     */
    public static NlsResponse success(String queryId, Object queryParams, Integer promptTokens, 
                                    Integer completionTokens, Double cost) {
        return new NlsResponse(queryId, queryParams, null, "info", promptTokens, completionTokens, cost, false);
    }
    
    /**
     * Creates an error response
     */
    public static NlsResponse error(String message) {
        return new NlsResponse(null, null, message, "error", null, null, null, false);
    }
    
    /**
     * Creates a warning response
     */
    public static NlsResponse warning(String queryId, Object queryParams, String message) {
        return new NlsResponse(queryId, queryParams, message, "warning", null, null, null, false);
    }
}
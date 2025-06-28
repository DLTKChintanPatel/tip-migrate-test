package com.tip.dto.nls;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * Individual history item for Natural Language Search.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class NlsHistoryItem {
    
    /**
     * Unique identifier for the query
     */
    private String queryId;
    
    /**
     * The original natural language question
     */
    private String question;
    
    /**
     * When the query was executed
     */
    private LocalDateTime timestamp;
    
    /**
     * Optional module type for filtering
     */
    private String moduleType;
    
    /**
     * Optional cost information
     */
    private Double cost;
    
    /**
     * Simple constructor for basic history items
     */
    public NlsHistoryItem(String queryId, String question, LocalDateTime timestamp) {
        this.queryId = queryId;
        this.question = question;
        this.timestamp = timestamp;
    }
}
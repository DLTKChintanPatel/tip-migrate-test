package com.tip.dto.nls;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * DTO for individual Natural Language Search history item
 * Represents a single query in user's history
 * 
 * @author Agent 3 - Core Backend Services Agent
 * @version 1.0
 * @since 2025-06-28
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
public class NlsHistoryItem {

    /**
     * Unique query identifier
     */
    private String queryId;

    /**
     * Original natural language question
     */
    private String question;

    /**
     * Module type for the query
     */
    private String moduleType;

    /**
     * Timestamp when query was made
     */
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
    private LocalDateTime timestamp;

    /**
     * Whether this query has cached parameters
     */
    private Boolean cached;

    /**
     * Cost of the AI request in USD
     */
    private BigDecimal cost;

    /**
     * AI model used for processing
     */
    private String aiModel;

    /**
     * Total tokens used (prompt + completion)
     */
    private Integer totalTokens;

    /**
     * Business unit context
     */
    private String businessUnit;

    /**
     * Constructor for basic history item
     * 
     * @param queryId unique identifier
     * @param question natural language question
     * @param timestamp when query was made
     */
    public NlsHistoryItem(String queryId, String question, LocalDateTime timestamp) {
        this.queryId = queryId;
        this.question = question;
        this.timestamp = timestamp;
        this.cached = false;
    }

    /**
     * Constructor for history item with module type
     * 
     * @param queryId unique identifier
     * @param question natural language question
     * @param moduleType module type
     * @param timestamp when query was made
     */
    public NlsHistoryItem(String queryId, String question, String moduleType, LocalDateTime timestamp) {
        this.queryId = queryId;
        this.question = question;
        this.moduleType = moduleType;
        this.timestamp = timestamp;
        this.cached = false;
    }

    /**
     * Constructor for complete history item
     * 
     * @param queryId unique identifier
     * @param question natural language question
     * @param moduleType module type
     * @param timestamp when query was made
     * @param cached whether query has cached parameters
     * @param cost AI request cost
     * @param aiModel AI model used
     * @param totalTokens total tokens used
     */
    public NlsHistoryItem(String queryId, String question, String moduleType, LocalDateTime timestamp,
                         Boolean cached, BigDecimal cost, String aiModel, Integer totalTokens) {
        this.queryId = queryId;
        this.question = question;
        this.moduleType = moduleType;
        this.timestamp = timestamp;
        this.cached = cached;
        this.cost = cost;
        this.aiModel = aiModel;
        this.totalTokens = totalTokens;
    }

    /**
     * Check if this query result is cached
     * 
     * @return true if cached
     */
    public boolean isCached() {
        return Boolean.TRUE.equals(cached);
    }

    /**
     * Get truncated question for display
     * 
     * @param maxLength maximum length
     * @return truncated question
     */
    public String getTruncatedQuestion(int maxLength) {
        if (question == null) return "";
        if (question.length() <= maxLength) return question;
        return question.substring(0, maxLength - 3) + "...";
    }

    /**
     * Get formatted cost string
     * 
     * @return formatted cost or "N/A"
     */
    public String getFormattedCost() {
        if (cost == null) {
            return "N/A";
        }
        return String.format("$%.4f", cost);
    }

    /**
     * Get module type description
     * 
     * @return human-readable module type
     */
    public String getModuleTypeDescription() {
        if (moduleType == null) return "Unknown";
        
        switch (moduleType.toUpperCase()) {
            case "NC": return "Nonconformance";
            case "IP": return "Inspection Process";
            case "DM": return "Document Management";
            case "CA": return "Corrective Action";
            case "AM": return "Asset Management";
            case "CM": return "Configuration Management";
            case "RM": return "Risk Management";
            case "SM": return "Supplier Management";
            case "GT": return "Gage Tracking";
            case "TM": return "Training Management";
            case "RI": return "Receiving Inspection";
            case "WI": return "Work Instructions";
            case "SPC": return "Statistical Process Control";
            case "SFE": return "Shop Floor Execution";
            case "TC": return "Test Certificates";
            case "CH": return "Change Control";
            case "FAI": return "First Article Inspection";
            default: return moduleType;
        }
    }

    /**
     * Get relative time description
     * 
     * @return relative time string (e.g., "2 hours ago")
     */
    public String getRelativeTime() {
        if (timestamp == null) return "Unknown";
        
        LocalDateTime now = LocalDateTime.now();
        long minutes = java.time.Duration.between(timestamp, now).toMinutes();
        
        if (minutes < 1) {
            return "Just now";
        } else if (minutes < 60) {
            return minutes + " minute" + (minutes == 1 ? "" : "s") + " ago";
        } else if (minutes < 1440) { // 24 hours
            long hours = minutes / 60;
            return hours + " hour" + (hours == 1 ? "" : "s") + " ago";
        } else {
            long days = minutes / 1440;
            return days + " day" + (days == 1 ? "" : "s") + " ago";
        }
    }

    /**
     * Check if this item has cost metrics
     * 
     * @return true if cost information is available
     */
    public boolean hasCostMetrics() {
        return cost != null && totalTokens != null;
    }

    /**
     * Get cost per token if available
     * 
     * @return cost per token or null
     */
    public BigDecimal getCostPerToken() {
        if (cost == null || totalTokens == null || totalTokens == 0) {
            return null;
        }
        return cost.divide(BigDecimal.valueOf(totalTokens), 8, BigDecimal.ROUND_HALF_UP);
    }

    @Override
    public String toString() {
        return String.format("NlsHistoryItem{queryId='%s', moduleType='%s', cached=%s, timestamp=%s}", 
                           queryId, moduleType, cached, timestamp);
    }
}
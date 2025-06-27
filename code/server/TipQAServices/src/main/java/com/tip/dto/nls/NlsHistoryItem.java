package com.tip.dto.nls;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

/**
 * DTO for individual Natural Language Search history items
 * 
 * Represents a single query from the user's history with display-friendly
 * formatting and metadata about the query execution.
 * 
 * @author Backend Core Services Agent
 * @version 1.0
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class NlsHistoryItem {
    
    private String queryId;
    private String question;
    private LocalDateTime timestamp;
    private Boolean fromCache;
    private BigDecimal cost;
    private Integer totalTokens;
    private String aiModel;
    private Boolean hasResults;
    private String moduleType;
    
    /**
     * Constructor with basic information
     * @param queryId the unique query identifier
     * @param question the natural language question
     * @param timestamp when the query was executed
     */
    public NlsHistoryItem(String queryId, String question, LocalDateTime timestamp) {
        this.queryId = queryId;
        this.question = question;
        this.timestamp = timestamp;
    }
    
    /**
     * Constructor with cache and cost information
     * @param queryId the unique query identifier
     * @param question the natural language question
     * @param timestamp when the query was executed
     * @param fromCache whether the result was cached
     * @param cost the cost of the AI call
     */
    public NlsHistoryItem(String queryId, String question, LocalDateTime timestamp, 
                         Boolean fromCache, BigDecimal cost) {
        this.queryId = queryId;
        this.question = question;
        this.timestamp = timestamp;
        this.fromCache = fromCache;
        this.cost = cost;
    }
    
    /**
     * Get formatted timestamp for display
     * @return formatted timestamp
     */
    public String getFormattedTimestamp() {
        if (timestamp == null) {
            return "Unknown";
        }
        return timestamp.format(DateTimeFormatter.ofPattern("MMM dd, yyyy 'at' h:mm a"));
    }
    
    /**
     * Get relative time string (e.g., "2 hours ago")
     * @return relative time string
     */
    public String getRelativeTime() {
        if (timestamp == null) {
            return "Unknown";
        }
        
        LocalDateTime now = LocalDateTime.now();
        long minutes = java.time.Duration.between(timestamp, now).toMinutes();
        
        if (minutes < 1) {
            return "Just now";
        } else if (minutes < 60) {
            return minutes + " minute" + (minutes == 1 ? "" : "s") + " ago";
        } else if (minutes < 1440) { // Less than 24 hours
            long hours = minutes / 60;
            return hours + " hour" + (hours == 1 ? "" : "s") + " ago";
        } else if (minutes < 10080) { // Less than 7 days
            long days = minutes / 1440;
            return days + " day" + (days == 1 ? "" : "s") + " ago";
        } else {
            return getFormattedTimestamp();
        }
    }
    
    /**
     * Get truncated question for display
     * @param maxLength maximum length
     * @return truncated question
     */
    public String getTruncatedQuestion(int maxLength) {
        if (question == null) {
            return null;
        }
        if (question.length() <= maxLength) {
            return question;
        }
        return question.substring(0, maxLength - 3) + "...";
    }
    
    /**
     * Get display-friendly cost string
     * @return formatted cost
     */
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
     * Check if this was a free query (cached or no cost)
     * @return true if free
     */
    public boolean isFreeQuery() {
        return Boolean.TRUE.equals(fromCache) || cost == null || cost.compareTo(BigDecimal.ZERO) == 0;
    }
    
    /**
     * Check if this query had results
     * @return true if had results
     */
    public boolean hadResults() {
        return Boolean.TRUE.equals(hasResults);
    }
    
    /**
     * Get display model name
     * @return simplified model name
     */
    public String getDisplayModelName() {
        if (aiModel == null) {
            return "N/A";
        }
        
        String lower = aiModel.toLowerCase();
        if (lower.contains("gpt-4")) {
            return "GPT-4";
        } else if (lower.contains("gpt-3.5")) {
            return "GPT-3.5";
        }
        return aiModel;
    }
    
    /**
     * Get display tokens string
     * @return formatted token count
     */
    public String getDisplayTokens() {
        if (totalTokens == null) {
            return "N/A";
        }
        return totalTokens.toString();
    }
    
    /**
     * Check if the query is recent (within last hour)
     * @return true if recent
     */
    public boolean isRecent() {
        if (timestamp == null) {
            return false;
        }
        LocalDateTime oneHourAgo = LocalDateTime.now().minusHours(1);
        return timestamp.isAfter(oneHourAgo);
    }
    
    /**
     * Check if the query is from today
     * @return true if from today
     */
    public boolean isFromToday() {
        if (timestamp == null) {
            return false;
        }
        return timestamp.toLocalDate().isEqual(LocalDateTime.now().toLocalDate());
    }
    
    /**
     * Get the question length
     * @return question length
     */
    public int getQuestionLength() {
        return question != null ? question.length() : 0;
    }
    
    /**
     * Check if this is a long question (over 100 characters)
     * @return true if long
     */
    public boolean isLongQuestion() {
        return getQuestionLength() > 100;
    }
    
    /**
     * Get module type in uppercase
     * @return uppercase module type
     */
    public String getModuleTypeUpperCase() {
        return moduleType != null ? moduleType.toUpperCase() : null;
    }
    
    /**
     * Create a summary line for this history item
     * @return formatted summary
     */
    public String getSummaryLine() {
        StringBuilder summary = new StringBuilder();
        summary.append(getTruncatedQuestion(50));
        summary.append(" (").append(getRelativeTime()).append(")");
        
        if (!isFreeQuery()) {
            summary.append(" - ").append(getDisplayCost());
        }
        
        return summary.toString();
    }
    
    /**
     * Create a detailed description for this history item
     * @return detailed description
     */
    public String getDetailedDescription() {
        StringBuilder desc = new StringBuilder();
        desc.append("Query: ").append(question).append("\n");
        desc.append("Executed: ").append(getFormattedTimestamp()).append("\n");
        desc.append("Module: ").append(getModuleTypeUpperCase()).append("\n");
        desc.append("Cost: ").append(getDisplayCost()).append("\n");
        
        if (aiModel != null) {
            desc.append("Model: ").append(getDisplayModelName()).append("\n");
        }
        
        if (totalTokens != null) {
            desc.append("Tokens: ").append(getDisplayTokens()).append("\n");
        }
        
        desc.append("Results: ").append(hadResults() ? "Yes" : "No");
        
        return desc.toString();
    }
    
    @Override
    public String toString() {
        return "NlsHistoryItem{" +
                "queryId='" + queryId + '\'' +
                ", questionLength=" + getQuestionLength() +
                ", relativeTime='" + getRelativeTime() + '\'' +
                ", cost=" + getDisplayCost() +
                ", model='" + getDisplayModelName() + '\'' +
                ", hasResults=" + hadResults() +
                ", moduleType='" + getModuleTypeUpperCase() + '\'' +
                '}';
    }
}
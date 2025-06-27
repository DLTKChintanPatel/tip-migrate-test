package com.tip.dto.nls;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * DTO for AI Service responses from Azure OpenAI
 * 
 * Contains the AI-generated content along with usage metrics,
 * cost calculation, and model information.
 * 
 * @author Backend Core Services Agent
 * @version 1.0
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class AiResponse {
    
    private String content;
    private String modelName;
    private Integer promptTokens;
    private Integer completionTokens;
    private BigDecimal cost;
    private LocalDateTime responseTime;
    private Long responseTimeMs;
    private String finishReason;
    private String requestId;
    
    /**
     * Calculate and set the cost based on token usage
     * Uses current Azure OpenAI pricing (should be configurable in production)
     * 
     * @return calculated cost
     */
    public BigDecimal calculateCost() {
        if (promptTokens == null || completionTokens == null) {
            return BigDecimal.ZERO;
        }
        
        // Azure OpenAI pricing (these should be configurable settings)
        // GPT-4: $0.03 per 1K prompt tokens, $0.06 per 1K completion tokens
        // GPT-3.5: $0.0015 per 1K prompt tokens, $0.002 per 1K completion tokens
        double promptRate;
        double completionRate;
        
        if (modelName != null && modelName.toLowerCase().contains("gpt-4")) {
            promptRate = 0.03 / 1000;      // $0.03 per 1K prompt tokens
            completionRate = 0.06 / 1000;  // $0.06 per 1K completion tokens
        } else {
            // Default to GPT-3.5 pricing
            promptRate = 0.0015 / 1000;    // $0.0015 per 1K prompt tokens
            completionRate = 0.002 / 1000; // $0.002 per 1K completion tokens
        }
        
        double promptCost = promptTokens * promptRate;
        double completionCost = completionTokens * completionRate;
        
        BigDecimal totalCost = BigDecimal.valueOf(promptCost + completionCost)
                .setScale(4, BigDecimal.ROUND_HALF_UP);
        
        this.cost = totalCost;
        return totalCost;
    }
    
    /**
     * Calculate and set the cost with configurable rates
     * 
     * @param promptRate cost per prompt token
     * @param completionRate cost per completion token
     * @return calculated cost
     */
    public BigDecimal calculateCostWithRates(double promptRate, double completionRate) {
        if (promptTokens == null || completionTokens == null) {
            return BigDecimal.ZERO;
        }
        
        double promptCost = promptTokens * promptRate;
        double completionCost = completionTokens * completionRate;
        
        BigDecimal totalCost = BigDecimal.valueOf(promptCost + completionCost)
                .setScale(4, BigDecimal.ROUND_HALF_UP);
        
        this.cost = totalCost;
        return totalCost;
    }
    
    /**
     * Get total tokens used (prompt + completion)
     * 
     * @return total tokens
     */
    public Integer getTotalTokens() {
        if (promptTokens == null || completionTokens == null) {
            return null;
        }
        return promptTokens + completionTokens;
    }
    
    /**
     * Check if the response is valid (has content)
     * 
     * @return true if response has content
     */
    public boolean isValid() {
        return content != null && !content.trim().isEmpty();
    }
    
    /**
     * Check if the response was completed successfully
     * 
     * @return true if finish reason indicates completion
     */
    public boolean isCompleted() {
        return "stop".equals(finishReason) || finishReason == null;
    }
    
    /**
     * Check if the response was truncated due to length limits
     * 
     * @return true if response was truncated
     */
    public boolean isTruncated() {
        return "length".equals(finishReason);
    }
    
    /**
     * Check if the response was filtered for content policy
     * 
     * @return true if content was filtered
     */
    public boolean isFiltered() {
        return "content_filter".equals(finishReason);
    }
    
    /**
     * Get the content length
     * 
     * @return length of content
     */
    public int getContentLength() {
        return content != null ? content.length() : 0;
    }
    
    /**
     * Get display-friendly cost string
     * 
     * @return formatted cost
     */
    public String getDisplayCost() {
        if (cost == null || cost.compareTo(BigDecimal.ZERO) == 0) {
            return "Free";
        }
        return "$" + cost.toString();
    }
    
    /**
     * Get display-friendly token information
     * 
     * @return formatted token info
     */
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
     * Get cost per token
     * 
     * @return cost per token
     */
    public BigDecimal getCostPerToken() {
        Integer total = getTotalTokens();
        if (total == null || total == 0 || cost == null || cost.compareTo(BigDecimal.ZERO) == 0) {
            return BigDecimal.ZERO;
        }
        return cost.divide(BigDecimal.valueOf(total), 6, BigDecimal.ROUND_HALF_UP);
    }
    
    /**
     * Set response time from start time
     * 
     * @param startTime when the request started
     */
    public void setResponseTime(LocalDateTime startTime) {
        this.responseTime = LocalDateTime.now();
        if (startTime != null) {
            this.responseTimeMs = java.time.Duration.between(startTime, this.responseTime).toMillis();
        }
    }
    
    /**
     * Get display-friendly response time
     * 
     * @return formatted response time
     */
    public String getDisplayResponseTime() {
        if (responseTimeMs == null) {
            return "N/A";
        }
        if (responseTimeMs < 1000) {
            return responseTimeMs + "ms";
        }
        return String.format("%.1fs", responseTimeMs / 1000.0);
    }
    
    /**
     * Check if response time was fast (under 3 seconds)
     * 
     * @return true if fast
     */
    public boolean isFastResponse() {
        return responseTimeMs != null && responseTimeMs < 3000;
    }
    
    /**
     * Check if response time was slow (over 10 seconds)
     * 
     * @return true if slow
     */
    public boolean isSlowResponse() {
        return responseTimeMs != null && responseTimeMs > 10000;
    }
    
    /**
     * Get estimated tokens per second
     * 
     * @return tokens per second
     */
    public Double getTokensPerSecond() {
        if (responseTimeMs == null || responseTimeMs == 0) {
            return null;
        }
        Integer total = getTotalTokens();
        if (total == null || total == 0) {
            return null;
        }
        return (double) total / (responseTimeMs / 1000.0);
    }
    
    /**
     * Check if the model is a GPT-4 variant
     * 
     * @return true if GPT-4
     */
    public boolean isGpt4Model() {
        return modelName != null && modelName.toLowerCase().contains("gpt-4");
    }
    
    /**
     * Check if the model is a GPT-3.5 variant
     * 
     * @return true if GPT-3.5
     */
    public boolean isGpt35Model() {
        return modelName != null && modelName.toLowerCase().contains("gpt-3.5");
    }
    
    /**
     * Get model version for display
     * 
     * @return simplified model name
     */
    public String getDisplayModelName() {
        if (modelName == null) {
            return "Unknown";
        }
        
        String lower = modelName.toLowerCase();
        if (lower.contains("gpt-4")) {
            return "GPT-4";
        } else if (lower.contains("gpt-3.5")) {
            return "GPT-3.5";
        }
        return modelName;
    }
    
    /**
     * Truncate content for display purposes
     * 
     * @param maxLength maximum length
     * @return truncated content
     */
    public String getTruncatedContent(int maxLength) {
        if (content == null) {
            return null;
        }
        if (content.length() <= maxLength) {
            return content;
        }
        return content.substring(0, maxLength - 3) + "...";
    }
    
    /**
     * Create a sanitized copy for logging
     * 
     * @return sanitized copy with truncated content
     */
    public AiResponse createSanitizedCopy() {
        AiResponse sanitized = new AiResponse();
        sanitized.content = getTruncatedContent(200);
        sanitized.modelName = this.modelName;
        sanitized.promptTokens = this.promptTokens;
        sanitized.completionTokens = this.completionTokens;
        sanitized.cost = this.cost;
        sanitized.responseTime = this.responseTime;
        sanitized.responseTimeMs = this.responseTimeMs;
        sanitized.finishReason = this.finishReason;
        sanitized.requestId = this.requestId;
        return sanitized;
    }
    
    @Override
    public String toString() {
        return "AiResponse{" +
                "modelName='" + getDisplayModelName() + '\'' +
                ", tokens=" + getDisplayTokens() +
                ", cost=" + getDisplayCost() +
                ", responseTime=" + getDisplayResponseTime() +
                ", finishReason='" + finishReason + '\'' +
                ", contentLength=" + getContentLength() +
                ", isValid=" + isValid() +
                '}';
    }
}
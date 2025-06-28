package com.tip.dto.nls;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.math.RoundingMode;

/**
 * DTO for AI service response
 * Contains AI response content and usage metrics
 * 
 * @author Agent 3 - Core Backend Services Agent
 * @version 1.0
 * @since 2025-06-28
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
public class AiResponse {

    /**
     * AI response content (typically JSON)
     */
    private String content;

    /**
     * AI model name used for processing
     */
    private String modelName;

    /**
     * Number of prompt tokens used
     */
    private Integer promptTokens;

    /**
     * Number of completion tokens generated
     */
    private Integer completionTokens;

    /**
     * Calculated cost in USD
     */
    private BigDecimal cost;

    /**
     * Request duration in milliseconds
     */
    private Long durationMs;

    /**
     * Whether the request was successful
     */
    private Boolean success = true;

    /**
     * Error message if request failed
     */
    private String errorMessage;

    /**
     * Constructor for successful response
     * 
     * @param content AI response content
     * @param modelName AI model used
     * @param promptTokens prompt tokens count
     * @param completionTokens completion tokens count
     */
    public AiResponse(String content, String modelName, Integer promptTokens, Integer completionTokens) {
        this.content = content;
        this.modelName = modelName;
        this.promptTokens = promptTokens;
        this.completionTokens = completionTokens;
        this.success = true;
        this.cost = calculateCost();
    }

    /**
     * Constructor for error response
     * 
     * @param errorMessage error description
     */
    public AiResponse(String errorMessage) {
        this.success = false;
        this.errorMessage = errorMessage;
    }

    /**
     * Static factory method for successful response
     * 
     * @param content AI response content
     * @param modelName AI model used
     * @param promptTokens prompt tokens count
     * @param completionTokens completion tokens count
     * @return successful AI response
     */
    public static AiResponse success(String content, String modelName, Integer promptTokens, Integer completionTokens) {
        return new AiResponse(content, modelName, promptTokens, completionTokens);
    }

    /**
     * Static factory method for error response
     * 
     * @param errorMessage error description
     * @return error AI response
     */
    public static AiResponse error(String errorMessage) {
        return new AiResponse(errorMessage);
    }

    /**
     * Calculate cost based on Azure OpenAI pricing
     * Current rates (subject to change):
     * - GPT-4: $0.03/1K prompt tokens, $0.06/1K completion tokens
     * - GPT-3.5-turbo: $0.0015/1K prompt tokens, $0.002/1K completion tokens
     * 
     * @return calculated cost in USD
     */
    public BigDecimal calculateCost() {
        if (promptTokens == null || completionTokens == null) {
            return BigDecimal.ZERO;
        }

        // Default to GPT-3.5-turbo pricing if model not specified
        BigDecimal promptRate;
        BigDecimal completionRate;

        if (modelName != null && modelName.toLowerCase().contains("gpt-4")) {
            // GPT-4 pricing
            promptRate = new BigDecimal("0.00003"); // $0.03 per 1K tokens
            completionRate = new BigDecimal("0.00006"); // $0.06 per 1K tokens
        } else {
            // GPT-3.5-turbo pricing (default)
            promptRate = new BigDecimal("0.0000015"); // $0.0015 per 1K tokens
            completionRate = new BigDecimal("0.000002"); // $0.002 per 1K tokens
        }

        BigDecimal promptCost = BigDecimal.valueOf(promptTokens).multiply(promptRate);
        BigDecimal completionCost = BigDecimal.valueOf(completionTokens).multiply(completionRate);

        BigDecimal totalCost = promptCost.add(completionCost);
        return totalCost.setScale(6, RoundingMode.HALF_UP);
    }

    /**
     * Get total tokens used (prompt + completion)
     * 
     * @return total token count
     */
    public int getTotalTokens() {
        int prompt = promptTokens != null ? promptTokens : 0;
        int completion = completionTokens != null ? completionTokens : 0;
        return prompt + completion;
    }

    /**
     * Check if the response is successful
     * 
     * @return true if successful
     */
    public boolean isSuccess() {
        return Boolean.TRUE.equals(success);
    }

    /**
     * Check if cost metrics are available
     * 
     * @return true if token counts are available
     */
    public boolean hasMetrics() {
        return promptTokens != null && completionTokens != null;
    }

    /**
     * Get formatted cost string
     * 
     * @return formatted cost string
     */
    public String getFormattedCost() {
        if (cost == null) {
            return "N/A";
        }
        return String.format("$%.6f", cost);
    }

    /**
     * Get cost per token
     * 
     * @return cost per token or null if not calculable
     */
    public BigDecimal getCostPerToken() {
        if (cost == null || getTotalTokens() == 0) {
            return null;
        }
        return cost.divide(BigDecimal.valueOf(getTotalTokens()), 8, RoundingMode.HALF_UP);
    }

    /**
     * Get formatted duration string
     * 
     * @return formatted duration or "N/A"
     */
    public String getFormattedDuration() {
        if (durationMs == null) {
            return "N/A";
        }
        if (durationMs < 1000) {
            return durationMs + "ms";
        } else {
            return String.format("%.2fs", durationMs / 1000.0);
        }
    }

    /**
     * Get content length
     * 
     * @return content length or 0 if content is null
     */
    public int getContentLength() {
        return content != null ? content.length() : 0;
    }

    /**
     * Check if response has content
     * 
     * @return true if content is not null and not empty
     */
    public boolean hasContent() {
        return content != null && !content.trim().isEmpty();
    }

    /**
     * Get truncated content for display
     * 
     * @param maxLength maximum length
     * @return truncated content
     */
    public String getTruncatedContent(int maxLength) {
        if (content == null) return "";
        if (content.length() <= maxLength) return content;
        return content.substring(0, maxLength - 3) + "...";
    }

    @Override
    public String toString() {
        return String.format("AiResponse{modelName='%s', success=%s, totalTokens=%d, cost=%s}", 
                           modelName, success, getTotalTokens(), getFormattedCost());
    }
}
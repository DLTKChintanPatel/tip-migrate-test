package com.tip.dto.nls;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Response DTO for AI service operations.
 * Contains the AI-generated content and usage metrics.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class AiResponse {
    
    /**
     * The content returned by the AI service
     */
    private String content;
    
    /**
     * The AI model that generated the response
     */
    private String modelName;
    
    /**
     * Number of tokens used in the prompt
     */
    private Integer promptTokens;
    
    /**
     * Number of tokens used in the completion
     */
    private Integer completionTokens;
    
    /**
     * Calculated cost of the AI request in USD
     */
    private Double cost;
    
    /**
     * Calculates the cost based on Azure OpenAI pricing
     * @return the calculated cost in USD
     */
    public Double calculateCost() {
        // Azure OpenAI pricing - these rates should be configurable
        double promptRate = 0.0015 / 1000;      // $0.0015 per 1K prompt tokens
        double completionRate = 0.002 / 1000;   // $0.002 per 1K completion tokens
        
        double promptCost = (promptTokens != null ? promptTokens : 0) * promptRate;
        double completionCost = (completionTokens != null ? completionTokens : 0) * completionRate;
        
        return promptCost + completionCost;
    }
    
    /**
     * Gets the total number of tokens used
     */
    public Integer getTotalTokens() {
        return (promptTokens != null ? promptTokens : 0) + 
               (completionTokens != null ? completionTokens : 0);
    }
    
    /**
     * Checks if the response has valid content
     */
    public boolean hasContent() {
        return content != null && !content.trim().isEmpty();
    }
}
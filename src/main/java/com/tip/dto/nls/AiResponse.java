package com.tip.dto.nls;

import java.time.LocalDateTime;

/**
 * DTO representing the response from Azure OpenAI service
 */
public class AiResponse {
    
    private String content;
    private String modelName;
    private Integer promptTokens;
    private Integer completionTokens;
    private Integer totalTokens;
    private Double cost;
    private LocalDateTime timestamp;
    private String requestId;
    private Long processingTimeMs;
    
    // Constructors
    public AiResponse() {
        this.timestamp = LocalDateTime.now();
    }
    
    public AiResponse(String content, String modelName, Integer promptTokens, Integer completionTokens) {
        this();
        this.content = content;
        this.modelName = modelName;
        this.promptTokens = promptTokens;
        this.completionTokens = completionTokens;
        this.totalTokens = (promptTokens != null && completionTokens != null) ? 
            promptTokens + completionTokens : null;
        this.cost = calculateCost();
    }
    
    // Getters and Setters
    public String getContent() {
        return content;
    }
    
    public void setContent(String content) {
        this.content = content;
    }
    
    public String getModelName() {
        return modelName;
    }
    
    public void setModelName(String modelName) {
        this.modelName = modelName;
    }
    
    public Integer getPromptTokens() {
        return promptTokens;
    }
    
    public void setPromptTokens(Integer promptTokens) {
        this.promptTokens = promptTokens;
        updateTotalTokens();
    }
    
    public Integer getCompletionTokens() {
        return completionTokens;
    }
    
    public void setCompletionTokens(Integer completionTokens) {
        this.completionTokens = completionTokens;
        updateTotalTokens();
    }
    
    public Integer getTotalTokens() {
        return totalTokens;
    }
    
    public void setTotalTokens(Integer totalTokens) {
        this.totalTokens = totalTokens;
    }
    
    public Double getCost() {
        return cost;
    }
    
    public void setCost(Double cost) {
        this.cost = cost;
    }
    
    public LocalDateTime getTimestamp() {
        return timestamp;
    }
    
    public void setTimestamp(LocalDateTime timestamp) {
        this.timestamp = timestamp;
    }
    
    public String getRequestId() {
        return requestId;
    }
    
    public void setRequestId(String requestId) {
        this.requestId = requestId;
    }
    
    public Long getProcessingTimeMs() {
        return processingTimeMs;
    }
    
    public void setProcessingTimeMs(Long processingTimeMs) {
        this.processingTimeMs = processingTimeMs;
    }
    
    /**
     * Calculate cost based on token usage
     * Uses configurable rates, with defaults for GPT-3.5-turbo
     */
    public Double calculateCost() {
        return calculateCost(0.0015, 0.002); // Default rates per 1K tokens
    }
    
    /**
     * Calculate cost with custom rates
     * @param promptRate Cost per 1000 prompt tokens
     * @param completionRate Cost per 1000 completion tokens
     * @return Total cost in USD
     */
    public Double calculateCost(double promptRate, double completionRate) {
        if (promptTokens == null || completionTokens == null) {
            return null;
        }
        
        double promptCost = (promptTokens / 1000.0) * promptRate;
        double completionCost = (completionTokens / 1000.0) * completionRate;
        
        return promptCost + completionCost;
    }
    
    /**
     * Calculate cost using GPT-4 pricing
     */
    public Double calculateCostGpt4() {
        return calculateCost(0.03, 0.06); // GPT-4 rates per 1K tokens
    }
    
    /**
     * Calculate cost using GPT-3.5-turbo pricing
     */
    public Double calculateCostGpt35Turbo() {
        return calculateCost(0.0015, 0.002); // GPT-3.5-turbo rates per 1K tokens
    }
    
    /**
     * Get efficiency score (completion tokens per prompt token)
     */
    public Double getEfficiencyScore() {
        if (promptTokens == null || completionTokens == null || promptTokens == 0) {
            return null;
        }
        return (double) completionTokens / promptTokens;
    }
    
    /**
     * Check if the response is considered expensive (> $0.10)
     */
    public boolean isExpensive() {
        return cost != null && cost > 0.10;
    }
    
    /**
     * Check if the response used a lot of tokens (> 2000 total)
     */
    public boolean isTokenHeavy() {
        return totalTokens != null && totalTokens > 2000;
    }
    
    /**
     * Update total tokens when prompt or completion tokens change
     */
    private void updateTotalTokens() {
        if (promptTokens != null && completionTokens != null) {
            this.totalTokens = promptTokens + completionTokens;
            this.cost = calculateCost();
        }
    }
    
    @Override
    public String toString() {
        return String.format("AiResponse{model='%s', promptTokens=%d, completionTokens=%d, cost=$%.4f, processingTime=%dms}", 
            modelName, promptTokens, completionTokens, cost, processingTimeMs);
    }
}
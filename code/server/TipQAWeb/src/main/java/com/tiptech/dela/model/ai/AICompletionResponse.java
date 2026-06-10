package com.tiptech.dela.model.ai;

/**
 * Unified completion response model for all AI providers
 * Normalized from provider-specific formats
 *
 * @author Ramesh Kumar S
 * @version 2.0.0
 */
public class AICompletionResponse {

    private String content;           // Generated text
    private String providerName;      // Provider that generated this response
    private Integer promptTokens;     // Tokens used in prompt
    private Integer completionTokens; // Tokens used in completion
    private Integer totalTokens;      // Total tokens used
    private String model;             // Model name used
    private String finishReason;      // "stop", "length", "content_filter", etc.

    // Default constructor
    public AICompletionResponse() {}

    // Convenience constructor
    public AICompletionResponse(String content, String providerName) {
        this.content = content;
        this.providerName = providerName;
    }

    // Getters and Setters
    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
    }

    public String getProviderName() {
        return providerName;
    }

    public void setProviderName(String providerName) {
        this.providerName = providerName;
    }

    public Integer getPromptTokens() {
        return promptTokens;
    }

    public void setPromptTokens(Integer promptTokens) {
        this.promptTokens = promptTokens;
    }

    public Integer getCompletionTokens() {
        return completionTokens;
    }

    public void setCompletionTokens(Integer completionTokens) {
        this.completionTokens = completionTokens;
    }

    public Integer getTotalTokens() {
        return totalTokens;
    }

    public void setTotalTokens(Integer totalTokens) {
        this.totalTokens = totalTokens;
    }

    public String getModel() {
        return model;
    }

    public void setModel(String model) {
        this.model = model;
    }

    public String getFinishReason() {
        return finishReason;
    }

    public void setFinishReason(String finishReason) {
        this.finishReason = finishReason;
    }
}

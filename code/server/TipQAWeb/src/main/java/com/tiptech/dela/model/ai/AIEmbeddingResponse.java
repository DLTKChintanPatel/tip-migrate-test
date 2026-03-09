package com.tiptech.dela.model.ai;

import java.util.List;

/**
 * Unified embedding response model for all AI providers
 * Normalized from provider-specific formats
 *
 * @author Ramesh Kumar S
 * @version 2.0.0
 */
public class AIEmbeddingResponse {

    private List<Double> embedding;   // Embedding vector
    private String providerName;      // Provider that generated this embedding
    private Integer dimension;        // Embedding dimension (e.g., 3072)
    private Integer promptTokens;     // Tokens used in input text
    private String model;             // Model name used

    // Default constructor
    public AIEmbeddingResponse() {}

    // Convenience constructor
    public AIEmbeddingResponse(List<Double> embedding, String providerName, Integer dimension) {
        this.embedding = embedding;
        this.providerName = providerName;
        this.dimension = dimension;
    }

    // Getters and Setters
    public List<Double> getEmbedding() {
        return embedding;
    }

    public void setEmbedding(List<Double> embedding) {
        this.embedding = embedding;
    }

    public String getProviderName() {
        return providerName;
    }

    public void setProviderName(String providerName) {
        this.providerName = providerName;
    }

    public Integer getDimension() {
        return dimension;
    }

    public void setDimension(Integer dimension) {
        this.dimension = dimension;
    }

    public Integer getPromptTokens() {
        return promptTokens;
    }

    public void setPromptTokens(Integer promptTokens) {
        this.promptTokens = promptTokens;
    }

    public String getModel() {
        return model;
    }

    public void setModel(String model) {
        this.model = model;
    }
}

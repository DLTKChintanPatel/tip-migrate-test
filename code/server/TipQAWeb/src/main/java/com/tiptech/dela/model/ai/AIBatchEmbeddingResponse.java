package com.tiptech.dela.model.ai;

import java.util.List;

/**
 * Batch embedding response model containing multiple embeddings
 * Preserves order: response[i] corresponds to request.texts[i]
 *
 * @author Ramesh Kumar S
 * @version 2.1.0
 */
public class AIBatchEmbeddingResponse {

    private List<List<Double>> embeddings;  // List of embedding vectors
    private String providerName;             // Provider that generated embeddings
    private Integer dimension;               // Embedding dimension (e.g., 3072)
    private Integer totalPromptTokens;       // Total tokens used across all texts
    private String model;                    // Model name used
    private int count;                       // Number of embeddings returned

    // Default constructor
    public AIBatchEmbeddingResponse() {}

    // Convenience constructor
    public AIBatchEmbeddingResponse(List<List<Double>> embeddings, String providerName, Integer dimension) {
        this.embeddings = embeddings;
        this.providerName = providerName;
        this.dimension = dimension;
        this.count = embeddings != null ? embeddings.size() : 0;
    }

    // Getters and Setters
    public List<List<Double>> getEmbeddings() {
        return embeddings;
    }

    public void setEmbeddings(List<List<Double>> embeddings) {
        this.embeddings = embeddings;
        this.count = embeddings != null ? embeddings.size() : 0;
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

    public Integer getTotalPromptTokens() {
        return totalPromptTokens;
    }

    public void setTotalPromptTokens(Integer totalPromptTokens) {
        this.totalPromptTokens = totalPromptTokens;
    }

    public String getModel() {
        return model;
    }

    public void setModel(String model) {
        this.model = model;
    }

    public int getCount() {
        return count;
    }

    public void setCount(int count) {
        this.count = count;
    }
}

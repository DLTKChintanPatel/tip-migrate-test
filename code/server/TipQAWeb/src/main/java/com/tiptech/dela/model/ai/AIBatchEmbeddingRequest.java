package com.tiptech.dela.model.ai;

import java.util.List;

/**
 * Batch embedding request model for processing multiple texts at once
 * Most AI providers support batch embedding (typically 100-2048 texts per request)
 *
 * PERFORMANCE OPTIMIZATION: Reduces API call overhead by 10-50x
 * - Before: 50 chunks = 50 API calls
 * - After:  50 chunks = 1 API call (or 2-3 if batch size limit exceeded)
 *
 * @author Ramesh Kumar S
 * @version 2.1.0
 */
public class AIBatchEmbeddingRequest {

    private String userEmail;
    private List<String> texts;        // Multiple texts to embed in single API call
    private String featureTag;
    private int batchSize;              // Optional: chunk into smaller batches if needed

    // Default constructor
    public AIBatchEmbeddingRequest() {}

    // Convenience constructor
    public AIBatchEmbeddingRequest(String userEmail, List<String> texts, String featureTag) {
        this.userEmail = userEmail;
        this.texts = texts;
        this.featureTag = featureTag;
    }

    // Getters and Setters
    public String getUserEmail() {
        return userEmail;
    }

    public void setUserEmail(String userEmail) {
        this.userEmail = userEmail;
    }

    public List<String> getTexts() {
        return texts;
    }

    public void setTexts(List<String> texts) {
        this.texts = texts;
    }

    public String getFeatureTag() {
        return featureTag;
    }

    public void setFeatureTag(String featureTag) {
        this.featureTag = featureTag;
    }

    public int getBatchSize() {
        return batchSize;
    }

    public void setBatchSize(int batchSize) {
        this.batchSize = batchSize;
    }
}

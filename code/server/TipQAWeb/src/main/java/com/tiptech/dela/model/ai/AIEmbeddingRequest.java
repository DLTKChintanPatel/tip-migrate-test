package com.tiptech.dela.model.ai;

/**
 * Unified embedding request model for all AI providers
 * Maps to provider-specific formats internally
 *
 * @author Ramesh Kumar S
 * @version 2.0.0
 */
public class AIEmbeddingRequest {

    private String userEmail;
    private String text;
    private String featureTag;

    // Default constructor
    public AIEmbeddingRequest() {}

    // Convenience constructor
    public AIEmbeddingRequest(String userEmail, String text, String featureTag) {
        this.userEmail = userEmail;
        this.text = text;
        this.featureTag = featureTag;
    }

    // Getters and Setters
    public String getUserEmail() {
        return userEmail;
    }

    public void setUserEmail(String userEmail) {
        this.userEmail = userEmail;
    }

    public String getText() {
        return text;
    }

    public void setText(String text) {
        this.text = text;
    }

    public String getFeatureTag() {
        return featureTag;
    }

    public void setFeatureTag(String featureTag) {
        this.featureTag = featureTag;
    }
}

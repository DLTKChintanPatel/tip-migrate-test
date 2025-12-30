package com.tiptech.dela.model.ai;

import java.util.List;

/**
 * Unified completion request model for all AI providers
 * Maps to provider-specific formats internally
 *
 * @author Ramesh Kumar S
 * @version 2.0.0
 */
public class AICompletionRequest {

    private String userEmail;
    private List<Message> messages;
    private String sessionUuid;
    private Integer completionIndex;
    private String featureTag;
    private Double temperature;
    private Integer maxTokens;
    private Double topP;
    private Integer timeout;

    /**
     * Message in the conversation
     */
    public static class Message {
        private String role;      // "system", "user", "assistant"
        private String content;

        public Message() {}

        public Message(String role, String content) {
            this.role = role;
            this.content = content;
        }

        public String getRole() {
            return role;
        }

        public void setRole(String role) {
            this.role = role;
        }

        public String getContent() {
            return content;
        }

        public void setContent(String content) {
            this.content = content;
        }
    }

    // Default constructor
    public AICompletionRequest() {
        // FIXED TEMPERATURE POLICY: Temperature is hardcoded to 0.0 for all completion API calls
        // Rationale: Maximum accuracy, consistency across providers, reduced hallucinations
        // This value is NOT configurable and should remain at 0.0 for document parsing/QA
        this.temperature = 0.0;
        this.maxTokens = 4096;
        this.topP = 0.0;
        this.timeout = 120;
    }

    // Getters and Setters
    public String getUserEmail() {
        return userEmail;
    }

    public void setUserEmail(String userEmail) {
        this.userEmail = userEmail;
    }

    public List<Message> getMessages() {
        return messages;
    }

    public void setMessages(List<Message> messages) {
        this.messages = messages;
    }

    public String getSessionUuid() {
        return sessionUuid;
    }

    public void setSessionUuid(String sessionUuid) {
        this.sessionUuid = sessionUuid;
    }

    public Integer getCompletionIndex() {
        return completionIndex;
    }

    public void setCompletionIndex(Integer completionIndex) {
        this.completionIndex = completionIndex;
    }

    public String getFeatureTag() {
        return featureTag;
    }

    public void setFeatureTag(String featureTag) {
        this.featureTag = featureTag;
    }

    public Double getTemperature() {
        return temperature;
    }

    public void setTemperature(Double temperature) {
        // WARNING: Temperature should remain at 0.0 for all DELA operations
        // Changing this value is not recommended and not supported by configuration
        this.temperature = temperature;
    }

    public Integer getMaxTokens() {
        return maxTokens;
    }

    public void setMaxTokens(Integer maxTokens) {
        this.maxTokens = maxTokens;
    }

    public Double getTopP() {
        return topP;
    }

    public void setTopP(Double topP) {
        this.topP = topP;
    }

    public Integer getTimeout() {
        return timeout;
    }

    public void setTimeout(Integer timeout) {
        this.timeout = timeout;
    }
}

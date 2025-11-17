package com.tiptech.dela.model.dgpt;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;

/**
 * DGPT Completion Request Model
 *
 * Request structure for DGPT chat completion API
 *
 * @author Ramesh
 * @version 1.0.0
 */
public class DGPTCompletionRequest {

    @JsonProperty("gpt_completion_payload")
    private CompletionPayload gptCompletionPayload;

    @JsonProperty("preferred_model_names")
    private List<String> preferredModelNames;

    @JsonProperty("session_uuid")
    private String sessionUuid;

    @JsonProperty("completion_index")
    private Integer completionIndex;

    @JsonProperty("request_tags")
    private List<RequestTag> requestTags;

    // Getters and Setters

    public CompletionPayload getGptCompletionPayload() {
        return gptCompletionPayload;
    }

    public void setGptCompletionPayload(CompletionPayload gptCompletionPayload) {
        this.gptCompletionPayload = gptCompletionPayload;
    }

    public List<String> getPreferredModelNames() {
        return preferredModelNames;
    }

    public void setPreferredModelNames(List<String> preferredModelNames) {
        this.preferredModelNames = preferredModelNames;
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

    public List<RequestTag> getRequestTags() {
        return requestTags;
    }

    public void setRequestTags(List<RequestTag> requestTags) {
        this.requestTags = requestTags;
    }

    /**
     * Message in the conversation
     */
    public static class Message {
        private String role; // "system", "user", "assistant"
        private String content;

        public Message() {
        }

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

    /**
     * Completion payload containing the actual request parameters
     */
    public static class CompletionPayload {
        @JsonProperty("messages")
        private List<Message> messages;

        @JsonProperty("timeout")
        private Integer timeout;

        @JsonProperty("max_tokens")
        private Integer maxTokens;

        @JsonProperty("top_p")
        private Double topP;

        @JsonProperty("temperature")
        private Double temperature;

        public List<Message> getMessages() {
            return messages;
        }

        public void setMessages(List<Message> messages) {
            this.messages = messages;
        }

        public Integer getTimeout() {
            return timeout;
        }

        public void setTimeout(Integer timeout) {
            this.timeout = timeout;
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

        public Double getTemperature() {
            return temperature;
        }

        public void setTemperature(Double temperature) {
            this.temperature = temperature;
        }
    }

    /**
     * Request tag for analytics and tracking
     */
    public static class RequestTag {
        @JsonProperty("key")
        private String key;

        @JsonProperty("value")
        private String value;

        public RequestTag() {
        }

        public RequestTag(String key, String value) {
            this.key = key;
            this.value = value;
        }

        public String getKey() {
            return key;
        }

        public void setKey(String key) {
            this.key = key;
        }

        public String getValue() {
            return value;
        }

        public void setValue(String value) {
            this.value = value;
        }
    }
}

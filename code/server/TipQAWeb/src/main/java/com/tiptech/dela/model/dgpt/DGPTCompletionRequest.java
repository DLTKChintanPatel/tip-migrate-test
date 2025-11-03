package com.tiptech.dela.model.dgpt;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;
import java.util.Map;

/**
 * Request DTO for DGPT Completion API
 * Maps to the DGPT completion endpoint request structure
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

    public DGPTCompletionRequest() {
    }

    public DGPTCompletionRequest(CompletionPayload gptCompletionPayload,
                                  List<String> preferredModelNames,
                                  String sessionUuid,
                                  Integer completionIndex,
                                  List<RequestTag> requestTags) {
        this.gptCompletionPayload = gptCompletionPayload;
        this.preferredModelNames = preferredModelNames;
        this.sessionUuid = sessionUuid;
        this.completionIndex = completionIndex;
        this.requestTags = requestTags;
    }

    // Nested class for completion payload
    public static class CompletionPayload {
        private List<Message> messages;
        private Integer timeout;

        @JsonProperty("max_tokens")
        private Integer maxTokens;

        @JsonProperty("top_p")
        private Double topP;

        private Double temperature;

        @JsonProperty("response_format")
        private Map<String, Object> responseFormat;

        public CompletionPayload() {
        }

        public CompletionPayload(List<Message> messages, Integer timeout, Integer maxTokens,
                                 Double topP, Double temperature, Map<String, Object> responseFormat) {
            this.messages = messages;
            this.timeout = timeout;
            this.maxTokens = maxTokens;
            this.topP = topP;
            this.temperature = temperature;
            this.responseFormat = responseFormat;
        }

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

        public Map<String, Object> getResponseFormat() {
            return responseFormat;
        }

        public void setResponseFormat(Map<String, Object> responseFormat) {
            this.responseFormat = responseFormat;
        }
    }

    // Nested class for message
    public static class Message {
        private String role;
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

    // Nested class for request tags
    public static class RequestTag {
        private String key;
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

    // Getters and setters for main class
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
}

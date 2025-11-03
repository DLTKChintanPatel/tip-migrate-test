package com.tiptech.dela.model.dgpt;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;
import java.util.Map;

/**
 * Response DTO for DGPT Completion API
 * Maps to the DGPT completion endpoint response structure
 */
public class DGPTCompletionResponse {

    private Completion completion;

    public DGPTCompletionResponse() {
    }

    public DGPTCompletionResponse(Completion completion) {
        this.completion = completion;
    }

    // Nested class for completion
    public static class Completion {
        private String id;
        private List<Choice> choices;
        private Long created;
        private String model;
        private String object;

        @JsonProperty("service_tier")
        private String serviceTier;

        @JsonProperty("system_fingerprint")
        private String systemFingerprint;

        private Usage usage;

        @JsonProperty("prompt_filter_results")
        private List<Map<String, Object>> promptFilterResults;

        public Completion() {
        }

        public String getId() {
            return id;
        }

        public void setId(String id) {
            this.id = id;
        }

        public List<Choice> getChoices() {
            return choices;
        }

        public void setChoices(List<Choice> choices) {
            this.choices = choices;
        }

        public Long getCreated() {
            return created;
        }

        public void setCreated(Long created) {
            this.created = created;
        }

        public String getModel() {
            return model;
        }

        public void setModel(String model) {
            this.model = model;
        }

        public String getObject() {
            return object;
        }

        public void setObject(String object) {
            this.object = object;
        }

        public String getServiceTier() {
            return serviceTier;
        }

        public void setServiceTier(String serviceTier) {
            this.serviceTier = serviceTier;
        }

        public String getSystemFingerprint() {
            return systemFingerprint;
        }

        public void setSystemFingerprint(String systemFingerprint) {
            this.systemFingerprint = systemFingerprint;
        }

        public Usage getUsage() {
            return usage;
        }

        public void setUsage(Usage usage) {
            this.usage = usage;
        }

        public List<Map<String, Object>> getPromptFilterResults() {
            return promptFilterResults;
        }

        public void setPromptFilterResults(List<Map<String, Object>> promptFilterResults) {
            this.promptFilterResults = promptFilterResults;
        }
    }

    // Nested class for choice
    public static class Choice {
        @JsonProperty("finish_reason")
        private String finishReason;

        private Integer index;
        private Object logprobs;
        private Message message;

        @JsonProperty("content_filter_results")
        private Map<String, Object> contentFilterResults;

        public Choice() {
        }

        public String getFinishReason() {
            return finishReason;
        }

        public void setFinishReason(String finishReason) {
            this.finishReason = finishReason;
        }

        public Integer getIndex() {
            return index;
        }

        public void setIndex(Integer index) {
            this.index = index;
        }

        public Object getLogprobs() {
            return logprobs;
        }

        public void setLogprobs(Object logprobs) {
            this.logprobs = logprobs;
        }

        public Message getMessage() {
            return message;
        }

        public void setMessage(Message message) {
            this.message = message;
        }

        public Map<String, Object> getContentFilterResults() {
            return contentFilterResults;
        }

        public void setContentFilterResults(Map<String, Object> contentFilterResults) {
            this.contentFilterResults = contentFilterResults;
        }
    }

    // Nested class for message
    public static class Message {
        private String content;
        private String refusal;
        private String role;

        @JsonProperty("function_call")
        private Object functionCall;

        @JsonProperty("tool_calls")
        private Object toolCalls;

        private List<Object> annotations;

        public Message() {
        }

        public String getContent() {
            return content;
        }

        public void setContent(String content) {
            this.content = content;
        }

        public String getRefusal() {
            return refusal;
        }

        public void setRefusal(String refusal) {
            this.refusal = refusal;
        }

        public String getRole() {
            return role;
        }

        public void setRole(String role) {
            this.role = role;
        }

        public Object getFunctionCall() {
            return functionCall;
        }

        public void setFunctionCall(Object functionCall) {
            this.functionCall = functionCall;
        }

        public Object getToolCalls() {
            return toolCalls;
        }

        public void setToolCalls(Object toolCalls) {
            this.toolCalls = toolCalls;
        }

        public List<Object> getAnnotations() {
            return annotations;
        }

        public void setAnnotations(List<Object> annotations) {
            this.annotations = annotations;
        }
    }

    // Nested class for usage
    public static class Usage {
        @JsonProperty("completion_tokens")
        private Integer completionTokens;

        @JsonProperty("prompt_tokens")
        private Integer promptTokens;

        @JsonProperty("total_tokens")
        private Integer totalTokens;

        @JsonProperty("completion_tokens_details")
        private Map<String, Object> completionTokensDetails;

        @JsonProperty("prompt_tokens_details")
        private Map<String, Object> promptTokensDetails;

        public Usage() {
        }

        public Integer getCompletionTokens() {
            return completionTokens;
        }

        public void setCompletionTokens(Integer completionTokens) {
            this.completionTokens = completionTokens;
        }

        public Integer getPromptTokens() {
            return promptTokens;
        }

        public void setPromptTokens(Integer promptTokens) {
            this.promptTokens = promptTokens;
        }

        public Integer getTotalTokens() {
            return totalTokens;
        }

        public void setTotalTokens(Integer totalTokens) {
            this.totalTokens = totalTokens;
        }

        public Map<String, Object> getCompletionTokensDetails() {
            return completionTokensDetails;
        }

        public void setCompletionTokensDetails(Map<String, Object> completionTokensDetails) {
            this.completionTokensDetails = completionTokensDetails;
        }

        public Map<String, Object> getPromptTokensDetails() {
            return promptTokensDetails;
        }

        public void setPromptTokensDetails(Map<String, Object> promptTokensDetails) {
            this.promptTokensDetails = promptTokensDetails;
        }
    }

    // Getters and setters for main class
    public Completion getCompletion() {
        return completion;
    }

    public void setCompletion(Completion completion) {
        this.completion = completion;
    }
}

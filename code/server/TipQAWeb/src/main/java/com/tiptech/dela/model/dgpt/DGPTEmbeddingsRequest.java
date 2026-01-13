package com.tiptech.dela.model.dgpt;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;

/**
 * DGPT Embeddings Request Model
 *
 * Request structure for DGPT embeddings API
 * Supports both single text and batch text inputs for performance optimization
 *
 * @author Ramesh
 * @version 1.1.0 - Added batch embedding support
 */
public class DGPTEmbeddingsRequest {

    @JsonProperty("gpt_embeddings_payload")
    private EmbeddingsPayload gptEmbeddingsPayload;

    @JsonProperty("preferred_model_names")
    private List<String> preferredModelNames;

    @JsonProperty("request_tags")
    private List<RequestTag> requestTags;

    // Getters and Setters

    public EmbeddingsPayload getGptEmbeddingsPayload() {
        return gptEmbeddingsPayload;
    }

    public void setGptEmbeddingsPayload(EmbeddingsPayload gptEmbeddingsPayload) {
        this.gptEmbeddingsPayload = gptEmbeddingsPayload;
    }

    public List<String> getPreferredModelNames() {
        return preferredModelNames;
    }

    public void setPreferredModelNames(List<String> preferredModelNames) {
        this.preferredModelNames = preferredModelNames;
    }

    public List<RequestTag> getRequestTags() {
        return requestTags;
    }

    public void setRequestTags(List<RequestTag> requestTags) {
        this.requestTags = requestTags;
    }

    /**
     * Embeddings payload containing the input text
     * Supports both single string and batch (array of strings)
     */
    public static class EmbeddingsPayload {
        private Object input;  // Can be String or List<String> for batch processing
        private String user;

        public Object getInput() {
            return input;
        }

        public void setInput(String input) {
            this.input = input;
        }

        /**
         * Set batch input (multiple texts for single API call)
         * PERFORMANCE OPTIMIZATION: Reduces API overhead
         */
        public void setBatchInput(List<String> inputs) {
            this.input = inputs;
        }

        public String getUser() {
            return user;
        }

        public void setUser(String user) {
            this.user = user;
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

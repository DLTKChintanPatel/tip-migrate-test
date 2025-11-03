package com.tiptech.dela.model.dgpt;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;

/**
 * Request DTO for DGPT Embeddings API
 * Maps to the DGPT embeddings endpoint request structure
 */
public class DGPTEmbeddingsRequest {

    @JsonProperty("gpt_embeddings_payload")
    private EmbeddingsPayload gptEmbeddingsPayload;

    @JsonProperty("preferred_model_names")
    private List<String> preferredModelNames;

    @JsonProperty("request_tags")
    private List<RequestTag> requestTags;

    public DGPTEmbeddingsRequest() {
    }

    public DGPTEmbeddingsRequest(EmbeddingsPayload gptEmbeddingsPayload,
                                  List<String> preferredModelNames,
                                  List<RequestTag> requestTags) {
        this.gptEmbeddingsPayload = gptEmbeddingsPayload;
        this.preferredModelNames = preferredModelNames;
        this.requestTags = requestTags;
    }

    // Nested class for embeddings payload
    public static class EmbeddingsPayload {
        private String input;
        private String user;

        @JsonProperty("encoding_format")
        private String encodingFormat;

        public EmbeddingsPayload() {
        }

        public EmbeddingsPayload(String input, String user, String encodingFormat) {
            this.input = input;
            this.user = user;
            this.encodingFormat = encodingFormat;
        }

        public String getInput() {
            return input;
        }

        public void setInput(String input) {
            this.input = input;
        }

        public String getUser() {
            return user;
        }

        public void setUser(String user) {
            this.user = user;
        }

        public String getEncodingFormat() {
            return encodingFormat;
        }

        public void setEncodingFormat(String encodingFormat) {
            this.encodingFormat = encodingFormat;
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
}

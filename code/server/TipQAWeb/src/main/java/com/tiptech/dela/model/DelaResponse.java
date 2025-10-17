package com.tiptech.dela.model;

import java.io.Serializable;
import java.util.ArrayList;
import java.util.List;

/**
 * DelaResponse - Represents the AI assistant's response to a user query
 *
 * Contains the generated answer, document citations, and metadata about
 * the response generation process.
 *
 * @author TIP Development Team
 * @version 1.0.0
 */
public class DelaResponse implements Serializable {

    private static final long serialVersionUID = 1L;

    private String answer;
    private List<Citation> citations;
    private Integer sourceCount;
    private Long processingTimeMs;
    private String error;
    private String conversationId;

    // Constructors

    public DelaResponse() {
        this.citations = new ArrayList<>();
        this.sourceCount = 0;
    }

    public DelaResponse(String answer, List<Citation> citations, Integer sourceCount) {
        this.answer = answer;
        this.citations = citations != null ? citations : new ArrayList<>();
        this.sourceCount = sourceCount;
    }

    // Builder pattern

    public static Builder builder() {
        return new Builder();
    }

    public static class Builder {
        private String answer;
        private List<Citation> citations = new ArrayList<>();
        private Integer sourceCount = 0;
        private Long processingTimeMs;
        private String error;
        private String conversationId;

        public Builder answer(String answer) {
            this.answer = answer;
            return this;
        }

        public Builder citations(List<Citation> citations) {
            this.citations = citations;
            return this;
        }

        public Builder sourceCount(Integer sourceCount) {
            this.sourceCount = sourceCount;
            return this;
        }

        public Builder processingTimeMs(Long processingTimeMs) {
            this.processingTimeMs = processingTimeMs;
            return this;
        }

        public Builder error(String error) {
            this.error = error;
            return this;
        }

        public Builder conversationId(String conversationId) {
            this.conversationId = conversationId;
            return this;
        }

        public DelaResponse build() {
            DelaResponse response = new DelaResponse();
            response.answer = this.answer;
            response.citations = this.citations;
            response.sourceCount = this.sourceCount;
            response.processingTimeMs = this.processingTimeMs;
            response.error = this.error;
            response.conversationId = this.conversationId;
            return response;
        }
    }

    // Getters and Setters

    public String getAnswer() {
        return answer;
    }

    public void setAnswer(String answer) {
        this.answer = answer;
    }

    public List<Citation> getCitations() {
        return citations;
    }

    public void setCitations(List<Citation> citations) {
        this.citations = citations;
    }

    public Integer getSourceCount() {
        return sourceCount;
    }

    public void setSourceCount(Integer sourceCount) {
        this.sourceCount = sourceCount;
    }

    public Long getProcessingTimeMs() {
        return processingTimeMs;
    }

    public void setProcessingTimeMs(Long processingTimeMs) {
        this.processingTimeMs = processingTimeMs;
    }

    public String getError() {
        return error;
    }

    public void setError(String error) {
        this.error = error;
    }

    public String getConversationId() {
        return conversationId;
    }

    public void setConversationId(String conversationId) {
        this.conversationId = conversationId;
    }

    @Override
    public String toString() {
        return "DelaResponse{" +
                "answer='" + answer + '\'' +
                ", citations=" + citations +
                ", sourceCount=" + sourceCount +
                ", processingTimeMs=" + processingTimeMs +
                ", error='" + error + '\'' +
                ", conversationId='" + conversationId + '\'' +
                '}';
    }
}

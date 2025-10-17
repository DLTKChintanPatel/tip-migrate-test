package com.tiptech.dela.model;

import java.io.Serializable;

/**
 * DelaQuery - Represents a user query to the Dela AI Assistant
 *
 * This class encapsulates the user's question along with session context
 * for processing through the RAG pipeline.
 *
 * @author TIP Development Team
 * @version 1.0.0
 */
public class DelaQuery implements Serializable {

    private static final long serialVersionUID = 1L;

    private String question;
    private String sessionId;
    private Long timestamp;
    private String conversationId;

    // Constructors

    public DelaQuery() {
        this.timestamp = System.currentTimeMillis();
    }

    public DelaQuery(String question, String sessionId) {
        this.question = question;
        this.sessionId = sessionId;
        this.timestamp = System.currentTimeMillis();
    }

    // Builder pattern for flexibility

    public static Builder builder() {
        return new Builder();
    }

    public static class Builder {
        private String question;
        private String sessionId;
        private Long timestamp;
        private String conversationId;

        public Builder question(String question) {
            this.question = question;
            return this;
        }

        public Builder sessionId(String sessionId) {
            this.sessionId = sessionId;
            return this;
        }

        public Builder timestamp(Long timestamp) {
            this.timestamp = timestamp;
            return this;
        }

        public Builder conversationId(String conversationId) {
            this.conversationId = conversationId;
            return this;
        }

        public DelaQuery build() {
            DelaQuery query = new DelaQuery();
            query.question = this.question;
            query.sessionId = this.sessionId;
            query.timestamp = this.timestamp != null ? this.timestamp : System.currentTimeMillis();
            query.conversationId = this.conversationId;
            return query;
        }
    }

    // Getters and Setters

    public String getQuestion() {
        return question;
    }

    public void setQuestion(String question) {
        this.question = question;
    }

    public String getSessionId() {
        return sessionId;
    }

    public void setSessionId(String sessionId) {
        this.sessionId = sessionId;
    }

    public Long getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(Long timestamp) {
        this.timestamp = timestamp;
    }

    public String getConversationId() {
        return conversationId;
    }

    public void setConversationId(String conversationId) {
        this.conversationId = conversationId;
    }

    @Override
    public String toString() {
        return "DelaQuery{" +
                "question='" + question + '\'' +
                ", sessionId='" + sessionId + '\'' +
                ", timestamp=" + timestamp +
                ", conversationId='" + conversationId + '\'' +
                '}';
    }
}

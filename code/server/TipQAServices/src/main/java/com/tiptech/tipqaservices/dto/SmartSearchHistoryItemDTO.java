package com.tiptech.tipqaservices.dto;

/**
 * Data Transfer Object for individual Smart Search history items
 * Following TIP's established DTO patterns
 * 
 * @author Agent 3 - Server-Side Reorganizer
 * @version 1.0.0
 */
public class SmartSearchHistoryItemDTO {

    private String queryId;
    private String question;
    private String timestamp;
    private String moduleType;

    // Default constructor
    public SmartSearchHistoryItemDTO() {
    }

    // Constructor with required fields
    public SmartSearchHistoryItemDTO(String queryId, String question, String timestamp) {
        this.queryId = queryId;
        this.question = question;
        this.timestamp = timestamp;
    }

    // Constructor with all fields
    public SmartSearchHistoryItemDTO(String queryId, String question, String timestamp, String moduleType) {
        this.queryId = queryId;
        this.question = question;
        this.timestamp = timestamp;
        this.moduleType = moduleType;
    }

    // Getters and setters
    public String getQueryId() {
        return queryId;
    }

    public void setQueryId(String queryId) {
        this.queryId = queryId;
    }

    public String getQuestion() {
        return question;
    }

    public void setQuestion(String question) {
        this.question = question;
    }

    public String getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(String timestamp) {
        this.timestamp = timestamp;
    }

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

    @Override
    public String toString() {
        return "SmartSearchHistoryItemDTO{" +
                "queryId='" + queryId + '\'' +
                ", question='" + question + '\'' +
                ", timestamp='" + timestamp + '\'' +
                ", moduleType='" + moduleType + '\'' +
                '}';
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;

        SmartSearchHistoryItemDTO that = (SmartSearchHistoryItemDTO) o;

        return queryId != null ? queryId.equals(that.queryId) : that.queryId == null;
    }

    @Override
    public int hashCode() {
        return queryId != null ? queryId.hashCode() : 0;
    }
}
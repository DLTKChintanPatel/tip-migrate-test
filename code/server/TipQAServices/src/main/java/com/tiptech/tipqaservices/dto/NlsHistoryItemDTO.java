// LINT_TAG B0977963F240C51F313946E58225A6A1F252D448D32ACB1F0B103C256E634EA4
/*
 * Natural Language Search History Item DTO
 * 
 * DTO representing a single history item
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.io.Serializable;
import java.time.LocalDateTime;
import java.util.Date;

/**
 * DTO representing a single item in the NLS query history.
 * Contains basic information about a previous query.
 * 
 * @author Agent 4 - REST API Agent
 */
public class NlsHistoryItemDTO implements Serializable {
    
    private String queryId;
    private String question;
    private LocalDateTime timestamp;
    private String moduleType;
    private Double cost;
    
    /**
     * Default constructor
     */
    public NlsHistoryItemDTO() {
    }
    
    /**
     * Constructor with basic fields
     */
    public NlsHistoryItemDTO(String queryId, String question, LocalDateTime timestamp) {
        this.queryId = queryId;
        this.question = question;
        this.timestamp = timestamp;
    }
    
    /**
     * Constructor with all fields
     */
    public NlsHistoryItemDTO(String queryId, String question, LocalDateTime timestamp, 
                            String moduleType, Double cost) {
        this.queryId = queryId;
        this.question = question;
        this.timestamp = timestamp;
        this.moduleType = moduleType;
        this.cost = cost;
    }
    
    // Getters and Setters
    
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
    
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'")
    public LocalDateTime getTimestamp() {
        return timestamp;
    }
    
    public void setTimestamp(LocalDateTime timestamp) {
        this.timestamp = timestamp;
    }
    
    public String getModuleType() {
        return moduleType;
    }
    
    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }
    
    public Double getCost() {
        return cost;
    }
    
    public void setCost(Double cost) {
        this.cost = cost;
    }
    
    /**
     * Convenience method to get truncated question for display
     */
    public String getShortQuestion() {
        if (question == null) {
            return null;
        }
        return question.length() > 100 ? question.substring(0, 97) + "..." : question;
    }
    
    @Override
    public String toString() {
        return "NlsHistoryItemDTO{" +
                "queryId='" + queryId + '\'' +
                ", question='" + (question != null ? getShortQuestion() : "null") + '\'' +
                ", timestamp=" + timestamp +
                ", moduleType='" + moduleType + '\'' +
                ", cost=" + cost +
                '}';
    }
}
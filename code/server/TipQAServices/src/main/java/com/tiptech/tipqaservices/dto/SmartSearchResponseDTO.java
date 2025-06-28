package com.tiptech.tipqaservices.dto;

import java.util.Map;

/**
 * Data Transfer Object for Smart Search responses
 * Following TIP's established DTO patterns
 * 
 * @author Agent 3 - Server-Side Reorganizer
 * @version 1.0.0
 */
public class SmartSearchResponseDTO {

    private String queryId;
    private Map<String, Object> queryParams;
    private String message;
    private String messageType; // success, error, warning
    private boolean fromCache;
    private int promptTokens;
    private int completionTokens;
    private double cost;

    // Default constructor
    public SmartSearchResponseDTO() {
    }

    // Constructor with basic fields
    public SmartSearchResponseDTO(String queryId, Map<String, Object> queryParams, String message) {
        this.queryId = queryId;
        this.queryParams = queryParams;
        this.message = message;
        this.messageType = "success";
        this.fromCache = false;
    }

    // Getters and setters
    public String getQueryId() {
        return queryId;
    }

    public void setQueryId(String queryId) {
        this.queryId = queryId;
    }

    public Map<String, Object> getQueryParams() {
        return queryParams;
    }

    public void setQueryParams(Map<String, Object> queryParams) {
        this.queryParams = queryParams;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public String getMessageType() {
        return messageType;
    }

    public void setMessageType(String messageType) {
        this.messageType = messageType;
    }

    public boolean isFromCache() {
        return fromCache;
    }

    public void setFromCache(boolean fromCache) {
        this.fromCache = fromCache;
    }

    public int getPromptTokens() {
        return promptTokens;
    }

    public void setPromptTokens(int promptTokens) {
        this.promptTokens = promptTokens;
    }

    public int getCompletionTokens() {
        return completionTokens;
    }

    public void setCompletionTokens(int completionTokens) {
        this.completionTokens = completionTokens;
    }

    public double getCost() {
        return cost;
    }

    public void setCost(double cost) {
        this.cost = cost;
    }

    @Override
    public String toString() {
        return "SmartSearchResponseDTO{" +
                "queryId='" + queryId + '\'' +
                ", message='" + message + '\'' +
                ", messageType='" + messageType + '\'' +
                ", fromCache=" + fromCache +
                ", promptTokens=" + promptTokens +
                ", completionTokens=" + completionTokens +
                ", cost=" + cost +
                '}';
    }
}
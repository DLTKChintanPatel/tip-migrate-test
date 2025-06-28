// LINT_TAG B0977963F240C51F313946E58225A6A1F252D448D32ACB1F0B103C256E634EA4
/*
 * Natural Language Search Response DTO
 * 
 * DTO for returning natural language search results
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes.MESSAGE_TYPE;

/**
 * Response DTO for Natural Language Search functionality.
 * Contains the processed query parameters and metadata.
 * 
 * @author Agent 4 - REST API Agent
 */
public class NlsSearchResponseDTO extends BaseDTO {
    
    private String queryId;
    private Object queryParams;  // Module-specific query object (e.g., QueryRequestDTO for NC)
    private Integer promptTokens;
    private Integer completionTokens;
    private Double cost;
    private Boolean fromCache;
    private String aiModel;
    
    /**
     * Default constructor
     */
    public NlsSearchResponseDTO() {
        super();
        this.fromCache = false;
    }
    
    /**
     * Constructor with message
     */
    public NlsSearchResponseDTO(String message, MESSAGE_TYPE messageType) {
        super(message, messageType);
        this.fromCache = false;
    }
    
    /**
     * Static factory method for successful response
     */
    public static NlsSearchResponseDTO success(String queryId, Object queryParams) {
        NlsSearchResponseDTO response = new NlsSearchResponseDTO();
        response.setQueryId(queryId);
        response.setQueryParams(queryParams);
        response.setMessageType(MESSAGE_TYPE.SUCCESS);
        return response;
    }
    
    /**
     * Static factory method for cached response
     */
    public static NlsSearchResponseDTO cached(String queryId, Object queryParams) {
        NlsSearchResponseDTO response = new NlsSearchResponseDTO();
        response.setQueryId(queryId);
        response.setQueryParams(queryParams);
        response.setFromCache(true);
        response.setMessage("Result from cache");
        response.setMessageType(MESSAGE_TYPE.INFO);
        return response;
    }
    
    /**
     * Static factory method for error response
     */
    public static NlsSearchResponseDTO error(String message) {
        NlsSearchResponseDTO response = new NlsSearchResponseDTO();
        response.setMessage(message);
        response.setMessageType(MESSAGE_TYPE.ERROR);
        return response;
    }
    
    /**
     * Static factory method for warning response
     */
    public static NlsSearchResponseDTO warning(String message) {
        NlsSearchResponseDTO response = new NlsSearchResponseDTO();
        response.setMessage(message);
        response.setMessageType(MESSAGE_TYPE.WARNING);
        return response;
    }
    
    // Getters and Setters
    
    public String getQueryId() {
        return queryId;
    }
    
    public void setQueryId(String queryId) {
        this.queryId = queryId;
    }
    
    public Object getQueryParams() {
        return queryParams;
    }
    
    public void setQueryParams(Object queryParams) {
        this.queryParams = queryParams;
    }
    
    public Integer getPromptTokens() {
        return promptTokens;
    }
    
    public void setPromptTokens(Integer promptTokens) {
        this.promptTokens = promptTokens;
    }
    
    public Integer getCompletionTokens() {
        return completionTokens;
    }
    
    public void setCompletionTokens(Integer completionTokens) {
        this.completionTokens = completionTokens;
    }
    
    public Double getCost() {
        return cost;
    }
    
    public void setCost(Double cost) {
        this.cost = cost;
    }
    
    public Boolean getFromCache() {
        return fromCache;
    }
    
    public void setFromCache(Boolean fromCache) {
        this.fromCache = fromCache;
    }
    
    public String getAiModel() {
        return aiModel;
    }
    
    public void setAiModel(String aiModel) {
        this.aiModel = aiModel;
    }
    
    /**
     * Convenience method to check if response is successful
     */
    public boolean isSuccess() {
        return getMessageType() == MESSAGE_TYPE.SUCCESS || getMessageType() == MESSAGE_TYPE.INFO;
    }
    
    /**
     * Convenience method to check if response has error
     */
    public boolean hasError() {
        return getMessageType() == MESSAGE_TYPE.ERROR;
    }
    
    @Override
    public String toString() {
        return "NlsSearchResponseDTO{" +
                "queryId='" + queryId + '\'' +
                ", queryParams=" + (queryParams != null ? queryParams.getClass().getSimpleName() : "null") +
                ", promptTokens=" + promptTokens +
                ", completionTokens=" + completionTokens +
                ", cost=" + cost +
                ", fromCache=" + fromCache +
                ", aiModel='" + aiModel + '\'' +
                ", message='" + getMessage() + '\'' +
                ", messageType=" + getMessageType() +
                '}';
    }
}
package com.tip.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Map;

/**
 * DTO for Natural Language Search query responses
 */
public class NlsQueryResponse {

    @JsonProperty("success")
    private Boolean success;

    @JsonProperty("queryParams")
    private Map<String, Object> queryParams;

    @JsonProperty("question")
    private String question;

    @JsonProperty("moduleType")
    private String moduleType;

    @JsonProperty("cached")
    private Boolean cached = false;

    @JsonProperty("processingTimeMs")
    private Long processingTimeMs;

    @JsonProperty("aiModel")
    private String aiModel;

    @JsonProperty("promptTokens")
    private Integer promptTokens;

    @JsonProperty("completionTokens")
    private Integer completionTokens;

    @JsonProperty("totalTokens")
    private Integer totalTokens;

    @JsonProperty("cost")
    private BigDecimal cost;

    @JsonProperty("timestamp")
    private LocalDateTime timestamp;

    @JsonProperty("error")
    private String error;

    @JsonProperty("errorCode")
    private String errorCode;

    // Constructors
    public NlsQueryResponse() {
        this.timestamp = LocalDateTime.now();
    }

    public NlsQueryResponse(Boolean success) {
        this();
        this.success = success;
    }

    // Static factory methods for common response types
    public static NlsQueryResponse success(Map<String, Object> queryParams, String question, String moduleType) {
        NlsQueryResponse response = new NlsQueryResponse(true);
        response.setQueryParams(queryParams);
        response.setQuestion(question);
        response.setModuleType(moduleType);
        return response;
    }

    public static NlsQueryResponse cached(Map<String, Object> queryParams, String question, String moduleType) {
        NlsQueryResponse response = success(queryParams, question, moduleType);
        response.setCached(true);
        return response;
    }

    public static NlsQueryResponse error(String error, String errorCode) {
        NlsQueryResponse response = new NlsQueryResponse(false);
        response.setError(error);
        response.setErrorCode(errorCode);
        return response;
    }

    // Getters and setters
    public Boolean getSuccess() {
        return success;
    }

    public void setSuccess(Boolean success) {
        this.success = success;
    }

    public Map<String, Object> getQueryParams() {
        return queryParams;
    }

    public void setQueryParams(Map<String, Object> queryParams) {
        this.queryParams = queryParams;
    }

    public String getQuestion() {
        return question;
    }

    public void setQuestion(String question) {
        this.question = question;
    }

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

    public Boolean getCached() {
        return cached;
    }

    public void setCached(Boolean cached) {
        this.cached = cached;
    }

    public Long getProcessingTimeMs() {
        return processingTimeMs;
    }

    public void setProcessingTimeMs(Long processingTimeMs) {
        this.processingTimeMs = processingTimeMs;
    }

    public String getAiModel() {
        return aiModel;
    }

    public void setAiModel(String aiModel) {
        this.aiModel = aiModel;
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

    public Integer getTotalTokens() {
        return totalTokens;
    }

    public void setTotalTokens(Integer totalTokens) {
        this.totalTokens = totalTokens;
    }

    public BigDecimal getCost() {
        return cost;
    }

    public void setCost(BigDecimal cost) {
        this.cost = cost;
    }

    public LocalDateTime getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(LocalDateTime timestamp) {
        this.timestamp = timestamp;
    }

    public String getError() {
        return error;
    }

    public void setError(String error) {
        this.error = error;
    }

    public String getErrorCode() {
        return errorCode;
    }

    public void setErrorCode(String errorCode) {
        this.errorCode = errorCode;
    }

    /**
     * Calculate and set total tokens from prompt and completion tokens
     */
    public void calculateTotalTokens() {
        if (promptTokens != null && completionTokens != null) {
            this.totalTokens = promptTokens + completionTokens;
        }
    }

    @Override
    public String toString() {
        return "NlsQueryResponse{" +
                "success=" + success +
                ", question='" + question + '\'' +
                ", moduleType='" + moduleType + '\'' +
                ", cached=" + cached +
                ", processingTimeMs=" + processingTimeMs +
                ", totalTokens=" + totalTokens +
                ", cost=" + cost +
                ", error='" + error + '\'' +
                '}';
    }
}
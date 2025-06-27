package com.tip.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * DTO for NLS query history responses
 */
public class NlsHistoryDto {

    @JsonProperty("historyId")
    private Long historyId;

    @JsonProperty("question")
    private String question;

    @JsonProperty("moduleType")
    private String moduleType;

    @JsonProperty("queryParams")
    private String queryParams;

    @JsonProperty("logDate")
    private LocalDateTime logDate;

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

    // Constructors
    public NlsHistoryDto() {}

    public NlsHistoryDto(Long historyId, String question, String moduleType, LocalDateTime logDate) {
        this.historyId = historyId;
        this.question = question;
        this.moduleType = moduleType;
        this.logDate = logDate;
    }

    // Getters and setters
    public Long getHistoryId() {
        return historyId;
    }

    public void setHistoryId(Long historyId) {
        this.historyId = historyId;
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

    public String getQueryParams() {
        return queryParams;
    }

    public void setQueryParams(String queryParams) {
        this.queryParams = queryParams;
    }

    public LocalDateTime getLogDate() {
        return logDate;
    }

    public void setLogDate(LocalDateTime logDate) {
        this.logDate = logDate;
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
        return "NlsHistoryDto{" +
                "historyId=" + historyId +
                ", question='" + (question != null ? question.substring(0, Math.min(50, question.length())) + "..." : null) + '\'' +
                ", moduleType='" + moduleType + '\'' +
                ", logDate=" + logDate +
                ", totalTokens=" + totalTokens +
                ", cost=" + cost +
                '}';
    }
}
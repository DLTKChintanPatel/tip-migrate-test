// LINT_TAG B0977963F240C51F313946E58225A6A1F252D448D32ACB1F0B103C256E634EA4
/*
 * Natural Language Search (NLS) History Entity
 * 
 * Stores user query history, caching information, and AI service metrics
 * for the Natural Language Search functionality.
 */
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.*;
import java.time.LocalDateTime;

/**
 * Entity representing user query history for Natural Language Search.
 * Supports query caching through question hashing and tracks AI service usage metrics.
 * 
 * @author Agent 4 - REST API Agent
 */
@Entity
@Table(name = "nls_history")
public class NlsHistory extends DomainBase {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "history_id")
    private Long historyId;
    
    @Column(name = "user_id", nullable = false)
    private Long userId;
    
    @Column(name = "module_type", nullable = false, length = 10)
    private String moduleType;
    
    @Column(name = "question", nullable = false, columnDefinition = "NVARCHAR(MAX)")
    private String question;
    
    @Column(name = "question_hash", nullable = false, length = 64)
    private String questionHash;
    
    @Column(name = "query_params", columnDefinition = "NVARCHAR(MAX)")
    private String queryParams;
    
    @Column(name = "log_date", nullable = false)
    private LocalDateTime logDate;
    
    @Column(name = "ai_model", length = 50)
    private String aiModel;
    
    @Column(name = "prompt_tokens")
    private Integer promptTokens;
    
    @Column(name = "completion_tokens")
    private Integer completionTokens;
    
    @Column(name = "cost", precision = 10, scale = 4)
    private Double cost;
    
    /**
     * Default constructor
     */
    public NlsHistory() {
        this.logDate = LocalDateTime.now();
    }
    
    /**
     * Constructor with all fields
     */
    public NlsHistory(Long historyId, Long userId, String moduleType, String question,
                     String questionHash, String queryParams, LocalDateTime logDate,
                     String aiModel, Integer promptTokens, Integer completionTokens, Double cost) {
        this.historyId = historyId;
        this.userId = userId;
        this.moduleType = moduleType;
        this.question = question;
        this.questionHash = questionHash;
        this.queryParams = queryParams;
        this.logDate = logDate;
        this.aiModel = aiModel;
        this.promptTokens = promptTokens;
        this.completionTokens = completionTokens;
        this.cost = cost;
    }
    
    // Getters and Setters
    
    public Long getHistoryId() {
        return historyId;
    }
    
    public void setHistoryId(Long historyId) {
        this.historyId = historyId;
    }
    
    public Long getUserId() {
        return userId;
    }
    
    public void setUserId(Long userId) {
        this.userId = userId;
    }
    
    public String getModuleType() {
        return moduleType;
    }
    
    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }
    
    public String getQuestion() {
        return question;
    }
    
    public void setQuestion(String question) {
        this.question = question;
    }
    
    public String getQuestionHash() {
        return questionHash;
    }
    
    public void setQuestionHash(String questionHash) {
        this.questionHash = questionHash;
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
    
    public Double getCost() {
        return cost;
    }
    
    public void setCost(Double cost) {
        this.cost = cost;
    }
    
    /**
     * Sets the log date when the entity is first persisted
     */
    @PrePersist
    protected void onCreate() {
        if (this.logDate == null) {
            this.logDate = LocalDateTime.now();
        }
    }
    
    @Override
    public String toString() {
        return "NlsHistory{" +
                "historyId=" + historyId +
                ", userId=" + userId +
                ", moduleType='" + moduleType + '\'' +
                ", question='" + (question != null ? question.substring(0, Math.min(50, question.length())) + "..." : "null") + '\'' +
                ", questionHash='" + questionHash + '\'' +
                ", logDate=" + logDate +
                ", aiModel='" + aiModel + '\'' +
                ", promptTokens=" + promptTokens +
                ", completionTokens=" + completionTokens +
                ", cost=" + cost +
                '}';
    }
}
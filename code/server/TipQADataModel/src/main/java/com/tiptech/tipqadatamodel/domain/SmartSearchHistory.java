package com.tiptech.tipqadatamodel.domain;

import javax.persistence.*;
import java.util.Date;

/**
 * Domain entity for Smart Search history records
 * Following TIP's established domain patterns and JPA conventions
 * 
 * @author Agent 3 - Server-Side Reorganizer
 * @version 1.0.0
 */
@Entity
@Table(name = "nls_history")
public class SmartSearchHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "history_id")
    private Long historyId;

    @Column(name = "user_id", nullable = false)
    private String userId;

    @Column(name = "module_type", length = 10, nullable = false)
    private String moduleType;

    @Column(name = "question", columnDefinition = "NVARCHAR(MAX)", nullable = false)
    private String question;

    @Column(name = "question_hash", length = 64, nullable = false)
    private String questionHash;

    @Column(name = "query_params", columnDefinition = "NVARCHAR(MAX)")
    private String queryParams;

    @Column(name = "log_date", nullable = false)
    @Temporal(TemporalType.TIMESTAMP)
    private Date logDate;

    @Column(name = "ai_model", length = 50)
    private String aiModel;

    @Column(name = "prompt_tokens")
    private Integer promptTokens;

    @Column(name = "completion_tokens")
    private Integer completionTokens;

    @Column(name = "cost", precision = 10, scale = 4)
    private Double cost;

    // Additional fields for application use
    @Transient
    private String queryId;

    @Transient
    private String businessUnit;

    @Transient
    private Date createdDate;

    // Default constructor
    public SmartSearchHistory() {
        this.logDate = new Date();
    }

    // Constructor with basic fields
    public SmartSearchHistory(String userId, String moduleType, String question) {
        this();
        this.userId = userId;
        this.moduleType = moduleType;
        this.question = question;
        this.questionHash = generateQuestionHash(question);
    }

    // Getters and setters
    public Long getHistoryId() {
        return historyId;
    }

    public void setHistoryId(Long historyId) {
        this.historyId = historyId;
    }

    public String getUserId() {
        return userId;
    }

    public void setUserId(String userId) {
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
        this.questionHash = generateQuestionHash(question);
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

    public Date getLogDate() {
        return logDate;
    }

    public void setLogDate(Date logDate) {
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

    // Transient fields
    public String getQueryId() {
        return queryId;
    }

    public void setQueryId(String queryId) {
        this.queryId = queryId;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Date getCreatedDate() {
        return createdDate != null ? createdDate : logDate;
    }

    public void setCreatedDate(Date createdDate) {
        this.createdDate = createdDate;
    }

    // Utility methods
    private String generateQuestionHash(String question) {
        if (question == null) {
            return null;
        }
        try {
            java.security.MessageDigest md = java.security.MessageDigest.getInstance("SHA-256");
            byte[] hash = md.digest(question.getBytes("UTF-8"));
            StringBuilder hexString = new StringBuilder();
            for (byte b : hash) {
                String hex = Integer.toHexString(0xff & b);
                if (hex.length() == 1) {
                    hexString.append('0');
                }
                hexString.append(hex);
            }
            return hexString.toString();
        } catch (Exception e) {
            return question.hashCode() + "";
        }
    }

    @PrePersist
    protected void onCreate() {
        if (logDate == null) {
            logDate = new Date();
        }
        if (questionHash == null && question != null) {
            questionHash = generateQuestionHash(question);
        }
    }

    @Override
    public String toString() {
        return "SmartSearchHistory{" +
                "historyId=" + historyId +
                ", userId='" + userId + '\'' +
                ", moduleType='" + moduleType + '\'' +
                ", question='" + (question != null ? question.substring(0, Math.min(question.length(), 50)) + "..." : null) + '\'' +
                ", logDate=" + logDate +
                '}';
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;

        SmartSearchHistory that = (SmartSearchHistory) o;

        return historyId != null ? historyId.equals(that.historyId) : that.historyId == null;
    }

    @Override
    public int hashCode() {
        return historyId != null ? historyId.hashCode() : 0;
    }
}
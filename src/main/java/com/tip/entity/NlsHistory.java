package com.tip.entity;

<<<<<<< HEAD
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.persistence.*;
import java.time.LocalDateTime;

/**
 * Entity class for NLS History table.
 * Stores user query history and caching information.
 */
@Entity
@Table(name = "nls_history")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class NlsHistory {
    
=======
import javax.persistence.*;
import javax.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * JPA entity for nls_history table
 * Stores user query history for caching and analytics
 */
@Entity
@Table(name = "nls_history", indexes = {
    @Index(name = "IX_nls_history_user_module", columnList = "user_id, module_type, log_date"),
    @Index(name = "IX_nls_history_hash", columnList = "question_hash, user_id, module_type"),
    @Index(name = "IX_nls_history_date", columnList = "log_date"),
    @Index(name = "IX_nls_history_cost_analytics", columnList = "log_date, ai_model")
})
public class NlsHistory {

>>>>>>> e2de7e1429808a5f6d1fe861b095a12a5721d5e9
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "history_id")
    private Long historyId;
<<<<<<< HEAD
    
    @Column(name = "user_id", nullable = false)
    private Long userId;
    
    @Column(name = "module_type", nullable = false, length = 10)
    private String moduleType;
    
    @Column(name = "question", nullable = false, columnDefinition = "NVARCHAR(MAX)")
    private String question;
    
    @Column(name = "question_hash", nullable = false, length = 64)
    private String questionHash;
    
    @Column(name = "query_params", columnDefinition = "NVARCHAR(MAX)")
    private String queryParams;  // JSON string
    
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
    
    @PrePersist
    protected void onCreate() {
        if (logDate == null) {
            logDate = LocalDateTime.now();
        }
=======

    @NotNull(message = "User ID is required")
    @Column(name = "user_id", nullable = false)
    private Long userId;

    @NotBlank(message = "Module type is required")
    @Pattern(regexp = "^(NC|IP|DM|CA|AM|CM|RM|SM|GT|TM|RI|WI|SPC|SFE|TC|CH|FAI)$", 
             message = "Invalid module type")
    @Column(name = "module_type", length = 10, nullable = false)
    private String moduleType;

    @NotBlank(message = "Question is required")
    @Size(max = 500, message = "Question cannot exceed 500 characters")
    @Column(name = "question", columnDefinition = "NVARCHAR(MAX)", nullable = false)
    private String question;

    @NotBlank(message = "Question hash is required")
    @Size(min = 64, max = 64, message = "Question hash must be exactly 64 characters")
    @Column(name = "question_hash", length = 64, nullable = false)
    private String questionHash;

    @Column(name = "query_params", columnDefinition = "NVARCHAR(MAX)")
    private String queryParams;

    @Column(name = "log_date", nullable = false, updatable = false)
    private LocalDateTime logDate;

    @Size(max = 50, message = "AI model name cannot exceed 50 characters")
    @Column(name = "ai_model", length = 50)
    private String aiModel;

    @Min(value = 0, message = "Prompt tokens must be non-negative")
    @Column(name = "prompt_tokens")
    private Integer promptTokens;

    @Min(value = 0, message = "Completion tokens must be non-negative")
    @Column(name = "completion_tokens")
    private Integer completionTokens;

    @DecimalMin(value = "0.0", message = "Cost must be non-negative")
    @Digits(integer = 6, fraction = 4, message = "Cost must have at most 6 integer digits and 4 decimal places")
    @Column(name = "cost", precision = 10, scale = 4)
    private BigDecimal cost;

    // Constructors
    public NlsHistory() {}

    public NlsHistory(Long userId, String moduleType, String question, String questionHash) {
        this.userId = userId;
        this.moduleType = moduleType;
        this.question = question;
        this.questionHash = questionHash;
    }

    // JPA lifecycle methods
    @PrePersist
    protected void onCreate() {
        logDate = LocalDateTime.now();
    }

    // Getters and setters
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

    public BigDecimal getCost() {
        return cost;
    }

    public void setCost(BigDecimal cost) {
        this.cost = cost;
    }

    /**
     * Calculate total tokens used in this query
     */
    public Integer getTotalTokens() {
        if (promptTokens == null || completionTokens == null) {
            return null;
        }
        return promptTokens + completionTokens;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;

        NlsHistory that = (NlsHistory) o;

        return historyId != null ? historyId.equals(that.historyId) : that.historyId == null;
    }

    @Override
    public int hashCode() {
        return historyId != null ? historyId.hashCode() : 0;
    }

    @Override
    public String toString() {
        return "NlsHistory{" +
                "historyId=" + historyId +
                ", userId=" + userId +
                ", moduleType='" + moduleType + '\'' +
                ", question='" + (question != null ? question.substring(0, Math.min(50, question.length())) + "..." : null) + '\'' +
                ", logDate=" + logDate +
                ", aiModel='" + aiModel + '\'' +
                ", cost=" + cost +
                '}';
>>>>>>> e2de7e1429808a5f6d1fe861b095a12a5721d5e9
    }
}
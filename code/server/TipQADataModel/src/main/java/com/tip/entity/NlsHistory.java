package com.tip.entity;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.persistence.*;
import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;
import javax.validation.constraints.PositiveOrZero;
import javax.validation.constraints.Size;
import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * JPA Entity for NLS (Natural Language Search) Query History
 * 
 * This entity stores the history of user natural language queries,
 * including caching support and AI service cost tracking.
 * 
 * @author Backend Core Services Agent
 * @version 1.0
 */
@Entity
@Table(name = "nls_history")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class NlsHistory {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "history_id")
    private Long historyId;
    
    @NotNull(message = "User ID cannot be null")
    @Column(name = "user_id", nullable = false)
    private Long userId;
    
    @NotBlank(message = "Module type cannot be blank")
    @Size(max = 10, message = "Module type cannot exceed 10 characters")
    @Column(name = "module_type", nullable = false, length = 10)
    private String moduleType;
    
    @NotBlank(message = "Question cannot be blank")
    @Column(name = "question", nullable = false, columnDefinition = "NVARCHAR(MAX)")
    private String question;
    
    @NotBlank(message = "Question hash cannot be blank")
    @Size(max = 64, message = "Question hash cannot exceed 64 characters")
    @Column(name = "question_hash", nullable = false, length = 64)
    private String questionHash;
    
    @Column(name = "query_params", columnDefinition = "NVARCHAR(MAX)")
    private String queryParams; // JSON string of parsed parameters
    
    @Column(name = "log_date", nullable = false)
    private LocalDateTime logDate;
    
    @Column(name = "prompt_id")
    private Long promptId; // Reference to the prompt used
    
    @Size(max = 50, message = "AI model name cannot exceed 50 characters")
    @Column(name = "ai_model", length = 50)
    private String aiModel;
    
    @PositiveOrZero(message = "Prompt tokens must be non-negative")
    @Column(name = "prompt_tokens")
    private Integer promptTokens;
    
    @PositiveOrZero(message = "Completion tokens must be non-negative")
    @Column(name = "completion_tokens")
    private Integer completionTokens;
    
    @PositiveOrZero(message = "Cost must be non-negative")
    @Column(name = "cost", precision = 10, scale = 4)
    private BigDecimal cost;
    
    // Foreign key relationship to NlsPrompt (optional)
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "prompt_id", referencedColumnName = "prompt_id", insertable = false, updatable = false)
    private NlsPrompt prompt;
    
    /**
     * JPA lifecycle hook to set timestamp on entity creation
     */
    @PrePersist
    protected void onCreate() {
        if (logDate == null) {
            logDate = LocalDateTime.now();
        }
    }
    
    /**
     * Calculate total tokens used (prompt + completion)
     * @return total tokens, or null if either component is null
     */
    public Integer getTotalTokens() {
        if (promptTokens == null || completionTokens == null) {
            return null;
        }
        return promptTokens + completionTokens;
    }
    
    /**
     * Check if this query result came from cache (no AI cost)
     * @return true if from cache, false otherwise
     */
    public boolean isFromCache() {
        return cost == null || cost.compareTo(BigDecimal.ZERO) == 0;
    }
    
    /**
     * Get a display-friendly cost string
     * @return formatted cost string or "Cached" if no cost
     */
    public String getDisplayCost() {
        if (cost == null || cost.compareTo(BigDecimal.ZERO) == 0) {
            return "Cached";
        }
        return "$" + cost.toString();
    }
    
    /**
     * Check if the query parameters are available (successfully parsed)
     * @return true if query parameters exist, false otherwise
     */
    public boolean hasQueryParams() {
        return queryParams != null && !queryParams.trim().isEmpty();
    }
    
    /**
     * Get the module type in uppercase for consistency
     * @return module type in uppercase
     */
    public String getModuleTypeUpperCase() {
        return moduleType != null ? moduleType.toUpperCase() : null;
    }
    
    /**
     * Get a truncated version of the question for display purposes
     * @param maxLength maximum length of the truncated text
     * @return truncated question with ellipsis if truncated
     */
    public String getTruncatedQuestion(int maxLength) {
        if (question == null) {
            return null;
        }
        if (question.length() <= maxLength) {
            return question;
        }
        return question.substring(0, maxLength - 3) + "...";
    }
    
    /**
     * Check if this history entry is recent (within specified hours)
     * @param hours number of hours to check
     * @return true if the entry is within the specified hours, false otherwise
     */
    public boolean isRecentWithinHours(int hours) {
        if (logDate == null) {
            return false;
        }
        LocalDateTime threshold = LocalDateTime.now().minusHours(hours);
        return logDate.isAfter(threshold);
    }
    
    /**
     * Calculate cost per token if cost and token information is available
     * @return cost per token, or null if calculation is not possible
     */
    public BigDecimal getCostPerToken() {
        Integer totalTokens = getTotalTokens();
        if (totalTokens == null || totalTokens == 0 || cost == null || cost.compareTo(BigDecimal.ZERO) == 0) {
            return null;
        }
        return cost.divide(BigDecimal.valueOf(totalTokens), 6, BigDecimal.ROUND_HALF_UP);
    }
    
    @Override
    public String toString() {
        return "NlsHistory{" +
                "historyId=" + historyId +
                ", userId=" + userId +
                ", moduleType='" + moduleType + '\'' +
                ", questionHash='" + questionHash + '\'' +
                ", logDate=" + logDate +
                ", aiModel='" + aiModel + '\'' +
                ", totalTokens=" + getTotalTokens() +
                ", cost=" + cost +
                ", hasQueryParams=" + hasQueryParams() +
                '}';
    }
}
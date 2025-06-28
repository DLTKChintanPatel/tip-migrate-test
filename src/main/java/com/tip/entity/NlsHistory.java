package com.tip.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.persistence.*;
import javax.validation.constraints.*;
import java.math.BigDecimal;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.time.LocalDateTime;
import java.util.Map;

/**
 * JPA Entity for Natural Language Search (NLS) query history.
 * 
 * This entity tracks all user queries for caching, analytics, and cost management.
 * It stores both the original natural language query and the generated query parameters
 * in JSON format, along with AI service metrics like token usage and cost.
 * 
 * Features:
 * - Question hash-based caching for performance
 * - JSON handling for query parameters with type safety
 * - AI cost tracking and metrics
 * - Automatic timestamp management
 * - User activity tracking across modules
 * 
 * @author TIP Smart Search Team
 * @version 1.0
 */
@Entity
@Table(name = "nls_history")
public class NlsHistory {
    
    private static final Logger logger = LoggerFactory.getLogger(NlsHistory.class);
    private static final ObjectMapper objectMapper = new ObjectMapper();
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "history_id")
    private Long historyId;
    
    /**
     * ID of the user who made the query.
     * References the TIP user system (AC_IDS table).
     */
    @Column(name = "user_id", nullable = false)
    @NotNull(message = "User ID cannot be null")
    private Long userId;
    
    /**
     * Module type being searched (e.g., 'NC', 'IP', 'DM').
     * Must match one of the valid TIP module types.
     */
    @Column(name = "module_type", nullable = false, length = 10)
    @NotBlank(message = "Module type cannot be blank")
    @Pattern(
        regexp = "^(NC|IP|DM|CA|AM|CM|RM|SM|GT|TM|RI|WI|SPC|SFE|TC|CH|FAI)$",
        message = "Module type must be one of: NC, IP, DM, CA, AM, CM, RM, SM, GT, TM, RI, WI, SPC, SFE, TC, CH, FAI"
    )
    private String moduleType;
    
    /**
     * Original natural language query from the user.
     * Stored for history display and analytics.
     */
    @Column(name = "question", nullable = false, columnDefinition = "NVARCHAR(MAX)")
    @NotBlank(message = "Question cannot be blank")
    @Size(max = 10000, message = "Question must not exceed 10,000 characters")
    private String question;
    
    /**
     * SHA-256 hash of the question for fast caching lookups.
     * Generated automatically from the question text.
     */
    @Column(name = "question_hash", nullable = false, length = 64)
    @NotBlank(message = "Question hash cannot be blank")
    @Size(min = 64, max = 64, message = "Question hash must be exactly 64 characters")
    private String questionHash;
    
    /**
     * Generated query parameters stored as JSON.
     * Contains the structured parameters that were generated from the natural language query.
     */
    @Column(name = "query_params", columnDefinition = "NVARCHAR(MAX)")
    @Size(max = 50000, message = "Query parameters must not exceed 50,000 characters")
    private String queryParams;
    
    /**
     * Timestamp when the query was made.
     * Automatically set via @PrePersist lifecycle hook.
     */
    @Column(name = "log_date", nullable = false)
    private LocalDateTime logDate;
    
    /**
     * Name/version of the AI model used for processing.
     * Examples: 'gpt-35-turbo', 'gpt-4', etc.
     */
    @Column(name = "ai_model", length = 50)
    @Size(max = 50, message = "AI model name must not exceed 50 characters")
    private String aiModel;
    
    /**
     * Number of prompt tokens used in the AI request.
     * Used for cost calculation and performance monitoring.
     */
    @Column(name = "prompt_tokens")
    @Min(value = 0, message = "Prompt tokens must be non-negative")
    private Integer promptTokens;
    
    /**
     * Number of completion tokens used in the AI request.
     * Used for cost calculation and performance monitoring.
     */
    @Column(name = "completion_tokens")
    @Min(value = 0, message = "Completion tokens must be non-negative")
    private Integer completionTokens;
    
    /**
     * Cost in USD for the AI request.
     * Calculated based on token usage and model pricing.
     */
    @Column(name = "cost", precision = 10, scale = 4)
    @DecimalMin(value = "0.0", message = "Cost must be non-negative")
    @Digits(integer = 6, fraction = 4, message = "Cost must have at most 6 integer digits and 4 decimal places")
    private BigDecimal cost;
    
    // ============================================================================
    // CONSTRUCTORS
    // ============================================================================
    
    /**
     * Default constructor required by JPA.
     */
    public NlsHistory() {
    }
    
    /**
     * Convenience constructor for creating new history entries.
     * 
     * @param userId The ID of the user making the query
     * @param moduleType The module being searched
     * @param question The natural language question
     */
    public NlsHistory(Long userId, String moduleType, String question) {
        this.userId = userId;
        this.moduleType = moduleType;
        this.question = question;
        this.questionHash = generateQuestionHash(question);
    }
    
    // ============================================================================
    // JPA LIFECYCLE HOOKS
    // ============================================================================
    
    /**
     * JPA lifecycle hook called before persisting a new entity.
     * Automatically sets log_date and generates question_hash if not set.
     */
    @PrePersist
    protected void onCreate() {
        if (this.logDate == null) {
            this.logDate = LocalDateTime.now();
        }
        
        if (this.questionHash == null && this.question != null) {
            this.questionHash = generateQuestionHash(this.question);
        }
    }
    
    // ============================================================================
    // BUSINESS METHODS
    // ============================================================================
    
    /**
     * Generates a SHA-256 hash of the question for caching purposes.
     * The hash is used to quickly identify duplicate questions for the same user and module.
     * 
     * @param question The question to hash
     * @return SHA-256 hash as a hexadecimal string
     */
    public static String generateQuestionHash(String question) {
        if (question == null || question.trim().isEmpty()) {
            throw new IllegalArgumentException("Question cannot be null or empty for hashing");
        }
        
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] hash = digest.digest(question.toLowerCase().trim().getBytes("UTF-8"));
            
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
            logger.error("Error generating question hash", e);
            throw new RuntimeException("Failed to generate question hash", e);
        }
    }
    
    /**
     * Sets query parameters from a Map object by converting it to JSON.
     * 
     * @param params The query parameters as a Map
     * @throws RuntimeException if JSON serialization fails
     */
    public void setQueryParamsFromMap(Map<String, Object> params) {
        if (params == null) {
            this.queryParams = null;
            return;
        }
        
        try {
            this.queryParams = objectMapper.writeValueAsString(params);
        } catch (JsonProcessingException e) {
            logger.error("Error serializing query parameters to JSON", e);
            throw new RuntimeException("Failed to serialize query parameters", e);
        }
    }
    
    /**
     * Gets query parameters as a Map object by parsing the JSON.
     * 
     * @return The query parameters as a Map, or null if not set
     * @throws RuntimeException if JSON deserialization fails
     */
    @JsonIgnore
    public Map<String, Object> getQueryParamsAsMap() {
        if (queryParams == null || queryParams.trim().isEmpty()) {
            return null;
        }
        
        try {
            TypeReference<Map<String, Object>> typeRef = new TypeReference<Map<String, Object>>() {};
            return objectMapper.readValue(queryParams, typeRef);
        } catch (JsonProcessingException e) {
            logger.error("Error deserializing query parameters from JSON: {}", queryParams, e);
            throw new RuntimeException("Failed to deserialize query parameters", e);
        }
    }
    
    /**
     * Calculates the total tokens used (prompt + completion).
     * 
     * @return Total token count, or null if either value is null
     */
    @JsonIgnore
    public Integer getTotalTokens() {
        if (promptTokens == null || completionTokens == null) {
            return null;
        }
        return promptTokens + completionTokens;
    }
    
    /**
     * Calculates cost per token if both cost and total tokens are available.
     * 
     * @return Cost per token in USD, or null if calculation not possible
     */
    @JsonIgnore
    public BigDecimal getCostPerToken() {
        Integer totalTokens = getTotalTokens();
        if (cost == null || totalTokens == null || totalTokens == 0) {
            return null;
        }
        return cost.divide(BigDecimal.valueOf(totalTokens), 8, BigDecimal.ROUND_HALF_UP);
    }
    
    /**
     * Checks if this history entry represents a cached result.
     * A query is considered cached if it has query parameters but no AI metrics.
     * 
     * @return true if this appears to be a cached result
     */
    @JsonIgnore
    public boolean isCachedResult() {
        return queryParams != null && 
               (promptTokens == null || promptTokens == 0) && 
               (completionTokens == null || completionTokens == 0);
    }
    
    /**
     * Creates a summary string of this history entry for logging/debugging.
     * 
     * @return A concise summary of this history entry
     */
    public String getSummary() {
        return String.format("NlsHistory[id=%d, user=%d, module=%s, question='%.50s...', tokens=%s, cost=%s]",
            historyId, userId, moduleType, 
            question != null ? question.replace('\n', ' ') : "null",
            getTotalTokens(), cost);
    }
    
    // ============================================================================
    // GETTERS AND SETTERS
    // ============================================================================
    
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
        // Automatically regenerate hash when question changes
        if (question != null) {
            this.questionHash = generateQuestionHash(question);
        }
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
    
    // ============================================================================
    // OBJECT METHODS
    // ============================================================================
    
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
                ", questionHash='" + questionHash + '\'' +
                ", logDate=" + logDate +
                ", aiModel='" + aiModel + '\'' +
                ", totalTokens=" + getTotalTokens() +
                ", cost=" + cost +
                '}';
    }
}
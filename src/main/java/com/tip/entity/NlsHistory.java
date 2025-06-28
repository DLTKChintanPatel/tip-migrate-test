package com.tip.entity;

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
    }
}
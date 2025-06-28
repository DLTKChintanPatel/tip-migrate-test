// LINT_TAG B0977963F240C51F313946E58225A6A1F252D448D32ACB1F0B103C256E634EA4
/*
 * Natural Language Search (NLS) Prompt Entity
 * 
 * Stores AI system prompts for different modules in the TIP system.
 * Supports versioning through the is_active flag.
 */
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.*;
import java.time.LocalDateTime;

/**
 * Entity representing system prompts for Natural Language Search functionality.
 * Each module (NC, IP, DM, etc.) can have its own customized AI system prompt.
 * 
 * @author Agent 4 - REST API Agent
 */
@Entity
@Table(name = "nls_prompts")
public class NlsPrompt extends DomainBase {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "prompt_id")
    private Long promptId;
    
    @Column(name = "module_type", nullable = false, length = 10)
    private String moduleType;
    
    @Column(name = "prompt_text", nullable = false, columnDefinition = "NVARCHAR(MAX)")
    private String promptText;
    
    @Column(name = "is_active", nullable = false)
    private Boolean isActive;
    
    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;
    
    @Column(name = "created_by")
    private Long createdBy;
    
    @Column(name = "modified_at")
    private LocalDateTime modifiedAt;
    
    @Column(name = "modified_by")
    private Long modifiedBy;
    
    /**
     * Default constructor
     */
    public NlsPrompt() {
        this.isActive = true;
        this.createdAt = LocalDateTime.now();
        this.modifiedAt = LocalDateTime.now();
    }
    
    /**
     * Constructor with all fields
     */
    public NlsPrompt(Long promptId, String moduleType, String promptText, Boolean isActive,
                     LocalDateTime createdAt, Long createdBy, LocalDateTime modifiedAt, Long modifiedBy) {
        this.promptId = promptId;
        this.moduleType = moduleType;
        this.promptText = promptText;
        this.isActive = isActive;
        this.createdAt = createdAt;
        this.createdBy = createdBy;
        this.modifiedAt = modifiedAt;
        this.modifiedBy = modifiedBy;
    }
    
    // Getters and Setters
    
    public Long getPromptId() {
        return promptId;
    }
    
    public void setPromptId(Long promptId) {
        this.promptId = promptId;
    }
    
    public String getModuleType() {
        return moduleType;
    }
    
    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }
    
    public String getPromptText() {
        return promptText;
    }
    
    public void setPromptText(String promptText) {
        this.promptText = promptText;
    }
    
    public Boolean getIsActive() {
        return isActive;
    }
    
    public void setIsActive(Boolean isActive) {
        this.isActive = isActive;
    }
    
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
    
    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
    
    public Long getCreatedBy() {
        return createdBy;
    }
    
    public void setCreatedBy(Long createdBy) {
        this.createdBy = createdBy;
    }
    
    public LocalDateTime getModifiedAt() {
        return modifiedAt;
    }
    
    public void setModifiedAt(LocalDateTime modifiedAt) {
        this.modifiedAt = modifiedAt;
    }
    
    public Long getModifiedBy() {
        return modifiedBy;
    }
    
    public void setModifiedBy(Long modifiedBy) {
        this.modifiedBy = modifiedBy;
    }
    
    /**
     * Updates the modified timestamp when the entity is updated
     */
    @PreUpdate
    protected void onUpdate() {
        this.modifiedAt = LocalDateTime.now();
    }
    
    /**
     * Sets creation and modification timestamps when the entity is first persisted
     */
    @PrePersist
    protected void onCreate() {
        if (this.createdAt == null) {
            this.createdAt = LocalDateTime.now();
        }
        if (this.modifiedAt == null) {
            this.modifiedAt = LocalDateTime.now();
        }
        if (this.isActive == null) {
            this.isActive = true;
        }
    }
    
    @Override
    public String toString() {
        return "NlsPrompt{" +
                "promptId=" + promptId +
                ", moduleType='" + moduleType + '\'' +
                ", promptText='" + (promptText != null ? promptText.substring(0, Math.min(50, promptText.length())) + "..." : "null") + '\'' +
                ", isActive=" + isActive +
                ", createdAt=" + createdAt +
                ", createdBy=" + createdBy +
                ", modifiedAt=" + modifiedAt +
                ", modifiedBy=" + modifiedBy +
                '}';
    }
}
package com.tip.entity;

import javax.persistence.*;
import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;
import javax.validation.constraints.Pattern;
import java.time.LocalDateTime;

/**
 * JPA entity for nls_prompts table
 * Stores system prompts for AI processing by module type
 */
@Entity
@Table(name = "nls_prompts")
public class NlsPrompt {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "prompt_id")
    private Long promptId;

    @NotBlank(message = "Module type is required")
    @Pattern(regexp = "^(NC|IP|DM|CA|AM|CM|RM|SM|GT|TM|RI|WI|SPC|SFE|TC|CH|FAI)$", 
             message = "Invalid module type")
    @Column(name = "module_type", length = 10, nullable = false)
    private String moduleType;

    @NotBlank(message = "Prompt text is required")
    @Column(name = "prompt_text", columnDefinition = "NVARCHAR(MAX)", nullable = false)
    private String promptText;

    @NotNull(message = "Active status is required")
    @Column(name = "is_active", nullable = false)
    private Boolean isActive = true;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "created_by")
    private Long createdBy;

    @Column(name = "modified_at")
    private LocalDateTime modifiedAt;

    @Column(name = "modified_by")
    private Long modifiedBy;

    // Constructors
    public NlsPrompt() {}

    public NlsPrompt(String moduleType, String promptText, Boolean isActive) {
        this.moduleType = moduleType;
        this.promptText = promptText;
        this.isActive = isActive;
    }

    // JPA lifecycle methods
    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        modifiedAt = LocalDateTime.now();
    }

    // Getters and setters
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

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;

        NlsPrompt nlsPrompt = (NlsPrompt) o;

        return promptId != null ? promptId.equals(nlsPrompt.promptId) : nlsPrompt.promptId == null;
    }

    @Override
    public int hashCode() {
        return promptId != null ? promptId.hashCode() : 0;
    }

    @Override
    public String toString() {
        return "NlsPrompt{" +
                "promptId=" + promptId +
                ", moduleType='" + moduleType + '\'' +
                ", promptText='" + (promptText != null ? promptText.substring(0, Math.min(50, promptText.length())) + "..." : null) + '\'' +
                ", isActive=" + isActive +
                ", createdAt=" + createdAt +
                '}';
    }
}
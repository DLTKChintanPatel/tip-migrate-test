package com.tip.entity;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.persistence.*;
import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;
import javax.validation.constraints.Size;
import java.time.LocalDateTime;

/**
 * JPA Entity for NLS (Natural Language Search) System Prompts
 * 
 * This entity stores AI system prompts for different modules in the TIP system.
 * Each module can have multiple prompts, but only one should be active at a time.
 * 
 * @author Backend Core Services Agent
 * @version 1.0
 */
@Entity
@Table(name = "nls_prompts")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class NlsPrompt {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "prompt_id")
    private Long promptId;
    
    @NotBlank(message = "Module type cannot be blank")
    @Size(max = 10, message = "Module type cannot exceed 10 characters")
    @Column(name = "module_type", nullable = false, length = 10)
    private String moduleType;
    
    @NotBlank(message = "Prompt text cannot be blank")
    @Column(name = "prompt_text", nullable = false, columnDefinition = "NVARCHAR(MAX)")
    private String promptText;
    
    @NotNull(message = "Is active flag cannot be null")
    @Column(name = "is_active", nullable = false)
    private Boolean isActive = true;
    
    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;
    
    @Column(name = "created_by")
    private Long createdBy;
    
    @Column(name = "modified_at", nullable = false)
    private LocalDateTime modifiedAt;
    
    @Column(name = "modified_by")
    private Long modifiedBy;
    
    /**
     * JPA lifecycle hook to set timestamps on entity creation
     */
    @PrePersist
    protected void onCreate() {
        LocalDateTime now = LocalDateTime.now();
        createdAt = now;
        if (modifiedAt == null) {
            modifiedAt = now;
        }
    }
    
    /**
     * JPA lifecycle hook to update timestamp on entity modification
     */
    @PreUpdate
    protected void onUpdate() {
        modifiedAt = LocalDateTime.now();
    }
    
    /**
     * Check if this prompt is currently active
     * @return true if the prompt is active, false otherwise
     */
    public boolean isCurrentlyActive() {
        return Boolean.TRUE.equals(isActive);
    }
    
    /**
     * Activate this prompt (convenience method)
     */
    public void activate() {
        this.isActive = true;
    }
    
    /**
     * Deactivate this prompt (convenience method)
     */
    public void deactivate() {
        this.isActive = false;
    }
    
    /**
     * Get the module type in uppercase for consistency
     * @return module type in uppercase
     */
    public String getModuleTypeUpperCase() {
        return moduleType != null ? moduleType.toUpperCase() : null;
    }
    
    /**
     * Check if the prompt text exceeds a certain length threshold
     * @param threshold the length threshold to check against
     * @return true if prompt text exceeds threshold, false otherwise
     */
    public boolean isPromptTextLengthExceeding(int threshold) {
        return promptText != null && promptText.length() > threshold;
    }
    
    /**
     * Get a truncated version of the prompt text for display purposes
     * @param maxLength maximum length of the truncated text
     * @return truncated prompt text with ellipsis if truncated
     */
    public String getTruncatedPromptText(int maxLength) {
        if (promptText == null) {
            return null;
        }
        if (promptText.length() <= maxLength) {
            return promptText;
        }
        return promptText.substring(0, maxLength - 3) + "...";
    }
    
    @Override
    public String toString() {
        return "NlsPrompt{" +
                "promptId=" + promptId +
                ", moduleType='" + moduleType + '\'' +
                ", isActive=" + isActive +
                ", createdAt=" + createdAt +
                ", modifiedAt=" + modifiedAt +
                ", promptTextLength=" + (promptText != null ? promptText.length() : 0) +
                '}';
    }
}
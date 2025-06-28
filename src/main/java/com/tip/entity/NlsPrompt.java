package com.tip.entity;

import javax.persistence.*;
import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;
import javax.validation.constraints.Pattern;
import javax.validation.constraints.Size;
import java.time.LocalDateTime;

/**
 * JPA Entity for Natural Language Search (NLS) system prompts.
 * 
 * This entity stores AI system prompts for different TIP modules, enabling
 * the Smart Search feature to provide context-aware natural language processing.
 * Each module (NC, IP, DM, etc.) can have its own specialized prompt with
 * module-specific field descriptions and business logic.
 * 
 * Features:
 * - Module-specific prompts with validation
 * - Version control through is_active flag
 * - Automatic timestamp management via lifecycle hooks
 * - Support for template variables ({{userId}}, {{businessUnit}})
 * 
 * @author TIP Smart Search Team
 * @version 1.0
 */
@Entity
@Table(name = "nls_prompts")
public class NlsPrompt {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "prompt_id")
    private Long promptId;
    
    /**
     * Module type identifier (e.g., 'NC', 'IP', 'DM').
     * Must be one of the valid TIP module types.
     */
    @Column(name = "module_type", nullable = false, length = 10)
    @NotBlank(message = "Module type cannot be blank")
    @Pattern(
        regexp = "^(NC|IP|DM|CA|AM|CM|RM|SM|GT|TM|RI|WI|SPC|SFE|TC|CH|FAI)$",
        message = "Module type must be one of: NC, IP, DM, CA, AM, CM, RM, SM, GT, TM, RI, WI, SPC, SFE, TC, CH, FAI"
    )
    private String moduleType;
    
    /**
     * The AI system prompt text containing instructions for natural language processing.
     * Can include template variables like {{userId}} and {{businessUnit}} that will
     * be replaced at runtime with actual user context.
     */
    @Column(name = "prompt_text", nullable = false, columnDefinition = "NVARCHAR(MAX)")
    @NotBlank(message = "Prompt text cannot be blank")
    @Size(min = 50, max = 100000, message = "Prompt text must be between 50 and 100,000 characters")
    private String promptText;
    
    /**
     * Active flag for version control. Only one prompt per module should be active.
     * Allows for prompt versioning and rollback capabilities.
     */
    @Column(name = "is_active", nullable = false)
    @NotNull(message = "Active flag cannot be null")
    private Boolean isActive = true;
    
    /**
     * Timestamp when the prompt was created.
     * Automatically set via @PrePersist lifecycle hook.
     */
    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;
    
    /**
     * ID of the user who created this prompt.
     * Should reference the AC_IDS table but stored as BIGINT for flexibility.
     */
    @Column(name = "created_by")
    private Long createdBy;
    
    /**
     * Timestamp when the prompt was last modified.
     * Automatically updated via @PreUpdate lifecycle hook.
     */
    @Column(name = "modified_at")
    private LocalDateTime modifiedAt;
    
    /**
     * ID of the user who last modified this prompt.
     * Should reference the AC_IDS table but stored as BIGINT for flexibility.
     */
    @Column(name = "modified_by")
    private Long modifiedBy;
    
    // ============================================================================
    // CONSTRUCTORS
    // ============================================================================
    
    /**
     * Default constructor required by JPA.
     */
    public NlsPrompt() {
    }
    
    /**
     * Convenience constructor for creating new prompts.
     * 
     * @param moduleType The module type (e.g., 'NC', 'IP')
     * @param promptText The AI system prompt text
     * @param createdBy The ID of the user creating this prompt
     */
    public NlsPrompt(String moduleType, String promptText, Long createdBy) {
        this.moduleType = moduleType;
        this.promptText = promptText;
        this.createdBy = createdBy;
        this.isActive = true;
    }
    
    // ============================================================================
    // JPA LIFECYCLE HOOKS
    // ============================================================================
    
    /**
     * JPA lifecycle hook called before persisting a new entity.
     * Automatically sets created_at and modified_at timestamps.
     */
    @PrePersist
    protected void onCreate() {
        LocalDateTime now = LocalDateTime.now();
        this.createdAt = now;
        if (this.modifiedAt == null) {
            this.modifiedAt = now;
        }
    }
    
    /**
     * JPA lifecycle hook called before updating an existing entity.
     * Automatically updates the modified_at timestamp.
     */
    @PreUpdate
    protected void onUpdate() {
        this.modifiedAt = LocalDateTime.now();
    }
    
    // ============================================================================
    // BUSINESS METHODS
    // ============================================================================
    
    /**
     * Creates a copy of this prompt for versioning purposes.
     * The copy will have a null ID (for new persistence) and updated timestamps.
     * 
     * @param modifiedBy The ID of the user creating the new version
     * @return A new NlsPrompt instance that's a copy of this one
     */
    public NlsPrompt createNewVersion(Long modifiedBy) {
        NlsPrompt newVersion = new NlsPrompt();
        newVersion.moduleType = this.moduleType;
        newVersion.promptText = this.promptText;
        newVersion.isActive = false; // New versions start inactive
        newVersion.createdBy = modifiedBy;
        newVersion.modifiedBy = modifiedBy;
        return newVersion;
    }
    
    /**
     * Deactivates this prompt, typically when a new version becomes active.
     * 
     * @param modifiedBy The ID of the user deactivating this prompt
     */
    public void deactivate(Long modifiedBy) {
        this.isActive = false;
        this.modifiedBy = modifiedBy;
        this.modifiedAt = LocalDateTime.now();
    }
    
    /**
     * Activates this prompt, typically when rolling back to a previous version.
     * 
     * @param modifiedBy The ID of the user activating this prompt
     */
    public void activate(Long modifiedBy) {
        this.isActive = true;
        this.modifiedBy = modifiedBy;
        this.modifiedAt = LocalDateTime.now();
    }
    
    /**
     * Processes the prompt text by replacing template variables with actual values.
     * 
     * @param userId The current user ID to replace {{userId}} template
     * @param businessUnit The current business unit to replace {{businessUnit}} template
     * @return The processed prompt text with variables replaced
     */
    public String getProcessedPromptText(String userId, String businessUnit) {
        if (promptText == null) {
            return null;
        }
        
        return promptText
            .replace("{{userId}}", userId != null ? userId : "unknown")
            .replace("{{businessUnit}}", businessUnit != null ? businessUnit : "unknown");
    }
    
    // ============================================================================
    // GETTERS AND SETTERS
    // ============================================================================
    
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
    
    // ============================================================================
    // OBJECT METHODS
    // ============================================================================
    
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
                ", isActive=" + isActive +
                ", createdAt=" + createdAt +
                ", modifiedAt=" + modifiedAt +
                '}';
    }
}
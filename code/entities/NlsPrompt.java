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
 * JPA Entity for NLS_PROMPTS table
 * Stores AI system prompts for different TIP modules
 * 
 * @author Agent 2 - JPA Entity and Repository Agent
 * @version 1.0
 * @since 2025-06-28
 */
@Entity
@Table(name = "NLS_PROMPTS")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class NlsPrompt {

    /**
     * Primary key - auto-increment identity column
     */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "PROMPT_ID")
    private Long promptId;

    /**
     * Module type identifier (NC, IP, DM, etc.)
     * Must be one of the valid TIP module types
     */
    @NotBlank(message = "Module type cannot be blank")
    @Size(max = 10, message = "Module type must not exceed 10 characters")
    @Column(name = "MODULE_TYPE", nullable = false, length = 10)
    private String moduleType;

    /**
     * System prompt text for AI processing
     * Contains instructions for natural language query processing
     */
    @NotBlank(message = "Prompt text cannot be blank")
    @Lob
    @Column(name = "PROMPT_TEXT", nullable = false, columnDefinition = "NVARCHAR(MAX)")
    private String promptText;

    /**
     * Active status flag
     * Only active prompts are used for processing
     */
    @NotNull(message = "Active status must be specified")
    @Column(name = "IS_ACTIVE", nullable = false)
    private Boolean isActive = true;

    /**
     * Creation timestamp
     */
    @Column(name = "CREATED_AT", nullable = false)
    private LocalDateTime createdAt;

    /**
     * User ID who created this prompt
     */
    @Column(name = "CREATED_BY")
    private Long createdBy;

    /**
     * Last modification timestamp
     */
    @Column(name = "MODIFIED_AT")
    private LocalDateTime modifiedAt;

    /**
     * User ID who last modified this prompt
     */
    @Column(name = "MODIFIED_BY")
    private Long modifiedBy;

    /**
     * Business primary key following TIP conventions
     * Used for application logic and cross-references
     */
    @NotNull(message = "Business PK must be specified")
    @Column(name = "NLS_PROMPTS_PK", nullable = false, unique = true)
    private Long nlsPromptsPk;

    /**
     * JPA lifecycle callback - set creation timestamp
     */
    @PrePersist
    protected void onCreate() {
        LocalDateTime now = LocalDateTime.now();
        this.createdAt = now;
        if (this.modifiedAt == null) {
            this.modifiedAt = now;
        }
        if (this.isActive == null) {
            this.isActive = true;
        }
    }

    /**
     * JPA lifecycle callback - update modification timestamp
     */
    @PreUpdate
    protected void onUpdate() {
        this.modifiedAt = LocalDateTime.now();
    }

    /**
     * Check if this prompt is active and can be used for processing
     * 
     * @return true if active, false otherwise
     */
    public boolean isActive() {
        return Boolean.TRUE.equals(this.isActive);
    }

    /**
     * Convenience method to get display-friendly module type
     * 
     * @return module type description
     */
    public String getModuleTypeDescription() {
        if (moduleType == null) return "Unknown";
        
        switch (moduleType.toUpperCase()) {
            case "NC": return "Nonconformance";
            case "IP": return "Inspection Process";
            case "DM": return "Document Management";
            case "CA": return "Corrective Action";
            case "AM": return "Asset Management";
            case "CM": return "Configuration Management";
            case "RM": return "Risk Management";
            case "SM": return "Supplier Management";
            case "GT": return "Gage Tracking";
            case "TM": return "Training Management";
            case "RI": return "Receiving Inspection";
            case "WI": return "Work Instructions";
            case "SPC": return "Statistical Process Control";
            case "SFE": return "Shop Floor Execution";
            case "TC": return "Test Certificates";
            case "CH": return "Change Control";
            case "FAI": return "First Article Inspection";
            default: return moduleType;
        }
    }

    /**
     * Get a truncated version of the prompt text for display purposes
     * 
     * @param maxLength maximum length of truncated text
     * @return truncated prompt text
     */
    public String getTruncatedPromptText(int maxLength) {
        if (promptText == null) return "";
        if (promptText.length() <= maxLength) return promptText;
        return promptText.substring(0, maxLength - 3) + "...";
    }

    @Override
    public String toString() {
        return String.format("NlsPrompt{promptId=%d, moduleType='%s', isActive=%s, createdAt=%s}", 
                           promptId, moduleType, isActive, createdAt);
    }
}
// LINT_TAG B0977963F240C51F313946E58225A6A1F252D448D32ACB1F0B103C256E634EA4
/*
 * Natural Language Search (NLS) Settings Entity
 * 
 * Stores configuration settings for the NLS system.
 * Supports both global and module-specific settings.
 */
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.*;
import java.time.LocalDateTime;

/**
 * Entity representing configuration settings for Natural Language Search.
 * Supports both global settings (module_type = null) and module-specific settings.
 * 
 * @author Agent 4 - REST API Agent
 */
@Entity
@Table(name = "nls_settings")
public class NlsSetting extends DomainBase {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "setting_id")
    private Long settingId;
    
    @Column(name = "name", nullable = false, length = 100)
    private String name;
    
    @Column(name = "value", nullable = false, columnDefinition = "NVARCHAR(MAX)")
    private String value;
    
    @Column(name = "module_type", length = 10)
    private String moduleType;
    
    @Column(name = "description", length = 500)
    private String description;
    
    @Column(name = "modified_at", nullable = false)
    private LocalDateTime modifiedAt;
    
    @Column(name = "modified_by")
    private Long modifiedBy;
    
    /**
     * Default constructor
     */
    public NlsSetting() {
        this.modifiedAt = LocalDateTime.now();
    }
    
    /**
     * Constructor with all fields
     */
    public NlsSetting(Long settingId, String name, String value, String moduleType,
                     String description, LocalDateTime modifiedAt, Long modifiedBy) {
        this.settingId = settingId;
        this.name = name;
        this.value = value;
        this.moduleType = moduleType;
        this.description = description;
        this.modifiedAt = modifiedAt;
        this.modifiedBy = modifiedBy;
    }
    
    /**
     * Constructor for creating global settings
     */
    public NlsSetting(String name, String value, String description) {
        this.name = name;
        this.value = value;
        this.description = description;
        this.moduleType = null; // Global setting
        this.modifiedAt = LocalDateTime.now();
    }
    
    /**
     * Constructor for creating module-specific settings
     */
    public NlsSetting(String name, String value, String moduleType, String description) {
        this.name = name;
        this.value = value;
        this.moduleType = moduleType;
        this.description = description;
        this.modifiedAt = LocalDateTime.now();
    }
    
    // Getters and Setters
    
    public Long getSettingId() {
        return settingId;
    }
    
    public void setSettingId(Long settingId) {
        this.settingId = settingId;
    }
    
    public String getName() {
        return name;
    }
    
    public void setName(String name) {
        this.name = name;
    }
    
    public String getValue() {
        return value;
    }
    
    public void setValue(String value) {
        this.value = value;
    }
    
    public String getModuleType() {
        return moduleType;
    }
    
    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }
    
    public String getDescription() {
        return description;
    }
    
    public void setDescription(String description) {
        this.description = description;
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
     * Checks if this is a global setting (module_type is null)
     */
    public boolean isGlobalSetting() {
        return this.moduleType == null;
    }
    
    /**
     * Checks if this is a module-specific setting
     */
    public boolean isModuleSpecific() {
        return this.moduleType != null;
    }
    
    /**
     * Updates the modified timestamp when the entity is updated
     */
    @PreUpdate
    protected void onUpdate() {
        this.modifiedAt = LocalDateTime.now();
    }
    
    /**
     * Sets the modification timestamp when the entity is first persisted
     */
    @PrePersist
    protected void onCreate() {
        if (this.modifiedAt == null) {
            this.modifiedAt = LocalDateTime.now();
        }
    }
    
    @Override
    public String toString() {
        return "NlsSetting{" +
                "settingId=" + settingId +
                ", name='" + name + '\'' +
                ", value='" + value + '\'' +
                ", moduleType='" + moduleType + '\'' +
                ", description='" + description + '\'' +
                ", modifiedAt=" + modifiedAt +
                ", modifiedBy=" + modifiedBy +
                '}';
    }
}
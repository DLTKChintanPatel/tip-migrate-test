package com.tip.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;

import javax.persistence.*;
import javax.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * JPA Entity for Natural Language Search (NLS) configuration settings.
 * 
 * This entity stores configuration settings for the NLS system, supporting both
 * global settings (module_type = null) and module-specific settings. Settings
 * can be used to configure AI parameters, security limits, caching behavior,
 * and other system behaviors.
 * 
 * Features:
 * - Global and module-specific configuration support
 * - Type-safe value conversion methods
 * - Automatic timestamp management
 * - Unique constraint prevents duplicate settings per module
 * - Support for hierarchical setting resolution (module -> global)
 * 
 * @author TIP Smart Search Team
 * @version 1.0
 */
@Entity
@Table(name = "nls_settings")
public class NlsSetting {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "setting_id")
    private Long settingId;
    
    /**
     * Setting name (e.g., 'ai.max_tokens', 'cache.ttl_hours').
     * Should follow a hierarchical naming convention using dots.
     */
    @Column(name = "name", nullable = false, length = 100)
    @NotBlank(message = "Setting name cannot be blank")
    @Size(max = 100, message = "Setting name must not exceed 100 characters")
    @Pattern(
        regexp = "^[a-zA-Z][a-zA-Z0-9._-]*$",
        message = "Setting name must start with a letter and contain only letters, numbers, dots, underscores, and hyphens"
    )
    private String name;
    
    /**
     * Setting value stored as string.
     * Can represent any data type - use conversion methods for type safety.
     */
    @Column(name = "value", nullable = false, columnDefinition = "NVARCHAR(MAX)")
    @NotBlank(message = "Setting value cannot be blank")
    @Size(max = 10000, message = "Setting value must not exceed 10,000 characters")
    private String value;
    
    /**
     * Module type for module-specific settings.
     * NULL for global settings that apply to all modules.
     */
    @Column(name = "module_type", length = 10)
    @Pattern(
        regexp = "^(NC|IP|DM|CA|AM|CM|RM|SM|GT|TM|RI|WI|SPC|SFE|TC|CH|FAI)?$",
        message = "Module type must be one of: NC, IP, DM, CA, AM, CM, RM, SM, GT, TM, RI, WI, SPC, SFE, TC, CH, FAI, or null for global"
    )
    private String moduleType;
    
    /**
     * Human-readable description of what this setting controls.
     * Used for administration and documentation purposes.
     */
    @Column(name = "description", length = 500)
    @Size(max = 500, message = "Description must not exceed 500 characters")
    private String description;
    
    /**
     * Timestamp when the setting was last modified.
     * Automatically updated via @PreUpdate and @PrePersist lifecycle hooks.
     */
    @Column(name = "modified_at", nullable = false)
    private LocalDateTime modifiedAt;
    
    /**
     * ID of the user who last modified this setting.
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
    public NlsSetting() {
    }
    
    /**
     * Constructor for creating a global setting.
     * 
     * @param name The setting name
     * @param value The setting value
     * @param description Optional description
     * @param modifiedBy The ID of the user creating this setting
     */
    public NlsSetting(String name, String value, String description, Long modifiedBy) {
        this.name = name;
        this.value = value;
        this.description = description;
        this.modifiedBy = modifiedBy;
        this.moduleType = null; // Global setting
    }
    
    /**
     * Constructor for creating a module-specific setting.
     * 
     * @param name The setting name
     * @param value The setting value
     * @param moduleType The module this setting applies to
     * @param description Optional description
     * @param modifiedBy The ID of the user creating this setting
     */
    public NlsSetting(String name, String value, String moduleType, String description, Long modifiedBy) {
        this.name = name;
        this.value = value;
        this.moduleType = moduleType;
        this.description = description;
        this.modifiedBy = modifiedBy;
    }
    
    // ============================================================================
    // JPA LIFECYCLE HOOKS
    // ============================================================================
    
    /**
     * JPA lifecycle hook called before persisting a new entity.
     * Automatically sets modified_at timestamp.
     */
    @PrePersist
    protected void onCreate() {
        this.modifiedAt = LocalDateTime.now();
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
     * Checks if this is a global setting (applies to all modules).
     * 
     * @return true if this is a global setting (moduleType is null)
     */
    @JsonIgnore
    public boolean isGlobalSetting() {
        return moduleType == null;
    }
    
    /**
     * Checks if this is a module-specific setting.
     * 
     * @return true if this is a module-specific setting (moduleType is not null)
     */
    @JsonIgnore
    public boolean isModuleSpecificSetting() {
        return moduleType != null;
    }
    
    /**
     * Gets the setting value as a String (no conversion).
     * 
     * @return The raw string value
     */
    public String getStringValue() {
        return value;
    }
    
    /**
     * Gets the setting value as an Integer.
     * 
     * @return The value as an Integer
     * @throws NumberFormatException if the value cannot be parsed as an integer
     */
    @JsonIgnore
    public Integer getIntegerValue() {
        if (value == null || value.trim().isEmpty()) {
            return null;
        }
        try {
            return Integer.parseInt(value.trim());
        } catch (NumberFormatException e) {
            throw new IllegalArgumentException(
                String.format("Setting '%s' value '%s' cannot be converted to Integer", name, value), e);
        }
    }
    
    /**
     * Gets the setting value as a Long.
     * 
     * @return The value as a Long
     * @throws NumberFormatException if the value cannot be parsed as a long
     */
    @JsonIgnore
    public Long getLongValue() {
        if (value == null || value.trim().isEmpty()) {
            return null;
        }
        try {
            return Long.parseLong(value.trim());
        } catch (NumberFormatException e) {
            throw new IllegalArgumentException(
                String.format("Setting '%s' value '%s' cannot be converted to Long", name, value), e);
        }
    }
    
    /**
     * Gets the setting value as a Double.
     * 
     * @return The value as a Double
     * @throws NumberFormatException if the value cannot be parsed as a double
     */
    @JsonIgnore
    public Double getDoubleValue() {
        if (value == null || value.trim().isEmpty()) {
            return null;
        }
        try {
            return Double.parseDouble(value.trim());
        } catch (NumberFormatException e) {
            throw new IllegalArgumentException(
                String.format("Setting '%s' value '%s' cannot be converted to Double", name, value), e);
        }
    }
    
    /**
     * Gets the setting value as a BigDecimal.
     * 
     * @return The value as a BigDecimal
     * @throws NumberFormatException if the value cannot be parsed as a decimal
     */
    @JsonIgnore
    public BigDecimal getBigDecimalValue() {
        if (value == null || value.trim().isEmpty()) {
            return null;
        }
        try {
            return new BigDecimal(value.trim());
        } catch (NumberFormatException e) {
            throw new IllegalArgumentException(
                String.format("Setting '%s' value '%s' cannot be converted to BigDecimal", name, value), e);
        }
    }
    
    /**
     * Gets the setting value as a Boolean.
     * Accepts 'true', 'false', '1', '0', 'yes', 'no' (case insensitive).
     * 
     * @return The value as a Boolean
     * @throws IllegalArgumentException if the value cannot be parsed as a boolean
     */
    @JsonIgnore
    public Boolean getBooleanValue() {
        if (value == null || value.trim().isEmpty()) {
            return null;
        }
        
        String trimmedValue = value.trim().toLowerCase();
        switch (trimmedValue) {
            case "true":
            case "1":
            case "yes":
            case "on":
                return true;
            case "false":
            case "0":
            case "no":
            case "off":
                return false;
            default:
                throw new IllegalArgumentException(
                    String.format("Setting '%s' value '%s' cannot be converted to Boolean. " +
                        "Valid values are: true, false, 1, 0, yes, no, on, off", name, value));
        }
    }
    
    /**
     * Updates the setting value and modified timestamp.
     * 
     * @param newValue The new value for this setting
     * @param modifiedBy The ID of the user making this change
     */
    public void updateValue(String newValue, Long modifiedBy) {
        this.value = newValue;
        this.modifiedBy = modifiedBy;
        this.modifiedAt = LocalDateTime.now();
    }
    
    /**
     * Creates a copy of this setting for a specific module.
     * Useful for creating module-specific overrides of global settings.
     * 
     * @param targetModuleType The module type for the new setting
     * @param modifiedBy The ID of the user creating this setting
     * @return A new NlsSetting instance that's a copy of this one for the specified module
     */
    public NlsSetting createModuleSpecificCopy(String targetModuleType, Long modifiedBy) {
        NlsSetting copy = new NlsSetting();
        copy.name = this.name;
        copy.value = this.value;
        copy.moduleType = targetModuleType;
        copy.description = this.description;
        copy.modifiedBy = modifiedBy;
        return copy;
    }
    
    /**
     * Gets a display name for this setting including module context.
     * 
     * @return A formatted display name
     */
    @JsonIgnore
    public String getDisplayName() {
        if (isGlobalSetting()) {
            return String.format("%s (Global)", name);
        } else {
            return String.format("%s (%s Module)", name, moduleType);
        }
    }
    
    /**
     * Creates a summary string of this setting for logging/debugging.
     * 
     * @return A concise summary of this setting
     */
    public String getSummary() {
        return String.format("NlsSetting[id=%d, name='%s', module='%s', value='%.50s...']",
            settingId, name, moduleType != null ? moduleType : "GLOBAL", 
            value != null ? value.replace('\n', ' ') : "null");
    }
    
    // ============================================================================
    // GETTERS AND SETTERS
    // ============================================================================
    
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
    
    // ============================================================================
    // OBJECT METHODS
    // ============================================================================
    
    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        
        NlsSetting that = (NlsSetting) o;
        
        return settingId != null ? settingId.equals(that.settingId) : that.settingId == null;
    }
    
    @Override
    public int hashCode() {
        return settingId != null ? settingId.hashCode() : 0;
    }
    
    @Override
    public String toString() {
        return "NlsSetting{" +
                "settingId=" + settingId +
                ", name='" + name + '\'' +
                ", moduleType='" + moduleType + '\'' +
                ", value='" + (value != null && value.length() > 50 ? value.substring(0, 50) + "..." : value) + '\'' +
                ", modifiedAt=" + modifiedAt +
                '}';
    }
}
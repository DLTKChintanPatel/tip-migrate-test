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
 * JPA Entity for NLS_SETTINGS table
 * Stores configuration settings for AI and system behavior
 * Supports both global and module-specific settings
 * 
 * @author Agent 2 - JPA Entity and Repository Agent
 * @version 1.0
 * @since 2025-06-28
 */
@Entity
@Table(name = "NLS_SETTINGS", 
       uniqueConstraints = @UniqueConstraint(
           name = "UK_NLS_SETTINGS_NAME_MODULE", 
           columnNames = {"NAME", "MODULE_TYPE"}
       ))
@Data
@NoArgsConstructor
@AllArgsConstructor
public class NlsSetting {

    /**
     * Primary key - auto-increment identity column
     */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "SETTING_ID")
    private Long settingId;

    /**
     * Setting name/key identifier
     * Examples: ai.max_tokens, ai.temperature, cache.enabled
     */
    @NotBlank(message = "Setting name cannot be blank")
    @Size(max = 100, message = "Setting name must not exceed 100 characters")
    @Column(name = "NAME", nullable = false, length = 100)
    private String name;

    /**
     * Setting value
     * Stored as string but can represent various data types
     */
    @NotBlank(message = "Setting value cannot be blank")
    @Lob
    @Column(name = "VALUE", nullable = false, columnDefinition = "NVARCHAR(MAX)")
    private String value;

    /**
     * Module type this setting applies to
     * NULL for global settings that apply to all modules
     */
    @Size(max = 10, message = "Module type must not exceed 10 characters")
    @Column(name = "MODULE_TYPE", length = 10)
    private String moduleType;

    /**
     * Human-readable description of the setting
     */
    @Size(max = 500, message = "Description must not exceed 500 characters")
    @Column(name = "DESCRIPTION", length = 500)
    private String description;

    /**
     * Last modification timestamp
     */
    @Column(name = "MODIFIED_AT", nullable = false)
    private LocalDateTime modifiedAt;

    /**
     * User ID who last modified this setting
     */
    @Column(name = "MODIFIED_BY")
    private Long modifiedBy;

    /**
     * Business primary key following TIP conventions
     */
    @NotNull(message = "Business PK must be specified")
    @Column(name = "NLS_SETTINGS_PK", nullable = false, unique = true)
    private Long nlsSettingsPk;

    /**
     * JPA lifecycle callback - set modification timestamp
     */
    @PrePersist
    @PreUpdate
    protected void onUpdate() {
        this.modifiedAt = LocalDateTime.now();
    }

    /**
     * Check if this is a global setting (applies to all modules)
     * 
     * @return true if moduleType is null (global setting)
     */
    public boolean isGlobalSetting() {
        return moduleType == null;
    }

    /**
     * Check if this is a module-specific setting
     * 
     * @return true if moduleType is not null (module-specific setting)
     */
    public boolean isModuleSpecific() {
        return moduleType != null;
    }

    /**
     * Get the setting value as an integer
     * 
     * @return integer value, or null if conversion fails
     */
    public Integer getValueAsInteger() {
        if (value == null || value.trim().isEmpty()) {
            return null;
        }
        try {
            return Integer.parseInt(value.trim());
        } catch (NumberFormatException e) {
            return null;
        }
    }

    /**
     * Get the setting value as a double
     * 
     * @return double value, or null if conversion fails
     */
    public Double getValueAsDouble() {
        if (value == null || value.trim().isEmpty()) {
            return null;
        }
        try {
            return Double.parseDouble(value.trim());
        } catch (NumberFormatException e) {
            return null;
        }
    }

    /**
     * Get the setting value as a boolean
     * 
     * @return boolean value (true for "true", "1", "yes", "on" - case insensitive)
     */
    public Boolean getValueAsBoolean() {
        if (value == null || value.trim().isEmpty()) {
            return null;
        }
        String trimmed = value.trim().toLowerCase();
        return "true".equals(trimmed) || "1".equals(trimmed) || 
               "yes".equals(trimmed) || "on".equals(trimmed);
    }

    /**
     * Get the setting value as a long
     * 
     * @return long value, or null if conversion fails
     */
    public Long getValueAsLong() {
        if (value == null || value.trim().isEmpty()) {
            return null;
        }
        try {
            return Long.parseLong(value.trim());
        } catch (NumberFormatException e) {
            return null;
        }
    }

    /**
     * Check if the setting value represents a numeric value
     * 
     * @return true if value can be parsed as a number
     */
    public boolean isNumericValue() {
        return getValueAsDouble() != null;
    }

    /**
     * Check if the setting value represents a boolean value
     * 
     * @return true if value can be interpreted as boolean
     */
    public boolean isBooleanValue() {
        if (value == null || value.trim().isEmpty()) {
            return false;
        }
        String trimmed = value.trim().toLowerCase();
        return "true".equals(trimmed) || "false".equals(trimmed) ||
               "1".equals(trimmed) || "0".equals(trimmed) ||
               "yes".equals(trimmed) || "no".equals(trimmed) ||
               "on".equals(trimmed) || "off".equals(trimmed);
    }

    /**
     * Get module type description for display
     * 
     * @return human-readable module type description, or "Global" for global settings
     */
    public String getModuleTypeDescription() {
        if (moduleType == null) {
            return "Global";
        }
        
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
     * Get a truncated version of the value for display purposes
     * 
     * @param maxLength maximum length of truncated text
     * @return truncated value text
     */
    public String getTruncatedValue(int maxLength) {
        if (value == null) return "";
        if (value.length() <= maxLength) return value;
        return value.substring(0, maxLength - 3) + "...";
    }

    /**
     * Check if this setting is likely a sensitive value (password, key, etc.)
     * 
     * @return true if the setting name suggests it contains sensitive data
     */
    public boolean isSensitiveSetting() {
        if (name == null) return false;
        String lowerName = name.toLowerCase();
        return lowerName.contains("password") || lowerName.contains("key") || 
               lowerName.contains("secret") || lowerName.contains("token");
    }

    /**
     * Get display-safe value (masks sensitive settings)
     * 
     * @return value or masked string for sensitive settings
     */
    public String getDisplayValue() {
        if (isSensitiveSetting()) {
            return value != null && !value.trim().isEmpty() ? "***HIDDEN***" : "";
        }
        return value;
    }

    /**
     * Create a setting key that includes module context
     * 
     * @return formatted key like "ai.max_tokens[NC]" or "ai.max_tokens[Global]"
     */
    public String getFullSettingKey() {
        if (isGlobalSetting()) {
            return name + "[Global]";
        } else {
            return name + "[" + moduleType + "]";
        }
    }

    @Override
    public String toString() {
        return String.format("NlsSetting{settingId=%d, name='%s', moduleType='%s', modifiedAt=%s}", 
                           settingId, name, moduleType, modifiedAt);
    }
}
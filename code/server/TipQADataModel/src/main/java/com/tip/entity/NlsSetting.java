package com.tip.entity;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.persistence.*;
import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;
import javax.validation.constraints.Size;
import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * JPA Entity for NLS (Natural Language Search) Configuration Settings
 * 
 * This entity stores both global and module-specific configuration settings
 * for the Natural Language Search system. Settings can be of different data types
 * and may be encrypted for sensitive values like API keys.
 * 
 * @author Backend Core Services Agent
 * @version 1.0
 */
@Entity
@Table(name = "nls_settings")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class NlsSetting {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "setting_id")
    private Long settingId;
    
    @NotBlank(message = "Setting name cannot be blank")
    @Size(max = 100, message = "Setting name cannot exceed 100 characters")
    @Column(name = "name", nullable = false, length = 100)
    private String name;
    
    @NotBlank(message = "Setting value cannot be blank")
    @Column(name = "value", nullable = false, columnDefinition = "NVARCHAR(MAX)")
    private String value;
    
    @Size(max = 10, message = "Module type cannot exceed 10 characters")
    @Column(name = "module_type", length = 10)
    private String moduleType; // NULL for global settings
    
    @Size(max = 500, message = "Description cannot exceed 500 characters")
    @Column(name = "description", length = 500)
    private String description;
    
    @NotBlank(message = "Data type cannot be blank")
    @Size(max = 20, message = "Data type cannot exceed 20 characters")
    @Column(name = "data_type", nullable = false, length = 20)
    private String dataType = "string"; // string, int, decimal, boolean, json
    
    @NotNull(message = "Is encrypted flag cannot be null")
    @Column(name = "is_encrypted", nullable = false)
    private Boolean isEncrypted = false;
    
    @Column(name = "modified_at", nullable = false)
    private LocalDateTime modifiedAt;
    
    @Column(name = "modified_by")
    private Long modifiedBy;
    
    /**
     * JPA lifecycle hooks to set/update timestamps
     */
    @PrePersist
    @PreUpdate
    protected void onUpdate() {
        modifiedAt = LocalDateTime.now();
    }
    
    /**
     * Check if this is a global setting (not module-specific)
     * @return true if global setting, false if module-specific
     */
    public boolean isGlobalSetting() {
        return moduleType == null || moduleType.trim().isEmpty();
    }
    
    /**
     * Check if this is a module-specific setting
     * @return true if module-specific, false if global
     */
    public boolean isModuleSpecific() {
        return !isGlobalSetting();
    }
    
    /**
     * Get the module type in uppercase for consistency
     * @return module type in uppercase, or null if global setting
     */
    public String getModuleTypeUpperCase() {
        return moduleType != null ? moduleType.toUpperCase() : null;
    }
    
    /**
     * Get setting value as integer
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
     * Get setting value as decimal
     * @return decimal value, or null if conversion fails
     */
    public BigDecimal getValueAsDecimal() {
        if (value == null || value.trim().isEmpty()) {
            return null;
        }
        try {
            return new BigDecimal(value.trim());
        } catch (NumberFormatException e) {
            return null;
        }
    }
    
    /**
     * Get setting value as boolean
     * @return boolean value, defaults to false if conversion fails
     */
    public Boolean getValueAsBoolean() {
        if (value == null || value.trim().isEmpty()) {
            return false;
        }
        String trimmedValue = value.trim().toLowerCase();
        return "true".equals(trimmedValue) || "1".equals(trimmedValue) || "yes".equals(trimmedValue);
    }
    
    /**
     * Get setting value as double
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
     * Check if the data type is valid
     * @return true if data type is one of the allowed values
     */
    public boolean hasValidDataType() {
        if (dataType == null) {
            return false;
        }
        String type = dataType.toLowerCase().trim();
        return "string".equals(type) || "int".equals(type) || "decimal".equals(type) 
                || "boolean".equals(type) || "json".equals(type);
    }
    
    /**
     * Get the data type in lowercase for consistency
     * @return data type in lowercase
     */
    public String getDataTypeLowerCase() {
        return dataType != null ? dataType.toLowerCase().trim() : null;
    }
    
    /**
     * Check if this setting contains sensitive data
     * @return true if encrypted or name suggests it's sensitive
     */
    public boolean isSensitive() {
        if (Boolean.TRUE.equals(isEncrypted)) {
            return true;
        }
        if (name == null) {
            return false;
        }
        String nameLower = name.toLowerCase();
        return nameLower.contains("key") || nameLower.contains("secret") || 
               nameLower.contains("password") || nameLower.contains("token");
    }
    
    /**
     * Get display value (masked if sensitive)
     * @return masked value for sensitive settings, actual value otherwise
     */
    public String getDisplayValue() {
        if (isSensitive()) {
            return "****";
        }
        return value;
    }
    
    /**
     * Get a truncated version of the value for display purposes
     * @param maxLength maximum length of the truncated text
     * @return truncated value with ellipsis if truncated
     */
    public String getTruncatedValue(int maxLength) {
        String displayValue = getDisplayValue();
        if (displayValue == null) {
            return null;
        }
        if (displayValue.length() <= maxLength) {
            return displayValue;
        }
        return displayValue.substring(0, maxLength - 3) + "...";
    }
    
    /**
     * Create a unique key for this setting (name + moduleType)
     * @return unique key string
     */
    public String getUniqueKey() {
        if (isGlobalSetting()) {
            return name;
        }
        return moduleType + "." + name;
    }
    
    @Override
    public String toString() {
        return "NlsSetting{" +
                "settingId=" + settingId +
                ", name='" + name + '\'' +
                ", moduleType='" + moduleType + '\'' +
                ", dataType='" + dataType + '\'' +
                ", isEncrypted=" + isEncrypted +
                ", modifiedAt=" + modifiedAt +
                ", valueLength=" + (value != null ? value.length() : 0) +
                '}';
    }
}
package com.tip.entity;

import javax.persistence.*;
import javax.validation.constraints.NotBlank;
import javax.validation.constraints.Pattern;
import javax.validation.constraints.Size;
import java.time.LocalDateTime;

/**
 * JPA entity for nls_settings table
 * Stores configuration settings (global and module-specific)
 */
@Entity
@Table(name = "nls_settings", 
       uniqueConstraints = @UniqueConstraint(name = "UQ_nls_settings_name_module", 
                                           columnNames = {"name", "module_type"}),
       indexes = {
           @Index(name = "IX_nls_settings_name", columnList = "name, module_type"),
           @Index(name = "IX_nls_settings_module", columnList = "module_type")
       })
public class NlsSetting {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "setting_id")
    private Long settingId;

    @NotBlank(message = "Setting name is required")
    @Size(max = 100, message = "Setting name cannot exceed 100 characters")
    @Column(name = "name", length = 100, nullable = false)
    private String name;

    @NotBlank(message = "Setting value is required")
    @Column(name = "value", columnDefinition = "NVARCHAR(MAX)", nullable = false)
    private String value;

    @Pattern(regexp = "^(NC|IP|DM|CA|AM|CM|RM|SM|GT|TM|RI|WI|SPC|SFE|TC|CH|FAI)$|^$", 
             message = "Invalid module type")
    @Column(name = "module_type", length = 10)
    private String moduleType; // NULL for global settings

    @Size(max = 500, message = "Description cannot exceed 500 characters")
    @Column(name = "description", length = 500)
    private String description;

    @Column(name = "modified_at", nullable = false)
    private LocalDateTime modifiedAt;

    @Column(name = "modified_by")
    private Long modifiedBy;

    // Constructors
    public NlsSetting() {}

    public NlsSetting(String name, String value) {
        this.name = name;
        this.value = value;
    }

    public NlsSetting(String name, String value, String moduleType, String description) {
        this.name = name;
        this.value = value;
        this.moduleType = moduleType;
        this.description = description;
    }

    // JPA lifecycle methods
    @PrePersist
    @PreUpdate
    protected void onUpdate() {
        modifiedAt = LocalDateTime.now();
    }

    // Getters and setters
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
     * Check if this is a global setting (module_type is null)
     */
    public boolean isGlobalSetting() {
        return moduleType == null || moduleType.trim().isEmpty();
    }

    /**
     * Check if this is a module-specific setting
     */
    public boolean isModuleSpecific() {
        return !isGlobalSetting();
    }

    /**
     * Get the setting value as Integer
     * @return Integer value or null if not a valid integer
     */
    public Integer getValueAsInteger() {
        try {
            return Integer.parseInt(value);
        } catch (NumberFormatException e) {
            return null;
        }
    }

    /**
     * Get the setting value as Boolean
     * @return Boolean value or null if not a valid boolean
     */
    public Boolean getValueAsBoolean() {
        if ("true".equalsIgnoreCase(value) || "1".equals(value)) {
            return true;
        } else if ("false".equalsIgnoreCase(value) || "0".equals(value)) {
            return false;
        }
        return null;
    }

    /**
     * Get the setting value as Double
     * @return Double value or null if not a valid double
     */
    public Double getValueAsDouble() {
        try {
            return Double.parseDouble(value);
        } catch (NumberFormatException e) {
            return null;
        }
    }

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
                ", value='" + value + '\'' +
                ", moduleType='" + moduleType + '\'' +
                ", description='" + description + '\'' +
                ", modifiedAt=" + modifiedAt +
                '}';
    }
}
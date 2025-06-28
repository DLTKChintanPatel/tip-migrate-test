package com.tiptech.tipqadatamodel.domain;

import javax.persistence.*;
import java.util.Date;

/**
 * Domain entity for Smart Search configuration settings
 * Following TIP's established domain patterns and JPA conventions
 * 
 * @author Agent 3 - Server-Side Reorganizer
 * @version 1.0.0
 */
@Entity
@Table(name = "nls_settings", 
       uniqueConstraints = @UniqueConstraint(columnNames = {"name", "module_type"}))
public class SmartSearchSettings {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "setting_id")
    private Long settingId;

    @Column(name = "name", length = 100, nullable = false)
    private String name;

    @Column(name = "value", columnDefinition = "NVARCHAR(MAX)", nullable = false)
    private String value;

    @Column(name = "module_type", length = 10)
    private String moduleType;

    @Column(name = "description", columnDefinition = "NVARCHAR(500)")
    private String description;

    @Column(name = "modified_at", nullable = false)
    @Temporal(TemporalType.TIMESTAMP)
    private Date modifiedAt;

    @Column(name = "modified_by")
    private Long modifiedBy;

    // Default constructor
    public SmartSearchSettings() {
        this.modifiedAt = new Date();
    }

    // Constructor with basic fields
    public SmartSearchSettings(String name, String value) {
        this();
        this.name = name;
        this.value = value;
    }

    // Constructor with all fields
    public SmartSearchSettings(String name, String value, String moduleType, String description) {
        this();
        this.name = name;
        this.value = value;
        this.moduleType = moduleType;
        this.description = description;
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

    public Date getModifiedAt() {
        return modifiedAt;
    }

    public void setModifiedAt(Date modifiedAt) {
        this.modifiedAt = modifiedAt;
    }

    public Long getModifiedBy() {
        return modifiedBy;
    }

    public void setModifiedBy(Long modifiedBy) {
        this.modifiedBy = modifiedBy;
    }

    // Utility methods
    public boolean isGlobalSetting() {
        return moduleType == null || moduleType.trim().isEmpty();
    }

    public boolean isModuleSpecificSetting() {
        return !isGlobalSetting();
    }

    // Type conversion utilities
    public Integer getValueAsInteger() {
        try {
            return Integer.parseInt(value);
        } catch (NumberFormatException e) {
            return null;
        }
    }

    public Double getValueAsDouble() {
        try {
            return Double.parseDouble(value);
        } catch (NumberFormatException e) {
            return null;
        }
    }

    public Boolean getValueAsBoolean() {
        return "true".equalsIgnoreCase(value) || "1".equals(value);
    }

    @PrePersist
    @PreUpdate
    protected void onUpdate() {
        modifiedAt = new Date();
    }

    @Override
    public String toString() {
        return "SmartSearchSettings{" +
                "settingId=" + settingId +
                ", name='" + name + '\'' +
                ", value='" + value + '\'' +
                ", moduleType='" + moduleType + '\'' +
                ", description='" + description + '\'' +
                ", modifiedAt=" + modifiedAt +
                '}';
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;

        SmartSearchSettings that = (SmartSearchSettings) o;

        if (settingId != null ? !settingId.equals(that.settingId) : that.settingId != null) return false;
        if (name != null ? !name.equals(that.name) : that.name != null) return false;
        return moduleType != null ? moduleType.equals(that.moduleType) : that.moduleType == null;
    }

    @Override
    public int hashCode() {
        int result = settingId != null ? settingId.hashCode() : 0;
        result = 31 * result + (name != null ? name.hashCode() : 0);
        result = 31 * result + (moduleType != null ? moduleType.hashCode() : 0);
        return result;
    }
}
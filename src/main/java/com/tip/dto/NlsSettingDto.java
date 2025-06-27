package com.tip.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.Pattern;
import javax.validation.constraints.Size;
import java.time.LocalDateTime;

/**
 * DTO for NLS settings requests and responses
 */
public class NlsSettingDto {

    @JsonProperty("settingId")
    private Long settingId;

    @NotBlank(message = "Setting name is required")
    @Size(max = 100, message = "Setting name cannot exceed 100 characters")
    @JsonProperty("name")
    private String name;

    @NotBlank(message = "Setting value is required")
    @JsonProperty("value")
    private String value;

    @Pattern(regexp = "^(NC|IP|DM|CA|AM|CM|RM|SM|GT|TM|RI|WI|SPC|SFE|TC|CH|FAI)$|^$", 
             message = "Invalid module type")
    @JsonProperty("moduleType")
    private String moduleType;

    @Size(max = 500, message = "Description cannot exceed 500 characters")
    @JsonProperty("description")
    private String description;

    @JsonProperty("modifiedAt")
    private LocalDateTime modifiedAt;

    @JsonProperty("modifiedBy")
    private Long modifiedBy;

    @JsonProperty("isGlobal")
    private Boolean isGlobal;

    // Constructors
    public NlsSettingDto() {}

    public NlsSettingDto(String name, String value) {
        this.name = name;
        this.value = value;
    }

    public NlsSettingDto(String name, String value, String moduleType, String description) {
        this.name = name;
        this.value = value;
        this.moduleType = moduleType;
        this.description = description;
        this.isGlobal = (moduleType == null || moduleType.trim().isEmpty());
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
        this.isGlobal = (moduleType == null || moduleType.trim().isEmpty());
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

    public Boolean getIsGlobal() {
        return isGlobal;
    }

    public void setIsGlobal(Boolean isGlobal) {
        this.isGlobal = isGlobal;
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
    public String toString() {
        return "NlsSettingDto{" +
                "settingId=" + settingId +
                ", name='" + name + '\'' +
                ", value='" + value + '\'' +
                ", moduleType='" + moduleType + '\'' +
                ", isGlobal=" + isGlobal +
                ", modifiedAt=" + modifiedAt +
                '}';
    }
}
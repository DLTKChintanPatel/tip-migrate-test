package com.tiptech.tipqaservices.dto;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.Min;
import javax.validation.constraints.Max;
import javax.validation.constraints.Size;

/**
 * Data Transfer Object for Smart Search history requests
 * Following TIP's established DTO patterns
 * 
 * @author Agent 3 - Server-Side Reorganizer
 * @version 1.0.0
 */
public class SmartSearchHistoryRequestDTO {

    @NotBlank(message = "User ID is required")
    @Size(max = 50, message = "User ID must not exceed 50 characters")
    private String userId;

    @Size(max = 10, message = "Module type must not exceed 10 characters")
    private String moduleType;

    @Size(max = 10, message = "Business unit must not exceed 10 characters")
    private String businessUnit;

    @Min(value = 1, message = "Limit must be at least 1")
    @Max(value = 50, message = "Limit must not exceed 50")
    private Integer limit;

    // Default constructor
    public SmartSearchHistoryRequestDTO() {
    }

    // Constructor with required fields
    public SmartSearchHistoryRequestDTO(String userId) {
        this.userId = userId;
    }

    // Constructor with all fields
    public SmartSearchHistoryRequestDTO(String userId, String moduleType, String businessUnit, Integer limit) {
        this.userId = userId;
        this.moduleType = moduleType;
        this.businessUnit = businessUnit;
        this.limit = limit;
    }

    // Getters and setters
    public String getUserId() {
        return userId;
    }

    public void setUserId(String userId) {
        this.userId = userId;
    }

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Integer getLimit() {
        return limit;
    }

    public void setLimit(Integer limit) {
        this.limit = limit;
    }

    @Override
    public String toString() {
        return "SmartSearchHistoryRequestDTO{" +
                "userId='" + userId + '\'' +
                ", moduleType='" + moduleType + '\'' +
                ", businessUnit='" + businessUnit + '\'' +
                ", limit=" + limit +
                '}';
    }
}
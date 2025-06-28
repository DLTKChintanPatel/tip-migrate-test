package com.tiptech.tipqaservices.dto;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;
import javax.validation.constraints.Size;

/**
 * Data Transfer Object for Smart Search requests
 * Following TIP's established DTO patterns
 * 
 * @author Agent 3 - Server-Side Reorganizer
 * @version 1.0.0
 */
public class SmartSearchRequestDTO {

    @NotBlank(message = "Query is required")
    @Size(max = 500, message = "Query must not exceed 500 characters")
    private String query;

    @NotBlank(message = "Module type is required")
    @Size(max = 10, message = "Module type must not exceed 10 characters")
    private String moduleType;

    @NotBlank(message = "User ID is required")
    @Size(max = 50, message = "User ID must not exceed 50 characters")
    private String userId;

    @Size(max = 10, message = "Business unit must not exceed 10 characters")
    private String businessUnit;

    // Default constructor
    public SmartSearchRequestDTO() {
    }

    // Constructor with required fields
    public SmartSearchRequestDTO(String query, String moduleType, String userId) {
        this.query = query;
        this.moduleType = moduleType;
        this.userId = userId;
    }

    // Getters and setters
    public String getQuery() {
        return query;
    }

    public void setQuery(String query) {
        this.query = query;
    }

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

    public String getUserId() {
        return userId;
    }

    public void setUserId(String userId) {
        this.userId = userId;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    @Override
    public String toString() {
        return "SmartSearchRequestDTO{" +
                "query='" + query + '\'' +
                ", moduleType='" + moduleType + '\'' +
                ", userId='" + userId + '\'' +
                ", businessUnit='" + businessUnit + '\'' +
                '}';
    }
}
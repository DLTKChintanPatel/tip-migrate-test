// LINT_TAG B0977963F240C51F313946E58225A6A1F252D448D32ACB1F0B103C256E634EA4
/*
 * Natural Language Search Request DTO
 * 
 * DTO for processing natural language search requests
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import org.apache.commons.lang3.StringUtils;

/**
 * Request DTO for Natural Language Search functionality.
 * Contains the natural language query and context information.
 * 
 * @author Agent 4 - REST API Agent
 */
public class NlsSearchRequestDTO extends BaseRequestDTO {
    
    private String query;
    private String moduleType;
    private String userId;
    private String userBusinessUnit;
    
    /**
     * Default constructor
     */
    public NlsSearchRequestDTO() {
        super();
    }
    
    /**
     * Constructor with all fields
     */
    public NlsSearchRequestDTO(String query, String moduleType, String userId, String userBusinessUnit) {
        this.query = query;
        this.moduleType = moduleType;
        this.userId = userId;
        this.userBusinessUnit = userBusinessUnit;
    }
    
    // Getters and Setters
    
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
    
    public String getUserBusinessUnit() {
        return userBusinessUnit;
    }
    
    public void setUserBusinessUnit(String userBusinessUnit) {
        this.userBusinessUnit = userBusinessUnit;
    }
    
    /**
     * Validates the request according to TIP patterns
     */
    @Override
    public boolean validate() throws Exception {
        // Validate required fields
        if (StringUtils.isBlank(query)) {
            throw new IllegalArgumentException("Query cannot be empty");
        }
        
        if (StringUtils.isBlank(moduleType)) {
            throw new IllegalArgumentException("Module type cannot be empty");
        }
        
        if (StringUtils.isBlank(userId)) {
            throw new IllegalArgumentException("User ID cannot be empty");
        }
        
        // Validate query length
        if (query.length() > 500) {
            throw new IllegalArgumentException("Query too long (maximum 500 characters)");
        }
        
        // Validate module type
        if (!isValidModuleType(moduleType)) {
            throw new IllegalArgumentException("Invalid module type: " + moduleType);
        }
        
        return super.validate();
    }
    
    /**
     * Validates if the module type is supported
     */
    private boolean isValidModuleType(String moduleType) {
        return moduleType != null && moduleType.matches("^(NC|IP|DM|CA|AM|CM|RM|SM|GT|TM|RI|WI|SPC|SFE|TC|CH|FAI)$");
    }
    
    @Override
    public String toString() {
        return "NlsSearchRequestDTO{" +
                "query='" + (query != null ? query.substring(0, Math.min(50, query.length())) + "..." : "null") + '\'' +
                ", moduleType='" + moduleType + '\'' +
                ", userId='" + userId + '\'' +
                ", userBusinessUnit='" + userBusinessUnit + '\'' +
                ", businessUnit='" + getBusinessUnit() + '\'' +
                '}';
    }
}
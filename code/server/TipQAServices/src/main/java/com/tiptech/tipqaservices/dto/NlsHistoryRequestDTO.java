// LINT_TAG B0977963F240C51F313946E58225A6A1F252D448D32ACB1F0B103C256E634EA4
/*
 * Natural Language Search History Request DTO
 * 
 * DTO for requesting user query history
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import org.apache.commons.lang3.StringUtils;

/**
 * Request DTO for retrieving NLS query history.
 * Supports pagination and filtering by module type.
 * 
 * @author Agent 4 - REST API Agent
 */
public class NlsHistoryRequestDTO extends BaseRequestDTO {
    
    private String userId;
    private String moduleType;
    private Integer limit;
    private Integer offset;
    
    /**
     * Default constructor with default pagination
     */
    public NlsHistoryRequestDTO() {
        super();
        this.limit = 10;
        this.offset = 0;
    }
    
    /**
     * Constructor with all fields
     */
    public NlsHistoryRequestDTO(String userId, String moduleType, Integer limit, Integer offset) {
        this.userId = userId;
        this.moduleType = moduleType;
        this.limit = limit != null ? limit : 10;
        this.offset = offset != null ? offset : 0;
    }
    
    // Getters and Setters
    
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
    
    public Integer getLimit() {
        return limit;
    }
    
    public void setLimit(Integer limit) {
        this.limit = limit;
    }
    
    public Integer getOffset() {
        return offset;
    }
    
    public void setOffset(Integer offset) {
        this.offset = offset;
    }
    
    /**
     * Validates the request according to TIP patterns
     */
    @Override
    public boolean validate() throws Exception {
        // Validate required fields
        if (StringUtils.isBlank(userId)) {
            throw new IllegalArgumentException("User ID cannot be empty");
        }
        
        // Validate pagination parameters
        if (limit != null && limit <= 0) {
            throw new IllegalArgumentException("Limit must be greater than 0");
        }
        
        if (limit != null && limit > 100) {
            throw new IllegalArgumentException("Limit cannot exceed 100");
        }
        
        if (offset != null && offset < 0) {
            throw new IllegalArgumentException("Offset cannot be negative");
        }
        
        // Validate module type if provided
        if (!StringUtils.isBlank(moduleType) && !isValidModuleType(moduleType)) {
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
        return "NlsHistoryRequestDTO{" +
                "userId='" + userId + '\'' +
                ", moduleType='" + moduleType + '\'' +
                ", limit=" + limit +
                ", offset=" + offset +
                ", businessUnit='" + getBusinessUnit() + '\'' +
                '}';
    }
}
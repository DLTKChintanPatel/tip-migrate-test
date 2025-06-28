package com.tip.dto.nls;

import com.fasterxml.jackson.annotation.JsonIgnore;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.apache.commons.lang3.StringUtils;

/**
 * Request DTO for Natural Language Search operations.
 * Contains the user's natural language query and context information.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class NlsRequest {
    
    /**
     * The natural language query from the user
     */
    private String query;
    
    /**
     * The module type for the search (e.g., "NC", "IP", "DM")
     */
    private String moduleType;
    
    /**
     * The user ID making the request
     */
    private String userId;
    
    /**
     * The business unit context for the request
     */
    private String businessUnit;
    
    /**
     * Validates the request parameters
     * @throws IllegalArgumentException if validation fails
     */
    @JsonIgnore
    public void validate() {
        if (StringUtils.isBlank(query)) {
            throw new IllegalArgumentException("Query cannot be empty");
        }
        if (StringUtils.isBlank(moduleType)) {
            throw new IllegalArgumentException("Module type cannot be empty");
        }
        if (StringUtils.isBlank(userId)) {
            throw new IllegalArgumentException("User ID cannot be empty");
        }
        if (query.length() > 500) {
            throw new IllegalArgumentException("Query too long (max 500 characters)");
        }
        
        // Validate module type against allowed values
        if (!isValidModuleType(moduleType)) {
            throw new IllegalArgumentException("Invalid module type: " + moduleType);
        }
    }
    
    /**
     * Checks if the module type is valid
     */
    private boolean isValidModuleType(String moduleType) {
        return moduleType != null && moduleType.matches("^(NC|IP|DM|CA|AM|CM|RM|SM|GT|TM|RI|WI|SPC|SFE|TC|CH|FAI)$");
    }
}
package com.tip.dto.nls;

import com.fasterxml.jackson.annotation.JsonIgnore;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.Size;

/**
 * DTO for Natural Language Search request
 * Contains user query and context information for AI processing
 * 
 * @author Agent 3 - Core Backend Services Agent
 * @version 1.0
 * @since 2025-06-28
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class NlsRequest {

    /**
     * Natural language query from the user
     */
    @NotBlank(message = "Query cannot be empty")
    @Size(max = 500, message = "Query must not exceed 500 characters")
    private String query;

    /**
     * Module type identifier (NC, IP, DM, etc.)
     */
    @NotBlank(message = "Module type cannot be empty")
    @Size(max = 10, message = "Module type must not exceed 10 characters")
    private String moduleType;

    /**
     * User ID making the request
     */
    @NotBlank(message = "User ID cannot be empty")
    private String userId;

    /**
     * Business unit context for the query
     */
    @Size(max = 10, message = "Business unit must not exceed 10 characters")
    private String businessUnit;

    /**
     * Validate the request data
     * 
     * @throws IllegalArgumentException if validation fails
     */
    @JsonIgnore
    public void validate() {
        if (query == null || query.trim().isEmpty()) {
            throw new IllegalArgumentException("Query cannot be empty");
        }
        if (moduleType == null || moduleType.trim().isEmpty()) {
            throw new IllegalArgumentException("Module type cannot be empty");
        }
        if (userId == null || userId.trim().isEmpty()) {
            throw new IllegalArgumentException("User ID cannot be empty");
        }
        if (query.length() > 500) {
            throw new IllegalArgumentException("Query too long (max 500 characters)");
        }
        if (moduleType.length() > 10) {
            throw new IllegalArgumentException("Module type too long (max 10 characters)");
        }
        if (businessUnit != null && businessUnit.length() > 10) {
            throw new IllegalArgumentException("Business unit too long (max 10 characters)");
        }
    }

    /**
     * Get normalized query text for hashing
     * 
     * @return normalized query string
     */
    @JsonIgnore
    public String getNormalizedQuery() {
        if (query == null) return "";
        return query.toLowerCase().trim().replaceAll("\\s+", " ");
    }

    /**
     * Check if this is a valid module type
     * 
     * @return true if module type is recognized
     */
    @JsonIgnore
    public boolean isValidModuleType() {
        if (moduleType == null) return false;
        
        String[] validTypes = {
            "NC", "IP", "DM", "CA", "AM", "CM", "RM", "SM", 
            "GT", "TM", "RI", "WI", "SPC", "SFE", "TC", "CH", "FAI"
        };
        
        for (String validType : validTypes) {
            if (validType.equalsIgnoreCase(moduleType)) {
                return true;
            }
        }
        return false;
    }

    @Override
    public String toString() {
        return String.format("NlsRequest{moduleType='%s', userId='%s', queryLength=%d}", 
                           moduleType, userId, query != null ? query.length() : 0);
    }
}
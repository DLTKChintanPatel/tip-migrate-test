package com.tip.dto.nls;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.validation.constraints.Max;
import javax.validation.constraints.Min;
import javax.validation.constraints.NotBlank;
import javax.validation.constraints.Size;

/**
 * DTO for Natural Language Search history request
 * Used to retrieve user query history
 * 
 * @author Agent 3 - Core Backend Services Agent
 * @version 1.0
 * @since 2025-06-28
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class NlsHistoryRequest {

    /**
     * User ID to retrieve history for
     */
    @NotBlank(message = "User ID cannot be empty")
    private String userId;

    /**
     * Module type to filter by (optional - null means all modules)
     */
    @Size(max = 10, message = "Module type must not exceed 10 characters")
    private String moduleType;

    /**
     * Maximum number of history items to return
     */
    @Min(value = 1, message = "Limit must be at least 1")
    @Max(value = 100, message = "Limit must not exceed 100")
    private Integer limit = 10;

    /**
     * Business unit context (optional)
     */
    @Size(max = 10, message = "Business unit must not exceed 10 characters")
    private String businessUnit;

    /**
     * Number of hours to look back (optional - default is 24 hours)
     */
    @Min(value = 1, message = "Hours must be at least 1")
    @Max(value = 8760, message = "Hours must not exceed 8760 (1 year)")
    private Integer hours = 24;

    /**
     * Whether to include only cached queries (with query parameters)
     */
    private Boolean cachedOnly = false;

    /**
     * Validate the request
     * 
     * @throws IllegalArgumentException if validation fails
     */
    public void validate() {
        if (userId == null || userId.trim().isEmpty()) {
            throw new IllegalArgumentException("User ID cannot be empty");
        }
        if (moduleType != null && moduleType.length() > 10) {
            throw new IllegalArgumentException("Module type too long (max 10 characters)");
        }
        if (businessUnit != null && businessUnit.length() > 10) {
            throw new IllegalArgumentException("Business unit too long (max 10 characters)");
        }
        if (limit != null && (limit < 1 || limit > 100)) {
            throw new IllegalArgumentException("Limit must be between 1 and 100");
        }
        if (hours != null && (hours < 1 || hours > 8760)) {
            throw new IllegalArgumentException("Hours must be between 1 and 8760");
        }
    }

    /**
     * Get the effective limit (with default)
     * 
     * @return limit value or default of 10
     */
    public int getEffectiveLimit() {
        return limit != null ? limit : 10;
    }

    /**
     * Get the effective hours (with default)
     * 
     * @return hours value or default of 24
     */
    public int getEffectiveHours() {
        return hours != null ? hours : 24;
    }

    /**
     * Check if module type filter is specified
     * 
     * @return true if module type filter is applied
     */
    public boolean hasModuleTypeFilter() {
        return moduleType != null && !moduleType.trim().isEmpty();
    }

    /**
     * Check if business unit filter is specified
     * 
     * @return true if business unit filter is applied
     */
    public boolean hasBusinessUnitFilter() {
        return businessUnit != null && !businessUnit.trim().isEmpty();
    }

    /**
     * Check if this is a valid module type
     * 
     * @return true if module type is recognized or null
     */
    public boolean isValidModuleType() {
        if (moduleType == null || moduleType.trim().isEmpty()) {
            return true; // null/empty is valid (means all modules)
        }
        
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
        return String.format("NlsHistoryRequest{userId='%s', moduleType='%s', limit=%d, hours=%d, cachedOnly=%s}", 
                           userId, moduleType, getEffectiveLimit(), getEffectiveHours(), cachedOnly);
    }
}
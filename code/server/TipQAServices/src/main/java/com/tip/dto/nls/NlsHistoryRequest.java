package com.tip.dto.nls;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.validation.constraints.Max;
import javax.validation.constraints.Min;
import javax.validation.constraints.NotBlank;
import javax.validation.constraints.Size;

/**
 * DTO for Natural Language Search history requests
 * 
 * Contains parameters for retrieving user query history with pagination support.
 * 
 * @author Backend Core Services Agent
 * @version 1.0
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class NlsHistoryRequest {
    
    @NotBlank(message = "User ID cannot be empty")
    private String userId;
    
    @NotBlank(message = "Module type cannot be empty")
    @Size(max = 10, message = "Module type cannot exceed 10 characters")
    private String moduleType;
    
    @Min(value = 1, message = "Limit must be at least 1")
    @Max(value = 100, message = "Limit cannot exceed 100")
    private Integer limit = 10;
    
    @Min(value = 0, message = "Offset cannot be negative")
    private Integer offset = 0;
    
    private Boolean includeFailedQueries = false;
    
    private Boolean includeCostInfo = false;
    
    private Integer daysBack;
    
    /**
     * Validate the request parameters
     */
    public void validate() {
        if (userId == null || userId.trim().isEmpty()) {
            throw new IllegalArgumentException("User ID cannot be empty");
        }
        
        if (moduleType == null || moduleType.trim().isEmpty()) {
            throw new IllegalArgumentException("Module type cannot be empty");
        }
        
        if (limit != null && (limit < 1 || limit > 100)) {
            throw new IllegalArgumentException("Limit must be between 1 and 100");
        }
        
        if (offset != null && offset < 0) {
            throw new IllegalArgumentException("Offset cannot be negative");
        }
        
        if (daysBack != null && daysBack < 0) {
            throw new IllegalArgumentException("Days back cannot be negative");
        }
    }
    
    /**
     * Get normalized user ID
     * @return trimmed user ID
     */
    public String getNormalizedUserId() {
        return userId != null ? userId.trim() : null;
    }
    
    /**
     * Get normalized module type (uppercase)
     * @return uppercase module type
     */
    public String getNormalizedModuleType() {
        return moduleType != null ? moduleType.trim().toUpperCase() : null;
    }
    
    /**
     * Get effective limit (default to 10 if null)
     * @return effective limit
     */
    public int getEffectiveLimit() {
        return limit != null ? limit : 10;
    }
    
    /**
     * Get effective offset (default to 0 if null)
     * @return effective offset
     */
    public int getEffectiveOffset() {
        return offset != null ? offset : 0;
    }
    
    /**
     * Check if failed queries should be included
     * @return true if failed queries should be included
     */
    public boolean shouldIncludeFailedQueries() {
        return Boolean.TRUE.equals(includeFailedQueries);
    }
    
    /**
     * Check if cost information should be included
     * @return true if cost info should be included
     */
    public boolean shouldIncludeCostInfo() {
        return Boolean.TRUE.equals(includeCostInfo);
    }
    
    /**
     * Check if date filtering is requested
     * @return true if days back is specified
     */
    public boolean hasDateFilter() {
        return daysBack != null && daysBack > 0;
    }
    
    /**
     * Get the page number (calculated from offset and limit)
     * @return page number (0-based)
     */
    public int getPageNumber() {
        return getEffectiveOffset() / getEffectiveLimit();
    }
    
    @Override
    public String toString() {
        return "NlsHistoryRequest{" +
                "userId='" + (userId != null ? userId.substring(0, Math.min(3, userId.length())) + "***" : null) + '\'' +
                ", moduleType='" + getNormalizedModuleType() + '\'' +
                ", limit=" + getEffectiveLimit() +
                ", offset=" + getEffectiveOffset() +
                ", includeFailedQueries=" + shouldIncludeFailedQueries() +
                ", includeCostInfo=" + shouldIncludeCostInfo() +
                ", daysBack=" + daysBack +
                '}';
    }
}
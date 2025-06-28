package com.tip.dto.nls;

import com.fasterxml.jackson.annotation.JsonIgnore;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.Size;

/**
 * DTO for Natural Language Search requests
 * 
 * Contains the user's natural language query along with context information
 * needed for processing and security validation.
 * 
 * @author Backend Core Services Agent
 * @version 1.0
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class NlsRequest {
    
    @NotBlank(message = "Query cannot be empty")
    @Size(max = 500, message = "Query cannot exceed 500 characters")
    private String query;
    
    @NotBlank(message = "Module type cannot be empty")
    @Size(max = 10, message = "Module type cannot exceed 10 characters")
    private String moduleType;
    
    @NotBlank(message = "User ID cannot be empty")
    private String userId;
    
    private String businessUnit;
    
    /**
     * Validate the request and throw exceptions for invalid data
     * This method provides comprehensive validation beyond basic annotations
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
        
        // Normalize and validate query length
        String trimmedQuery = query.trim();
        if (trimmedQuery.length() > 500) {
            throw new IllegalArgumentException("Query too long (max 500 characters)");
        }
        
        // Validate module type format
        String normalizedModuleType = moduleType.trim().toUpperCase();
        if (!isValidModuleType(normalizedModuleType)) {
            throw new IllegalArgumentException("Invalid module type: " + moduleType);
        }
        
        // Check for potential security issues
        if (containsSuspiciousContent(trimmedQuery)) {
            throw new IllegalArgumentException("Query contains suspicious content");
        }
    }
    
    /**
     * Get normalized query (trimmed and cleaned)
     * @return normalized query string
     */
    @JsonIgnore
    public String getNormalizedQuery() {
        return query != null ? query.trim() : null;
    }
    
    /**
     * Get normalized module type (uppercase and trimmed)
     * @return normalized module type
     */
    @JsonIgnore
    public String getNormalizedModuleType() {
        return moduleType != null ? moduleType.trim().toUpperCase() : null;
    }
    
    /**
     * Get normalized user ID (trimmed)
     * @return normalized user ID
     */
    @JsonIgnore
    public String getNormalizedUserId() {
        return userId != null ? userId.trim() : null;
    }
    
    /**
     * Get normalized business unit (trimmed, can be null)
     * @return normalized business unit or null
     */
    @JsonIgnore
    public String getNormalizedBusinessUnit() {
        return businessUnit != null && !businessUnit.trim().isEmpty() ? businessUnit.trim() : null;
    }
    
    /**
     * Check if the request has business unit information
     * @return true if business unit is provided
     */
    @JsonIgnore
    public boolean hasBusinessUnit() {
        return getNormalizedBusinessUnit() != null;
    }
    
    /**
     * Get the query length after normalization
     * @return length of normalized query
     */
    @JsonIgnore
    public int getQueryLength() {
        String normalized = getNormalizedQuery();
        return normalized != null ? normalized.length() : 0;
    }
    
    /**
     * Check if query is considered long (over 100 characters)
     * @return true if query is long
     */
    @JsonIgnore
    public boolean isLongQuery() {
        return getQueryLength() > 100;
    }
    
    /**
     * Check if query is considered very long (over 300 characters)
     * @return true if query is very long
     */
    @JsonIgnore
    public boolean isVeryLongQuery() {
        return getQueryLength() > 300;
    }
    
    /**
     * Create a sanitized copy of this request for logging
     * @return sanitized copy with potentially sensitive data masked
     */
    @JsonIgnore
    public NlsRequest createSanitizedCopy() {
        NlsRequest sanitized = new NlsRequest();
        sanitized.query = maskSensitiveContent(getNormalizedQuery());
        sanitized.moduleType = getNormalizedModuleType();
        sanitized.userId = maskUserId(getNormalizedUserId());
        sanitized.businessUnit = getNormalizedBusinessUnit();
        return sanitized;
    }
    
    /**
     * Validate if the module type is supported
     * @param moduleType the module type to validate
     * @return true if valid
     */
    private boolean isValidModuleType(String moduleType) {
        if (moduleType == null || moduleType.isEmpty()) {
            return false;
        }
        
        // List of supported module types
        String[] validTypes = {
            "NC", "IP", "DM", "CA", "AM", "CM", "RM", "SM", 
            "GT", "TM", "RI", "WI", "SPC", "SFE", "TC", "CH", "FAI"
        };
        
        for (String validType : validTypes) {
            if (validType.equals(moduleType)) {
                return true;
            }
        }
        return false;
    }
    
    /**
     * Check for suspicious content in the query
     * @param query the query to check
     * @return true if suspicious content is detected
     */
    private boolean containsSuspiciousContent(String query) {
        if (query == null) {
            return false;
        }
        
        String lowerQuery = query.toLowerCase();
        
        // Check for SQL injection patterns
        String[] sqlInjectionPatterns = {
            "drop table", "delete from", "insert into", "update set",
            "union select", "script>", "<script", "javascript:",
            "exec(", "eval(", "system(", "cmd.exe"
        };
        
        for (String pattern : sqlInjectionPatterns) {
            if (lowerQuery.contains(pattern)) {
                return true;
            }
        }
        
        // Check for excessive special characters
        long specialCharCount = query.chars()
                .filter(ch -> !Character.isLetterOrDigit(ch) && !Character.isWhitespace(ch))
                .count();
        
        return specialCharCount > query.length() * 0.3; // More than 30% special characters
    }
    
    /**
     * Mask sensitive content in query for logging
     * @param query the query to mask
     * @return masked query
     */
    private String maskSensitiveContent(String query) {
        if (query == null) {
            return null;
        }
        
        // Simple masking - replace potential sensitive patterns
        return query.replaceAll("\\b\\d{3,}\\b", "***") // Numbers with 3+ digits
                   .replaceAll("\\b[A-Z]{2,}\\d+\\b", "***"); // Patterns like part numbers
    }
    
    /**
     * Mask user ID for logging (show first 2 characters only)
     * @param userId the user ID to mask
     * @return masked user ID
     */
    private String maskUserId(String userId) {
        if (userId == null || userId.length() <= 2) {
            return "***";
        }
        return userId.substring(0, 2) + "***";
    }
    
    @Override
    public String toString() {
        return "NlsRequest{" +
                "queryLength=" + getQueryLength() +
                ", moduleType='" + getNormalizedModuleType() + '\'' +
                ", userId='" + maskUserId(getNormalizedUserId()) + '\'' +
                ", businessUnit='" + getNormalizedBusinessUnit() + '\'' +
                '}';
    }
}
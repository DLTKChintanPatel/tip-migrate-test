package com.tip.dto.nls;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Request DTO for retrieving Natural Language Search history.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class NlsHistoryRequest {
    
    /**
     * User ID to retrieve history for
     */
    private String userId;
    
    /**
     * Module type to filter history (e.g., "NC", "IP")
     */
    private String moduleType;
    
    /**
     * Maximum number of history items to return (default 10)
     */
    private Integer limit = 10;
    
    /**
     * Validates the request parameters
     */
    public void validate() {
        if (userId == null || userId.trim().isEmpty()) {
            throw new IllegalArgumentException("User ID cannot be empty");
        }
        if (moduleType == null || moduleType.trim().isEmpty()) {
            throw new IllegalArgumentException("Module type cannot be empty");
        }
        if (limit != null && limit <= 0) {
            throw new IllegalArgumentException("Limit must be greater than 0");
        }
        if (limit != null && limit > 100) {
            throw new IllegalArgumentException("Limit cannot exceed 100");
        }
    }
}
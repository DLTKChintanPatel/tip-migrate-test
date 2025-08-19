// RECONCILIATION: Selection validation response DTO for GT Process selection reconciliation
package com.tiptech.tipqadatamodel.dto;

import java.io.Serializable;
import java.util.List;

/**
 * Response DTO for GT Process selection validation
 */
public class GtProcessSelectionValidationResponseDTO extends BaseDTO implements Serializable {
    
    private List<String> validToolNums;
    private List<String> invalidToolNums;
    
    // Getters and Setters
    public List<String> getValidToolNums() {
        return validToolNums;
    }
    
    public void setValidToolNums(List<String> validToolNums) {
        this.validToolNums = validToolNums;
    }
    
    public List<String> getInvalidToolNums() {
        return invalidToolNums;
    }
    
    public void setInvalidToolNums(List<String> invalidToolNums) {
        this.invalidToolNums = invalidToolNums;
    }
}
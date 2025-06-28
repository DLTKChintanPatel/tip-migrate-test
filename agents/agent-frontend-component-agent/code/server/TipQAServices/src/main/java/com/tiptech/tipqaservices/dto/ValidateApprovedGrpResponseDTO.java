// LINT_TAG 3D4006082C5FE1580CBA699FED0D1000C12BB9A8C9856A02E0B90E0B86BCBDCE
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Anand
 */
public class ValidateApprovedGrpResponseDTO extends BaseDTO{
    
    Boolean isValid;

    public Boolean getIsValid() {
        return isValid;
    }

    public void setIsValid(Boolean isValid) {
        this.isValid = isValid;
    }

    @Override
    public String toString() {
        return "ValidateApprovedGrpResponseDTO{" + "isValid=" + isValid + '}';
    }
    
    
}

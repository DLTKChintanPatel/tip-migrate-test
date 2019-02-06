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

// LINT_TAG 18BE4FA9D234C5F1CE96F92FE266AFF7BDAB0921B8C32994CED1CC4E19A2A495
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;


public class ValidatePasswordResponseDTO extends BaseDTO {
    private boolean isValid;

    public void setIsValid(boolean isValid) {
        this.isValid = isValid;
    }

    public boolean isIsValid() {
        return isValid;
    }
}

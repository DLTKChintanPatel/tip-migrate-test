// LINT_TAG AF8946ECA286A5F4456C01E8F61D372323034E0FE10B0DEB7EA8DC97E80F9E99
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class LowerLevelRowValidationResponseDTO extends BaseDTO {

    boolean isValid;
    String businessUnit;
    String partDesc;
    String invalidFieldMessage;
    String notFoundFieldMessage;
    String notValidSnPnCombination;
    

    public boolean isIsValid() {
        return isValid;
    }

    public void setIsValid(boolean isValid) {
        this.isValid = isValid;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    public String getPartDesc() {
        return partDesc;
    }
    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public String getInvalidFieldMessage() {
        return invalidFieldMessage;
    }

    public void setInvalidFieldMessage(String invalidFieldMessage) {
        this.invalidFieldMessage = invalidFieldMessage;
    }

    public String getNotFoundFieldMessage() {
        return notFoundFieldMessage;
    }

    public void setNotFoundFieldMessage(String notFoundFieldMessage) {
        this.notFoundFieldMessage = notFoundFieldMessage;
    }

    public String getNotValidSnPnCombination() {
        return notValidSnPnCombination;
    }

    public void setNotValidSnPnCombination(String notValidSnPnCombination) {
        this.notValidSnPnCombination = notValidSnPnCombination;
    }
}

// LINT_TAG AEE82FD13A2B41FED5374CB866DB2F0A8D55FAA0E57C1DD8656EC13479087E71
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GLotTransactions;

public class ValidateGLotTransResponseDTO extends BaseDTO {
    public GLotTransactions gLotTransactions;
    boolean isValid;

    public ValidateGLotTransResponseDTO() {
    }

    public ValidateGLotTransResponseDTO(GLotTransactions gLotTransactions) {
        this.gLotTransactions = gLotTransactions;
    }

    public GLotTransactions getgLotTransactions() {
        return gLotTransactions;
    }

    public boolean isValid() {
        return isValid;
    }

    public void setgLotTransactions(GLotTransactions gLotTransactions) {
        this.gLotTransactions = gLotTransactions;
    }

    public void setValid(boolean valid) {
        isValid = valid;
    }
}

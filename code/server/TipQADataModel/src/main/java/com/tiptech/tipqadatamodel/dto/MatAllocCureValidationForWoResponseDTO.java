// LINT_TAG A47B098EAA05D408E8D13686BAA1A9B66A4642837D4F0D780248285F41CCF3A6
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.ImMaterialAllocation;

import java.util.List;

public class MatAllocCureValidationForWoResponseDTO extends BaseDTO {
    private boolean validationSuccess;
    private List<ImMaterialAllocation> notCuredMatAllocs;

    public boolean isValidationSuccess() {
        return validationSuccess;
    }

    public void setValidationSuccess(boolean validationSuccess) {
        validationSuccess = validationSuccess;
    }

    public List<ImMaterialAllocation> getNotCuredMatAllocs() {
        return notCuredMatAllocs;
    }

    public void setNotCuredMatAllocs(List<ImMaterialAllocation> notCuredMatAllocs) {
        this.notCuredMatAllocs = notCuredMatAllocs;
    }
}

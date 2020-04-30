// LINT_TAG F3157DDE9146207317444AC34C9EAD336CDC3A56DD8DC393AEFBD69F9EEAD9E3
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

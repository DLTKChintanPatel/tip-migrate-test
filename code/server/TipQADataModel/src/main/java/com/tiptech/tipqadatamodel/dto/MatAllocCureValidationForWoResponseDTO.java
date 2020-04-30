// LINT_TAG E8C562672D0B9B11A68E9C33D57FBFE130B34DE1230E031DA9F3631D64CE2FD0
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

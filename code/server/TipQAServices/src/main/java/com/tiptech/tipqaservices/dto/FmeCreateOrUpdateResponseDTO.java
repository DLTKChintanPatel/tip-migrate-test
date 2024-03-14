// LINT_TAG 53D73E8BD3D73C0C0BFB3747BB69CA52050E9475E5357130B05F0A58DBF5638A
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.FmeListResultDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class FmeCreateOrUpdateResponseDTO extends BaseDTO {
    private FailureModeEffectsResponseDTO fmeData;
    private boolean validationFailed;
    private FmeListResultDTO fmeListRow;
    private boolean approvalOrLoginIdRequired;

    public boolean isValidationFailed() {
        return validationFailed;
    }

    public void setValidationFailed(boolean validationFailed) {
        this.validationFailed = validationFailed;
    }

    public FmeListResultDTO getFmeListRow() {
        return fmeListRow;
    }

    public void setFmeListRow(FmeListResultDTO fmeListRow) {
        this.fmeListRow = fmeListRow;
    }

    public FailureModeEffectsResponseDTO getFmeData() {
        return fmeData;
    }

    public void setFmeData(FailureModeEffectsResponseDTO fmeData) {
        this.fmeData = fmeData;
    }

    public boolean isApprovalOrLoginIdRequired() {
        return approvalOrLoginIdRequired;
    }

    public void setApprovalOrLoginIdRequired(boolean approvalOrLoginIdRequired) {
        this.approvalOrLoginIdRequired = approvalOrLoginIdRequired;
    }
}

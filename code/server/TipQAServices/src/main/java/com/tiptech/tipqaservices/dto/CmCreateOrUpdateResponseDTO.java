// LINT_TAG E0B53A7976D080C75139C891EC9554BD6C6BB64B05A0628EDCA8A5E23BC417B7
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CmListResultDTO;

public class CmCreateOrUpdateResponseDTO extends BaseDTO {
    private ChangeManagementResponseDTO cmData;
    private boolean validationFailed;
    private CmListResultDTO cmListRow;
    private boolean approvalOrLoginIdRequired;

    public ChangeManagementResponseDTO getCmData() {
        return cmData;
    }

    public void setCmData(ChangeManagementResponseDTO cmData) {
        this.cmData = cmData;
    }

    public boolean isValidationFailed() {
        return validationFailed;
    }

    public void setValidationFailed(boolean validationFailed) {
        this.validationFailed = validationFailed;
    }

    public boolean isApprovalOrLoginIdRequired() {
        return approvalOrLoginIdRequired;
    }

    public void setApprovalOrLoginIdRequired(boolean approvalOrLoginIdRequired) {
        this.approvalOrLoginIdRequired = approvalOrLoginIdRequired;
    }

    public CmListResultDTO getCmListRow() {
        return cmListRow;
    }

    public void setCmListRow(CmListResultDTO cmListRow) {
        this.cmListRow = cmListRow;
    }
}

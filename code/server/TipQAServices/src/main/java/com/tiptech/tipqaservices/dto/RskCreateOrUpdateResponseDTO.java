// LINT_TAG E0B53A7976D080C75139C891EC9554BD6C6BB64B05A0628EDCA8A5E23BC417B7
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.ApqListResultDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.RskListResultDTO;

public class RskCreateOrUpdateResponseDTO extends BaseDTO {
    private RiskManagementResponseDTO rskData;
    private boolean validationFailed;
    private RskListResultDTO rskListRow;
    private boolean approvalOrLoginIdRequired;

    public RiskManagementResponseDTO getRskData() {
        return rskData;
    }

    public void setRskData(RiskManagementResponseDTO rskData) {
        this.rskData = rskData;
    }

    public boolean isValidationFailed() {
        return validationFailed;
    }

    public void setValidationFailed(boolean validationFailed) {
        this.validationFailed = validationFailed;
    }

    public RskListResultDTO getRskListRow() {
        return rskListRow;
    }

    public void setRskListRow(RskListResultDTO rskListRow) {
        this.rskListRow = rskListRow;
    }

    public boolean isApprovalOrLoginIdRequired() {
        return approvalOrLoginIdRequired;
    }

    public void setApprovalOrLoginIdRequired(boolean approvalOrLoginIdRequired) {
        this.approvalOrLoginIdRequired = approvalOrLoginIdRequired;
    }
}

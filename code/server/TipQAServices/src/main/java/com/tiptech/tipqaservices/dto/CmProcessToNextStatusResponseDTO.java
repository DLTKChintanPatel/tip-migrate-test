package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CmApprovals;
import com.tiptech.tipqadatamodel.domain.CmRecord;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class CmProcessToNextStatusResponseDTO extends BaseDTO {
    private CmRecord cmRecord;
    private Boolean isCreateApprovalGroup;
    private List<CmApprovals> approvalGroups;

    public CmRecord getCmRecord() {
        return cmRecord;
    }

    public void setCmRecord(CmRecord cmRecord) {
        this.cmRecord = cmRecord;
    }

    public Boolean getCreateApprovalGroup() {
        return isCreateApprovalGroup;
    }

    public void setCreateApprovalGroup(Boolean createApprovalGroup) {
        isCreateApprovalGroup = createApprovalGroup;
    }

    public List<CmApprovals> getApprovalGroups() {
        return approvalGroups;
    }

    public void setApprovalGroups(List<CmApprovals> approvalGroups) {
        this.approvalGroups = approvalGroups;
    }
}

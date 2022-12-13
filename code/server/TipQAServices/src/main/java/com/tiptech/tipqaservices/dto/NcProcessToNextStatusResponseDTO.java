// LINT_TAG E8631953D94CD0FDCD927EFE9B470A3FD42FBB33C0E2A9694128BC81DB1871AF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.NcApprovals;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class NcProcessToNextStatusResponseDTO extends BaseDTO{
    private Nonconform ncRecord;
    private Boolean isCreateApprovalGroup;
    private List<NcApprovals> approvalGroups;

    private Boolean conditionalGroupReqsMet;

    public Nonconform getNcRecord() {
        return ncRecord;
    }

    public void setNcRecord(Nonconform ncRecord) {
        this.ncRecord = ncRecord;
    }

    public Boolean getIsCreateApprovalGroup() {
        return isCreateApprovalGroup;
    }

    public void setIsCreateApprovalGroup(Boolean isCreateApprovalGroup) {
        this.isCreateApprovalGroup = isCreateApprovalGroup;
    }

    public List<NcApprovals> getApprovalGroups() {
        return approvalGroups;
    }

    public void setApprovalGroups(List<NcApprovals> approvalGroups) {
        this.approvalGroups = approvalGroups;
    }

    public Boolean getConditionalGroupReqsMet() {
        return conditionalGroupReqsMet;
    }

    public void setConditionalGroupReqsMet(Boolean conditionalGroupReqsMet) {
        this.conditionalGroupReqsMet = conditionalGroupReqsMet;
    }

    @Override
    public String toString() {
        return "NcProcessToNextStatusResponseDTO{" + "ncRecord=" + ncRecord + ", isCreateApprovalGroup=" + isCreateApprovalGroup + ", approvalGroups=" + approvalGroups + '}';
    }
      
}

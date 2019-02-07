// LINT_TAG F38E7174CE9E12977D775D3DC5932705B37A7A594C08D0523DA7393ACD934363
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

    @Override
    public String toString() {
        return "NcProcessToNextStatusResponseDTO{" + "ncRecord=" + ncRecord + ", isCreateApprovalGroup=" + isCreateApprovalGroup + ", approvalGroups=" + approvalGroups + '}';
    }
      
}

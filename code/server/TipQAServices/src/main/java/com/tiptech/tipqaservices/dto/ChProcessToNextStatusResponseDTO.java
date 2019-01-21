// LINT_TAG D8F25617F5B6323631C50BEC74759A7A65AFC2F7FE153CF6A7A8EA40AD683E58
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChApprovals;
import com.tiptech.tipqadatamodel.domain.ChIdentification;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class ChProcessToNextStatusResponseDTO extends BaseDTO {
    
    private ChIdentification chRecord;
    private Boolean isCreateApprovalGroup;
    private List<ChApprovals> approvalGroups;    

    public ChIdentification getChRecord() {
        return chRecord;
    }

    public void setChRecord(ChIdentification chRecord) {
        this.chRecord = chRecord;
    }
   
    public Boolean getIsCreateApprovalGroup() {
        return isCreateApprovalGroup;
    }

    public void setIsCreateApprovalGroup(Boolean isCreateApprovalGroup) {
        this.isCreateApprovalGroup = isCreateApprovalGroup;
    }

    public List<ChApprovals> getApprovalGroups() {
        return approvalGroups;
    }

    public void setApprovalGroups(List<ChApprovals> approvalGroups) {
        this.approvalGroups = approvalGroups;
    }

}

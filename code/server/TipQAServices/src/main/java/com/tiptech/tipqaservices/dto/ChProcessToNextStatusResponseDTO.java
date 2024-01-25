// LINT_TAG C169B9E2C57ADEFF6D180FEF1B21173C74C3F2A3BB7CCDE99B0D94ACC4306B35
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
    private List<Long> openLinkedItems;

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

    public List<Long> getOpenLinkedItems() {
        return openLinkedItems;
    }

    public void setOpenLinkedItems(List<Long> openLinkedItems) {
        this.openLinkedItems = openLinkedItems;
    }

}

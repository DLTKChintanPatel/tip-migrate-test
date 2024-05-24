package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CmApprovals;
import com.tiptech.tipqadatamodel.domain.CmRecord;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class CmProcessToNextStatusResponseDTO extends BaseDTO {
    private CmRecord chRecord;
    private Boolean isCreateApprovalGroup;
    private List<CmApprovals> approvalGroups;
    private List<Long> openLinkedItems;

    public CmRecord getChRecord() {
        return chRecord;
    }

    public void setChRecord(CmRecord chRecord) {
        this.chRecord = chRecord;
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

    public List<Long> getOpenLinkedItems() {
        return openLinkedItems;
    }

    public void setOpenLinkedItems(List<Long> openLinkedItems) {
        this.openLinkedItems = openLinkedItems;
    }
}

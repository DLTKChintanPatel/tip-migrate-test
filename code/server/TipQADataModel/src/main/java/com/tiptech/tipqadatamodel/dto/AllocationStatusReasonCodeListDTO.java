package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.TCMAllocationStatusReasonCode;

import java.util.List;

public class AllocationStatusReasonCodeListDTO extends BaseRequestDTO{

    List<TCMAllocationStatusReasonCode> allocationStatusReasonCodeList;
    private boolean isDeleting;

    public List<TCMAllocationStatusReasonCode> getAllocationStatusReasonCodeList() {
        return allocationStatusReasonCodeList;
    }

    public void setAllocationStatusReasonCodeList(List<TCMAllocationStatusReasonCode> allocationStatusReasonCodeList) {
        this.allocationStatusReasonCodeList = allocationStatusReasonCodeList;
    }

    public boolean isIsDeleting() {
        return isDeleting;
    }

    public void setDeleting(boolean deleting) {
        isDeleting = deleting;
    }
}

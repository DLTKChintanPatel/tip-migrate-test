// LINT_TAG 43B1257E38CF46BE73E1F468705C7B7868828DE4059677CDBD8544B10877D6E3
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.TCMAllocationStatus;
import java.util.List;


public class TCMAllocationStatusListResponseDTO extends BaseDTO {
    
    private List<TCMAllocationStatus> allocationStatusList;
    private List<TCMAllocationStatusDTO> allocationStatusRecords;
    private String isDefaultNewAllocInParent;

    public List<TCMAllocationStatus> getAllocationStatusList() {
        return allocationStatusList;
    }

    public void setAllocationStatusList(List<TCMAllocationStatus> allocationStatusList) {
        this.allocationStatusList = allocationStatusList;
    }

    public List<TCMAllocationStatusDTO> getAllocationStatusRecords() {
        return allocationStatusRecords;
    }

    public void setAllocationStatusRecords(List<TCMAllocationStatusDTO> allocationStatusRecords) {
        this.allocationStatusRecords = allocationStatusRecords;
    }

    public String getIsDefaultNewAllocInParent() {
        return isDefaultNewAllocInParent;
    }

    public void setIsDefaultNewAllocInParent(String isDefaultNewAllocInParent) {
        this.isDefaultNewAllocInParent = isDefaultNewAllocInParent;
    }
}

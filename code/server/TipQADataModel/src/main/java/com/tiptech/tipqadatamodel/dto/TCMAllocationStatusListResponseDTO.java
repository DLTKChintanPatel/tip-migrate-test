// LINT_TAG 2D368BD606E32547070C7FA6AEA4F64D4844B94811FCF5DFCF473DBA7CB2B0EA
package com.tiptech.tipqadatamodel.dto;

import java.util.List;


public class TCMAllocationStatusListResponseDTO extends BaseDTO {
    private List<TCMAllocationStatusDTO> allocationStatusRecords;
    private String isDefaultNewAllocInParent;

    public TCMAllocationStatusListResponseDTO() {
    }

    public TCMAllocationStatusListResponseDTO(List<TCMAllocationStatusDTO> allocationStatusRecords) {
        this.allocationStatusRecords = allocationStatusRecords;
    }

    public List<TCMAllocationStatusDTO> getAllocationStatusRecords() {
        return allocationStatusRecords;
    }

    public String getIsDefaultNewAllocInParent() {
        return isDefaultNewAllocInParent;
    }

    public void setAllocationStatusRecords(List<TCMAllocationStatusDTO> allocationStatusRecords) {
        this.allocationStatusRecords = allocationStatusRecords;
    }

    public void setIsDefaultNewAllocInParent(String isDefaultNewAllocInParent) {
        this.isDefaultNewAllocInParent = isDefaultNewAllocInParent;
    }
}

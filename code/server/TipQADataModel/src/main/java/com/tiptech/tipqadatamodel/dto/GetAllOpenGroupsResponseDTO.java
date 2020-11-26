// LINT_TAG 5AB7C6798A1F29DB047D661B39B73F72B4DF9B228D087791E25C64B8024D79AA
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class GetAllOpenGroupsResponseDTO  extends BaseDTO{

    private List<OperationStepBatchDTO> groupListingRecords;

    public List<OperationStepBatchDTO> getGroupListingRecords() {
        return groupListingRecords;
    }

    public void setGroupListingRecords(List<OperationStepBatchDTO> groupListingRecords) {
        this.groupListingRecords = groupListingRecords;
    }

}

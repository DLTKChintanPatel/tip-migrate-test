// LINT_TAG 2622935BAB3BECD3144C63560DE04990998C688EFCB26241C72D1FFF4645A57B
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.OperationStepBatchDTO;

import java.util.List;

public class GetGroupManagementWoListResponseDTO extends BaseDTO {
    private List<OperationStepBatchDTO> groupListing;

    public List<OperationStepBatchDTO> getGroupListing() {
        return groupListing;
    }

    public void setGroupListing(List<OperationStepBatchDTO> groupListing) {
        this.groupListing = groupListing;
    }

}

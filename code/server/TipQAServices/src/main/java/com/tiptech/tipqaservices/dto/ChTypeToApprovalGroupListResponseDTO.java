// LINT_TAG DEBAD707F5B0C638D49A549EFF4DF4E206DC2C7236AA8F8E8AF059FC2BEC0D5E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ChTypeToApprovalGroupDTO;

import java.util.List;

public class ChTypeToApprovalGroupListResponseDTO extends BaseDTO {
    private List<ChTypeToApprovalGroupDTO> chTypeToApprovalGroupList;

    public List<ChTypeToApprovalGroupDTO> getChTypeToApprovalGroupList() {
        return chTypeToApprovalGroupList;
    }

    public void setChTypeToApprovalGroupList(List<ChTypeToApprovalGroupDTO> chTypeToApprovalGroupList) {
        this.chTypeToApprovalGroupList = chTypeToApprovalGroupList;
    }
}

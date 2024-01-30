// LINT_TAG 60BC18891BFCF5F5FD73E983DD61BBCF0394B373C53B2EDB7BA09B2A63D4D59E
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

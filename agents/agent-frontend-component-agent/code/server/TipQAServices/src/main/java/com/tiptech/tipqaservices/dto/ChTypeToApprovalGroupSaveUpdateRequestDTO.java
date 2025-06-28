// LINT_TAG 16014D2D65A4FBEE4FEAAA0049C9E13824FF255184CE8F33A40645C20AD378FB
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChApprovals;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class ChTypeToApprovalGroupSaveUpdateRequestDTO extends BaseRequestDTO {
    private List<ChApprovals> chTypeToApprovalGroupList;

    public void setChTypeToApprovalGroupList(List<ChApprovals> chTypeToApprovalGroupList) {
        this.chTypeToApprovalGroupList = chTypeToApprovalGroupList;
    }

    public List<ChApprovals> getChTypeToApprovalGroupList() {
        return chTypeToApprovalGroupList;
    }
}

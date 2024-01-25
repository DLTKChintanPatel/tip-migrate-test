// LINT_TAG B6EFEAFBDA916BC0FF646C35C66A4D0CB271BACC86E8B275DA580749984894B1
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ChApprovalGroupListResponseDTO;

import java.util.List;

public class ChApprovalGroupListResp extends BaseDTO {
    private List<ChApprovalGroupListResponseDTO> approvalGroupList;

    public List<ChApprovalGroupListResponseDTO> getApprovalGroupList() {
        return approvalGroupList;
    }

    public void setApprovalGroupList(List<ChApprovalGroupListResponseDTO> approvalGroupList) {
        this.approvalGroupList = approvalGroupList;
    }
}

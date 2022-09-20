// LINT_TAG 18091B49063134E87B76577684E51A80D5C9413C6DE9F948674CAC95A33C174F
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class ApprovalGroupSuppRelResponseDTO extends BaseDTO {
    List<ApprovalGroupSuppRelDTO> approvalGroupSupplierAccessList;

    public List<ApprovalGroupSuppRelDTO> getApprovalGroupSupplierAccessList() {
        return approvalGroupSupplierAccessList;
    }

    public void setApprovalGroupSupplierAccessList(List<ApprovalGroupSuppRelDTO> approvalGroupSupplierAccessList) {
        this.approvalGroupSupplierAccessList = approvalGroupSupplierAccessList;
    }
}

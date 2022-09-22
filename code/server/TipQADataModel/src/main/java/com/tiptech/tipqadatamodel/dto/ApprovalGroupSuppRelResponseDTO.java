// LINT_TAG 77B79DC56F91F449A3D7F19D8E5FE7A5A79478A1EA366DC76E18791B40047426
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

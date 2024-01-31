// LINT_TAG AB1FAAAFAEB166348BDBE0FA2AA2D0D3AC0D6B173366A5336BFF145E3F798C0F
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ChApprovalGroupListRequestDTO extends BaseRequestDTO {
    private String approvalGroup;
    private String description;

    public String getApprovalGroup() {
        return approvalGroup;
    }

    public void setApprovalGroup(String approvalGroup) {
        this.approvalGroup = approvalGroup;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}

// LINT_TAG F624187D0EB84A6659E65B9D3CCA0B37C410ED055BA5C9C48FEEE1A247CC9EDE
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChApprovals;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class ChTypeToApprovalGroupSaveUpdateRequestDTO extends BaseRequestDTO {
    private List<ChApprovals> chTypeToApprovalList;

    public List<ChApprovals> getTypeToApprovalList() {
        return chTypeToApprovalList;
    }

    public void setTypeToApprovalList(List<ChApprovals> chTypeToApprovalList) {
        this.chTypeToApprovalList = chTypeToApprovalList;
    }
}

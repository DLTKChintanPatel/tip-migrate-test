// LINT_TAG D5D1F0D8EEEC0B8D8FCFFEB7505753A12F9035AE53F075D5BAA156356089FB51
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChApprovals;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ChTypeToApprovalGroupDeleteRequestDTO extends BaseRequestDTO {
    private ChApprovals chTypeToApproval;

    public ChApprovals getChTypeToApproval() {
        return chTypeToApproval;
    }

    public void setChTypeToApproval(ChApprovals chTypeToApproval) {
        this.chTypeToApproval = chTypeToApproval;
    }
}

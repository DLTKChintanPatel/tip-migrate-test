// LINT_TAG 71562B4D7092A83FCB732E641D754EC474BBD7747D00FED2AFA8500942A76ACB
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

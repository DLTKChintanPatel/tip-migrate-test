// LINT_TAG 8CD752A43FB3CD52BBFE578DC369547DBF19D340C558BA2368754CC3165C9CB2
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

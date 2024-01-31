// LINT_TAG 3552E53730C5B9FDC97834297E81EF81AC2489850310FF794D97DFA05D25AF73
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CmAppr;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class CmApprovalsListResponseDTO extends BaseDTO {
    private List<CmAppr> cmApprList;
    public List<CmAppr> getCmApprList() {
        return cmApprList;
    }

    public void setCmApprList(List<CmAppr> cmApprList) {
        this.cmApprList = cmApprList;
    }

}
